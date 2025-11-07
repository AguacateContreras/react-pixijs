# React + PixiJS + TypeScript + Vite

A React application integrated with PixiJS 8 for interactive graphics and animations.

## Process

I started by creating the basic project structure, installing Vite, Tailwind CSS, PixiJS, React, and TypeScript. I configured ESLint and Prettier to maintain code consistency, along with other relevant development tools including XState for state management.

Then I began working on the template foundation. For this, I relied on claude.ai to create the base component boilerplate to start drawing on the canvas, and I frequently consulted it for various components throughout development. The initial challenge was integrating PixiJS 8 with React's component lifecycle, ensuring proper cleanup and avoiding memory leaks.

First, I focused on creating a functional version of a bouncing ball. This involved implementing basic movement and collision detection so the ball would bounce off the canvas boundaries. The ball needed to maintain smooth animation through PixiJS's ticker system.

Then I shifted my attention to implementing drag and drop functionality. This required handling mouse events, converting screen coordinates to canvas coordinates, and managing the transition between bouncing movement and user-controlled positioning. Given my experience in game development, when we start mixing multiple states like idle, dragging, and bouncing, it's convenient to consider implementing a Finite State Machine (FSM). For this, I leveraged XState Machine, which provides a solid foundation for state machine implementation, so I began refactoring the functionalities into distinct states with clear transitions.

The state machine handles three main states: idle (ball animating and responding to interactions), dragging (user controlling ball position), and the transitions between them. This approach eliminated race conditions and made the interaction behavior predictable and debuggable.

Later, since I already had Tailwind CSS set up, I focused on styling the interface and organizing the code structure. I created reusable components like SpeedSlider for controlling ball velocity and implemented a responsive layout system. I also fixed several bugs related to window resizing, ensuring the canvas properly scales and maintains aspect ratio across different screen sizes.

## Architecture Documentation

### PixiContainer Component Structure

The PixiContainer component serves as the main integration point between React and PixiJS, managing the canvas lifecycle and state machine interactions.

![PixiContainer Component Structure](docs/PixiContainer.png)

```dot
digraph PixiContainer {
  rankdir=TB;
  node [shape=box, style="rounded,filled", fillcolor=lightblue];

  React [label="React Component\n(PixiContainer)", fillcolor=lightgreen];
  XState [label="XState Machine\n(ballMachine)", fillcolor=orange];
  PIXI [label="PixiJS Application\n(Canvas + Graphics)", fillcolor=lightcoral];
  DOM [label="DOM Container\n(HTMLDivElement)", fillcolor=lightyellow];

  React -> XState [label="useMachine\nsend events"];
  React -> PIXI [label="useEffect\nsetup/cleanup"];
  React -> DOM [label="useRef\ncanvas container"];

  XState -> React [label="state updates\ncontext changes"];
  PIXI -> XState [label="pointer events\nticker events"];
  PIXI -> DOM [label="canvas element\nappended to div"];

  subgraph cluster_lifecycle {
    label="Component Lifecycle";
    style=dashed;
    Init [label="Initialize PIXI\nCreate Graphics\nSetup Events"];
    Update [label="Update Position\nHandle Resize"];
    Cleanup [label="Destroy PIXI\nRemove Observers"];

    Init -> Update -> Cleanup;
  }
}
```

### State Machine (FSM) Architecture

The finite state machine manages ball interactions with clear state transitions and actions.

![State Machine (FSM) Architecture](docs/BallFSM.png)

```dot
digraph BallFSM {
  rankdir=LR;
  node [shape=circle, style="filled"];

  idle [label="idle", fillcolor=lightgreen];
  dragging [label="dragging", fillcolor=lightcoral];

  idle -> dragging [label="DRAG_START\n/ startDrag"];
  dragging -> idle [label="DRAG_END\n/ endDrag"];

  idle -> idle [label="TICK\n/ animate"];
  idle -> idle [label="UPDATE_SPEED\n/ updateSpeed"];
  dragging -> dragging [label="DRAG_MOVE\n/ updateDragPosition"];

  subgraph cluster_context {
    label="Context Data";
    style=dashed;
    context [shape=record, label="{ x, y | direction | speed | isDragging | dragOffset }"];
  }

  subgraph cluster_actions {
    label="Actions";
    style=dashed;
    actions [shape=record, label="{ startDrag | endDrag | animate | updateDragPosition | updateSpeed }"];
  }
}
```

## Getting Started

### Development Scripts

- `yarn dev` - Start development server with hot reload
- `yarn build` - Build for production (TypeScript compilation + Vite build)
- `yarn preview` - Preview production build locally

### Code Quality Scripts

- `yarn lint` - Check for linting errors
- `yarn lint:fix` - Automatically fix linting errors
- `yarn format` - Format code with Prettier
- `yarn format:check` - Check if code is formatted correctly

## Code Quality & Linting

This project uses ESLint and Prettier to maintain clean and consistent code.

### ESLint Rules

#### TypeScript

- Unused variables warn (prefix with `_` to ignore)
- No explicit `any` types (warning)
- Function return types are optional

#### Code Style

- Use `const` for non-reassigned variables (error)
- No `var` keyword (error)
- Prefer template literals over string concatenation (error)
- Prefer arrow functions (error)
- Use object shorthand notation (error)
- No duplicate imports (error)

#### React

- No need to import React in JSX files
- Self-closing components required when no children
- Boolean props without explicit `={true}`
- No unnecessary curly braces in JSX
- React Hooks exhaustive dependencies (warning)

#### Console & Debugging

- `console.log` warns, but `console.warn` and `console.error` are allowed
- Debugger statements warn

### Prettier Configuration

- Single quotes
- 2 spaces indentation
- Semicolons required
- Trailing commas (ES5)
- Arrow function parens: avoid when possible
- Line width: 80 characters

## Development

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
