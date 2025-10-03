import React from "react";
import { View, Text, StyleSheet, ImageBackground, FlatList } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import BranchCard from "./BranchCard";

const restaurants = [
  {
    id: "1",
    name: "Kolachi",
    location: "Karachi",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
    branches: [
      { id: "1", name: "Sea View Branch", manager: "Ali", tables: 20, staff: 12 },
      { id: "2", name: "Clifton Branch", manager: "Sara", tables: 15, staff: 9 },
    ],
  },
  {
    id: "2",
    name: "Cafe Aylanto",
    location: "Lahore",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
    branches: [
      { id: "1", name: "Gulberg Branch", manager: "Ahmed", tables: 12, staff: 7 },
      { id: "2", name: "DHA Branch", manager: "Fatima", tables: 18, staff: 10 },
    ],
  },
];

export default function RestaurantDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { restaurantId } = route.params || {};

  const restaurant = restaurants.find((r) => r.id === restaurantId);

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>Restaurant not found</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <View style={styles.contentBox}>
        {/* Restaurant Card */}
        <ImageBackground
          source={{ uri: restaurant.image }}
          style={styles.imageCard}
          imageStyle={{ borderRadius: 16 }}
        >
          <View style={styles.overlay} />
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
          <Text style={styles.restaurantLocation}>{restaurant.location}</Text>
        </ImageBackground>

        {/* Branches */}
        <Text style={styles.sectionTitle}>Branches</Text>
        <FlatList
          data={restaurant.branches}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <BranchCard
              branch={item}
              index={index}
              onPress={() =>
                navigation.navigate("BranchDetail", {
                  branch: item,
                  restaurantName: restaurant.name,
                })
              }
            />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1, justifyContent: "center", alignItems: "center" },
  contentBox: {
    flex: 1,
    width: "92%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 16,
    marginTop: 60,
    elevation: 6,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#111" },
  imageCard: { width: "100%", height: 180, borderRadius: 16, marginBottom: 20, justifyContent: "flex-end", padding: 16 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.4)", borderRadius: 16 },
  restaurantName: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  restaurantLocation: { fontSize: 16, color: "#eee", marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#333", marginBottom: 12 },
});
