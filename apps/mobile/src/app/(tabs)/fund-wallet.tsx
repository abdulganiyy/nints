
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { router } from "expo-router";

import { Screen } from "../../components/Screen";
import { PageHeading } from "../../components/PageHeading";
import { PrimaryButton } from "../../components/PrimaryButton";
import { colors } from "../../constants/theme";
import { useWallet } from "@/hooks/useWallet";
import { calculateFundingQuote } from "@/utils/helper-function";

function formatMoney(value: string | number, currency = "NGN") {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function isValidAmount(value: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return false;

  const amount = Number(value);

  return Number.isFinite(amount) && amount > 0;
}

const QUICK_AMOUNTS = [1000, 5000, 10000, 20000];

export default function FundWalletScreen() {
  const walletQuery = useWallet();
  const wallet = walletQuery.data;

  const [amount, setAmount] = useState("5000");
  const [copied, setCopied] = useState(false);

  const validAmount = isValidAmount(amount);

  const virtualAccount = wallet?.virtualAccount;

  // The web implementation passes the amount in kobo.
  const quote = useMemo(() => {
    const parsedAmount = Number(amount);

    if (!amount.trim() || !Number.isFinite(parsedAmount)) {
      return null;
    }

    return calculateFundingQuote(parsedAmount * 100);
  }, [amount]);

  const handleCopyAccount = async () => {
    if (!virtualAccount?.accountNumber) {
      Alert.alert("Unavailable", "Your account number is not available.");
      return;
    }

    try {
      await Clipboard.setStringAsync(
        virtualAccount.accountNumber
      );

      setCopied(true);

      Alert.alert("Copied", "Account number copied successfully.");

      setTimeout(() => setCopied(false), 2000);
    } catch {
      Alert.alert("Error", "Unable to copy account number.");
    }
  };

  const handleRefresh = async () => {
    try {
      await walletQuery.refetch();
    } catch {
      Alert.alert("Error", "Could not refresh wallet details.");
    }
  };

  const loading = walletQuery.isLoading;
  const fetching = walletQuery.isFetching;
  const error = walletQuery.isError;

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Text
          style={styles.back}
          onPress={() => router.back()}
        >
          ‹ Back
        </Text>

        <PageHeading
          title="Fund your wallet"
          subtitle="Transfer money to your NintPay virtual account. Your wallet will be credited after your deposit is confirmed."
        />

        {/* Wallet balance */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <View>
              <Text style={styles.mutedLabel}>
                Current wallet balance
              </Text>

              {loading ? (
                <ActivityIndicator
                  color={colors.green}
                  style={styles.loader}
                />
              ) : error ? (
                <Text style={styles.errorText}>
                  Unable to load balance
                </Text>
              ) : (
                <Text style={styles.balance}>
                  {formatMoney(
                    wallet?.balance ?? 0,
                    wallet?.currency ?? "NGN"
                  )}
                </Text>
              )}
            </View>

            <Pressable
              onPress={handleRefresh}
              disabled={fetching}
              style={styles.refreshButton}
            >
              {fetching ? (
                <ActivityIndicator color={colors.green} />
              ) : (
                <Text style={styles.refreshText}>↻ Refresh</Text>
              )}
            </Pressable>
          </View>
        </View>

        {/* Funding amount */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            How much do you want to add?
          </Text>

          <View style={styles.amountInputContainer}>
            <Text style={styles.currencySymbol}>₦</Text>

            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              placeholder="Enter amount"
              placeholderTextColor={colors.muted}
            />
          </View>

          <View style={styles.quickAmounts}>
            {QUICK_AMOUNTS.map((value) => {
              const selected = amount === String(value);

              return (
                <Pressable
                  key={value}
                  onPress={() => setAmount(String(value))}
                  style={[
                    styles.quickAmount,
                    selected && styles.quickAmountSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.quickAmountText,
                      selected && styles.quickAmountTextSelected,
                    ]}
                  >
                    ₦{value.toLocaleString("en-NG")}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {!validAmount && amount !== "" && (
            <Text style={styles.errorText}>
              Enter a valid amount greater than zero.
            </Text>
          )}
        </View>

        {/* Virtual account details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Transfer to this account
          </Text>

          <Text style={styles.sectionSubtitle}>
            Use your personal NintPay virtual account to fund your wallet.
          </Text>

          {loading ? (
            <View style={styles.accountCard}>
              <ActivityIndicator color={colors.green} />
              <Text style={styles.note}>
                Loading account details...
              </Text>
            </View>
          ) : error ? (
            <View style={styles.accountCard}>
              <Text style={styles.errorText}>
                Could not load your virtual account details.
              </Text>

              <Pressable onPress={handleRefresh}>
                <Text style={styles.refreshText}>Try again</Text>
              </Pressable>
            </View>
          ) : virtualAccount?.accountNumber ? (
            <View style={styles.accountCard}>
              <Text style={styles.label}>BANK</Text>
              <Text style={styles.value}>
                {virtualAccount.bankName || "—"}
              </Text>

              <View style={styles.separator} />

              <Text style={styles.label}>ACCOUNT NAME</Text>
              <Text style={styles.value}>
                {virtualAccount.accountName || "—"}
              </Text>

              <View style={styles.separator} />

              <Text style={styles.label}>ACCOUNT NUMBER</Text>

              <View style={styles.accountNumberRow}>
                <Text style={styles.accountNumber}>
                  {virtualAccount.accountNumber}
                </Text>

                <Pressable
                  onPress={handleCopyAccount}
                  style={styles.copyButton}
                >
                  <Text style={styles.copyText}>
                    {copied ? "✓ Copied" : "Copy"}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.accountCard}>
              <Text style={styles.note}>
                Your virtual account has not been provisioned yet.
                Please refresh your account details or contact support.
              </Text>

              <Pressable onPress={handleRefresh}>
                <Text style={styles.refreshText}>
                  Refresh account details
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Funding breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Funding breakdown
          </Text>

          <View style={styles.breakdownCard}>
            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>
                Funding amount
              </Text>

              <Text style={styles.breakdownValue}>
                {formatMoney(quote?.amount ?? 0)}
              </Text>
            </View>

            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>
                Transaction fee
              </Text>

              <Text style={styles.breakdownValue}>
                {formatMoney(quote?.fee ?? 0)}
              </Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.breakdownRow}>
              <Text style={styles.totalLabel}>
                Total to transfer
              </Text>

              <Text style={styles.totalValue}>
                {formatMoney(quote?.totalToTransfer ?? 0)}
              </Text>
            </View>

            <View style={styles.creditedContainer}>
              <Text style={styles.breakdownLabel}>
                Amount credited to wallet
              </Text>

              <Text style={styles.creditedValue}>
                {formatMoney(quote?.amountCredited ?? 0)}
              </Text>
            </View>
          </View>
        </View>

        {/* Information */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            🔒 Secure wallet funding
          </Text>

          <Text style={styles.note}>
            Your wallet balance changes only after NintPay confirms
            your deposit. Use the virtual account assigned to you
            and transfer the exact quoted amount.
          </Text>
        </View>

        <PrimaryButton
          title={fetching ? "Refreshing..." : "Refresh funding details"}
          onPress={handleRefresh}
        />

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 25,
  },
  back: {
    color: colors.green,
    fontWeight: "800",
    marginTop: 12,
    marginBottom: 15,
  },
  balanceCard: {
    backgroundColor: "#F1F8F5",
    borderRadius: 14,
    padding: 18,
    marginTop: 20,
  },
  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  mutedLabel: {
    color: colors.muted,
    fontSize: 13,
  },
  balance: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: "800",
    marginTop: 8,
  },
  loader: {
    marginTop: 10,
    alignSelf: "flex-start",
  },
  refreshButton: {
    padding: 8,
  },
  refreshText: {
    color: colors.green,
    fontSize: 13,
    fontWeight: "700",
  },
  section: {
    marginTop: 25,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 8,
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 12,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8E5",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 10,
  },
  currencySymbol: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.ink,
  },
  amountInput: {
    flex: 1,
    height: 55,
    fontSize: 20,
    fontWeight: "700",
    color: colors.ink,
    paddingLeft: 10,
  },
  quickAmounts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  quickAmount: {
    borderWidth: 1,
    borderColor: "#E2E8E5",
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  quickAmountSelected: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  quickAmountText: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "700",
  },
  quickAmountTextSelected: {
    color: "#FFFFFF",
  },
  accountCard: {
    borderWidth: 1,
    borderColor: "#E2E8E5",
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    gap: 5,
  },
  label: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    marginTop: 5,
  },
  value: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 5,
  },
  accountNumberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  accountNumber: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: 1,
  },
  copyButton: {
    backgroundColor: "#EAF6F0",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
  },
  copyText: {
    color: colors.green,
    fontWeight: "800",
    fontSize: 12,
  },
  separator: {
    height: 1,
    backgroundColor: "#E8ECEA",
    marginVertical: 12,
  },
  breakdownCard: {
    borderWidth: 1,
    borderColor: "#E2E8E5",
    borderRadius: 12,
    padding: 16,
    marginTop: 5,
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 7,
  },
  breakdownLabel: {
    color: colors.muted,
    fontSize: 13,
  },
  breakdownValue: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "700",
  },
  totalLabel: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "800",
  },
  totalValue: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900",
  },
  creditedContainer: {
    marginTop: 12,
    backgroundColor: "#F1F8F5",
    padding: 12,
    borderRadius: 8,
    gap: 5,
  },
  creditedValue: {
    color: colors.green,
    fontSize: 18,
    fontWeight: "900",
  },
  infoCard: {
    backgroundColor: "#F7F8F7",
    borderRadius: 10,
    padding: 14,
    marginVertical: 22,
  },
  infoTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 8,
  },
  note: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 12,
    marginTop: 8,
  },
  bottomSpacing: {
    height: 20,
  },
});
