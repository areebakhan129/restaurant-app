import React from "react";
import { View } from "react-native";
import { BranchCard, BranchInfo, BranchButton } from "./components";
import BranchDetailScreen from "./components/BranchDetailScreen";
import BranchesScreen from "./components/BranchesScreen";
import BranchListScreen from "./components/BranchListScreen";

const Branches = () => {
  return (
    <View>
      <BranchCard
        branch={{ name: "Sample Branch", tables: 5, staff: 2 }}
        index={0}
        onPress={() => {}}
      />
      <BranchInfo
        branch={{ name: "Sample Branch", manager: "Ali", tables: 5 }}
        restaurantName="Kolachi"
      />
      <BranchButton label="Manage Tables" onPress={() => {}} />
    </View>
  );
};

export default Branches;
export { BranchesScreen, BranchListScreen, BranchDetailScreen };