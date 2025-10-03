import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRoute, useNavigation } from "@react-navigation/native";

import DashboardHeader from "./components/DashboardHeader";
import StatCard from "./components/StatCard";
import RestaurantCard from "./components/RestaurantCard";
import SalesRow from "./components/SalesRow";

export default function DashboardScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { role } = route.params || {};

  const stats = [
    { title: "Total Restaurants", value: 3 },
    { title: "Total Branches", value: 5 },
    { title: "Total Item Menu", value: 12, navigateTo: "MenuItemsScreen" },
    { title: "Total AR Images", value: 8 },
    { title: "Occupied Tables", value: 7 },
    { title: "Staff Mangement", value: 40, navigateTo: "StaffMangement" },
  ];

  const restaurants = [
    { id: "1", name: "Kolachi" },
    { id: "2", name: "BBQ Tonight" },
    { id: "3", name: "Salt Bae" },
  ];

  const sales = [
    { branch: "Kolachi Clifton", sales: "Rs 120,000" },
    { branch: "BBQ DHA", sales: "Rs 80,000" },
    { branch: "Salt Bae Gulshan", sales: "Rs 60,000" },
  ];

  const cardGradients = [
    ["#FF9A9E", "#FAD0C4"],
    ["#A18CD1", "#FBC2EB"],
    ["#84FAB0", "#8FD3F4"],
    ["#F6D365", "#FDA085"],
  ];

  const restaurantGradients = [
    ["#FFDEE9", "#B5FFFC"],
    ["#FA8BFF", "#2BD2FF"],
    ["#FBC2EB", "#A6C1EE"],
  ];

  const handleCardPress = (item) => {
    if (item.navigateTo) {
      navigation.navigate(item.navigateTo);
    } else if (item.title === "Total Restaurants") {
      navigation.navigate("Restaurants");
    } else if (item.title === "Total Branches") {
      navigation.navigate("BranchesScreen");
    }
  };

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 15 }}>
        <DashboardHeader role={role} onLogout={() => navigation.replace("SignIn")} />

        <View style={styles.stats}>
          {stats.map((item, i) => (
            <StatCard
              key={i}
              item={item}
              gradient={cardGradients[i % cardGradients.length]}
              onPress={() => handleCardPress(item)}
            />
          ))}
        </View>

        <Text style={styles.subHeader}>Restaurants</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {restaurants.map((r, i) => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              gradient={restaurantGradients[i % restaurantGradients.length]}
              onPress={() => navigation.navigate("Restaurants")}
            />
          ))}
        </ScrollView>

        <Text style={styles.subHeader}>Branch Sales</Text>
        {sales.map((s, i) => (
          <SalesRow key={i} branch={s.branch} sales={s.sales} />
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  stats: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  subHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 15,
    color: "#fff",
  },
});
