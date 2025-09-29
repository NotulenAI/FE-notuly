import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  Mic,
  Square,
  Pause,
  Play,
  ChevronDown,
  Calendar,
  Globe,
  Edit3,
  AlertTriangle,
} from "lucide-react";
import { Button } from "~/components/ui/button";

interface LocationState {
  meetingName?: string;
  roomName?: string;
}

export default function InstantRecording() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  const meetingName = state?.meetingName || "Meetings UI/UX";
  const roomName = state?.roomName || "Room A01";

  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && !isPaused) {
      interval = setInterval(() => setRecordingTime((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
  };

  const handlePauseResume = () => {
    if (isRecording) setIsPaused(!isPaused);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    setRecordingTime(0);
    navigate("/dashboard");
  };

  const getProgressDots = () => {
    const totalDots = 8;
    const progressPerDot = 30;
    return Math.min(Math.floor(recordingTime / progressPerDot), totalDots);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      {/* Header Konten */}
      <div className="flex flex-wrap items-center gap-4 md:gap-6 text-gray-500 dark:text-gray-400 text-sm mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>Tue, Jul 7 2025</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <span>Bahasa Indonesia</span>
        </div>
      </div>

      {/* Konten Utama: Judul + Kartu Rekaman */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start">
        {/* Kolom kiri: Field Meeting & Room */}
        <div className="flex flex-col gap-4 w-full lg:w-64">
          <div className="flex items-center justify-between p-4 md:p-3 bg-white dark:bg-gray-800 rounded-lg shadow hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
            <span className="font-medium text-gray-900 dark:text-white">
              {meetingName}
            </span>
            <Edit3 className="w-5 h-5 md:w-4 md:h-4 text-gray-400" />
          </div>
          <div className="flex items-center justify-between p-4 md:p-3 bg-white dark:bg-gray-800 rounded-lg shadow hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
            <span className="text-gray-700 dark:text-gray-300">
              {roomName}
            </span>
            <Edit3 className="w-5 h-5 md:w-4 md:h-4 text-gray-400" />
          </div>
        </div>

        {/* Kolom kanan: Kartu Rekaman */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-4 md:p-8 shadow-md">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-solid !border-pink-400 bg-gradient-to-br from-blue-100 to-blue-200">
                <img
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23dbeafe'/%3E%3Cg transform='translate(80 80)'%3E%3Ccircle r='30' fill='%23fb7185'/%3E%3Cpath d='M-15,-10 Q-15,-20 0,-20 Q15,-20 15,-10 L15,10 Q15,20 0,20 Q-15,20 -15,10 Z' fill='%23ffffff'/%3E%3Ccircle cx='-8' cy='-5' r='2' fill='%23000'/%3E%3Ccircle cx='8' cy='-5' r='2' fill='%23000'/%3E%3Cpath d='M-5,5 Q0,10 5,5' stroke='%23000' stroke-width='1' fill='none'/%3E%3Cpath d='M-25,35 Q-20,25 -10,25 L-5,25 Q0,30 5,25 L10,25 Q20,25 25,35 L25,45 Q20,50 0,50 Q-20,50 -25,45 Z' fill='%23fb923c'/%3E%3Cpath d='M-10,25 Q-5,20 0,25 Q5,20 10,25 Q15,30 10,35 Q5,40 0,35 Q-5,40 -10,35 Q-15,30 -10,25' fill='%23ffffff'/%3E%3Crect x='-20' y='35' width='8' height='15' fill='%23fb923c'/%3E%3Crect x='12' y='35' width='8' height='15' fill='%23fb923c'/%3E%3C/g%3E%3C/svg%3E"
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Bagian kanan kartu */}
            <div className="flex-1 flex flex-col gap-4 w-full">
              {/* Instruksi */}
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-center md:text-left">
                {isRecording && !isPaused && (
                  <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />
                )}
                <span>
                  {isRecording && !isPaused
                    ? "For better accuracy, speak clearly near your mic"
                    : "Press the microphone to start recording"}
                </span>
              </div>

              {/* Kontrol Rekaman */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                {!isRecording ? (
                  <Button
                    onClick={handleStartRecording}
                    className="w-14 h-14 md:w-12 md:h-12 p-0 bg-blue-500 hover:bg-blue-600 rounded-full touch-manipulation"
                  >
                    <Mic className="w-7 h-7 md:w-6 md:h-6 text-white" />
                  </Button>
                ) : (
                  <>
                    {/* Mic + Dropdown */}
                    <Button variant="ghost" className="p-3 md:p-2 flex items-center touch-manipulation">
                      <Mic className="w-6 h-6 md:w-5 md:h-5" />
                      <ChevronDown className="w-4 h-4 md:w-3 md:h-3 ml-1" />
                    </Button>

                    {/* Progress Bar + Timer */}
                    <div className="flex-1 min-w-[200px] flex items-center justify-center gap-3 bg-blue-50 dark:bg-blue-900/20 px-4 py-3 md:py-2 rounded-full">
                      <div className="flex gap-1">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 md:w-1 h-5 md:h-4 rounded-full transition-colors ${
                              i < getProgressDots()
                                ? "bg-blue-500"
                                : "bg-gray-300 dark:bg-gray-600"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-blue-600 font-mono font-bold text-sm">
                        {formatTime(recordingTime)}
                      </span>
                    </div>

                    {/* Pause / Resume */}
                    <Button
                      onClick={handlePauseResume}
                      className="w-12 h-12 md:w-10 md:h-10 bg-gray-100 hover:bg-gray-200 rounded-full touch-manipulation"
                    >
                      {isPaused ? (
                        <Play className="w-5 h-5 md:w-4 md:h-4" />
                      ) : (
                        <Pause className="w-5 h-5 md:w-4 md:h-4" />
                      )}
                    </Button>

                    {/* Stop */}
                    <Button
                      onClick={handleStopRecording}
                      className="w-12 h-12 md:w-10 md:h-10 bg-red-500 hover:bg-red-600 rounded-full touch-manipulation"
                    >
                      <Square className="w-5 h-5 md:w-4 md:h-4 text-white" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
