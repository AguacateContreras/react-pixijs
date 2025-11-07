import type { BallStateNodeConfig } from './stateTypes.js';

export const draggingState: BallStateNodeConfig = {
  on: {
    DRAG_MOVE: {
      actions: 'updateDragPosition',
    },
    DRAG_END: {
      target: 'idle',
      actions: 'endDrag',
    },
  },
};
