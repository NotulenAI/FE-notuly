import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  Mic,
  MicOff,
  Play,
  Pause,
  Square,
  Phone,
  Calendar,
  Settings,
  Volume2,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import { cn } from "~/lib/utils";

interface MeetingFormData {
  name: string;
}

function NewMeet() {
  const navigate = useNavigate();

  // Form states
  const [showForm, setShowForm] = useState(true);
  const [formData, setFormData] = useState<MeetingFormData>({ name: "" });
  const [formErrors, setFormErrors] = useState<Partial<MeetingFormData>>({});

  // Meeting states
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [meetingDuration, setMeetingDuration] = useState(0);
  const [meetingData, setMeetingData] = useState<MeetingFormData | null>(null);

  // Audio states
  const [audioLevel, setAudioLevel] = useState(0);
  const [fileSize, setFileSize] = useState(0);
  const audioLevelInterval = useRef<NodeJS.Timeout | null>(null);
  const durationInterval = useRef<NodeJS.Timeout | null>(null);

  // Simulate audio level & file size
  useEffect(() => {
    if (isRecording && !isPaused) {
      audioLevelInterval.current = setInterval(() => {
        setAudioLevel(Math.random() * 100);
        setFileSize((prev) => prev + 0.1);
      }, 100);
    } else {
      if (audioLevelInterval.current) clearInterval(audioLevelInterval.current);
    }
    return () => {
      if (audioLevelInterval.current) clearInterval(audioLevelInterval.current);
    };
  }, [isRecording, isPaused]);

  // Timer
  useEffect(() => {
    if (isRecording && !isPaused) {
      durationInterval.current = setInterval(() => {
        setMeetingDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (durationInterval.current) clearInterval(durationInterval.current);
    }
    return () => {
      if (durationInterval.current) clearInterval(durationInterval.current);
    };
  }, [isRecording, isPaused]);

  const validateForm = (): boolean => {
    const errors: Partial<MeetingFormData> = {};
    if (!formData.name.trim()) errors.name = "Nama meeting harus diisi";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setMeetingData(formData);
      setShowForm(false);
      // langsung mulai recording setelah form valid
      setIsRecording(true);
      setIsPaused(false);
      setMeetingDuration(0);
      setFileSize(0);
    }
  };

  const handleInputChange = (field: keyof MeetingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const pauseRecording = () => {
    setIsPaused(!isPaused);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    setMeetingDuration(0);
    setFileSize(0);
    setTimeout(() => {
      if (window.confirm("Meeting telah selesai. Kembali ke dashboard?")) {
        navigate("/dashboard/welcome");
      }
    }, 500);
  };

  const leaveMeeting = () => {
    if (window.confirm("Apakah Anda yakin ingin meninggalkan meeting?")) {
      navigate("/dashboard/welcome");
    }
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Dialog open={showForm} onOpenChange={() => {}}>
            <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800">
              <DialogHeader className="text-center space-y-3">
                <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <DialogTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                  Setup Meeting Baru
                </DialogTitle>
                <DialogDescription className="text-gray-600 dark:text-gray-400">
                  Masukkan nama meeting untuk memulai
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleFormSubmit} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="meetingName"
                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Nama Meeting
                  </Label>
                  <Input
                    id="meetingName"
                    type="text"
                    placeholder="Masukkan nama meeting..."
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className={cn(
                      "h-11 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400",
                      formErrors.name && "border-red-500 focus:border-red-500"
                    )}
                    autoFocus
                  />
                  {formErrors.name && (
                    <p className="text-sm text-red-500">{formErrors.name}</p>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/dashboard/welcome")}
                    className="flex-1 h-11"
                  >
                    Batal
                  </Button>
                  <Button type="submit" className="flex-1 h-11 bg-blue-600 text-white">
                    Mulai Meeting
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card className="bg-white dark:bg-gray-800 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-gray-900 dark:text-white">
              {meetingData?.name || "Meeting"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 text-center space-y-6">
            {/* Microphone */}
            <div className="flex justify-center">
              <div className="relative">
                <div
                  className={cn(
                    "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300",
                    isRecording && !isPaused && !isMuted
                      ? "bg-red-100"
                      : isMuted
                      ? "bg-gray-100"
                      : "bg-blue-100"
                  )}
                  style={{
                    boxShadow:
                      isRecording && !isPaused && !isMuted
                        ? `0 0 ${20 + audioLevel * 0.3}px rgba(239, 68, 68, 0.4)`
                        : undefined,
                  }}
                >
                  <Mic
                    className={cn(
                      "w-8 h-8",
                      isRecording && !isPaused && !isMuted
                        ? "text-red-500"
                        : isMuted
                        ? "text-gray-400"
                        : "text-blue-600"
                    )}
                  />
                </div>
                {isRecording && !isPaused && !isMuted && (
                  <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-20"></div>
                )}
              </div>
            </div>

            {/* Status */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {isPaused ? "Recording Paused" : "Recording in Progress"}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {formatDuration(meetingDuration)}
              </p>
            </div>

            {/* Controls */}
            <div className="flex justify-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </Button>

              <Button
                onClick={pauseRecording}
                className={cn(
                  "w-12 h-12 rounded-full",
                  isPaused
                    ? "bg-green-600 text-white"
                    : "bg-yellow-500 text-white"
                )}
              >
                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </Button>

              <Button
                onClick={stopRecording}
                className="w-12 h-12 rounded-full bg-red-100 text-red-600"
              >
                <Square className="w-5 h-5" />
              </Button>

              <Button
                onClick={leaveMeeting}
                className="w-12 h-12 rounded-full bg-red-100 text-red-600"
              >
                <Phone className="w-5 h-5 rotate-[135deg]" />
              </Button>
            </div>

            {/* Audio Info */}
            <p className="text-sm text-gray-600 dark:text-gray-400 pt-4 border-t">
              Audio quality: High • MP3 • {fileSize.toFixed(1)} MB
            </p>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-4 flex justify-center space-x-2">
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4 mr-2" /> Settings
          </Button>
          <Button variant="ghost" size="sm">
            <Volume2 className="w-4 h-4 mr-2" /> Audio
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NewMeet;
