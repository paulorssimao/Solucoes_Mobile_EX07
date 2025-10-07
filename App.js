import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Image, StyleSheet, StatusBar } from 'react-native';
import pilots from './pilots';

const StarRow = ({count}) => {
  const stars = '⭐'.repeat(Math.max(0, count || 0));
  return <Text style={styles.stars}>{stars}</Text>;
};

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.header}>Super Trunfo F1 — Pilotos</Text>
      <ScrollView contentContainerStyle={styles.scroll}>
        {pilots.map(pilot => (
          <View key={pilot.id} style={styles.card}>
            <Image source={{ uri: pilot.image }} style={styles.image} resizeMode="cover" />
            <View style={styles.cardContent}>
              <Text style={styles.name}>{pilot.name}</Text>
              <Text style={styles.team}>{pilot.team} • {pilot.country}</Text>
              <Text style={styles.description}>{pilot.description}</Text>
              <StarRow count={pilot.stars} />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    paddingVertical: 14,
    backgroundColor: '#06202a'
  },
  scroll: {
    padding: 12,
    alignItems: 'center'
  },
  card: {
    width: '94%',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    flexDirection: 'row'
  },
  image: {
    width: 120,
    height: 120
  },
  cardContent: {
    flex: 1,
    padding: 10,
    justifyContent: 'center'
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4
  },
  team: {
    fontSize: 12,
    color: '#555',
    marginBottom: 6
  },
  description: {
    fontSize: 13,
    color: '#333',
    marginBottom: 8
  },
  stars: {
    fontSize: 16
  }
});
