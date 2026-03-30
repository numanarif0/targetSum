import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useState, useEffect } from "react";
import OneBlock from "../components/OneBlock";
import { isAdjacent } from "../utils/gameLogic";

const GameScreen = () => {
  const startMatrix = Array.from({ length: 10 }, (_, rowIndex) => {
    if (rowIndex > 6) {
      return Array.from({ length: 8 }, () => Math.floor(Math.random() * 9) + 1);
    } else {
      return Array(8).fill(0);
    }
  });

  const [gameArea, setGameArea] = useState<number[][]>(startMatrix);

  const [activeBlock, setActiveBlock] = useState({
    x: Math.floor(Math.random() * 8), 
    y: 0,                             
    value: Math.floor(Math.random() * 9) + 1
  });

  const [targetSum, setTargetSum] = useState(Math.floor(Math.random() * 20) + 15);
  const [selectedBlocks, setSelectedBlocks] = useState<{x: number, y: number}[]>([]);
  
  const [score, setScore] = useState(0);

  const handleBlockPress = (x: number, y: number) => {
    setSelectedBlocks((prevSelected) => {
      const isAlreadySelected = prevSelected.some(block => block.x === x && block.y === y);
      
      if (isAlreadySelected) {
        return prevSelected.filter(block => !(block.x === x && block.y === y));
      } else {
        if (prevSelected.length >= 4) return prevSelected; 

        if (prevSelected.length > 0) {
          const lastBlock = prevSelected[prevSelected.length - 1];
          if (!isAdjacent(lastBlock.x, lastBlock.y, x, y)) {
            return prevSelected; 
          }
        }
        return [...prevSelected, { x, y }];
      }
    });
  };

  const handleCheck = () => {
    if (selectedBlocks.length < 2) {
      Alert.alert("Warning", "You must select at least 2 blocks!");
      return;
    }

    let currentSum = 0;
    selectedBlocks.forEach(block => {
      currentSum += gameArea[block.y][block.x];
    });

    if (currentSum === targetSum) {
      
      setGameArea(oldMatrix => {
        const newMatrix = oldMatrix.map(row => [...row]);
        
        selectedBlocks.forEach(block => {
          newMatrix[block.y][block.x] = 0; 
        });

        for (let x = 0; x < 8; x++) {
          for (let y = 8; y >= 0; y--) {
            
            if (newMatrix[y][x] !== 0) {
              
              let targetY = y;
              while (targetY + 1 <= 9 && newMatrix[targetY + 1][x] === 0) {
                targetY++;
              }
              
              if (targetY !== y) {
                newMatrix[targetY][x] = newMatrix[y][x]; 
                newMatrix[y][x] = 0;                     
              }
            }
          }
        }

        return newMatrix;
      });

      setScore(oldScore => oldScore + 10);

      setTargetSum(Math.floor(Math.random() * 20) + 15);

    } else {
      Alert.alert("Wrong!", `Sum is ${currentSum}, but target is ${targetSum}`);
    }

    setSelectedBlocks([]);
  };

  useEffect(() => {
    const gameLoop = setInterval(() => {
      setActiveBlock((oldState) => {
        const isHittingGround = oldState.y === 9;
        const isHittingBlock = !isHittingGround && gameArea[oldState.y + 1][oldState.x] !== 0;

        if (isHittingGround || isHittingBlock) {
          setGameArea((oldMatrix) => {
            const newMatrix = oldMatrix.map(row => [...row]); 
            newMatrix[oldState.y][oldState.x] = oldState.value;
            return newMatrix;
          });

          return {
            x: Math.floor(Math.random() * 8),
            y: 0,
            value: Math.floor(Math.random() * 9) + 1
          };
        }

        return { ...oldState, y: oldState.y + 1 };
      });
    }, 500); 

    return () => clearInterval(gameLoop);
  }, [gameArea]); 

  return (
    <View style={design.container}>
      
      <View style={design.header}>
        <Text style={design.scoreText}>Score: {score}</Text>
        <Text style={design.targetText}>Target: {targetSum}</Text>
      </View>
      
      <View>
        {gameArea.map((row, rowIndex) => (
          <View key={rowIndex} style={design.row}>
            {row.map((cell, columnIndex) => {
              const isActiveBlock = (activeBlock.x === columnIndex && activeBlock.y === rowIndex);
              const displayValue = isActiveBlock ? activeBlock.value : cell;
              const isSelected = selectedBlocks.some(b => b.x === columnIndex && b.y === rowIndex);

              return (
                <OneBlock 
                  key={columnIndex} 
                  value={displayValue} 
                  isSelected={isSelected} 
                  onPress={isActiveBlock ? undefined : () => handleBlockPress(columnIndex, rowIndex)}
                />
              );
            })}
          </View>
        ))}
      </View>

      <TouchableOpacity style={design.checkButton} onPress={handleCheck}>
        <Text style={design.checkButtonText}>CHECK SUM</Text>
      </TouchableOpacity>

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%', 
    marginBottom: 20,
  },
  scoreText: {
    color: '#00FF00',
    fontSize: 24,
    fontWeight: 'bold',
  },
  targetText: {
    color: '#FFD700', 
    fontSize: 24,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row', 
  },
  checkButton: {
    marginTop: 30,
    backgroundColor: '#3357FF', 
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  checkButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  }
});

export default GameScreen;