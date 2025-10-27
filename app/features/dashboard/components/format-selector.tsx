import React from 'react';
import { Button } from '~/components/ui/button';
import { RecordingFormat } from '../hooks/use-modern-recording';

interface FormatSelectorProps {
  selectedFormat: RecordingFormat;
  onFormatChange: (format: RecordingFormat) => void;
  disabled?: boolean;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({
  selectedFormat,
  onFormatChange,
  disabled = false
}) => {
  const formats: { value: RecordingFormat; label: string; description: string }[] = [
    { value: 'wav', label: 'WAV', description: 'High quality, larger file' },
    { value: 'webm', label: 'WebM', description: 'Good quality, smaller file' },
    { value: 'mp3', label: 'MP3', description: 'Compressed, smallest file' },
  ];

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Recording Format:
      </span>
      <div className="flex gap-2">
        {formats.map((format) => (
          <Button
            key={format.value}
            size="sm"
            variant={selectedFormat === format.value ? "default" : "outline"}
            onClick={() => onFormatChange(format.value)}
            disabled={disabled}
            className="flex flex-col h-auto p-3"
            title={format.description}
          >
            <span className="font-medium">{format.label}</span>
            <span className="text-xs opacity-70">{format.description}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};