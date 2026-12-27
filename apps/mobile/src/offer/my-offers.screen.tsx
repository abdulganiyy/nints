import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

import { useMyOffers } from './offer.hooks';
import { Offer } from './offer.types';

export default function MyOffersScreen() {
  const { data, isLoading, isError, refetch } = useMyOffers();

  const renderOffer = ({ item }: { item: Offer }) => (
    <Pressable
      onPress={() =>
        router.push(`/(tabs)/offer/${item.id}`)
      }
      style={{
        padding: 16,
        borderWidth: 1,
        borderColor: '#098787',
        borderRadius: 12,
        marginBottom: 12,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: '700' }}>
        ₦{item.amount.toLocaleString()}
      </Text>

      <Text style={{ color: '#666', marginTop: 5 }}>
        {item.tenureDays} days 
      </Text>

      <Text style={{ marginTop: 8 }}>
        Status: {item.status.replaceAll('_', ' ')}
      </Text>
    </Pressable>
  );

  if (isLoading) return <ActivityIndicator />;

  if (isError) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Unable to load your offers.</Text>
        <Pressable onPress={() => refetch()}>
          <Text style={{ color: '#009966', marginTop: 12 }}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20, paddingTop:30 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>
        My offers
      </Text>

      <FlatList
        data={data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={renderOffer}
        contentContainerStyle={{ paddingTop: 20 }}
        ListEmptyComponent={
          <Text style={{ color: '#666' }}>
            You have not created any offers yet.
          </Text>
        }
      />

      <Pressable
        onPress={() => router.push('/create-offer')}
        style={{
          backgroundColor: '#009966',
          padding: 16,
          borderRadius: 8,
          marginTop: 12,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          Create new offer
        </Text>
      </Pressable>
    </View>
  );
}