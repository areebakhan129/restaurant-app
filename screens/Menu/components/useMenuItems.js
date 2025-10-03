import { useState } from "react";
import { Alert } from "react-native";

export default function useMenuItems(initialItems = []) {
  const [menuItems, setMenuItems] = useState(initialItems);

  const addItem = ({ name, price, category }) => {
    if (!name || !price) {
      Alert.alert("Error", "Please enter valid item details");
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      name,
      price,
      category: category || "Uncategorized",
    };

    setMenuItems((prev) => [...prev, newItem]);
  };

  const deleteItem = (id) => {
    setMenuItems((prev) => prev.filter((i) => i.id !== id));
  };

  return { menuItems, addItem, deleteItem };
}
