import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import { SignInScreen, SignUpScreen } from "./screens/Auth";
import Dashboard from "./screens/Dashboard";

import { RestaurantListScreen, RestaurantDetailScreen } from "./screens/Restaurant";

import { BranchesScreen, BranchListScreen, BranchDetailScreen } from "./screens/Branches";
import { TableFormationScreen } from "./screens/Table";
import { MenuItemsScreen, MenuManagerScreen } from "./screens/Menu";
import SplashScreen from "./screens/SplashScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: true }}>
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard} />

        {/* Restaurant module */}
        <Stack.Screen name="Restaurants" component={RestaurantListScreen} />
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />

        {/* Branches module */}
        <Stack.Screen name="BranchesScreen" component={BranchesScreen} />
        <Stack.Screen name="BranchList" component={BranchListScreen} />
        <Stack.Screen name="BranchDetail" component={BranchDetailScreen} />

        {/* Tables & Menu */}
        <Stack.Screen name="TableFormation" component={TableFormationScreen} />
        <Stack.Screen name="MenuItemsScreen" component={MenuItemsScreen} />
        <Stack.Screen name="MenuManager" component={MenuManagerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
