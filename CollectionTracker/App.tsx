import { FlatList, StyleSheet, Text, View } from 'react-native';
import ItemRow from './src/components/ItemRow';
import { Item } from './src/types';

const items: Item[] = [
  { id: '1', parentID: 'c1', name: 'Pierwszy przedmiot', valueMinor: 12500, dateAcquired: '2026-10-18' },
  { id: '2', parentID: 'c1', name: 'Drugi przedmiot', valueMinor: 4999, dateAcquired: '2026-10-20' },
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Collection Tracker</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemRow item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff', padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16 },
});