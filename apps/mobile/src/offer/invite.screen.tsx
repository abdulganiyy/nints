import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { useInviteBorrower } from './offer.hooks';

export default function InviteBorrowerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [identifier, setIdentifier] = useState('');

  const invite = useInviteBorrower(id);

  const handleInvite = async () => {
    const value = identifier.trim();

    if (!value) {
      Alert.alert('Required', 'Enter the borrower email or phone.');
      return;
    }

    const isEmail = value.includes('@');

    try {
      await invite.mutateAsync(
        isEmail
          ? { borrowerEmail: value }
          : { borrowerPhone: value },
      );

      Alert.alert(
        'Invitation sent',
        'The borrower has been invited to review your offer.',
        [
          {
            text: 'Continue',
            onPress: () => router.replace('/(tabs)'),
          },
        ],
      );
    } catch(error) {
      console.log(error)
      Alert.alert(
        'Invitation failed',
        'Unable to send invitation. Please check the details and try again.',
      );
    }
  };

  return (
    <View style={{ padding: 20, paddingTop:30 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>
        Invite borrower
      </Text>

      <Text style={{ marginTop: 10, color: '#666' }}>
        Enter the email address or phone number associated
        with the borrower's NintPay account.
      </Text>

      <TextInput
        value={identifier}
        onChangeText={setIdentifier}
        placeholder="Email address or phone number"
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 14,
          borderRadius: 8,
          marginTop: 24,
        }}
      />

      <Pressable
        disabled={invite.isPending}
        onPress={handleInvite}
        style={{
          backgroundColor: '#009966',
          padding: 16,
          borderRadius: 8,
          marginTop: 20,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {invite.isPending ? 'Sending...' : 'Send invitation'}
        </Text>
      </Pressable>
    </View>
  );
}