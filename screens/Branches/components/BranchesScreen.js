import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import BranchCard from "./BranchCard";

const dummyBranches = [
  { id: "1", name: "Indoor - Kolachi", tables: 12, staff: 8 },
  { id: "2", name: "Outdoor - Kolachi", tables: 10, staff: 5 },
  { id: "3", name: "Rooftop - Kolachi", tables: 7, staff: 4 },
  { id: "4", name: "Indoor - BBQ Tonight", tables: 15, staff: 9 },
];

export default function BranchesScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>All Branches</Text>
        <FlatList
          data={dummyBranches}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <BranchCard
              branch={item}
              index={index}
              onPress={() => navigation.navigate("BranchDetail", { branch: item })}
            />
          )}
          contentContainerStyle={{ padding: 16 }}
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
    paddingTop: 20,
    paddingHorizontal: 10,
    marginTop: 60,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#333",
  },
});
