import { useState } from 'react';
import MainLayout from './layouts/MainLayout';
import PixiContainer from './components/PixiContainer';
import SpeedSlider from './components/SpeedSlider';
import './App.css';

function App() {
  const [speed, setSpeed] = useState(2);

  return (
    <MainLayout>
      <h1 className="text-4xl font-semibold text-white mb-2">
        PixiJS Interactive Demo
      </h1>
      <p className="text-purple-400">Drag the circle or adjust the speed</p>
      <SpeedSlider speed={speed} onSpeedChange={setSpeed} />
      <div className="flex justify-center">
        <div className="w-full max-w-4xl rounded-lg overflow-hidden border border-purple-900/30">
          <PixiContainer speed={speed} />
        </div>
      </div>
      <p className="text-center mt-8 text-purple-300">
        Built with React, PixiJS & TypeScript
      </p>
    </MainLayout>
  );
}

export default App;
