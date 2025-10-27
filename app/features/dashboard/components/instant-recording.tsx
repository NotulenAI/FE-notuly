import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  Mic,
  Square,
  Pause,
  Play,
  Calendar,
  Globe,
  Edit3,
  AlertTriangle,
  Save,
  Check,
  X,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { useSimpleRecording } from "../hooks/use-simple-recording";
import { AudioDeviceSelector } from "./audio-device-selector";
import { AudioPlayer } from "./audio-player";

interface LocationState {
  meetingName?: string;
  roomName?: string;
}

export default function InstantRecording() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  // Audio recording hook
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('default');
  const {
    isRecording,
    isPaused,
    recordingTime,
    audioBlob,
    audioUrl,
    audioLevels,
    error,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    resetRecording,
    downloadAudio,
  } = useSimpleRecording(selectedDeviceId);
  
  // Editing states
  const [meetingName, setMeetingName] = useState(state?.meetingName || "Meetings UI/UX");
  const [roomName, setRoomName] = useState(state?.roomName || "Room A01");
  const [isEditingMeeting, setIsEditingMeeting] = useState(false);
  const [isEditingRoom, setIsEditingRoom] = useState(false);
  const [tempMeetingName, setTempMeetingName] = useState(meetingName);
  const [tempRoomName, setTempRoomName] = useState(roomName);

  // Refs for input handling
  const meetingInputRef = useRef<HTMLInputElement>(null);
  const roomInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus input when editing starts
    if (isEditingMeeting && meetingInputRef.current) {
      meetingInputRef.current.focus();
      meetingInputRef.current.select();
    }
    if (isEditingRoom && roomInputRef.current) {
      roomInputRef.current.focus();
      roomInputRef.current.select();
    }
  }, [isEditingMeeting, isEditingRoom]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleDownloadAudio = () => {
    const filename = `${meetingName}_${roomName}`;
    downloadAudio(filename);
  };

  const handleDeviceSelect = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
  };

  const saveRecording = () => {
    // Here you would typically send the audio to your backend
    console.log("Saving recording:", {
      meetingName,
      roomName,
      duration: recordingTime,
      audioBlob,
      timestamp: new Date().toISOString()
    });
    
    // For now, just navigate back
    navigate("/dashboard", {
      state: {
        message: `Recording "${meetingName}" saved successfully!`,
        duration: formatTime(recordingTime)
      }
    });
  };

  const handleMeetingSave = () => {
    setMeetingName(tempMeetingName);
    setIsEditingMeeting(false);
  };

  const handleMeetingCancel = () => {
    setTempMeetingName(meetingName);
    setIsEditingMeeting(false);
  };

  const handleRoomSave = () => {
    setRoomName(tempRoomName);
    setIsEditingRoom(false);
  };

  const handleRoomCancel = () => {
    setTempRoomName(roomName);
    setIsEditingRoom(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent, type: 'meeting' | 'room') => {
    if (e.key === 'Enter') {
      if (type === 'meeting') {
        handleMeetingSave();
      } else {
        handleRoomSave();
      }
    } else if (e.key === 'Escape') {
      if (type === 'meeting') {
        handleMeetingCancel();
      } else {
        handleRoomCancel();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header Konten */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>Bahasa Indonesia</span>
          </div>
        </div>
        
        {/* Recording actions */}
        {audioBlob && (
          <div className="flex items-center gap-2">
            <Button onClick={() => handleDownloadAudio('webm')} variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download WebM
            </Button>
            <Button onClick={() => handleDownloadAudio('mp3')} variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download MP3
            </Button>
            <Button onClick={saveRecording} size="sm" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4" />
              Save Recording
            </Button>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* Konten Utama: Judul + Kartu Rekaman */}
      <div className="flex gap-8 items-start">
        {/* Kolom kiri: Field Meeting & Room */}
        <div className="flex flex-col gap-4 w-80">
          {/* Meeting Name Input */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            {isEditingMeeting ? (
              <div className="p-3 flex items-center gap-2">
                <Input
                  ref={meetingInputRef}
                  value={tempMeetingName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTempMeetingName(e.target.value)}
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyPress(e, 'meeting')}
                  className="flex-1 border-0 focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter meeting name"
                />
                <Button onClick={handleMeetingSave} size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                  <Check className="w-4 h-4" />
                </Button>
                <Button onClick={handleMeetingCancel} size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div 
                className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                onClick={() => setIsEditingMeeting(true)}
              >
                <span className="font-medium text-gray-900 dark:text-white">
                  {meetingName}
                </span>
                <Edit3 className="w-4 h-4 text-gray-400" />
              </div>
            )}
          </div>

          {/* Room Name Input */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            {isEditingRoom ? (
              <div className="p-3 flex items-center gap-2">
                <Input
                  ref={roomInputRef}
                  value={tempRoomName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTempRoomName(e.target.value)}
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyPress(e, 'room')}
                  className="flex-1 border-0 focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter room name"
                />
                <Button onClick={handleRoomSave} size="sm" variant="ghost" className="text-green-600 hover:text-green-700">
                  <Check className="w-4 h-4" />
                </Button>
                <Button onClick={handleRoomCancel} size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div 
                className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                onClick={() => setIsEditingRoom(true)}
              >
                <span className="text-gray-700 dark:text-gray-300">
                  {roomName}
                </span>
                <Edit3 className="w-4 h-4 text-gray-400" />
              </div>
            )}
          </div>

          {/* Recording Info */}
          {isRecording && (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Recording Info</h3>
              <div className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                <div>Duration: {formatTime(recordingTime)}</div>
                <div>Status: {isPaused ? "Paused" : "Recording"}</div>
                <div>Quality: High (48kHz)</div>
              </div>
            </div>
          )}

          {/* Audio Preview */}
          {audioUrl && (
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h3 className="font-medium text-green-900 dark:text-green-100 mb-2">Recording Complete</h3>
              <audio controls className="w-full mb-2">
                <source src={audioUrl} type="audio/webm" />
                Your browser does not support the audio element.
              </audio>
              <div className="text-sm text-green-700 dark:text-green-300">
                Duration: {formatTime(recordingTime)}
              </div>
            </div>
          )}
        </div>

        {/* Kolom kanan: Kartu Rekaman */}
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md">
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className={`w-28 h-28 rounded-full overflow-hidden border-2 border-solid transition-colors ${
                isRecording && !isPaused ? '!border-red-400 animate-pulse' : '!border-pink-400'
              } bg-gradient-to-br from-blue-100 to-blue-200`}>
                <img
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' fill='%23dbeafe'/%3E%3Cg transform='translate(80 80)'%3E%3Ccircle r='30' fill='%23fb7185'/%3E%3Cpath d='M-15,-10 Q-15,-20 0,-20 Q15,-20 15,-10 L15,10 Q15,20 0,20 Q-15,20 -15,10 Z' fill='%23ffffff'/%3E%3Ccircle cx='-8' cy='-5' r='2' fill='%23000'/%3E%3Ccircle cx='8' cy='-5' r='2' fill='%23000'/%3E%3Cpath d='M-5,5 Q0,10 5,5' stroke='%23000' stroke-width='1' fill='none'/%3E%3Cpath d='M-25,35 Q-20,25 -10,25 L-5,25 Q0,30 5,25 L10,25 Q20,25 25,35 L25,45 Q20,50 0,50 Q-20,50 -25,45 Z' fill='%23fb923c'/%3E%3Cpath d='M-10,25 Q-5,20 0,25 Q5,20 10,25 Q15,30 10,35 Q5,40 0,35 Q-5,40 -10,35 Q-15,30 -10,25' fill='%23ffffff'/%3E%3Crect x='-20' y='35' width='8' height='15' fill='%23fb923c'/%3E%3Crect x='12' y='35' width='8' height='15' fill='%23fb923c'/%3E%3C/g%3E%3C/svg%3E"
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              {isRecording && !isPaused && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                </div>
              )}
            </div>

            {/* Bagian kanan kartu */}
            <div className="flex-1 flex flex-col gap-4">
              {/* Instruksi */}
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                {isRecording && !isPaused && (
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                )}
                <span>
                  {isRecording && !isPaused
                    ? "For better accuracy, speak clearly near your mic"
                    : audioBlob
                    ? "Recording completed! You can download or save the recording."
                    : "Press the microphone to start recording"}
                </span>
              </div>

              {/* Audio Visualization */}
              {(isRecording || audioBlob) && (
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <div className="flex items-end justify-center gap-1 h-16">
                    {audioLevels.map((level, index) => (
                      <div
                        key={index}
                        className={`w-2 bg-gradient-to-t rounded-full transition-all duration-75 ${
                          isRecording && !isPaused
                            ? 'from-blue-400 to-blue-600'
                            : 'from-gray-300 to-gray-400'
                        }`}
                        style={{
                          height: `${Math.max(4, level * 64)}px`,
                        }}
                      />
                    ))}
                  </div>
                  {isRecording && (
                    <div className="text-center mt-2 text-sm text-gray-600 dark:text-gray-400">
                      {isPaused ? "Recording paused" : "Recording in progress..."}
                    </div>
                  )}
                </div>
              )}

              {/* Kontrol Rekaman */}
              <div className="flex items-center gap-4">
                {!isRecording ? (
                  <>
                    {/* Audio Device Selector */}
                    <AudioDeviceSelector
                      onDeviceSelect={handleDeviceSelect}
                      selectedDeviceId={selectedDeviceId}
                      disabled={!!audioBlob}
                    />
                    
                    <Button
                      onClick={startRecording}
                      disabled={!!audioBlob}
                      className="w-12 h-12 p-0 bg-blue-500 hover:bg-blue-600 rounded-full disabled:opacity-50"
                    >
                      <Mic className="w-6 h-6 text-white" />
                    </Button>
                  </>
                ) : (
                  <>
                    {/* Audio Device Selector (disabled while recording) */}
                    <AudioDeviceSelector
                      onDeviceSelect={handleDeviceSelect}
                      selectedDeviceId={selectedDeviceId}
                      disabled={true}
                    />

                    {/* Control Buttons */}
                    <div className="flex items-center gap-2">
                      {/* Pause / Resume */}
                      <Button
                        onClick={isPaused ? resumeRecording : pauseRecording}
                        className="w-10 h-10 bg-yellow-500 hover:bg-yellow-600 rounded-full"
                        title={isPaused ? "Resume" : "Pause"}
                      >
                        {isPaused ? (
                          <Play className="w-4 h-4 text-white" />
                        ) : (
                          <Pause className="w-4 h-4 text-white" />
                        )}
                      </Button>

                      {/* Stop */}
                      <Button
                        onClick={stopRecording}
                        className="w-10 h-10 bg-red-500 hover:bg-red-600 rounded-full"
                        title="Stop Recording"
                      >
                        <Square className="w-4 h-4 text-white" />
                      </Button>
                    </div>
                  </>
                )}
              </div>

              {/* Recording completed actions */}
              {audioBlob && !isRecording && (
                <div className="pt-4">
                  <AudioPlayer
                    audioUrl={audioUrl}
                    audioBlob={audioBlob}
                    filename={`${meetingName}_${roomName}`}
                    onDelete={resetRecording}
                    onReRecord={resetRecording}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span className="text-red-700 dark:text-red-300">{error}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}