import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const RestaurantCard = ({ restaurant, gradient, onPress }) => (
  <LinearGradient colors={gradient} style={styles.restaurantCard}>
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.restaurant}>{restaurant.name}</Text>
    </TouchableOpacity>
  </LinearGradient>
);

const styles = StyleSheet.create({
  restaurantCard: { padding: 20, borderRadius: 15, marginRight: 12 },
  restaurant: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default RestaurantCard;
