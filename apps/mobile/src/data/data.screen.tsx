import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Pressable,
} from "react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Screen } from "../components/Screen";
import { ServicePicker } from "../components/ServicePicker";
import { colors } from "../constants/theme";

import { dataSchema, DataFormValues } from "./data.schema";
import { useDataPlans, usePurchaseData } from "./data.hooks";

const networks = [
  { label: "MTN", value: "MTN" },
  { label: "Airtel", value: "AIRTEL" },
  { label: "Glo", value: "GLO" },
  { label: "9mobile", value: "9MOBILE" },
];

  type SheetType = "confirm" | "success" | "error" | null;


export default function DataScreen() {
  const purchase = usePurchaseData();


  const [sheetType, setSheetType] = useState<SheetType>(null);
  const [pendingPurchase, setPendingPurchase] = useState<DataFormValues | null>(
    null,
  );

  const [purchaseResult, setPurchaseResult] = useState<{
    reference?: string;
    status?: string;
    message?: string;
  } | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<DataFormValues>({
    resolver: zodResolver(dataSchema),
    defaultValues: {
      network: "MTN",
      phoneNumber: "",
      plan_code: "",
    },
  });

  const network = watch("network");
  const plansQuery = useDataPlans(network);
  const plans = plansQuery.data ?? [];

  const selectedPlan = pendingPurchase
    ? plans.find((item) => item.plan_code === pendingPurchase.plan_code)
    : undefined;

  const onSubmit = (values: DataFormValues) => {
    const plan = plans.find((item) => item.plan_code === values.plan_code);

    if (!plan) {
      // Alert.alert("Invalid plan", "Please select a valid data plan.");
      setSheetType("error");
      setPurchaseResult({
        message: `Invalid plan, Please select a valid data plan.`,
      });
      return;
    }

    setPendingPurchase(values);
    setSheetType("confirm");
  };

  const confirmPurchase = () => {
    if (!pendingPurchase) return;

    purchase.mutate(pendingPurchase, {
      onSuccess: (result) => {
        setPurchaseResult({
          reference: result.reference,
          status: result.status,
        });

        setSheetType("success");
      },
      onError: (error: any) => {
        setPurchaseResult({
          message:
            error?.response?.data?.message ??
            "Unable to purchase data. Please try again.",
        });

        setSheetType("error");
      },
    });
  };

  const closeSheet = () => {
    if (purchase.isPending) return;

    setSheetType(null);
    setPendingPurchase(null);
    setPurchaseResult(null);
  };

  return (
    <Screen contentStyle={styles.container}>
      <Text style={styles.title}>Buy Data</Text>
      <Text style={styles.description}>
        Select a network and choose your preferred data bundle.
      </Text>

      <Text style={styles.label}>Network</Text>
      <Controller
        control={control}
        name="network"
        render={({ field: { value, onChange } }) => (
          <ServicePicker
            value={value}
            options={networks}
            placeholder="Select network"
            onChange={onChange}
          />
        )}
      />

      <Text style={styles.label}>Phone number</Text>
      <Controller
        control={control}
        name="phoneNumber"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
            keyboardType="phone-pad"
            placeholder="08012345678"
            placeholderTextColor={colors.muted}
          />
        )}
      />

      {errors.phoneNumber && (
        <Text style={styles.error}>{errors.phoneNumber.message}</Text>
      )}

      <Text style={styles.label}>Data plan</Text>

      {plansQuery.isFetching ? (
        <ActivityIndicator color={colors.green} />
      ) : plansQuery.isError ? (
        <TouchableOpacity onPress={() => plansQuery.refetch()}>
          <Text style={styles.error}>Unable to load plans. Tap to retry.</Text>
        </TouchableOpacity>
      ) : (
        <Controller
          control={control}
          name="plan_code"
          render={({ field: { value, onChange } }) => (
            <ServicePicker
              value={value}
              placeholder="Choose a data plan"
              onChange={onChange}
              options={plans.map((plan) => ({
                value: plan.plan_code,
                label: plan.label,
              }))}
            />
          )}
        />
      )}

      {errors.plan_code && (
        <Text style={styles.error}>{errors.plan_code.message}</Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => handleSubmit(onSubmit)()}
        disabled={purchase.isPending || plansQuery.isFetching}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <Modal
        visible={sheetType !== null}
        transparent
        animationType="slide"
        onRequestClose={closeSheet}
      >
        <Pressable style={styles.modalOverlay} onPress={closeSheet}>
          <Pressable style={styles.bottomSheet} onPress={() => {}}>
            <View style={styles.handle} />

            {/* CONFIRMATION */}
            {sheetType === "confirm" && (
              <>
                <Text style={styles.sheetTitle}>Confirm Data Purchase</Text>

                <Text style={styles.sheetDescription}>
                  Please review your purchase details before continuing.
                </Text>

                <View style={styles.details}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Network</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.network}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Phone number</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.phoneNumber}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Data plan</Text>
                    <Text style={styles.detailValue}>
                      {selectedPlan?.name ?? selectedPlan?.label}
                    </Text>
                  </View>

                  {/* <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Validity</Text>
                    <Text style={styles.detailValue}>
                      {selectedPlan?.validity ?? "N/A"}
                    </Text>
                  </View> */}

                  <View style={[styles.detailRow, styles.amountRow]}>
                    <Text style={styles.amountLabel}>Total amount</Text>
                    <Text style={styles.amountValue}>
                      ₦{selectedPlan?.amount.toLocaleString() ?? "0"}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.button}
                  onPress={confirmPurchase}
                  disabled={purchase.isPending}
                >
                  {purchase.isPending ? (
                    <ActivityIndicator color={colors.white} />
                  ) : (
                    <Text style={styles.buttonText}>Confirm Purchase</Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={closeSheet}
                  disabled={purchase.isPending}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}

            {/* SUCCESS */}
            {sheetType === "success" && (
              <>
                <View style={styles.statusIcon}>
                  <Text style={styles.successIcon}>✓</Text>
                </View>

                <Text style={styles.sheetTitle}>Purchase Successful!</Text>

                <Text style={styles.sheetDescription}>
                  Your data purchase has been submitted successfully.
                </Text>

                <View style={styles.details}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Network</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.network}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Phone number</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.phoneNumber}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Amount</Text>
                    <Text style={styles.amountValue}>
                      ₦{selectedPlan?.amount.toLocaleString()}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Status</Text>
                    <Text style={styles.detailValue}>
                      {purchaseResult?.status}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Reference</Text>
                    <Text style={styles.detailValue}>
                      {purchaseResult?.reference}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.button} onPress={closeSheet}>
                  <Text style={styles.buttonText}>Done</Text>
                </TouchableOpacity>
              </>
            )}

            {/* ERROR */}
            {sheetType === "error" && (
              <>
                <View style={[styles.statusIcon, styles.errorIconBg]}>
                  <Text style={styles.errorIcon}>!</Text>
                </View>

                <Text style={styles.sheetTitle}>Purchase Failed</Text>

                <Text style={styles.sheetDescription}>
                  {purchaseResult?.message}
                </Text>

                <TouchableOpacity style={styles.button} onPress={closeSheet}>
                  <Text style={styles.buttonText}>Close</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setSheetType("confirm")}
                >
                  <Text style={styles.cancelText}>Try Again</Text>
                </TouchableOpacity>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 20 },

  title: {
    fontSize: 25,
    fontWeight: "900",
    color: colors.ink,
  },

  description: {
    color: colors.muted,
    marginTop: 7,
    marginBottom: 22,
  },

  label: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 18,
    marginBottom: 9,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
    backgroundColor: colors.surface,
    paddingHorizontal: 15,
    color: colors.ink,
  },

  error: {
    color: colors.danger,
    fontSize: 11,
    marginTop: 6,
  },

  button: {
    height: 54,
    backgroundColor: colors.green,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "900",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  bottomSheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 35,
  },

  handle: {
    width: 45,
    height: 5,
    borderRadius: 5,
    backgroundColor: colors.border,
    alignSelf: "center",
    marginBottom: 22,
  },

    sheetTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: colors.ink,
    textAlign:"center"
  },

  sheetDescription: {
    color: colors.muted,
    marginTop: 7,
    marginBottom: 22,
    fontSize: 13,
    textAlign:"center"

  },

  details: {
    backgroundColor: colors.white ?? colors.surface,
    borderRadius: 15,
    padding: 15,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },

  detailLabel: {
    color: colors.muted,
    fontSize: 13,
  },

  detailValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "700",
  },

  amountRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 17,
    marginBottom: 0,
  },

  amountLabel: {
    color: colors.ink,
    fontWeight: "800",
    fontSize: 14,
  },

  amountValue: {
    color: colors.green,
    fontSize: 20,
    fontWeight: "900",
  },

  cancelButton: {
    alignItems: "center",
    padding: 15,
    marginTop: 8,
  },

  cancelText: {
    color: colors.muted,
    fontWeight: "800",
  },

  disabledButton: {
    opacity: 0.6,
  },
  statusIcon: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: "#E6F7EF",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 18,
  },

  successIcon: {
    color: colors.green,
    fontSize: 35,
    fontWeight: "900",
  },

  errorIconBg: {
    backgroundColor: "#FDECEC",
  },

  errorIcon: {
    color: colors.danger,
    fontSize: 35,
    fontWeight: "900",
  },
});
