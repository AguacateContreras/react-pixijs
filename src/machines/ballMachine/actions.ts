import { assign } from 'xstate';
import type { BallActionFunction } from './states/stateTypes.js';
import {
  calculateDragOffset,
  calculateDragPosition,
  calculateAnimatedPosition,
} from './utils.js';

export const startDragAction: BallActionFunction = assign(
  ({ context, event }) => {
    if (event.type !== 'DRAG_START') return {};
    const offset = calculateDragOffset(event.x, event.y, context.x, context.y);
    return {
      isDragging: true,
      dragOffset: offset,
    };
  }
);

export const updateDragPositionAction: BallActionFunction = assign(
  ({ context, event }) => {
    if (event.type !== 'DRAG_MOVE') return {};
    const position = calculateDragPosition(
      event.x,
      event.y,
      context.dragOffset.x,
      context.dragOffset.y,
      event.canvasWidth,
      event.canvasHeight,
      event.radius
    );
    return {
      x: position.x,
      y: position.y,
    };
  }
);

export const endDragAction: BallActionFunction = assign({
  isDragging: false,
});

export const animateAction: BallActionFunction = assign(
  ({ context, event }) => {
    if (event.type !== 'TICK') return {};
    const { x, direction } = calculateAnimatedPosition(
      context.x,
      context.direction,
      context.speed,
      event.canvasWidth,
      event.radius
    );
    return { x, direction };
  }
);

export const updateSpeedAction: BallActionFunction = assign(({ event }) => {
  if (event.type !== 'UPDATE_SPEED') return {};
  return {
    speed: event.speed,
  };
});
