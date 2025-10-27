import { useState, useEffect, useCallback } from 'react';

export interface AudioDevice {
  deviceId: string;
  label: string;
  kind: 'audioinput' | 'audiooutput';
}

export const useAudioDevices = () => {
  const [audioDevices, setAudioDevices] = useState<AudioDevice[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('default');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAudioDevices = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Request permission first
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioInputs = devices
        .filter(device => device.kind === 'audioinput')
        .map(device => ({
          deviceId: device.deviceId,
          label: device.label || `Microphone ${device.deviceId.slice(0, 5)}`,
          kind: device.kind as 'audioinput'
        }));

      setAudioDevices(audioInputs);
      
      // Set default device if none selected
      if (audioInputs.length > 0 && selectedDeviceId === 'default') {
        setSelectedDeviceId(audioInputs[0].deviceId);
      }
    } catch (err) {
      console.error('Error getting audio devices:', err);
      setError('Could not access audio devices. Please check permissions.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedDeviceId]);

  const selectDevice = useCallback((deviceId: string) => {
    setSelectedDeviceId(deviceId);
  }, []);

  const getCurrentDevice = useCallback(() => {
    return audioDevices.find(device => device.deviceId === selectedDeviceId);
  }, [audioDevices, selectedDeviceId]);

  useEffect(() => {
    getAudioDevices();

    // Listen for device changes
    const handleDeviceChange = () => {
      getAudioDevices();
    };

    navigator.mediaDevices.addEventListener('devicechange', handleDeviceChange);
    return () => {
      navigator.mediaDevices.removeEventListener('devicechange', handleDeviceChange);
    };
  }, [getAudioDevices]);

  return {
    audioDevices,
    selectedDeviceId,
    currentDevice: getCurrentDevice(),
    selectDevice,
    refreshDevices: getAudioDevices,
    isLoading,
    error,
  };
};