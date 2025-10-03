import React from "react";
import { View } from "react-native";

import RestaurantListScreen from "./components/RestaurantListScreen";
import RestaurantDetailScreen from "./components/RestaurantDetailScreen";
import RestaurantCard from "./components/RestaurantCard";
import BranchCard from "./components/BranchCard";

const Restaurant = () => {
  return (
    <View style={{ flex: 1 }}>
      {/* Main screens */}
      <RestaurantListScreen />
      <RestaurantDetailScreen />

      {/* Sample usage of components */}
      <RestaurantCard
        restaurant={{
          id: "sample",
          name: "Test Restaurant",
          location: "Sample City",
          image: "https://picsum.photos/300",
        }}
        onPress={() => {}}
        onBranches={() => {}}
        onMenu={() => {}}
      />

      <BranchCard
        branch={{ id: "1", name: "Sample Branch", manager: "Ali", tables: 10 }}
        onPress={() => {}}
      />
    </View>
  );
};

export default Restaurant;

// Export screens so they can be used in navigation
export { RestaurantListScreen, RestaurantDetailScreen };
