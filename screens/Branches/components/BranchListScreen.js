import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import BranchCard from "./BranchCard";

const dummyBranches = [
  { id: "1", name: "Indoor Seating", tables: 10, staff: 5 },
  { id: "2", name: "Outdoor Seating", tables: 8, staff: 4 },
  { id: "3", name: "Rooftop", tables: 6, staff: 3 },
];

export default function BranchListScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { restaurantId, restaurantName } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{restaurantName || "All"} - Branches</Text>
      <FlatList
        data={dummyBranches}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <BranchCard
            branch={item}
            index={index}
            onPress={() =>
              navigation.navigate("TableFormation", {
                branchId: item.id,
                branchName: item.name,
                restaurantId: restaurantId || "default",
              })
            }
          />
        )}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    margin: 16,
    textAlign: "center",
  },
});
