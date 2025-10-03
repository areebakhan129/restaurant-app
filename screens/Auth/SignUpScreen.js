import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

export default function SignUpScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert("Fill all fields");
      return;
    }
    Alert.alert("Account created");
    navigation.navigate("SignIn");
    
  };

  return (
    <LinearGradient
      colors={["#A18CD1", "#FBC2EB"]}
      style={styles.gradient}
    >
      <BlurView intensity={90} tint="light" style={styles.glassCard}>
        <Text style={styles.title}>Sign Up</Text>

        {/* Email Field */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="rgba(255,255,255,0.8)"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password Field */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="rgba(255,255,255,0.8)"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Sign Up Button */}
        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Switch to Sign In */}
        <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
          <Text style={styles.link}>
            Already have an account? Sign In
          </Text>
        </TouchableOpacity>
      </BlurView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  glassCard: {
    width: "85%",
    padding: 25,
    borderRadius: 20,
    backgroundColor: "rgba(108, 74, 182, 0.35)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#fff",
    letterSpacing: 1,
  },
  input: {
    backgroundColor: "rgba(166, 51, 131, 0.25)",
    color: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  button: {
    backgroundColor: "rgba(166, 51, 131, 0.3)",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  link: {
    marginTop: 22,
    textAlign: "center",
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
  },
});
