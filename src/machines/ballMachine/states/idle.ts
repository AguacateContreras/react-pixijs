import type { BallStateNodeConfig } from './stateTypes.js';

export const idleState: BallStateNodeConfig = {
  on: {
    DRAG_START: {
      target: 'dragging',
      actions: 'startDrag',
    },
    TICK: {
      actions: 'animate',
    },
    UPDATE_SPEED: {
      actions: 'updateSpeed',
    },
  },
};
