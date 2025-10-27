import React from 'react';
import { Clock } from 'lucide-react';

interface RecordingTimerProps {
  recordingTime: number;
  isRecording: boolean;
  className?: string;
}

export const RecordingTimer: React.FC<RecordingTimerProps> = ({
  recordingTime,
  isRecording,
  className = "",
}) => {
  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Clock className={`h-4 w-4 ${isRecording ? 'text-red-500' : 'text-gray-500'}`} />
      <span 
        className={`font-mono text-lg font-semibold ${
          isRecording ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'
        }`}
      >
        {formatTime(recordingTime)}
      </span>
      {isRecording && (
        <div className="flex items-center gap-1 ml-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-sm text-red-500 font-medium">REC</span>
        </div>
      )}
    </div>
  );
};