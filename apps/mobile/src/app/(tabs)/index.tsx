import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Screen } from "../../components/Screen";
import { colors } from "../../constants/theme";
import { useQueryClient } from "@tanstack/react-query";
import { useWallet } from "../../hooks/useWallet";
import { useRecentTransactions } from "../../hooks/useTransactions";
import { Transaction } from "../../types/transaction.types";

const formatCurrency = (amount: string | number) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(Number(amount));
};

const formatTransactionDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getTransactionTitle = (transaction: Transaction) => {
  if (transaction.description) {
    return transaction.description;
  }

  return transaction.type
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getTransactionIcon = (type: string) => {
  const normalizedType = type.toUpperCase();

  if (normalizedType.includes("DEPOSIT")) {
    return "arrow-down-outline";
  }

  if (normalizedType.includes("TRANSFER")) {
    return "swap-horizontal-outline";
  }

  if (normalizedType.includes("AIRTIME")) {
    return "phone-portrait-outline";
  }

  if (normalizedType.includes("DATA")) {
    return "wifi-outline";
  }

  if (normalizedType.includes("ELECTRICITY")) {
    return "flash-outline";
  }

  if (normalizedType.includes("CABLE")) {
    return "tv-outline";
  }

  return "receipt-outline";
};

const services = [
  {
    title: "Airtime",
    icon: "phone-portrait-outline",
    route: "/(tabs)/airtime",
  },
  { title: "Data", icon: "wifi-outline", route: "/(tabs)/data" },
  { title: "Electricity", icon: "flash-outline", route: "/(tabs)/electricity" },
  { title: "Cable TV", icon: "tv-outline", route: "/(tabs)/cable-tv" },
];

export default function DashboardScreen() {
  const queryClient = useQueryClient();

  const walletQuery = useWallet();
  const transactionsQuery = useRecentTransactions(5);

  const wallet = walletQuery.data;
  const transactions = transactionsQuery.data ?? [];

  const isRefreshing =
    walletQuery.isRefetching || transactionsQuery.isRefetching;

  const onRefresh = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["wallet"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["transactions"],
      }),
    ]);
  };

  return (
    <Screen contentStyle={styles.content}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.top}>
          <View>
            <Text style={styles.greeting}>Good day,</Text>
            <Text style={styles.name}>Welcome to NintPay</Text>
          </View>

          <TouchableOpacity
            style={styles.avatar}
            onPress={() => router.push("/(tabs)/profile")}
          >
            <Ionicons name="person-outline" size={21} color={colors.green} />
          </TouchableOpacity>
        </View>

        {/* Wallet Balance */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceTop}>
            <Text style={styles.balanceLabel}>WALLET BALANCE</Text>

            <Ionicons name="wallet-outline" size={20} color="#C6E8D9" />
          </View>

          {walletQuery.isPending ? (
            <ActivityIndicator
              color={colors.white}
              style={{ alignSelf: "flex-start", marginTop: 16 }}
            />
          ) : walletQuery.isError ? (
            <TouchableOpacity onPress={() => walletQuery.refetch()}>
              <Text style={styles.balance}>Unable to load balance</Text>
              <Text style={styles.walletCaption}>Tap to retry</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.balance}>
              {formatCurrency(wallet?.balance ?? 0)}
            </Text>
          )}

          <View style={styles.walletBottom}>
            <Text style={styles.walletCaption}>
              {wallet?.currency ?? "NGN"} WALLET
            </Text>

            <Text style={styles.walletCaption}>
              {wallet?.virtualAccount?.accountNumber
                ? `•••• ${wallet.virtualAccount.accountNumber.slice(-4)}`
                : "WALLET"}
            </Text>
          </View>
        </View>

        {/* Wallet Actions */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.action}
            onPress={() => router.push("/(tabs)/fund-wallet")}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="add" size={22} color={colors.green} />
            </View>
            <Text style={styles.actionText}>Add money</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.action}
            onPress={() => router.push("/(tabs)/transactions")}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="time-outline" size={22} color={colors.green} />
            </View>
            <Text style={styles.actionText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.action}
            onPress={() => router.push("/(tabs)/financing")}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="wallet-outline" size={22} color={colors.green} />
            </View>
            <Text style={styles.actionText}>Financing</Text>
          </TouchableOpacity>
        </View>

        {/* Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.section}>Pay for services</Text>
          <Text style={styles.seeAll}>View all</Text>
        </View>

        <View style={styles.serviceGrid}>
          {services.map((s) => (
            <TouchableOpacity
              key={s.title}
              style={styles.service}
              onPress={() => router.push(s.route as any)}
            >
              <View style={styles.serviceIcon}>
                <Ionicons name={s.icon as any} size={23} color={colors.green} />
              </View>
              <Text style={styles.serviceTitle}>{s.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Transactions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.section}>Recent activity</Text>

          <TouchableOpacity onPress={() => router.push("/(tabs)/transactions")}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {transactionsQuery.isPending ? (
          <View style={styles.loading}>
            <ActivityIndicator color={colors.green} />
            <Text style={styles.emptyText}>Loading transactions...</Text>
          </View>
        ) : transactionsQuery.isError ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Unable to load transactions</Text>

            <TouchableOpacity onPress={() => transactionsQuery.refetch()}>
              <Text style={styles.seeAll}>Try again</Text>
            </TouchableOpacity>
          </View>
        ) : transactions.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="receipt-outline" size={24} color={colors.green} />
            </View>

            <Text style={styles.emptyTitle}>No transactions yet</Text>

            <Text style={styles.emptyText}>
              Your payments and wallet activity will appear here.
            </Text>
          </View>
        ) : (
          <View style={styles.transactionList}>
            {transactions.map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionIcon}>
                  <Ionicons
                    name={getTransactionIcon(transaction.type) as any}
                    size={21}
                    color={colors.green}
                  />
                </View>

                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionTitle}>
                    {getTransactionTitle(transaction)}
                  </Text>

                  <Text style={styles.transactionDate}>
                    {formatTransactionDate(transaction.createdAt)}
                  </Text>
                </View>

                <View style={styles.transactionAmount}>
                  <Text
                    style={[
                      styles.amount,
                      transaction.ledgerEntries[0].direction === "CREDIT"
                        ? styles.credit
                        : styles.debit,
                    ]}
                  >
                    {transaction.ledgerEntries[0].direction === "CREDIT"
                      ? "+"
                      : "-"}
                    {formatCurrency(transaction.amount)}
                  </Text>

                  <Text
                    style={[
                      styles.status,
                      transaction.status === "SUCCESS"
                        ? styles.success
                        : transaction.status === "FAILED"
                          ? styles.failed
                          : styles.pending,
                    ]}
                  >
                    {transaction.status}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 12 },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  greeting: { color: colors.muted, fontSize: 13 },
  name: { color: colors.ink, fontSize: 19, fontWeight: "900", marginTop: 3 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  balanceCard: {
    backgroundColor: colors.ink,
    borderRadius: 20,
    padding: 21,
    minHeight: 158,
  },
  balanceTop: { flexDirection: "row", justifyContent: "space-between" },
  balanceLabel: {
    color: "#B8D7CA",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  balance: {
    color: colors.white,
    fontSize: 32,
    fontWeight: "900",
    marginTop: 16,
  },
  walletBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 17,
  },
  walletCaption: { color: "#B8D7CA", fontSize: 10, fontWeight: "700" },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 22,
  },
  action: { alignItems: "center", gap: 7 },
  actionIcon: {
    width: 49,
    height: 49,
    borderRadius: 16,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
    marginTop: 8,
  },
  section: { color: colors.ink, fontSize: 16, fontWeight: "900" },
  seeAll: { color: colors.green, fontSize: 12, fontWeight: "800" },
  serviceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 11,
    marginBottom: 23,
  },
  service: {
    width: "48%",
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    padding: 15,
    minHeight: 100,
    justifyContent: "center",
  },
  serviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
  },
  serviceTitle: { color: colors.ink, fontSize: 13, fontWeight: "800" },
  empty: {
    alignItems: "center",
    padding: 25,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },
  emptyIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  emptyTitle: { color: colors.ink, fontWeight: "800", fontSize: 14 },
  emptyText: {
    color: colors.muted,
    fontSize: 11,
    textAlign: "center",
    marginTop: 5,
    lineHeight: 17,
  },
  loading: {
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.surface,
    gap: 10,
  },

  transactionList: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 14,
  },

  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 12,
  },

  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },

  transactionInfo: {
    flex: 1,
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

  transactionAmount: {
    alignItems: "flex-end",
    gap: 5,
  },

  amount: {
    fontSize: 12,
    fontWeight: "900",
  },

  credit: {
    color: colors.green,
  },

  debit: {
    color: colors.ink,
  },

  status: {
    fontSize: 9,
    fontWeight: "800",
  },

  success: {
    color: colors.green,
  },

  failed: {
    color: colors.danger,
  },

  pending: {
    color: colors.warning,
  },
});
