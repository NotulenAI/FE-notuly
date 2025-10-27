import { useState, useRef, useCallback } from 'react';

export interface AudioVisualizationData {
    levels: number[];
    isActive: boolean;
}

export const useAudioVisualization = () => {
    const [audioLevels, setAudioLevels] = useState<number[]>(new Array(20).fill(0));
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const dataArrayRef = useRef<Uint8Array | null>(null);
    const animationRef = useRef<number | null>(null);

    const setupVisualization = useCallback(async (stream: MediaStream) => {
        try {
            audioContextRef.current = new AudioContext();
            analyserRef.current = audioContextRef.current.createAnalyser();
            const source = audioContextRef.current.createMediaStreamSource(stream);

            analyserRef.current.fftSize = 256;
            const bufferLength = analyserRef.current.frequencyBinCount;
            dataArrayRef.current = new Uint8Array(bufferLength);

            source.connect(analyserRef.current);
        } catch (error) {
            console.error("Error setting up audio visualization:", error);
        }
    }, []);

    const startVisualization = useCallback(() => {
        const updateVisualization = () => {
            if (analyserRef.current && dataArrayRef.current) {
                analyserRef.current.getByteFrequencyData(dataArrayRef.current as Uint8Array);

                const newLevels = [];
                const step = Math.floor(dataArrayRef.current.length / 20);

                for (let i = 0; i < 20; i++) {
                    const index = i * step;
                    const value = dataArrayRef.current[index] || 0;
                    newLevels.push(Math.min(value / 255, 1));
                }

                setAudioLevels(newLevels);
            }

            animationRef.current = requestAnimationFrame(updateVisualization);
        };

        updateVisualization();
    }, []);

    const stopVisualization = useCallback(() => {
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
            animationRef.current = null;
        }
        setAudioLevels(new Array(20).fill(0));
    }, []);

    const cleanup = useCallback(() => {
        stopVisualization();
        if (audioContextRef.current) {
            audioContextRef.current.close();
            audioContextRef.current = null;
        }
    }, [stopVisualization]);

    return {
        audioLevels,
        setupVisualization,
        startVisualization,
        stopVisualization,
        cleanup
    };
};