import React from 'react';
import { Mic, ChevronDown, RefreshCw } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { useAudioDevices } from '../hooks/use-audio-devices';

interface AudioDeviceSelectorProps {
  onDeviceSelect: (deviceId: string) => void;
  disabled?: boolean;
  selectedDeviceId?: string;
}

export const AudioDeviceSelector: React.FC<AudioDeviceSelectorProps> = ({
  onDeviceSelect,
  disabled = false,
  selectedDeviceId
}) => {
  const { 
    audioDevices, 
    currentDevice, 
    selectDevice, 
    refreshDevices, 
    isLoading, 
    error 
  } = useAudioDevices();

  const [isOpen, setIsOpen] = React.useState(false);

  const handleDeviceSelect = (deviceId: string) => {
    selectDevice(deviceId);
    onDeviceSelect(deviceId);
    setIsOpen(false);
  };

  React.useEffect(() => {
    if (selectedDeviceId) {
      selectDevice(selectedDeviceId);
    }
  }, [selectedDeviceId, selectDevice]);

  if (error) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 bg-red-50 dark:bg-red-900/20 rounded-full">
        <Mic className="w-4 h-4 text-red-500" />
        <span className="text-red-600 dark:text-red-400 text-sm">Permission needed</span>
      </div>
    );
  }

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        disabled={disabled || isLoading}
        className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30"
        variant="ghost"
      >
        <Mic className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        <span className="text-blue-600 dark:text-blue-400 text-sm font-medium max-w-24 truncate">
          {isLoading ? 'Loading...' : (currentDevice?.label || 'Default')}
        </span>
        <ChevronDown className={`w-3 h-3 text-blue-600 dark:text-blue-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Microphone
              </span>
              <Button
                onClick={refreshDevices}
                size="sm"
                variant="ghost"
                className="h-6 w-6 p-0"
              >
                <RefreshCw className="w-3 h-3" />
              </Button>
            </div>
            
            <div className="space-y-1">
              {audioDevices.map((device) => (
                <button
                  key={device.deviceId}
                  onClick={() => handleDeviceSelect(device.deviceId)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                    device.deviceId === currentDevice?.deviceId
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Mic className="w-3 h-3" />
                    <span className="truncate">{device.label}</span>
                  </div>
                </button>
              ))}
              
              {audioDevices.length === 0 && !isLoading && (
                <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                  No microphones found
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};