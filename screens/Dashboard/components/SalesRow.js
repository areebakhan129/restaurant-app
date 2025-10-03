import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const SalesRow = ({ branch, sales }) => (
  <LinearGradient colors={["#A1C4FD", "#FBC2EB"]} style={styles.salesCard}>


    <View style={styles.row}>
      <Text style={styles.branch}>{branch}</Text>
      <Text style={styles.sales}>{sales}</Text>
    </View>
  </LinearGradient>
);

const styles = StyleSheet.create({
  salesCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  branch: { fontSize: 15, fontWeight: "600", color: "#fff" },
  sales: { fontSize: 15, fontWeight: "bold", color: "#fff" },
});

export default SalesRow;
