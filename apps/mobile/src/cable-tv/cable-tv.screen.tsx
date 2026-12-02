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

import { cableTvSchema, CableTvFormValues } from "./cable-tv.schema";

import {
  useCablePackages,
  useValidateSmartcard,
  usePurchaseCableTv,
} from "./cable-tv.hooks";

const providers = [
  { label: "DStv", value: "dstv" },
  { label: "GOtv", value: "gotv" },
  { label: "StarTimes", value: "startimes" },
];

type SheetType = "confirm" | "success" | "error" | null;

export default function CableTvScreen() {
  const [verifiedCustomer, setVerifiedCustomer] = useState<string | null>(null);

  const validateMutation = useValidateSmartcard();
  const purchaseMutation = usePurchaseCableTv();

  const [sheetType, setSheetType] = useState<SheetType>(null);
  const [pendingPurchase, setPendingPurchase] =
    useState<CableTvFormValues | null>(null);

  const [purchaseResult, setPurchaseResult] = useState<{
    reference?: string;
    status?: string;
    message?: string;
  } | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CableTvFormValues>({
    resolver: zodResolver(cableTvSchema),
    defaultValues: {
      provider: "dstv",
      smartcardNumber: "",
      planCode: "",
    },
  });

  const provider = watch("provider");
  const smartcardNumber = watch("smartcardNumber");
  const plan = watch("planCode");
  const packagesQuery = useCablePackages();
  const packages =
    packagesQuery.data?.filter(
      (item) => item.provider.toLowerCase() === provider,
    ) ?? [];

  const selectedPlan = packages.find(
    (item) => item.plan_code === plan,
  );

  const validateSmartcard = () => {
    if (smartcardNumber.length < 6) {
      Alert.alert("Invalid smartcard", "Enter a valid smartcard number.");
      return;
    }

    validateMutation.mutate(
      {
        identifier: provider,
        iuc: smartcardNumber,
      },
      {
        onSuccess: (result) => {
          setVerifiedCustomer(result.customerName);

          Alert.alert(
            "Smartcard verified",
            `Customer: ${result.customerName}\nCurrent package: ${
              result.currentPackage ?? "Not available"
            }`,
          );
        },
        onError: (error: any) => {
          setVerifiedCustomer(null);

          Alert.alert(
            "Verification failed",
            error?.response?.data?.message ?? "Unable to verify smartcard.",
          );
        },
      },
    );
  };

  const onSubmit = (values: CableTvFormValues) => {
    if (!verifiedCustomer) {
      Alert.alert(
        "Verify smartcard",
        "Please verify your smartcard before continuing.",
      );
      return;
    }

    const selectedPackage = packages.find(
      (item) => item.plan_code === values.planCode,
    );

    if (!selectedPackage) {
      Alert.alert("Invalid package", "Please select a valid package.");
      return;
    }

    setPendingPurchase(values);
    setSheetType("confirm");
  };

  const confirmPurchase = () => {
    if (!pendingPurchase) return;

    purchaseMutation.mutate(
      {
        identifier: provider,
        iuc: smartcardNumber,
        plan,
        amount:selectedPlan!.amount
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
              "Unable to purchase cable subscription. Please try again.",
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

  return (
    <>
      <Screen contentStyle={styles.container}>
        <Text style={styles.title}>Cable TV</Text>
        <Text style={styles.description}>
          Renew your cable television subscription.
        </Text>

        <Text style={styles.label}>Provider</Text>

        <Controller
          control={control}
          name="provider"
          render={({ field: { value, onChange } }) => (
            <ServicePicker
              value={value}
              options={providers}
              placeholder="Select provider"
              onChange={(next) => {
                onChange(next);
                setVerifiedCustomer(null);
                setValue("planCode", "");
              }}
            />
          )}
        />

        <Text style={styles.label}>Smartcard / IUC number</Text>

        <Controller
          control={control}
          name="smartcardNumber"
          render={({ field: { value, onChange } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={(next) => {
                onChange(next);
                setVerifiedCustomer(null);
              }}
              keyboardType="numeric"
              placeholder="Enter smartcard number"
              placeholderTextColor={colors.muted}
            />
          )}
        />

        {errors.smartcardNumber && (
          <Text style={styles.error}>{errors.smartcardNumber.message}</Text>
        )}

        <TouchableOpacity
          style={styles.verifyButton}
          onPress={validateSmartcard}
          disabled={validateMutation.isPending}
        >
          {validateMutation.isPending ? (
            <ActivityIndicator color={colors.green} />
          ) : (
            <Text style={styles.verifyText}>Verify smartcard</Text>
          )}
        </TouchableOpacity>

        {verifiedCustomer && (
          <View style={styles.verified}>
            <Text style={styles.verifiedTitle}>Verified customer</Text>
            {verifiedCustomer != "Unknown" && (
              <Text style={styles.customerName}>{verifiedCustomer}</Text>
            )}
          </View>
        )}

        <Text style={styles.label}>Subscription package</Text>

        {packagesQuery.isFetching ? (
          <ActivityIndicator color={colors.green} />
        ) : packagesQuery.isError ? (
          <TouchableOpacity onPress={() => packagesQuery.refetch()}>
            <Text style={styles.error}>
              Unable to load packages. Tap to retry.
            </Text>
          </TouchableOpacity>
        ) : (
          <Controller
            control={control}
            name="planCode"
            render={({ field: { value, onChange } }) => (
              <ServicePicker
                value={value}
                options={packages.map((item) => ({
                  label: `${item.display} - ₦${item.amount.toLocaleString()}`,
                  value: item.plan_code,
                }))}
                placeholder="Select package"
                onChange={onChange}
              />
            )}
          />
        )}

        {errors.planCode && (
          <Text style={styles.error}>{errors.planCode.message}</Text>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSubmit(onSubmit)()}
          disabled={purchaseMutation.isPending || packagesQuery.isFetching}
        >
          {purchaseMutation.isPending ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </Screen>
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
                <Text style={styles.sheetTitle}>Confirm Cable TV Purchase</Text>

                <Text style={styles.sheetDescription}>
                  Please review your purchase details before continuing.
                </Text>

                <View style={styles.details}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Provider</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.provider.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Smart Card number</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.smartcardNumber}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Cable plan</Text>
                    <Text style={styles.detailValue}>
                      {selectedPlan?.display}
                    </Text>
                  </View>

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
                  Your cable subscription purchase has been submitted
                  successfully.
                </Text>

                <View style={styles.details}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Provider</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.provider}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Smart Card number</Text>
                    <Text style={styles.detailValue}>
                      {pendingPurchase?.smartcardNumber}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Plan</Text>
                    <Text style={styles.detailValue}>
                      {selectedPlan?.display}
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
    </>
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
