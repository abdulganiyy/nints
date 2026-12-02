
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Screen } from "../../components/Screen";
import { colors } from "../../constants/theme";
import { useTransactions } from "../../hooks/useTransactions";
import {
  Transaction,
  LedgerDirection
} from "../../types/transaction.types";

type FilterType = "ALL" | "CREDIT" | "DEBIT";

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "All", value: "ALL" },
  { label: "Money in", value: "CREDIT" },
  { label: "Money out", value: "DEBIT" },
];

const formatAmount = (amount: number, currency = "NGN") => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const getTransactionIcon = (type: string) => {
  const value = type.toLowerCase();

  if (value.includes("deposit") || value.includes("fund")) {
    return "wallet-outline";
  }

  if (value.includes("airtime")) {
    return "phone-portrait-outline";
  }

  if (value.includes("data")) {
    return "wifi-outline";
  }

  if (value.includes("electricity")) {
    return "flash-outline";
  }

  if (value.includes("cable")) {
    return "tv-outline";
  }

  if (value.includes("transfer")) {
    return "swap-horizontal-outline";
  }

  if (value.includes("withdraw")) {
    return "cash-outline";
  }

  return "receipt-outline";
};

const getStatusColor = (status: string) => {
  switch (status.toUpperCase()) {
    case "SUCCESS":
      return colors.green;

    case "FAILED":
    case "REVERSED":
      return colors.danger ?? "#DC2626";

    case "PENDING":
    default:
      return "#D97706";
  }
};

interface TransactionItemProps {
  item: Transaction;
}

function TransactionItem({ item }: TransactionItemProps) {
  const isCredit = item.ledgerEntries[0].direction === "CREDIT";

  return (
    <View style={styles.transactionItem}>
      <View style={styles.transactionIcon}>
        <Ionicons
          name={getTransactionIcon(item.type) as any}
          size={21}
          color={colors.green}
        />
      </View>

      <View style={styles.transactionDetails}>
        <Text style={styles.transactionTitle} numberOfLines={1}>
          {item.description || item.type}
        </Text>

        <Text style={styles.transactionDate}>
          {formatDate(item.createdAt)}
        </Text>

        <Text
          style={[
            styles.status,
            { color: getStatusColor(item.status) },
          ]}
        >
          {item.status}
        </Text>
      </View>

      <View style={styles.amountContainer}>
        <Text
          style={[
            styles.amount,
            { color: isCredit ? colors.green : colors.ink },
          ]}
        >
          {isCredit ? "+" : "-"}
          {formatAmount(item.amount as number, item.currency)}
        </Text>

        <Text style={styles.direction}>
          {isCredit ? "Money in" : "Money out"}
        </Text>
      </View>
    </View>
  );
}

export default function TransactionsScreen() {
  const [filter, setFilter] = useState<FilterType>("ALL");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useTransactions({
    page: 1,
    limit: 50,
  });

  const transactions = useMemo(() => {
    const items = data?.data ?? [];

    if (filter === "ALL") {
      return items;
    }

    return items.filter(
      (transaction) => transaction.ledgerEntries[0].direction === filter
    );
  }, [data, filter]);

  const renderTransaction = ({
    item,
  }: {
    item: Transaction;
  }) => <TransactionItem item={item} />;

  return (
    <Screen scroll={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Activity</Text>

        <Text style={styles.subtitle}>
          Keep track of your wallet and payments.
        </Text>

        {/* Filters */}
        <View style={styles.filters}>
          {FILTERS.map((item) => {
            const active = filter === item.value;

            return (
              <TouchableOpacity
                key={item.value}
                onPress={() => setFilter(item.value)}
                activeOpacity={0.7}
                style={[
                  styles.filterButton,
                  active && styles.filterButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Initial loading */}
        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator
              size="large"
              color={colors.green}
            />
            <Text style={styles.loadingText}>
              Loading transactions...
            </Text>
          </View>
        ) : isError ? (
          /* Error state */
          <View style={styles.empty}>
            <View style={styles.icon}>
              <Ionicons
                name="alert-circle-outline"
                size={26}
                color="#DC2626"
              />
            </View>

            <Text style={styles.emptyTitle}>
              Unable to load transactions
            </Text>

            <Text style={styles.emptyText}>
              Something went wrong while fetching your activity.
              Please try again.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => refetch()}
              activeOpacity={0.8}
            >
              <Text style={styles.retryText}>Try again</Text>
            </TouchableOpacity>
          </View>
        ) : transactions.length === 0 ? (
          /* Empty state */
          <View style={styles.empty}>
            <View style={styles.icon}>
              <Ionicons
                name="receipt-outline"
                size={26}
                color={colors.green}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {filter === "ALL"
                ? "Nothing to show yet"
                : "No transactions found"}
            </Text>

            <Text style={styles.emptyText}>
              {filter === "ALL"
                ? "When you make a payment or receive money, it will show up here."
                : "There are no transactions in this category yet."}
            </Text>
          </View>
        ) : (
          /* Transaction list */
          <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            renderItem={renderTransaction}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => (
              <View style={styles.separator} />
            )}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                // onRefresh={()=>refetch()}
                tintColor={colors.green}
                colors={[colors.green]}
              />
            }
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal:16
  },

  title: {
    color: colors.ink,
    fontSize: 27,
    fontWeight: "900",
    marginTop: 18,
  },

  subtitle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 7,
  },

  filters: {
    flexDirection: "row",
    gap: 10,
    marginTop: 25,
    marginBottom: 20,
  },

  filterButton: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 17,
    paddingVertical: 9,
  },

  filterButtonActive: {
    backgroundColor: colors.green,
  },

  filterText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
  },

  filterTextActive: {
    color: colors.white,
    fontWeight: "800",
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 12,
  },

  empty: {
    flex: 1,
    minHeight: 330,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  icon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  emptyTitle: {
    color: colors.ink,
    fontWeight: "900",
    fontSize: 16,
    textAlign: "center",
  },

  emptyText: {
    color: colors.muted,
    textAlign: "center",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
  },

  retryButton: {
    backgroundColor: colors.green,
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 11,
    marginTop: 18,
  },

  retryText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "800",
  },

  listContent: {
    paddingBottom: 30,
  },

  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },

  transactionIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },

  transactionDetails: {
    flex: 1,
    marginLeft: 12,
  },

  transactionTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "800",
  },

  transactionDate: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 5,
  },

  status: {
    fontSize: 10,
    fontWeight: "800",
    marginTop: 5,
  },

  amountContainer: {
    alignItems: "flex-end",
    marginLeft: 8,
  },

  amount: {
    fontSize: 12,
    fontWeight: "900",
  },

  direction: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 5,
  },

  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border ?? "#E5E7EB",
    marginLeft: 58,
  },
});
