import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Pressable,
  Modal,
} from "react-native";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Screen } from "../components/Screen";
import { ServicePicker } from "../components/ServicePicker";
import { colors } from "../constants/theme";

import { electricitySchema, ElectricityFormValues } from "./electricity.schema";

import {
  useValidateMeter,
  usePurchaseElectricity,
  useElectricityPlans,
} from "./electricity.hooks";


type SheetType = "confirm" | "success" | "error" | null;

export default function ElectricityScreen() {
  const [verifiedCustomer, setVerifiedCustomer] = useState<string | null>(null);

  const validateMutation = useValidateMeter();
  const purchaseMutation = usePurchaseElectricity();

  const [sheetType, setSheetType] = useState<SheetType>(null);
  const [pendingPurchase, setPendingPurchase] =
    useState<ElectricityFormValues | null>(null);

  const [purchaseResult, setPurchaseResult] = useState<{
    reference?: string;
    status?: string;
    message?: string;
  } | null>(null);

  const plansQuery = useElectricityPlans();
  const plans = plansQuery.data ?? [];


  const {
    control,
    handleSubmit,
    watch,
    getValues,
    formState: { errors },
  } = useForm<ElectricityFormValues>({
    resolver: zodResolver(electricitySchema),
    defaultValues: {
      identifier: "ibadan-electric",
      meterNumber: "",
      meterType: "PREPAID",
      amount: "",
    },
  });

  const onSubmit = (values: ElectricityFormValues) => {
    const plan = plans.find((item) => item.plan_code === values.identifier);

    if (!plan) {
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

    purchaseMutation.mutate(
      {
        identifier: "electricity",
        plan: pendingPurchase.identifier,
        meter: pendingPurchase.meterNumber,
        type: pendingPurchase.meterType.toLowerCase(),
        amount: pendingPurchase.amount,
      },
      {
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
      },
    );
  };

  const closeSheet = () => {
    if (purchaseMutation.isPending) return;

    setSheetType(null);
    setPendingPurchase(null);
    setPurchaseResult(null);
  };

  const disco = watch("identifier");
  const meterNumber = watch("meterNumber");
  const meterType = watch("meterType");

  const validateMeter = () => {
    if (meterNumber.length < 6) {
      Alert.alert("Invalid meter number", "Enter a valid meter number.");
      return;
    }

    validateMutation.mutate(
      {
        identifier: "electricity",
        plan: disco,
        meter: meterType,
        type: meterType,
      },
      {
        onSuccess: (result) => {
          setVerifiedCustomer(result.customerName);
        //   Alert.alert(
        //     "Meter verified",
        //     `Customer: ${result.customerName}\n${result.address ?? ""}`,
        //   );
        },
        onError: (error: any) => {
          setVerifiedCustomer(null);
          Alert.alert(
            "Verification failed",
            error?.response?.data?.message ?? "Unable to verify this meter.",
          );
        },
      },
    );
  };

  return (
    <Screen contentStyle={styles.container}>
      <Text style={styles.title}>Electricity</Text>
      <Text style={styles.description}>
        Purchase electricity units for your meter.
      </Text>

      <Text style={styles.label}>Distribution company</Text>
      <Controller
        control={control}
        name="identifier"
        render={({ field: { value, onChange } }) => (
          <ServicePicker
            value={value}
            options={plans.map((item) => ({
              label: item.plan_name,
              value: item.plan_id,
            }))}
            placeholder="Select distribution company"
            onChange={(next) => {
              onChange(next);
              setVerifiedCustomer(null);
            }}
          />
        )}
      />

      <Text style={styles.label}>Meter type</Text>
      <Controller
        control={control}
        name="meterType"
        render={({ field: { value, onChange } }) => (
          <ServicePicker
            value={value}
            options={[
              { label: "Prepaid", value: "PREPAID" },
              { label: "Postpaid", value: "POSTPAID" },
            ]}
            placeholder="Select meter type"
            onChange={(next) => {
              onChange(next);
              setVerifiedCustomer(null);
            }}
          />
        )}
      />

      <Text style={styles.label}>Meter number</Text>
      <Controller
        control={control}
        name="meterNumber"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={(next) => {
              onChange(next);
              setVerifiedCustomer(null);
            }}
            keyboardType="numeric"
            placeholder="Enter meter number"
            placeholderTextColor={colors.muted}
          />
        )}
      />
      {errors.meterNumber && (
        <Text style={styles.error}>{errors.meterNumber.message}</Text>
      )}

      <TouchableOpacity
        style={styles.verifyButton}
        onPress={validateMeter}
        disabled={validateMutation.isPending}
      >
        {validateMutation.isPending ? (
          <ActivityIndicator color={colors.green} />
        ) : (
          <Text style={styles.verifyText}>Verify meter</Text>
        )}
      </TouchableOpacity>

      {verifiedCustomer && (
        <View style={styles.verified}>
          <Text style={styles.verifiedTitle}>Verified customer</Text>
          {verifiedCustomer != "Unknown" && <Text style={styles.customerName}>{verifiedCustomer}</Text> }
        </View>
      )}

      <Text style={styles.label}>Amount (₦)</Text>
      <Controller
        control={control}
        name="amount"
        render={({ field: { value, onChange } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
            keyboardType="numeric"
            placeholder="Enter amount"
            placeholderTextColor={colors.muted}
          />
        )}
      />
      {errors.amount && (
        <Text style={styles.error}>{errors.amount.message}</Text>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => handleSubmit(onSubmit)()}
        disabled={purchaseMutation.isPending}
      >
        {purchaseMutation.isPending ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.buttonText}>Continue</Text>
        )}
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
                <Text style={styles.sheetTitle}>
                  Confirm Electricity Purchase
                </Text>

                <Text style={styles.sheetDescription}>
                  Please review your purchase details before continuing.
                </Text>

                <View style={styles.details}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Disco</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.identifier}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Meter Type</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.meterType}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Meter number</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.meterNumber}
                    </Text>
                  </View>

                  <View style={[styles.detailRow, styles.amountRow]}>
                    <Text style={styles.amountLabel}>Total amount</Text>
                    <Text style={styles.amountValue}>
                      ₦{pendingPurchase?.amount.toLocaleString() ?? "0"}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.button}
                  onPress={confirmPurchase}
                  disabled={purchaseMutation.isPending}
                >
                  {purchaseMutation.isPending ? (
                    <ActivityIndicator color={colors.white} />
                  ) : (
                    <Text style={styles.buttonText}>Confirm Purchase</Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={closeSheet}
                  disabled={purchaseMutation.isPending}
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
                    <Text style={styles.detailLabel}>Disco</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.identifier}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Meter Type</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.meterType}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Amount</Text>
                    <Text style={styles.amountValue}>
                      ₦{pendingPurchase?.amount}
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
  title: { fontSize: 25, fontWeight: "900", color: colors.ink },
  description: { color: colors.muted, marginTop: 7, marginBottom: 22 },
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
  error: { color: colors.danger, fontSize: 11, marginTop: 5 },
  verifyButton: { alignSelf: "flex-start", paddingVertical: 12 },
  verifyText: { color: colors.green, fontWeight: "800" },
  verified: {
    backgroundColor: colors.greenLight,
    padding: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  verifiedTitle: { color: colors.green, fontWeight: "800", fontSize: 11 },
  customerName: { color: colors.ink, fontWeight: "800", marginTop: 5 },
  button: {
    height: 54,
    backgroundColor: colors.green,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },
  buttonText: { color: colors.white, fontWeight: "900" },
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
