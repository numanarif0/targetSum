// Her sayının puan değeri (PDF tablosuna göre)
export const POINT_VALUES: Record<number, number> = {
  1: 1,
  2: 2,
  3: 3,
  4: 5,
  5: 7,
  6: 9,
  7: 12,
  8: 15,
  9: 20,
};

// Seçilen blokların toplam puanını hesaplar
export const calculateScore = (
  selectedBlocks: { x: number; y: number }[],
  matrix: number[][]
): number => {
  let totalPoints = 0;
  selectedBlocks.forEach(block => {
    const value = matrix[block.y][block.x];
    totalPoints += POINT_VALUES[value] || 0;
  });
  return totalPoints;
};

// Puana göre blok düşme süresini hesaplar (ms cinsinden)
export const getDropInterval = (totalScore: number): number => {
  if (totalScore >= 400) return 1000;
  if (totalScore >= 300) return 2000;
  if (totalScore >= 200) return 3000;
  if (totalScore >= 100) return 4000;
  return 5000;
};

export const isAdjacent = (x1: number, y1: number, x2: number, y2: number) => {
  const dx = Math.abs(x1 - x2);
  const dy = Math.abs(y1 - y2);
  
  return dx <= 1 && dy <= 1 && !(dx === 0 && dy === 0);
};
export const blockWay = (x0:number, y0: number, x1: number, y1: number, x2: number, y2: number) => {
  const dx1 =(x0 - x1);
  const dy1 =(y0 - y1);
  const dx2 = (x1 - x2);
  const dy2 = (y1 - y2);
  
  return dx1 * dy2 === dy1 * dx2;
};

export const getPossibleTargetSum = (matrix: number[][]): number => {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const possibleSums: number[] = [];


  const directions = [
    [0, 1], [0, -1], [1, 0], [-1, 0],
    [1, 1], [1, -1], [-1, 1], [-1, -1]
  ];

  const dfs = (
    path: { x: number, y: number }[],
    currentSum: number,
    direction: [number, number] | null 
  ) => {
    if (path.length >= 2) {
      possibleSums.push(currentSum);
    }
    if (path.length >= 4) return;

    const last = path[path.length - 1];

    for (const [dy, dx] of directions) {

      if (direction && (dy !== direction[0] || dx !== direction[1])) continue;

      const nx = last.x + dx;
      const ny = last.y + dy;

      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
      if (matrix[ny][nx] === 0) continue;
      if (path.some(p => p.x === nx && p.y === ny)) continue;

      const nextDirection: [number, number] = direction ?? [dy, dx];
      dfs([...path, { x: nx, y: ny }], currentSum + matrix[ny][nx], nextDirection);
    }
  };

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (matrix[y][x] !== 0) {
        dfs([{ x, y }], matrix[y][x], null);
      }
    }
  }

  if (possibleSums.length === 0) return 10;
  return possibleSums[Math.floor(Math.random() * possibleSums.length)];
};