import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";

const OneBlock = () => {
  return (
    <View style={design.block}> 
      <Text style={design.blockText}>7</Text>
    </View>
  )
}

const App = () => {
  const startMatrix = Array.from({ length: 10 }, () => Array(8).fill(0));
  const [gameArea, setGameArea] = useState<number[][]>(startMatrix);

  return (
    <View style={design.container}>
      <Text style={design.textType}>Stratejik Sayı Oyunu</Text>
      
      <View>
        {gameArea.map((row, rowIndex) => (
          <View key={rowIndex} style={design.row}>
            {row.map((cell, columnIndex) => (
              <OneBlock key={columnIndex} />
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
  block: {
    width: 40, 
    height: 40,              
    backgroundColor: 'blue',  
    justifyContent: 'center', 
    alignItems: 'center',     
    margin: 2,
  },
  blockText: {
    color: 'white',      
    fontSize: 20,            
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row', 
  },
});

export default App;