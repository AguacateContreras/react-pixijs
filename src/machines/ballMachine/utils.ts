export const calculateDragOffset = (
  mouseX: number,
  mouseY: number,
  ballX: number,
  ballY: number
) => ({
  x: mouseX - ballX,
  y: mouseY - ballY,
});

export const calculateDragPosition = (
  mouseX: number,
  mouseY: number,
  offsetX: number,
  offsetY: number,
  canvasWidth: number,
  canvasHeight: number,
  radius: number
) => {
  let newX = mouseX - offsetX;
  let newY = mouseY - offsetY;

  newX = Math.max(radius, Math.min(canvasWidth - radius, newX));
  newY = Math.max(radius, Math.min(canvasHeight - radius, newY));

  return { x: newX, y: newY };
};

export const calculateAnimatedPosition = (
  currentX: number,
  currentDirection: number,
  speed: number,
  boundsWidth: number,
  radius: number
) => {
  let newX = currentX + speed * currentDirection;
  let newDirection = currentDirection;

  const rightBoundary = boundsWidth - radius;
  const leftBoundary = radius;

  if (newX > rightBoundary) {
    newX = rightBoundary;
    newDirection = -1;
  } else if (newX < leftBoundary) {
    newX = leftBoundary;
    newDirection = 1;
  }

  return { x: newX, direction: newDirection };
};
