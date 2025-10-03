import React from "react";
import { View } from "react-native";
import MenuItemsScreen from "./components/MenuItemsScreen";
import MenuManagerScreen from "./components/MenuManagerScreen";
import MenuItemCard from "./components/MenuItemCard";

const Menu = () => {
  return (
    <View style={{ flex: 1 }}>
    
      <MenuItemsScreen />
      <MenuManagerScreen />
      <MenuItemCard
        item={{ id: "sample", name: "Test Dish", price: "200", category: "Sample" }}
      />
    </View>
  );
};

export default Menu;
export { MenuItemsScreen, MenuManagerScreen };