import { useState, useRef, useCallback } from 'react';
import RecordRTC from 'recordrtc';

export type RecordingFormat = 'wav' | 'webm' | 'mp3';

export interface ModernRecordingState {
    isRecording: boolean;
    isPaused: boolean;
    recordingTime: number;
    audioBlob: Blob | null;
    audioUrl: string;
    error: string | null;
}

/**
 * Modern recording hook using RecordRTC
 * Supports multiple formats with easy conversion
 */
export const useModernRecording = (format: RecordingFormat = 'wav') => {
    const [isRecording, setIsRecording] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [audioUrl, setAudioUrl] = useState<string>("");
    const [error, setError] = useState<string | null>(null);

    const recorderRef = useRef<RecordRTC | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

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

            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true,
                }
            });

            streamRef.current = stream;

            // RecordRTC options based on format
            const options: any = {
                type: 'audio',
                mimeType: format === 'wav' ? 'audio/wav' : 
                         format === 'mp3' ? 'audio/mp3' : 'audio/webm',
                recorderType: format === 'wav' ? RecordRTC.StereoAudioRecorder : 
                             format === 'mp3' ? RecordRTC.StereoAudioRecorder : undefined,
                disableLogs: true,
                bufferSize: 4096,
                sampleRate: 44100,
                numberOfAudioChannels: 2,
            };

            // For WAV, we can set additional options
            if (format === 'wav') {
                options.desiredSampRate = 44100;
            }

            const recorder = new RecordRTC(stream, options);
            recorderRef.current = recorder;

            recorder.startRecording();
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
                } else {
                    errorMessage += err.message;
                }
            }
            
            setError(errorMessage);
            console.error("Recording error:", err);
        }
    }, [format, startTimer]);

    const pauseRecording = useCallback(() => {
        if (recorderRef.current && isRecording) {
            recorderRef.current.pauseRecording();
            stopTimer();
            setIsPaused(true);
        }
    }, [isRecording, stopTimer]);

    const resumeRecording = useCallback(() => {
        if (recorderRef.current && isPaused) {
            recorderRef.current.resumeRecording();
            startTimer();
            setIsPaused(false);
        }
    }, [isPaused, startTimer]);

    const stopRecording = useCallback(() => {
        if (recorderRef.current && isRecording) {
            recorderRef.current.stopRecording(() => {
                const blob = recorderRef.current!.getBlob();
                setAudioBlob(blob);
                setAudioUrl(URL.createObjectURL(blob));

                // Cleanup
                if (streamRef.current) {
                    streamRef.current.getTracks().forEach(track => track.stop());
                    streamRef.current = null;
                }
                
                recorderRef.current = null;
            });
        }
        
        setIsRecording(false);
        setIsPaused(false);
        stopTimer();
    }, [isRecording, stopTimer]);

    const resetRecording = useCallback(() => {
        if (audioUrl) {
            URL.revokeObjectURL(audioUrl);
        }
        setAudioBlob(null);
        setAudioUrl("");
        setRecordingTime(0);
        setError(null);
    }, [audioUrl]);

    const downloadAudio = useCallback((filename: string) => {
        if (audioUrl && audioBlob) {
            const link = document.createElement('a');
            link.href = audioUrl;
            link.download = `${filename}_${new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')}.${format}`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }, [audioUrl, audioBlob, format]);

    return {
        // State
        isRecording,
        isPaused,
        recordingTime,
        audioBlob,
        audioUrl,
        error,
        format,

        // Actions
        startRecording,
        pauseRecording,
        resumeRecording,
        stopRecording,
        resetRecording,
        downloadAudio,
    };
};