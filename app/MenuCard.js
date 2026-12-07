import { Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details = 'No details yet', onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, color: '#2e7d32', marginTop: 4 },
  details: { fontSize: 14, color: '#555', marginTop: 4 },
});