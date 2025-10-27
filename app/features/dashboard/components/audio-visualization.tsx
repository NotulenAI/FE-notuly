import React, { useRef, useEffect } from 'react';

interface AudioVisualizationProps {
  audioLevels: number[];
  isRecording: boolean;
  className?: string;
}

export const AudioVisualization: React.FC<AudioVisualizationProps> = ({
  audioLevels,
  isRecording,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height);

    if (!isRecording || audioLevels.length === 0) {
      // Draw flat line when not recording
      ctx.strokeStyle = 'rgb(156, 163, 175)'; // gray-400
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, rect.height / 2);
      ctx.lineTo(rect.width, rect.height / 2);
      ctx.stroke();
      return;
    }

    // Draw waveform
    const barWidth = rect.width / audioLevels.length;
    const gradient = ctx.createLinearGradient(0, 0, 0, rect.height);
    gradient.addColorStop(0, 'rgb(34, 197, 94)'); // green-500
    gradient.addColorStop(0.5, 'rgb(59, 130, 246)'); // blue-500
    gradient.addColorStop(1, 'rgb(147, 51, 234)'); // purple-500

    ctx.fillStyle = gradient;

    audioLevels.forEach((level, index) => {
      const barHeight = Math.max(2, level * rect.height * 0.8);
      const x = index * barWidth;
      const y = (rect.height - barHeight) / 2;
      
      ctx.fillRect(x, y, Math.max(1, barWidth - 1), barHeight);
    });

  }, [audioLevels, isRecording]);

  return (
    <div className={`bg-gray-50 dark:bg-gray-800 rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Audio Visualization
        </span>
        <div className="flex items-center gap-2">
          <div 
            className={`w-2 h-2 rounded-full ${
              isRecording ? 'bg-red-500 animate-pulse' : 'bg-gray-400'
            }`} 
          />
          <span className="text-xs text-gray-500">
            {isRecording ? 'Recording' : 'Ready'}
          </span>
        </div>
      </div>
      
      <canvas 
        ref={canvasRef} 
        className="w-full h-24 bg-white dark:bg-gray-900 rounded border"
        style={{ width: '100%', height: '96px' }}
      />
    </div>
  );
};