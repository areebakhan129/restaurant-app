import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";

const DashboardHeader = ({ role, onLogout }) => (
  <BlurView intensity={90} tint="light" style={styles.glassHeader}>
    <View>
      <Text style={styles.welcomeText}>Welcome Back </Text>
      <Text style={styles.roleText}>{role || "Staff"}</Text>
    </View>
    <TouchableOpacity onPress={onLogout}>
      <LinearGradient colors={["#FF5F6D", "#FFC371"]} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </LinearGradient>
    </TouchableOpacity>
  </BlurView>
);

const styles = StyleSheet.create({
  glassHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    borderRadius: 18,
    marginBottom: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    overflow: "hidden",
  },
  welcomeText: { fontSize: 18, color: "#ffff", fontWeight: "600" },
  roleText: { fontSize: 22, fontWeight: "bold", color: "#fff", marginTop: 4 },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  logoutText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});

export default DashboardHeader;
