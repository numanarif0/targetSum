import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useState, useEffect } from "react";
import OneBlock from "../components/OneBlock";
import { blockWay, isAdjacent, getPossibleTargetSum } from "../utils/gameLogic";

const GameScreen = () => {
  const startMatrix = Array.from({ length: 10 }, (_, rowIndex) => {
    if (rowIndex > 6) {
      return Array.from({ length: 8 }, () => Math.floor(Math.random() * 9) + 1);
    } else {
      return Array(8).fill(0);
    }
  });

  const [gameArea, setGameArea] = useState<number[][]>(startMatrix);
  const [fallingBlocks, setFallingBlocks] = useState<{ x: number, y: number, value: number }[]>([
    {
      x: Math.floor(Math.random() * 8),
      y: 0,
      value: Math.floor(Math.random() * 9) + 1
    }
  ]);
  const [targetSum, setTargetSum] = useState(getPossibleTargetSum(startMatrix));
  const [selectedBlocks, setSelectedBlocks] = useState<{ x: number, y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);

  const handleBlockPress = (x: number, y: number) => {
    setSelectedBlocks((prevSelected) => {
      const isAlreadySelected = prevSelected.some(block => block.x === x && block.y === y);

      if (isAlreadySelected) {
        const index = prevSelected.findIndex(block => block.x === x && block.y === y);
        const isEndBlock = index === 0 || index === prevSelected.length - 1;
        if (!isEndBlock) return prevSelected;
        return prevSelected.filter(block => !(block.x === x && block.y === y));
      } else {
        if (prevSelected.length >= 4) return prevSelected;

        if (prevSelected.length > 0) {
          const hasAdjacent = prevSelected.some((block) => isAdjacent(block.x, block.y, x, y));
          if (!hasAdjacent) return prevSelected;

          if (prevSelected.length > 1) {
            const lastBlocks = prevSelected.slice(-2);
            if (!blockWay(lastBlocks[0].x, lastBlocks[0].y, lastBlocks[1].x, lastBlocks[1].y, x, y)) {
              return prevSelected;
            }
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
      const poppedCounts = [0, 0, 0, 0, 0, 0, 0, 0];

      setGameArea(oldMatrix => {
        const newMatrix = oldMatrix.map(row => [...row]);

        selectedBlocks.forEach(block => {
          newMatrix[block.y][block.x] = 0;
          poppedCounts[block.x]++;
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

        setTargetSum(getPossibleTargetSum(newMatrix));
        return newMatrix;
      });

      setFallingBlocks(oldFalling => {
        let addedBlocks = [...oldFalling];
        for (let x = 0; x < 8; x++) {
          const count = poppedCounts[x];
          for (let i = 1; i <= count; i++) {
            addedBlocks.push({
              x: x,
              y: -i,
              value: Math.floor(Math.random() * 9) + 1
            });
          }
        }
        return addedBlocks;
      });

      setScore(oldScore => oldScore + 10);

    } else {
      Alert.alert("Wrong!", `Sum is ${currentSum}, but target is ${targetSum}`);
    }

    setSelectedBlocks([]);
  };

  // Game loop
  useEffect(() => {
    if (isWaiting) return;

    const gameLoop = setInterval(() => {
      let matrixChanged = false;
      let newMatrix = gameArea.map(row => [...row]);
      let nextFallingBlocks: { x: number, y: number, value: number }[] = [];
      let isGameOver = false;

      fallingBlocks.forEach(block => {
        const isHittingGround = block.y === 9;
        const isHittingBlock = !isHittingGround && block.y >= 0 && newMatrix[block.y + 1][block.x] !== 0;

        if (isHittingGround || isHittingBlock) {
          if (block.y <= 0) {
            isGameOver = true;
          } else {
            newMatrix[block.y][block.x] = block.value;
            matrixChanged = true;
          }
        } else {
          nextFallingBlocks.push({ ...block, y: block.y + 1 });
        }
      });

      if (isGameOver) {
        clearInterval(gameLoop);
        Alert.alert("Game Over!", "The board is full.");
        return;
      }

      if (nextFallingBlocks.length === 0) {
        setIsWaiting(true);
      }

      if (matrixChanged) setGameArea(newMatrix);
      setFallingBlocks(nextFallingBlocks);

    }, 200);

    return () => clearInterval(gameLoop);
  }, [gameArea, fallingBlocks, isWaiting]);

  // 5 saniye bekleyip yeni blok spawn et
  useEffect(() => {
    if (!isWaiting) return;

    const spawnTimer = setTimeout(() => {
      setFallingBlocks([{
        x: Math.floor(Math.random() * 8),
        y: 0,
        value: Math.floor(Math.random() * 9) + 1
      }]);
      setIsWaiting(false);
    }, 5000);

    return () => clearTimeout(spawnTimer);
  }, [isWaiting]);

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
              const fallingBlockHere = fallingBlocks.find(b => b.x === columnIndex && b.y === rowIndex);
              const displayValue = fallingBlockHere ? fallingBlockHere.value : cell;
              const isSelected = selectedBlocks.some(b => b.x === columnIndex && b.y === rowIndex);

              return (
                <OneBlock
                  key={columnIndex}
                  value={displayValue}
                  isSelected={isSelected}
                  onPress={fallingBlockHere ? undefined : () => handleBlockPress(columnIndex, rowIndex)}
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