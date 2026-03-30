import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";

const colors: Record<number, string> = {
  0: 'transparent', // 0 bizim için "boşluk" demek, arka planı şeffaf olsun
  1: '#FF0000', // Kırmızı
  2: '#00FF00', // Yeşil
  3: '#0000FF', // Mavi
  4: '#FFFF00', // Sarı
  5: '#FF00FF', // Mor
  6: '#00FFFF', // Turkuaz
  7: '#FFA500', // Turuncu
  8: '#8B4513', // Kahverengi
  9: '#FF1493', // Pembe
};

interface BlockProps{

  value:number;

}

const OneBlock = (props:BlockProps) => {

  const blockColor = colors[props.value];

  return (
    <View style={[design.block,{backgroundColor:blockColor}]}> 
      <Text style={design.blockText}>
      {props.value===0 ?'' :props.value}



      </Text>
    </View>
  )
}

const App = () => {
  
  const startMatrix = Array.from({ length: 10 }, (_, rowIndex) => {
    
    if (rowIndex > 6) {
      return Array.from({ length: 8 }, () => Math.floor(Math.random() * 9) + 1);
    } 
    else {
      return Array(8).fill(0);
    }
    
  });

  const [gameArea, setGameArea] = useState<number[][]>(startMatrix);

  return (
    <View style={design.container}>
      <Text style={design.textType}>Stratejik Sayı Oyunu</Text>
      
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
  block: {
    width: 40, 
    height: 40,              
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