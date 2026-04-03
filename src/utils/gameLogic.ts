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
    direction: [number, number] | null // ✅ Mevcut yön
  ) => {
    if (path.length >= 2) {
      possibleSums.push(currentSum);
    }
    if (path.length >= 4) return;

    const last = path[path.length - 1];

    for (const [dy, dx] of directions) {
      // ✅ Yön belirlendiyse sadece o yönde devam et
      if (direction && (dy !== direction[0] || dx !== direction[1])) continue;

      const nx = last.x + dx;
      const ny = last.y + dy;

      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
      if (matrix[ny][nx] === 0) continue;
      if (path.some(p => p.x === nx && p.y === ny)) continue;

      // ✅ İlk adımda yön belirlenir, sonraki adımlarda sabit kalır
      const nextDirection: [number, number] = direction ?? [dy, dx];
      dfs([...path, { x: nx, y: ny }], currentSum + matrix[ny][nx], nextDirection);
    }
  };

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (matrix[y][x] !== 0) {
        dfs([{ x, y }], matrix[y][x], null); // Başlangıçta yön yok
      }
    }
  }

  if (possibleSums.length === 0) return 10;
  return possibleSums[Math.floor(Math.random() * possibleSums.length)];
};