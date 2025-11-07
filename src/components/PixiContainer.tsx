import { useRef, useEffect } from 'react';
import { useMachine } from '@xstate/react';
import * as PIXI from 'pixi.js';
import { ballMachine } from '../machines/';

interface PixiContainerProps {
  speed: number;
}

const BALL_RADIUS = 30;
const INITIAL_X = 100;
const INITIAL_Y = 200;
const INITIAL_DIRECTION = 1;
const BALL_COLOR = 0xa78bfa;

const PixiContainer = ({ speed }: PixiContainerProps) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);
  const circleRef = useRef<PIXI.Graphics | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const [state, send] = useMachine(ballMachine, {
    input: {
      initialX: INITIAL_X,
      initialY: INITIAL_Y,
      initialDirection: INITIAL_DIRECTION,
      initialSpeed: speed,
    },
  });
  const sendRef = useRef(send);

  const setupResizeObserver = (
    container: HTMLElement,
    app: PIXI.Application
  ) => {
    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        app.renderer.resize(width, height);
      }
    });

    resizeObserver.observe(container);
    resizeObserverRef.current = resizeObserver;
  };

  const cleanupResizeObserver = () => {
    if (resizeObserverRef.current) {
      resizeObserverRef.current.disconnect();
      resizeObserverRef.current = null;
    }
  };

  useEffect(() => {
    sendRef.current = send;
  }, [send]);

  useEffect(() => {
    sendRef.current({ type: 'UPDATE_SPEED', speed });
  }, [speed]);

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;
    if (appRef.current) return;

    let mounted = true;

    const initPixi = async () => {
      const containerRect = container.getBoundingClientRect();
      const app = new PIXI.Application();
      await app.init({
        width: containerRect.width || 600,
        height: containerRect.height || 400,
        background: 0x1e0836,
        antialias: true,
        resizeTo: container,
      });

      if (!mounted) {
        app.destroy();
        return;
      }

      appRef.current = app;
      container.appendChild(app.canvas);

      setupResizeObserver(container, app);

      app.stage.eventMode = 'static';
      app.stage.hitArea = app.screen;

      const circle = new PIXI.Graphics();
      circle.circle(0, 0, BALL_RADIUS);
      circle.fill(BALL_COLOR);
      circle.x = INITIAL_X;
      circle.y = INITIAL_Y;
      circle.eventMode = 'static';
      circle.cursor = 'pointer';
      circleRef.current = circle;
      app.stage.addChild(circle);

      const onDragStart = (event: PIXI.FederatedPointerEvent) => {
        sendRef.current({
          type: 'DRAG_START',
          x: event.global.x,
          y: event.global.y,
        });
      };

      const onDragEnd = () => {
        sendRef.current({ type: 'DRAG_END' });
      };

      const onDragMove = (event: PIXI.FederatedPointerEvent) => {
        sendRef.current({
          type: 'DRAG_MOVE',
          x: event.global.x,
          y: event.global.y,
          canvasWidth: app.screen.width,
          canvasHeight: app.screen.height,
          radius: BALL_RADIUS,
        });
      };

      circle.on('pointerdown', onDragStart);
      app.stage.on('pointerup', onDragEnd);
      app.stage.on('pointerupoutside', onDragEnd);
      app.stage.on('pointermove', onDragMove);

      app.ticker.add(() => {
        sendRef.current({
          type: 'TICK',
          canvasWidth: app.screen.width,
          canvasHeight: app.screen.height,
          radius: BALL_RADIUS,
        });
      });
    };

    initPixi();

    return () => {
      mounted = false;
      cleanupResizeObserver();
      if (appRef.current) {
        appRef.current.destroy();
        appRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (circleRef.current) {
      circleRef.current.x = state.context.x;
      circleRef.current.y = state.context.y;
    }
  }, [state.context.x, state.context.y]);

  return <div ref={canvasRef} style={{ width: '100%', height: '400px' }} />;
};

export default PixiContainer;
