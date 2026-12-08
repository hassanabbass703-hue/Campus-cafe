
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function MenuCard({
  name,
  price,
  details = 'No details available',
  quantity = 0,
  onAdd,
  onRemove,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.details}>{details}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
      </View>

      <View style={styles.actions}>
        {quantity > 0 && (
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={onRemove}
            accessibilityLabel={`Remove one ${name}`}
          >
            <Text style={styles.buttonText}>−</Text>
          </TouchableOpacity>
        )}

        {quantity > 0 && (
          <Text style={styles.quantity}>{quantity}</Text>
        )}

        <TouchableOpacity
          style={styles.addButton}
          onPress={onAdd}
          accessibilityLabel={`Add ${name}`}
        >
          <Text style={styles.addText}>+ Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  info: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#202020',
  },
  details: {
    fontSize: 13,
    color: '#777',
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#198754',
    marginTop: 8,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  addButton: {
    backgroundColor: '#198754',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 9,
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  quantityButton: {
    backgroundColor: '#eeeeee',
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
});
