export const isAdjacent = (x1: number, y1: number, x2: number, y2: number) => {
  const dx = Math.abs(x1 - x2);
  const dy = Math.abs(y1 - y2);
  
  return dx <= 1 && dy <= 1 && !(dx === 0 && dy === 0);
};