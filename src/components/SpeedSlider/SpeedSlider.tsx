import './SpeedSlider.css';

interface SpeedSliderProps {
  speed: number;
  onSpeedChange: (speed: number) => void;
}

const SpeedSlider = ({ speed, onSpeedChange }: SpeedSliderProps) => (
  <div className="mb-6">
    <div className="flex items-center justify-between mb-3">
      <label htmlFor="speed-slider" className="text-sm text-purple-300">
        Animation Speed
      </label>
      <span className="px-3 py-1 bg-purple-950/50 text-purple-300 rounded font-mono text-sm border border-purple-900/30">
        {speed.toFixed(1)}
      </span>
    </div>
    <input
      id="speed-slider"
      type="range"
      min={1}
      max={10}
      step={0.1}
      value={speed}
      onChange={e => onSpeedChange(Number(e.target.value))}
      className="custom-slider"
    />
    <div className="flex justify-between mt-2 text-xs text-purple-500">
      <span>Slow</span>
      <span>Fast</span>
    </div>
  </div>
);

export default SpeedSlider;
