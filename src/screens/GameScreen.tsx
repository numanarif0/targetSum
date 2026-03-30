import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import OneBlock from "../components/OneBlock"; 

const GameScreen = () => {
  const startMatrix = Array.from({ length: 10 }, (_, rowIndex) => {
    if (rowIndex > 6) {
      return Array.from({ length: 8 }, () => Math.floor(Math.random() * 9) + 1);
    } else {
      return Array(8).fill(0);
    }
  });

  const [gameArea, setGameArea] = useState<number[][]>(startMatrix);

  return (
    <View style={design.container}>
      <Text style={design.textType}>Target Sum</Text>
      
      <View>
        {gameArea.map((row, rowIndex) => (
          <View key={rowIndex} style={design.row}>
            {row.map((cell, columnIndex) => ( 
              <OneBlock key={columnIndex} value={cell} />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

const design = StyleSheet.create({
  container: {
    flex: 1,                 
    justifyContent: 'center', 
    alignItems: 'center',     
    backgroundColor: 'black',
  },
  textType: {
    color: 'white',          
    fontSize: 24,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row', 
  },
});

export default GameScreen;