import React from "react";
import { View } from "react-native";

import TableFormationScreen from "./components/TableFormationScreen";
import AnimatedTable from "./components/AnimatedTable";

const Table = () => {
  return (
    <View style={{ flex: 1 }}>
      <TableFormationScreen />
      <AnimatedTable
        item={{ id: "1", tableNumber: "1", capacity: 4 }}
        onDelete={() => {}}
      />
    </View>
  );
};

export default Table;
export { TableFormationScreen };