import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";

import { Screen } from "../../components/Screen";
import { PrimaryButton } from "../../components/PrimaryButton";
import { colors } from "../../constants/theme";

export default function FinancingScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Non-interest financing</Text>

      <Text style={styles.subtitle}>
        Explore transparent financing opportunities based on agreed terms rather
        than interest-based lending.
      </Text>

      {/* Create offer */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Create a financing offer</Text>

        <Text style={styles.cardText}>
          Make financing available to someone by creating an offer with clear
          amounts, repayment terms and fees.
        </Text>

        <PrimaryButton
          title="Create offer"
          onPress={() => router.push("/(tabs)/create-offer")}
        />
      </View>

      {/* My offers */}
      <View style={styles.optionCard}>
        <View style={styles.optionContent}>
          <Text style={styles.optionTitle}>My offers</Text>

          <Text style={styles.optionText}>
            Manage offers you've created and track borrower invitations and
            responses.
          </Text>
        </View>

        <Text
          style={styles.link}
          onPress={() => router.push("/(tabs)/my-offers")}
        >
          View offers →
        </Text>
      </View>

      {/* Received invitations */}
      <View style={styles.optionCard}>
        <View style={styles.optionContent}>
          <Text style={styles.optionTitle}>Financing invitations</Text>

          <Text style={styles.optionText}>
            Review financing offers sent to you by other NintPay users and
            lending partners.
          </Text>
        </View>

        <Text
          style={styles.link}
          onPress={() => router.push("/(tabs)/invitations")}
        >
          View invitations →
        </Text>
      </View>

      <Text style={styles.disclaimer}>
        Availability is subject to eligibility, assessment and the applicable
        product agreement.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontSize: 27,
    fontWeight: "900",
    marginTop: 18,
  },

  subtitle: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },

  card: {
    backgroundColor: colors.greenLight,
    borderRadius: 16,
    padding: 18,
    marginVertical: 24,
  },

  cardTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900",
  },

  cardText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    marginBottom: 18,
  },

  optionCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },

  optionContent: {
    marginBottom: 14,
  },

  optionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "800",
  },

  optionText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  link: {
    color: "#009966",
    fontSize: 13,
    fontWeight: "800",
  },

  disclaimer: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 12,
    marginBottom: 20,
  },
});
