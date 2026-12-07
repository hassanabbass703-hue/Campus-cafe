import { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import MenuCard from '../components/MenuCard';

const menu = [
  { id: '1', name: 'Samosa', price: 50 },
  { id: '2', name: 'Chicken Sandwich', price: 180, details: 'Grilled chicken with mayo' },
  { id: '3', name: 'Zinger Burger', price: 350, details: 'Crispy chicken with cheese' },
  { id: '4', name: 'Fries', price: 120 },
  { id: '5', name: 'Cold Drink', price: 100, details: '345 ml bottle' },
];

export default function Home() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAddItem = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Bites Cafe</Text>
      <Text style={styles.count}>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddItem(item.price)}
          />
        )}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Items: {count}</Text>
        <Text style={styles.summaryText}>Total: Rs. {total}</Text>
        <Button title="Clear Order" onPress={handleClear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50, backgroundColor: '#f2f2f2' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  count: { fontSize: 16, textAlign: 'center', marginVertical: 10 },
  empty: { fontSize: 18, textAlign: 'center', marginTop: 30, color: 'red' },
  summary: { paddingTop: 10, borderTopWidth: 1, borderColor: '#999' },
  summaryText: { fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
});