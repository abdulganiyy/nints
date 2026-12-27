import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";

import { Screen } from "@/components/Screen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { colors } from "@/constants/theme";
import { useOffer, usePublishOffer } from "./offer.hooks";

export default function OfferDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: offer, isLoading, isError } = useOffer(id);

  const publishOffer = usePublishOffer(id);

  if (isLoading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.green} />
          <Text style={styles.message}>Loading offer...</Text>
        </View>
      </Screen>
    );
  }

  if (isError || !offer) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.error}>Unable to load offer details.</Text>
          <PrimaryButton title="Go back" onPress={() => router.back()} />
        </View>
      </Screen>
    );
  }

  const isPrivate = offer.visibility === "PRIVATE";

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{offer.title}</Text>

          <View
            style={[
              styles.badge,
              isPrivate ? styles.privateBadge : styles.publicBadge,
            ]}
          >
            <Text style={styles.badgeText}>{offer.visibility}</Text>
          </View>
        </View>

        {offer.description ? (
          <Text style={styles.description}>{offer.description}</Text>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Financing details</Text>

          <DetailRow label="Financing type" value={offer.financingType} />

          <DetailRow label="Amount" value={formatCurrency(offer.amount)} />

          {offer.minAmount != null && (
            <DetailRow
              label="Minimum amount"
              value={formatCurrency(offer.minAmount)}
            />
          )}

          {offer.maxAmount != null && (
            <DetailRow
              label="Maximum amount"
              value={formatCurrency(offer.maxAmount)}
            />
          )}

          <DetailRow label="Tenure" value={`${offer.tenureDays} days`} />

          <DetailRow
            label="Agreed profit"
            value={formatCurrency(offer.profitAmount)}
          />

          <DetailRow label="Status" value={offer.status} />
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            {isPrivate ? "Private offer" : "Public offer"}
          </Text>

          <Text style={styles.infoText}>
            {isPrivate
              ? "This offer is private. You can invite a specific borrower to review it."
              : "This offer is visible to eligible borrowers in the financing marketplace."}
          </Text>
        </View>
        {offer.status == "DRAFT" ? (
          <PrimaryButton
            disabled={publishOffer.isPending}
            title={publishOffer.isPending ? "Publishing..." : "Publish offer"}
            onPress={async () => {
              await publishOffer.mutateAsync(id);
            }}
          />
        ) : (
          <PrimaryButton
            title={isPrivate ? "Invite borrower" : "View my offers"}
            onPress={() => {
              if (isPrivate) {
                router.push({
                  pathname: "/(tabs)/invite/[id]",
                  params: { id: offer.id },
                });
              } else {
                router.replace("/(tabs)/my-offers");
              }
            }}
          />
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </Screen>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(amount);
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  message: {
    color: colors.ink,
  },
  error: {
    color: "#DC2626",
    fontSize: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.ink,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  publicBadge: {
    backgroundColor: "#DCFCE7",
  },
  privateBadge: {
    backgroundColor: "#FEF3C7",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.ink,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.ink,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.greenLight,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.ink,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#D1D5DB",
    gap: 12,
  },
  detailLabel: {
    fontSize: 13,
    color: "#6B7280",
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.ink,
    textAlign: "right",
    flex: 1,
  },
  infoCard: {
    backgroundColor: "#E8F5EF",
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.green,
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.ink,
  },
  bottomSpacing: {
    height: 30,
  },
});
