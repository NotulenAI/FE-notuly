// import { useState, useRef, useCallback } from 'react';
// import { useAudioVisualization } from './use-audio-visualization';
// // import { AudioConverter, AUDIO_FORMATS } from '~/lib/audio-converter';
// // import { AudioUtils } from '~/lib/audio-utils';

// export interface RecordingState {
//     isRecording: boolean;
//     isPaused: boolean;
//     recordingTime: number;
//     audioBlob: Blob | null;
//     audioUrl: string;
// }

// export const useAudioRecording = (deviceId?: string) => {
//     const [isRecording, setIsRecording] = useState(false);
//     const [isPaused, setIsPaused] = useState(false);
//     const [recordingTime, setRecordingTime] = useState(0);
//     const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
//     const [audioUrl, setAudioUrl] = useState<string>("");
//     const [error, setError] = useState<string | null>(null);

//     const mediaRecorderRef = useRef<MediaRecorder | null>(null);
//     const streamRef = useRef<MediaStream | null>(null);
//     const timerRef = useRef<NodeJS.Timeout | null>(null);
//     const audioChunksRef = useRef<Blob[]>([]);

//     const { audioLevels, setupVisualization, startVisualization, stopVisualization, cleanup } = useAudioVisualization();

//     const startTimer = useCallback(() => {
//         timerRef.current = setInterval(() => {
//             setRecordingTime(prev => prev + 1);
//         }, 1000);
//     }, []);

//     const stopTimer = useCallback(() => {
//         if (timerRef.current) {
//             clearInterval(timerRef.current);
//             timerRef.current = null;
//         }
//     }, []);

//     const startRecording = useCallback(async () => {
//         try {
//             setError(null);

//             const constraints: MediaStreamConstraints = {
//                 audio: {
//                     echoCancellation: true,
//                     noiseSuppression: true,
//                     autoGainControl: true,
//                     ...(deviceId && deviceId !== 'default' ? { deviceId: { exact: deviceId } } : {})
//                 }
//             };

//             const stream = await navigator.mediaDevices.getUserMedia(constraints);

//             streamRef.current = stream;
//             audioChunksRef.current = [];

//             const bestFormat = AudioConverter.getBestRecordingFormat();
//             const recorder = new MediaRecorder(stream, {
//                 mimeType: bestFormat.mimeType
//             });

//             recorder.ondataavailable = (event) => {
//                 if (event.data.size > 0) {
//                     audioChunksRef.current.push(event.data);
//                 }
//             };

//             recorder.onstop = () => {
//                 const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType });
//                 setAudioBlob(blob);
//                 setAudioUrl(URL.createObjectURL(blob));

//                 // Cleanup stream
//                 if (streamRef.current) {
//                     streamRef.current.getTracks().forEach(track => track.stop());
//                     streamRef.current = null;
//                 }

//                 cleanup();
//                 stopTimer();
//             };

//             mediaRecorderRef.current = recorder;
//             recorder.start(100);

//             await setupVisualization(stream);
//             startVisualization();

//             setIsRecording(true);
//             setIsPaused(false);
//             setRecordingTime(0);
//             startTimer();

//         } catch (err) {
//             const errorMessage = err instanceof Error 
//                 ? AudioUtils.getErrorMessage(err)
//                 : "An unexpected error occurred while accessing the microphone.";
            
//             setError(errorMessage);
//             console.error("Recording error:", err);
//         }
//     }, [setupVisualization, startVisualization, cleanup, startTimer, stopTimer, deviceId]);

//     const pauseRecording = useCallback(() => {
//         if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
//             mediaRecorderRef.current.pause();
//             stopVisualization();
//             stopTimer();
//             setIsPaused(true);
//         }
//     }, [stopVisualization, stopTimer]);

//     const resumeRecording = useCallback(() => {
//         if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
//             mediaRecorderRef.current.resume();
//             startVisualization();
//             startTimer();
//             setIsPaused(false);
//         }
//     }, [startVisualization, startTimer]);

//     const stopRecording = useCallback(() => {
//         if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
//             mediaRecorderRef.current.stop();
//         }

//         setIsRecording(false);
//         setIsPaused(false);
//         stopVisualization();
//         stopTimer();
//     }, [stopVisualization, stopTimer]);

//     const resetRecording = useCallback(() => {
//         if (audioUrl) {
//             URL.revokeObjectURL(audioUrl);
//         }

//         setAudioBlob(null);
//         setAudioUrl("");
//         setRecordingTime(0);
//         setError(null);
//         audioChunksRef.current = [];
//     }, [audioUrl]);

//     const downloadAudio = useCallback(async (filename: string, format: keyof typeof AUDIO_FORMATS = 'webm') => {
//         if (audioBlob) {
//             try {
//                 await AudioConverter.downloadAudio(audioBlob, filename, format);
//             } catch (error) {
//                 console.error('Download failed:', error);
//                 throw error;
//             }
//         }
//     }, [audioBlob]);

//     return {
//         // State
//         isRecording,
//         isPaused,
//         recordingTime,
//         audioBlob,
//         audioUrl,
//         audioLevels,
//         error,

//         // Actions
//         startRecording,
//         pauseRecording,
//         resumeRecording,
//         stopRecording,
//         resetRecording,
//         downloadAudio,
//     };
// };