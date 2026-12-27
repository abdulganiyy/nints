
import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';

import {
  createOfferSchema,
  CreateOfferForm,
} from './offer.schema';

import { useCreateOffer } from './offer.hooks';
import z from 'zod';

const financingTypes = [
  { label: 'Murabaha', value: 'MURABAHA' },
  { label: 'Qard Hassan', value: 'QARD_HASAN' },
  { label: 'Other', value: 'OTHER' },
] as const;

export default function CreateOfferScreen() {
  const createOffer = useCreateOffer();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.input<typeof createOfferSchema>,any, CreateOfferForm>({
    resolver: zodResolver(createOfferSchema),
    defaultValues: {
      title: '',
      description: '',
      financingType: 'MURABAHA',
      amount: 1000,
      tenureDays: 30,
      profitAmount: 0,
      visibility: 'PRIVATE',
    },
  });

 const onSubmit = async (values: CreateOfferForm) => {
  try {
    console.log(values)
    const offer = await createOffer.mutateAsync(values);

    if (offer.visibility === 'PRIVATE') {
      router.replace({
        pathname: '/invite/[id]',
        params: { id: offer.id },
      });

      return;
    }

    // Public offer: no specific borrower invitation required.
    // router.replace({
    //   pathname: '/offers/[id]',
    //   params: { id: offer.id },
    // });
  } catch {
    Alert.alert(
      'Error',
      'Unable to create financing offer. Please try again.',
    );
  }
};

  const renderInput = (
    name: keyof CreateOfferForm,
    label: string,
    numeric = false,
    multiline = false,
  ) => (
    <View style={{ marginTop: 18 }}>
      <Text style={{ fontWeight: '600' }}>{label}</Text>

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <TextInput
            value={String(field.value ?? '')}
            onChangeText={(value) =>
              field.onChange(
                numeric ? (value === '' ? undefined : Number(value)) : value,
              )
            }
            keyboardType={numeric ? 'numeric' : 'default'}
            multiline={multiline}
            textAlignVertical={multiline ? 'top' : 'center'}
            style={{
              borderWidth: 1,
              borderColor: '#ddd',
              borderRadius: 10,
              padding: 14,
              marginTop: 8,
              minHeight: multiline ? 100 : 48,
            }}
          />
        )}
      />

      {errors[name] && (
        <Text style={{ color: 'red', marginTop: 5 }}>
          {errors[name]?.message}
        </Text>
      )}
    </View>
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: '800' }}>
        Create financing offer
      </Text>

      {renderInput('title', 'Offer title')}

      {renderInput(
        'description',
        'Description',
        false,
        true,
      )}

      <Text style={{ marginTop: 20, fontWeight: '600' }}>
        Financing type
      </Text>

      <Controller
        control={control}
        name="financingType"
        render={({ field }) => (
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            {financingTypes.map((item) => (
              <Pressable
                key={item.value}
                onPress={() => field.onChange(item.value)}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor:
                    field.value === item.value
                      ? '#009966'
                      : '#ddd',
                }}
              >
                <Text>{item.label}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />

      {renderInput('amount', 'Offer amount (NGN)', true)}

      {renderInput('minAmount', 'Minimum amount (optional)', true)}

      {renderInput('maxAmount', 'Maximum amount (optional)', true)}

      {renderInput('tenureDays', 'Tenure (days)', true)}

      {renderInput('profitAmount', 'Profit amount (NGN)', true)}

      <Text style={{ marginTop: 20, fontWeight: '600' }}>
        Offer visibility
      </Text>

      <Controller
        control={control}
        name="visibility"
        render={({ field }) => (
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            {(['PUBLIC', 'PRIVATE'] as const).map((value) => (
              <Pressable
                key={value}
                onPress={() => field.onChange(value)}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor:
                    field.value === value ? '#009966' : '#ddd',
                }}
              >
                <Text>{value}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />

      <Pressable
        disabled={createOffer.isPending}
        onPress={() => handleSubmit(onSubmit)()}
        style={{
          backgroundColor: '#009966',
          padding: 16,
          borderRadius: 10,
          marginTop: 30,
          marginBottom: 30,
        }}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>
          {createOffer.isPending ? 'Creating...' : 'Continue'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}
