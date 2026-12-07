import { View, Text, FlatList, StyleSheet } from 'react-native';

const menu = [
  { id: '1', name: 'Samosa', price: 50 },
  { id: '2', name: 'Chicken Sandwich', price: 180 },
  { id: '3', name: 'Zinger Burger', price: 350 },
  { id: '4', name: 'Fries', price: 120 },
  { id: '5', name: 'Cold Drink', price: 100 },
];

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Bites Cafe</Text>
      <Text style={styles.count}>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.name} - Rs. {item.price}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50, backgroundColor: '#f2f2f2' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  count: { fontSize: 16, textAlign: 'center', marginVertical: 10 },
  empty: { fontSize: 18, textAlign: 'center', marginTop: 30, color: 'red' },
  item: { fontSize: 18, paddingVertical: 8 },
});