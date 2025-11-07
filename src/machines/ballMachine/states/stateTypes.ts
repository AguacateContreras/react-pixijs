import type {
  ActionFunction,
  EventObject,
  NonReducibleUnknown,
  ProvidedActor,
} from 'xstate';
import type { BallContext, BallEvent } from '../types.js';

export type BallStateNodeConfig = {
  on?: {
    [key: string]: {
      target?: string;
      actions?: string | string[];
    };
  };
};

export type BallActionFunction = ActionFunction<
  BallContext,
  BallEvent,
  BallEvent,
  NonReducibleUnknown,
  ProvidedActor,
  never,
  never,
  never,
  EventObject
>;
