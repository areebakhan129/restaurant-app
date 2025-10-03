  import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

import AnimatedTable from "./AnimatedTable";

export default function TableFormationScreen() {
  const route = useRoute();
  const { branchName } = route.params || {};
  const [tableNumber, setTableNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [tables, setTables] = useState([]);

  const handleAddTable = () => {
    if (!tableNumber || !capacity) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (tables.some((t) => t.tableNumber === tableNumber)) {
      Alert.alert("Error", "Table number must be unique");
      return;
    }

    const newTable = {
      id: Date.now().toString(),
      tableNumber,
      capacity,
    };

    setTables([...tables, newTable]);
    setTableNumber("");
    setCapacity("");
  };

  const handleDeleteTable = (id) => {
    setTables(tables.filter((t) => t.id !== id));
  };

  return (
    <LinearGradient colors={["#A18CD1", "#FBC2EB"]} style={styles.gradient}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>
          Manage Tables - {branchName || "Branch"}
        </Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Table Number"
            placeholderTextColor="#888"
            value={tableNumber}
            onChangeText={setTableNumber}
            keyboardType="numeric"
          />

          <TextInput
            style={styles.input}
            placeholder="Capacity"
            placeholderTextColor="#888"
            value={capacity}
            onChangeText={setCapacity}
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.button} onPress={handleAddTable}>
            <Text style={styles.buttonText}>Add Table</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tables}
          keyExtractor={(item) => item.id}
          numColumns={3}
          renderItem={({ item }) => (
            <AnimatedTable item={item} onDelete={handleDeleteTable} />
          )}
          contentContainerStyle={{ marginTop: 20 }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No tables added yet</Text>
          }
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  contentBox: {
    flex: 1,
    width: "92%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    marginTop: 60,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  form: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#f7f7f7",
    color: "#333",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#A18CD1",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#888",
    textAlign: "center",
    marginTop: 20,
    fontSize: 15,
  },
});
