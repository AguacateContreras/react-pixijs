import { setup } from 'xstate';
import type { BallContext, BallEvent, BallMachineInput } from './types.ts';
import { idleState } from './states/idle.js';
import { draggingState } from './states/dragging.js';
import {
  startDragAction,
  updateDragPositionAction,
  endDragAction,
  animateAction,
  updateSpeedAction,
} from './actions.js';

export const ballMachine = setup({
  types: {
    context: {} as BallContext,
    events: {} as BallEvent,
    input: {} as BallMachineInput,
  },
  actions: {
    startDrag: startDragAction as typeof startDragAction & {
      _out_TActor?: never;
    },
    updateDragPosition:
      updateDragPositionAction as typeof updateDragPositionAction & {
        _out_TActor?: never;
      },
    endDrag: endDragAction as typeof endDragAction & { _out_TActor?: never },
    animate: animateAction as typeof animateAction & { _out_TActor?: never },
    updateSpeed: updateSpeedAction as typeof updateSpeedAction & {
      _out_TActor?: never;
    },
  },
}).createMachine({
  id: 'ball',
  initial: 'idle',
  context: ({ input }) => ({
    x: input.initialX,
    y: input.initialY,
    direction: input.initialDirection,
    speed: input.initialSpeed,
    isDragging: false,
    dragOffset: { x: 0, y: 0 },
  }),
  states: {
    idle: idleState,
    dragging: draggingState,
  },
});
