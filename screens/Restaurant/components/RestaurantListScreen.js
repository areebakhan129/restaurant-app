import React from "react";
import { FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import RestaurantCard from "./RestaurantCard";

const restaurants = [
  { id: "1", name: "Kolachi", location: "Karachi", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24" },
  { id: "2", name: "Cafe Aylanto", location: "Lahore", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24" },
];

export default function RestaurantListScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <RestaurantCard
            restaurant={item}
            onPress={() => navigation.navigate("RestaurantDetail", { restaurantId: item.id })}
            onBranches={() =>
              navigation.navigate("BranchesScreen", {
                restaurantId: item.id,
                restaurantName: item.name,
              })
            }
            onMenu={() =>
              navigation.navigate("MenuManager", {
                restaurantId: item.id,
                restaurantName: item.name,
              })
            }
          />
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
});
