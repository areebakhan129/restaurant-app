import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import BranchInfo from "./BranchInfo";
import BranchButton from "./BranchButton";

export default function BranchDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { branch, restaurantName } = route.params || {};

  if (!branch) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>Branch not found</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <View style={styles.contentBox}>
        <BranchInfo branch={branch} restaurantName={restaurantName} />
        <BranchButton
          label="Manage Tables"
          onPress={() =>
            navigation.navigate("TableFormation", {
              branchId: branch.id,
              branchName: branch.name,
              restaurantName,
            })
          }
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
    padding: 20,
    marginTop: 60,
    elevation: 6,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#111" },
});
