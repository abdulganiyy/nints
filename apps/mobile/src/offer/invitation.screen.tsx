import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';

import { useLocalSearchParams, router } from 'expo-router';

import {
  useInvitation,
  useAcceptInvitation,
  useDeclineInvitation,
} from './/offer.hooks';

export default function InvitationDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data, isLoading, isError } = useInvitation(id);

  const accept = useAcceptInvitation();
  const decline = useDeclineInvitation();

  if (isLoading) return <ActivityIndicator />;

  if (isError || !data) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Unable to load this invitation.</Text>
      </View>
    );
  }

  const offer = data.offer;


  const canRespond = data.status === 'PENDING';

  const handleAccept = () => {
    Alert.alert(
      'Accept financing offer?',
      'Please confirm that you have reviewed and agree to the offer terms.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: async () => {
            try {
              await accept.mutateAsync(id);

              Alert.alert(
                'Offer accepted',
                'Your offer has been accepted. Continue to the agreement and funding process.',
                [
                  {
                    text: 'Continue',
                    onPress: () => router.replace('/(tabs)/invitations'),
                  },
                ],
              );
            } catch {
              Alert.alert(
                'Unable to accept',
                'This invitation may have expired or already been processed.',
              );
            }
          },
        },
      ],
    );
  };

  const handleDecline = () => {
    Alert.alert(
      'Decline offer?',
      'Are you sure you want to decline this financing offer?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: async () => {
            try {
              await decline.mutateAsync(id);
              router.back();
            } catch {
              Alert.alert('Error', 'Unable to decline invitation.');
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20,paddingTop:40 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>
        Financing offer
      </Text>

      <Text style={{ fontSize: 30, fontWeight: '700', marginTop: 24 }}>
        ₦{offer.amount.toLocaleString()}
      </Text>

      <Text style={{ color: '#666', marginTop: 5 }}>
        Amount offered
      </Text>

      <View style={{ marginTop: 24, gap: 16 }}>
        <Detail label="Duration" value={`${offer.tenureDays} days`} />
        {/* <Detail label="Repayment frequency" value={offer.repaymentFrequency} /> */}
        {/* <Detail
          label="Number of instalments"
          value={String(offer.numberOfInstallments)}
        />
        <Detail
          label="Total payable"
          value={`₦${offer.totalPayable.toLocaleString()}`}
        />
        <Detail
          label="Fees"
          value={`₦${offer.fees.toLocaleString()}`}
        />
        <Detail label="Offer terms" value={offer.terms} /> */}
      </View>

      {canRespond ? (
        <View style={{ marginTop: 32, gap: 12 }}>
          <Pressable
            disabled={accept.isPending || decline.isPending}
            onPress={handleAccept}
            style={{
              backgroundColor: '#009966',
              padding: 16,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: 'white', textAlign: 'center' }}>
              {accept.isPending ? 'Processing...' : 'Accept offer'}
            </Text>
          </Pressable>

          <Pressable
            disabled={accept.isPending || decline.isPending}
            onPress={handleDecline}
            style={{
              borderWidth: 1,
              borderColor: '#dc2626',
              padding: 16,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#dc2626', textAlign: 'center' }}>
              {decline.isPending ? 'Processing...' : 'Decline offer'}
            </Text>
          </Pressable>
        </View>
      ) : (
        <Text style={{ marginTop: 24, color: '#666' }}>
          This invitation is no longer awaiting your response.
          Status: {data.status}
        </Text>
      )}
    </ScrollView>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View>
      <Text style={{ color: '#777', fontSize: 13 }}>
        {label}
      </Text>
      <Text style={{ fontSize: 16, marginTop: 4 }}>
        {value}
      </Text>
    </View>
  );
}