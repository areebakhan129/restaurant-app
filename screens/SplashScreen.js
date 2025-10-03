import React, { useEffect } from "react";
import { Image, StyleSheet, Text } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("SignIn"); 
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={['#A18CD1', '#FBC2EB']}  
      style={styles.container}
    >
      <Image 
        source={require("../assets/i1.png")}
        style={styles.logo}
        resizeMode="contain"
      />   
      <BlurView intensity={90} tint="light" style={styles.glassBox}>
        <Text style={styles.title}>Restaurant Management System</Text>
      </BlurView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  glassBox: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    backgroundColor: "rgba(255,255,255,0.15)", 
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
});
