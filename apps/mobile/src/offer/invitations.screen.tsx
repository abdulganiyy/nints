import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

import { useMyInvitations } from './offer.hooks';

export default function InvitationsScreen() {
  const { data, isLoading, isError, refetch } =
    useMyInvitations();

  if (isLoading) return <ActivityIndicator />;

  if (isError) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Unable to load invitations.</Text>
        <Pressable onPress={() => refetch()}>
          <Text style={{ color: '#009966', marginTop: 12 }}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20,paddingTop:40 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>
        Financing invitations
      </Text>

      <FlatList
        data={data ?? []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 20 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push(
                `/invitation/${item.id}`,
              )
            }
            style={{
              borderWidth: 1,
              borderColor: '#096868',
              padding: 16,
              borderRadius: 12,
              marginBottom: 12,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '700' }}>
              ₦{item.offer.amount.toLocaleString()}
            </Text>

            <Text style={{ marginTop: 5, color: '#666' }}>
              {item.offer.tenureDays} days
            </Text>

            <Text style={{ marginTop: 8 }}>
              Status: {item.status}
            </Text>

            <Text style={{ color: '#009966', marginTop: 10 }}>
              View offer →
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={{ color: '#666' }}>
            You have no financing invitations.
          </Text>
        }
      />
    </View>
  );
}