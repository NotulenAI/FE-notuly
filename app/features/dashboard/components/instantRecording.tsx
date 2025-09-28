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
  Video,
  Menu,
  Edit3
} from "lucide-react";
import { Button } from "~/components/ui/button";

interface LocationState {
  meetingName?: string;
  roomName?: string;
}

export function InstantRecording() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  // Ambil data dari location state
  const meetingName = state?.meetingName || "Meetings UI/UX";
  const roomName = state?.roomName || "Room A01";
  
  const [isRecording, setIsRecording] = useState(false); // Mulai false agar user bisa mulai manual
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0); // Mulai dari 0
  
  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setRecordingTime(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
  };

  const handlePauseResume = () => {
    if (isRecording) {
      setIsPaused(!isPaused);
    }
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    setRecordingTime(0);
    navigate('/dashboard/welcome');
  };

  // Calculate progress dots based on recording time
  const getProgressDots = () => {
    const totalDots = 8;
    const progressPerDot = 30; // setiap 30 detik = 1 dot
    const activeDots = Math.min(Math.floor(recordingTime / progressPerDot), totalDots);
    return activeDots;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6">
          {/* Meeting Info */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
              <Calendar className="w-4 h-4" />
              <span>Tue, Jul 7 2025</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
              <Globe className="w-4 h-4" />
              <span>Bahasa Indonesia</span>
            </div>
          </div>

          {/* Meeting Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
              <span className="font-medium text-gray-900 dark:text-white">{meetingName}</span>
              <Edit3 className="w-4 h-4 text-gray-400" />
            </div>
            
            <div className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
              <span className="text-gray-700 dark:text-gray-300">{roomName}</span>
              <Edit3 className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-lg">
            
            {/* Avatar Section */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative mb-6">
                {/* Main Avatar */}
                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-pink-200 bg-gradient-to-br from-blue-100 to-blue-200">
                  <img 
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23dbeafe'/%3E%3Cg transform='translate(80 80)'%3E%3Ccircle r='30' fill='%23fb7185'/%3E%3Cpath d='M-15,-10 Q-15,-20 0,-20 Q15,-20 15,-10 L15,10 Q15,20 0,20 Q-15,20 -15,10 Z' fill='%23ffffff'/%3E%3Ccircle cx='-8' cy='-5' r='2' fill='%23000'/%3E%3Ccircle cx='8' cy='-5' r='2' fill='%23000'/%3E%3Cpath d='M-5,5 Q0,10 5,5' stroke='%23000' stroke-width='1' fill='none'/%3E%3Cpath d='M-25,35 Q-20,25 -10,25 L-5,25 Q0,30 5,25 L10,25 Q20,25 25,35 L25,45 Q20,50 0,50 Q-20,50 -25,45 Z' fill='%23fb923c'/%3E%3Cpath d='M-10,25 Q-5,20 0,25 Q5,20 10,25 Q15,30 10,35 Q5,40 0,35 Q-5,40 -10,35 Q-15,30 -10,25' fill='%23ffffff'/%3E%3Crect x='-20' y='35' width='8' height='15' fill='%23fb923c'/%3E%3Crect x='12' y='35' width='8' height='15' fill='%23fb923c'/%3E%3C/g%3E%3C/svg%3E"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Recording Ring */}
                {isRecording && !isPaused && (
                  <div className="absolute inset-0 w-40 h-40 rounded-full border-4 border-pink-400 animate-pulse"></div>
                )}
              </div>

              {/* Recording Status */}
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-8">
                <div className={`w-2 h-2 rounded-full ${isRecording && !isPaused ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`}></div>
                <span>
                  {!isRecording ? 'Press the microphone to start recording' : 
                   isPaused ? 'Recording paused' : 
                   'For better accuracy, speak clearly near your mic'}
                </span>
              </div>
            </div>

            {/* Controls Section */}
            <div className="flex items-center justify-center gap-6">
              {/* Microphone Button - Start Recording */}
              {!isRecording ? (
                <Button 
                  onClick={handleStartRecording}
                  className="w-12 h-12 p-0 bg-blue-500 hover:bg-blue-600 rounded-full"
                >
                  <Mic className="w-6 h-6 text-white" />
                </Button>
              ) : (
                <Button variant="ghost" className="text-gray-600 dark:text-gray-400 p-2">
                  <Mic className="w-5 h-5" />
                  <ChevronDown className="w-3 h-3 ml-1" />
                </Button>
              )}
              
              {/* Progress Bar with Timer - Only show when recording */}
              {isRecording && (
                <div className="flex items-center gap-4 bg-blue-50 dark:bg-blue-900/20 px-4 py-3 rounded-full">
                  {/* Progress Dots */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-1 h-4 rounded-full transition-colors duration-200 ${
                          i < getProgressDots() ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {/* Timer */}
                  <span className="text-blue-600 dark:text-blue-400 font-mono font-bold text-sm min-w-[40px]">
                    {formatTime(recordingTime)}
                  </span>
                </div>
              )}

              {/* Pause/Resume Button - Only show when recording */}
              {isRecording && (
                <Button 
                  onClick={handlePauseResume}
                  variant="ghost" 
                  className="w-10 h-10 p-0 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full"
                >
                  {isPaused ? (
                    <Play className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  ) : (
                    <Pause className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  )}
                </Button>
              )}
              
              {/* Stop Button - Only show when recording */}
              {isRecording && (
                <Button
                  onClick={handleStopRecording}
                  className="w-10 h-10 p-0 bg-red-500 hover:bg-red-600 rounded-full"
                >
                  <Square className="w-4 h-4 text-white fill-white" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Default export untuk React Router
export default InstantRecording;