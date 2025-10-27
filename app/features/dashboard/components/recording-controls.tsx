import React from 'react';
import { Play, Pause, Square, Download, RotateCcw } from 'lucide-react';
import { Button } from '~/components/ui/button';

interface RecordingControlsProps {
  isRecording: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onReset: () => void;
  onDownload: () => void;
  hasRecording: boolean;
  disabled?: boolean;
}

export const RecordingControls: React.FC<RecordingControlsProps> = ({
  isRecording,
  isPaused,
  onStart,
  onPause,
  onResume,
  onStop,
  onReset,
  onDownload,
  hasRecording,
  disabled = false,
}) => {
  return (
    <div className="flex items-center gap-2">
      {!isRecording ? (
        <Button
          onClick={onStart}
          disabled={disabled}
          className="bg-red-500 hover:bg-red-600 text-white"
        >
          <Play className="h-4 w-4 mr-2" />
          Start Recording
        </Button>
      ) : (
        <>
          {!isPaused ? (
            <Button
              onClick={onPause}
              variant="outline"
              disabled={disabled}
            >
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
          ) : (
            <Button
              onClick={onResume}
              className="bg-blue-500 hover:bg-blue-600 text-white"
              disabled={disabled}
            >
              <Play className="h-4 w-4 mr-2" />
              Resume
            </Button>
          )}
          
          <Button
            onClick={onStop}
            variant="destructive"
            disabled={disabled}
          >
            <Square className="h-4 w-4 mr-2" />
            Stop
          </Button>
        </>
      )}

      {hasRecording && !isRecording && (
        <>
          <Button
            onClick={onDownload}
            variant="outline"
            disabled={disabled}
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          
          <Button
            onClick={onReset}
            variant="outline"
            disabled={disabled}
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </>
      )}
    </div>
  );
};