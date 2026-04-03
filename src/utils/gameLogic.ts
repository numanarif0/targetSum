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
