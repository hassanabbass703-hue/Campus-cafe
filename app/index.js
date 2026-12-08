
import React, { useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import MenuCard from '../components/MenuCard';

const menu = [
  {
    id: '1',
    name: 'Samosa',
    price: 50,
    details: 'Crispy and freshly prepared',
  },
  {
    id: '2',
    name: 'Chicken Sandwich',
    price: 180,
    details: 'Grilled chicken with mayo',
  },
  {
    id: '3',
    name: 'Zinger Burger',
    price: 350,
    details: 'Crispy chicken with cheese',
  },
  {
    id: '4',
    name: 'Fries',
    price: 120,
    details: 'Golden crispy potato fries',
  },
  {
    id: '5',
    name: 'Cold Drink',
    price: 100,
    details: '345 ml chilled bottle',
  },
];

export default function Home() {
  const [cart, setCart] = useState({});

  const handleAddItem = (id) => {
    setCart((previousCart) => ({
      ...previousCart,
      [id]: (previousCart[id] || 0) + 1,
    }));
  };

  const handleRemoveItem = (id) => {
    setCart((previousCart) => {
      const newCart = { ...previousCart };

      if (newCart[id] > 1) {
        newCart[id] -= 1;
      } else {
        delete newCart[id];
      }

      return newCart;
    });
  };

  const handleClear = () => {
    setCart({});
  };

  const totalItems = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  const totalPrice = menu.reduce(
    (sum, item) => sum + item.price * (cart[item.id] || 0),
    0
  );

  const renderMenuItem = ({ item }) => (
    <MenuCard
      name={item.name}
      price={item.price}
      details={item.details}
      quantity={cart[item.id] || 0}
      onAdd={() => handleAddItem(item.id)}
      onRemove={() => handleRemoveItem(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#145c3b" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Campus Bites</Text>
        <Text style={styles.subtitle}>Fresh Food, Happy Campus!</Text>
      </View>

      {/* Menu Heading */}
      <View style={styles.menuHeader}>
        <View>
          <Text style={styles.heading}>Our Menu</Text>
          <Text style={styles.menuCount}>
            {menu.length} delicious items available
          </Text>
        </View>
      </View>

      {/* Food Menu */}
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={renderMenuItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No items available</Text>
        }
      />

      {/* Order Summary */}
      <View style={styles.summary}>
        <View style={styles.summaryTop}>
          <View>
            <Text style={styles.summaryTitle}>Your Order</Text>
            <Text style={styles.itemCount}>
              {totalItems} items selected
            </Text>
          </View>

          <Text style={styles.total}>
            Rs. {totalPrice}
          </Text>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            disabled={totalItems === 0}
          >
            <Text style={styles.clearText}>Clear Order</Text>
          </TouchableOpacity>

          <View style={styles.orderButton}>
            <Text style={styles.orderText}>
              {totalItems === 0 ? 'Add Items' : `${totalItems} Items Added`}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7f5',
  },
  header: {
    backgroundColor: '#145c3b',
    paddingTop: 55,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    color: '#d5e9dc',
    fontSize: 14,
    marginTop: 5,
  },
  menuHeader: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 14,
  },
  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#202820',
  },
  menuCount: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 15,
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777',
  },
  summary: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    elevation: 10,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  itemCount: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#198754',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#eeeeee',
    alignItems: 'center',
  },
  clearText: {
    color: '#333',
    fontWeight: 'bold',
  },
  orderButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#145c3b',
    alignItems: 'center',
  },
  orderText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
