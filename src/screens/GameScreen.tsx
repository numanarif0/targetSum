import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useState, useEffect, useRef } from "react";
import OneBlock from "../components/OneBlock";
import { blockWay, isAdjacent, getPossibleTargetSum, calculateScore, getDropInterval } from "../utils/gameLogic";
import { saveScore } from "../utils/storage";

interface GameScreenProps {
  playerName: string;
  onGameOver?: (finalScore: number) => void;
  onGoHome?: () => void;
}

const createStartMatrix = (): number[][] =>
  Array.from({ length: 10 }, (_, rowIndex) =>
    rowIndex > 6
      ? Array.from({ length: 8 }, () => Math.floor(Math.random() * 9) + 1)
      : Array(8).fill(0)
  );

const GameScreen = ({ playerName, onGameOver, onGoHome }: GameScreenProps) => {
  const initialMatrix = useRef(createStartMatrix()).current;

  const [gameArea, setGameArea] = useState<number[][]>(initialMatrix);
  const [fallingBlocks, setFallingBlocks] = useState<{ x: number, y: number, value: number }[]>([
    {
      x: Math.floor(Math.random() * 8),
      y: 0,
      value: Math.floor(Math.random() * 9) + 1
    }
  ]);
  const [targetSum, setTargetSum] = useState(() => getPossibleTargetSum(initialMatrix));
  const [selectedBlocks, setSelectedBlocks] = useState<{ x: number, y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  // Score ref for use in timers (closure issue fix)
  const scoreRef = useRef(score);
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);



  const handleBlockPress = (x: number, y: number) => {
    if (isGameOver) return;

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



  // Ceza mekanizması: Tüm sütunlardan yukarıdan blok düşür
  const applyPenalty = () => {
    setFallingBlocks(prev => {
      const penaltyBlocks: { x: number, y: number, value: number }[] = [];
      for (let x = 0; x < 8; x++) {
        // Tepesi dolu ya da zaten en üstte düşen bloğu olan sütunlara ekleme;
        // aksi halde aynı hücreye iki blok binip biri görünmeden kaybolur.
        const topOccupied = gameArea[0][x] !== 0;
        const hasFallingAtTop = prev.some(b => b.x === x && b.y <= 0);
        if (topOccupied || hasFallingAtTop) continue;

        penaltyBlocks.push({
          x,
          y: 0,
          value: Math.floor(Math.random() * 9) + 1,
        });
      }
      return [...prev, ...penaltyBlocks];
    });
    setIsWaiting(false);
  };


  const handleCheck = () => {
    if (isGameOver) return;

    if (selectedBlocks.length < 2) {
      Alert.alert("Uyarı", "En az 2 blok seçmelisiniz!");
      return;
    }

    let currentSum = 0;
    selectedBlocks.forEach(block => {
      currentSum += gameArea[block.y][block.x];
    });

    if (currentSum === targetSum) {
      const earnedPoints = calculateScore(selectedBlocks, gameArea);

      const newMatrix = gameArea.map(row => [...row]);
      selectedBlocks.forEach(block => {
        newMatrix[block.y][block.x] = 0;
      });

      // Yerçekimi: blokları aşağı kaydır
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

      setGameArea(newMatrix);
      setTargetSum(getPossibleTargetSum(newMatrix));
      setScore(oldScore => oldScore + earnedPoints);

    } else {
      // Yanlış hamle
      const newWrongCount = wrongCount + 1;
      setWrongCount(newWrongCount);

      if (newWrongCount >= 3) {
        // CEZA: Tüm sütunlardan yukarıdan blok düşür
        applyPenalty();
        setWrongCount(0);
      }
    }

    setSelectedBlocks([]);
  };



  // Game loop - blok düşürme
  useEffect(() => {
    if (isWaiting || isGameOver) return;

    const gameLoop = setInterval(() => {
      let matrixChanged = false;
      let newMatrix = gameArea.map(row => [...row]);
      let nextFallingBlocks: { x: number, y: number, value: number }[] = [];
      let gameEnded = false;

      // En alttaki bloklardan başlayarak işle. Yerleşen bloklar anında newMatrix'e
      // yazıldığı için aynı sütunda üst üste düşen bloklar birbirine çarpıp doğru
      // sırayla yerleşir; böylece bloklar birbirinin içinden geçip kaybolmaz.
      const sortedBlocks = [...fallingBlocks].sort((a, b) => b.y - a.y);

      sortedBlocks.forEach(block => {
        const isHittingGround = block.y === 9;
        const isHittingBlock = !isHittingGround && block.y >= 0 && newMatrix[block.y + 1][block.x] !== 0;

        if (isHittingGround || isHittingBlock) {
          if (block.y <= 0) {
            gameEnded = true;
          } else {
            newMatrix[block.y][block.x] = block.value;
            matrixChanged = true;
          }
        } else {
          nextFallingBlocks.push({ ...block, y: block.y + 1 });
        }
      });

      if (gameEnded) {
        clearInterval(gameLoop);
        setIsGameOver(true);
        if (matrixChanged) setGameArea(newMatrix);
        setFallingBlocks(nextFallingBlocks);

        const finalScore = scoreRef.current;
        saveScore(playerName, finalScore).then(() => {
          onGameOver?.(finalScore);
        });
        return;
      }

      if (nextFallingBlocks.length === 0) {
        setIsWaiting(true);
      }

      if (matrixChanged) setGameArea(newMatrix);
      setFallingBlocks(nextFallingBlocks);

    }, 200);

    return () => clearInterval(gameLoop);
  }, [gameArea, fallingBlocks, isWaiting, isGameOver]);



  // Blok spawn timer
  useEffect(() => {
    if (!isWaiting || isGameOver) return;

    // Hızı ref'ten değil, o anki skordan hesaplayalım
    // ama bağımlılık dizisine score eklemiyoruz ki timer resetlenmesin
    const dropInterval = getDropInterval(scoreRef.current);

    const spawnTimer = setTimeout(() => {
      setFallingBlocks(prev => [...prev, {
        x: Math.floor(Math.random() * 8),
        y: 0,
        value: Math.floor(Math.random() * 9) + 1
      }]);
      setIsWaiting(false);
    }, dropInterval);

    return () => clearTimeout(spawnTimer);
  }, [isWaiting, isGameOver]);


  // Mevcut hız bilgisi
  const currentSpeed = getDropInterval(score) / 1000;

  return (
    <View style={design.container}>
      <View style={design.header}>
        <View style={design.headerLeft}>
          <Text style={design.scoreText}>Puan: {score}</Text>
          <Text style={design.speedText}>Hız: {currentSpeed}sn</Text>
        </View>
        <View style={design.headerRight}>
          <Text style={design.targetText}>Hedef: {targetSum}</Text>
          <Text style={design.wrongText}>Yanlış: {wrongCount}/3</Text>
        </View>
      </View>

      <View style={design.gameBoard}>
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

      {!isGameOver && (
        <TouchableOpacity style={design.checkButton} onPress={handleCheck}>
          <Text style={design.checkButtonText}>KONTROL ET</Text>
        </TouchableOpacity>
      )}


    </View>
  );
};



const design = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  headerLeft: {
    alignItems: 'flex-start',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  scoreText: {
    color: '#00FF00',
    fontSize: 22,
    fontWeight: 'bold',
  },
  speedText: {
    color: '#87CEEB',
    fontSize: 14,
    marginTop: 2,
  },
  targetText: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
  },
  wrongText: {
    color: '#FF6347',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  gameBoard: {
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: 8,
    padding: 2,
    backgroundColor: '#111122',
  },
  row: {
    flexDirection: 'row',
  },
  checkButton: {
    marginTop: 20,
    backgroundColor: '#3357FF',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  checkButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default GameScreen;