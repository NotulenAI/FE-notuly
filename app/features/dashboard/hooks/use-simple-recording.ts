import { useState, useRef, useCallback } from 'react';
import { useAudioVisualization } from './use-audio-visualization';

export interface SimpleRecordingState {
    isRecording: boolean;
    isPaused: boolean;
    recordingTime: number;
    audioBlob: Blob | null;
    audioUrl: string;
    error: string | null;
}

/**
 * Simple recording hook with built-in browser support
 * No complex conversion, just basic WebM/WAV recording
 */
export const useSimpleRecording = (deviceId?: string) => {
    const [isRecording, setIsRecording] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [audioUrl, setAudioUrl] = useState<string>("");
    const [error, setError] = useState<string | null>(null);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const { audioLevels, setupVisualization, startVisualization, stopVisualization, cleanup } = useAudioVisualization();

    const startTimer = useCallback(() => {
        timerRef.current = setInterval(() => {
            setRecordingTime(prev => prev + 1);
        }, 1000);
    }, []);

    const stopTimer = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const startRecording = useCallback(async () => {
        try {
            setError(null);

            // Simple audio constraints
            const constraints: MediaStreamConstraints = {
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true,
                    ...(deviceId && deviceId !== 'default' ? { deviceId: { exact: deviceId } } : {})
                }
            };

            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            streamRef.current = stream;
            audioChunksRef.current = [];

            // Use the best supported format
            let mimeType = 'audio/webm';
            if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
                mimeType = 'audio/webm;codecs=opus';
            } else if (MediaRecorder.isTypeSupported('audio/wav')) {
                mimeType = 'audio/wav';
            }

            const recorder = new MediaRecorder(stream, { mimeType });

            recorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            recorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: mimeType });
                setAudioBlob(blob);
                setAudioUrl(URL.createObjectURL(blob));

                // Cleanup
                if (streamRef.current) {
                    streamRef.current.getTracks().forEach(track => track.stop());
                    streamRef.current = null;
                }
                cleanup();
                stopTimer();
            };

            mediaRecorderRef.current = recorder;
            recorder.start(100);

            // Setup visualization
            await setupVisualization(stream);
            startVisualization();

            setIsRecording(true);
            setIsPaused(false);
            setRecordingTime(0);
            startTimer();

        } catch (err) {
            let errorMessage = "Failed to start recording. ";
            
            if (err instanceof Error) {
                if (err.message.includes('Permission denied') || err.message.includes('NotAllowedError')) {
                    errorMessage = "Microphone access denied. Please allow microphone access and try again.";
                } else if (err.message.includes('NotFoundError')) {
                    errorMessage = "No microphone found. Please connect a microphone and try again.";
                } else if (err.message.includes('NotSupportedError')) {
                    errorMessage = "Your browser doesn't support audio recording. Please use Chrome, Firefox, or Edge.";
                } else {
                    errorMessage += err.message;
                }
            }
            
            setError(errorMessage);
            console.error("Recording error:", err);
        }
    }, [setupVisualization, startVisualization, cleanup, startTimer, stopTimer, deviceId]);

    const pauseRecording = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.pause();
            stopVisualization();
            stopTimer();
            setIsPaused(true);
        }
    }, [stopVisualization, stopTimer]);

    const resumeRecording = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
            mediaRecorderRef.current.resume();
            startVisualization();
            startTimer();
            setIsPaused(false);
        }
    }, [startVisualization, startTimer]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
        }
        setIsRecording(false);
        setIsPaused(false);
        stopVisualization();
        stopTimer();
    }, [stopVisualization, stopTimer]);

    const resetRecording = useCallback(() => {
        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
        }
        setAudioBlob(null);
        setAudioUrl("");
        setRecordingTime(0);
        setError(null);
        audioChunksRef.current = [];
    }, [audioUrl]);

    const downloadAudio = useCallback((filename: string) => {
        if (audioUrl && audioBlob) {
            const link = document.createElement('a');
            link.href = audioUrl;
            link.download = `${filename}_${new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')}.webm`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }, [audioUrl, audioBlob]);

    return {
        // State
        isRecording,
        isPaused,
        recordingTime,
        audioBlob,
        audioUrl,
        audioLevels,
        error,

        // Actions
        startRecording,
        pauseRecording,
        resumeRecording,
        stopRecording,
        resetRecording,
        downloadAudio,
    };
};