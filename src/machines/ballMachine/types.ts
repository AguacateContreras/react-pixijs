export interface BallContext {
  x: number;
  y: number;
  direction: number;
  speed: number;
  isDragging: boolean;
  dragOffset: { x: number; y: number };
}

export type BallEvent =
  | { type: 'DRAG_START'; x: number; y: number }
  | {
      type: 'DRAG_MOVE';
      x: number;
      y: number;
      canvasWidth: number;
      canvasHeight: number;
      radius: number;
    }
  | { type: 'DRAG_END' }
  | {
      type: 'TICK';
      canvasWidth: number;
      canvasHeight: number;
      radius: number;
    }
  | { type: 'UPDATE_SPEED'; speed: number };

export interface BallMachineInput {
  initialX: number;
  initialY: number;
  initialDirection: number;
  initialSpeed: number;
}
