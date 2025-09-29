import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  Calendar,
  Globe,
  Play,
  Pause,
  RotateCcw, 
  RotateCw, 
  Sparkles,
  ArrowUpCircle
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { ArrowUp } from "iconsax-react";

export default function Transcription() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(false);

  // Header konten bagian tanggal & bahasa
  const today = "Tue, Jul 7 2025";
  const language = "Bahasa Indonesia";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      {/* Header Konten */}
      <div className="flex flex-wrap items-center gap-4 md:gap-6 text-gray-500 dark:text-gray-400 text-sm mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{today}</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <span>{language}</span>
        </div>
      </div>

      {/* Body dari MeetingTranscription */}
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
        {/* Left Content */}
        <section className="bg-white rounded-xl shadow p-4 md:p-6 space-y-4 md:space-y-6 w-full lg:max-w-2xl">
          {/* Bagian AI Tools */}
          <div>
            <div className="flex items-start gap-2 mb-4">
              <h2 className="text-lg font-semibold"> AI Tools </h2>
            </div>

            {/* Box Jawaban AI */}
            <div className="rounded-lg p-4 bg-gray-50 mb-4 ring-1 ring-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold">Jelaskan apa maksud developing</h2>
              </div>
              <p className="text-sm text-gray-700">
                Jadi, "developing" maksudnya adalah proses penciptaan atau pengembangan sesuatu agar sesuai dengan tujuan yang diharapkan, contohnya pengembangan aplikasi, fitur baru, atau sistem yang didiskusikan dalam suatu proyek atau tim.
              </p>
            </div>

            {/* Input Pertanyaan */}
            <div className="flex items-center rounded-lg bg-white px-3 ring-1 ring-gray-200"> 
              <Input
                type="text"
                placeholder="Apa yang kamu cari ?"
                className="flex-1 h-12 text-sm border-0 shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus:border-0"
              />
              <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
                <ArrowUpCircle className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Bagian MoM */}
          <div>
            <h2 className="text-lg font-semibold mb-4"> Minutes of Meeting (MoM) </h2>
            <p className="text-sm text-gray-700">
              On September 25, 2025, a virtual meeting was held via Zoom to
              discuss the progress of the ongoing project. The meeting was
              attended by Mr. John Smith (Project Manager), Ms. Sarah Lee
              (Marketing Lead), Mr. David Wong (Developer), and Ms. Anna Brown
              (Finance Officer).
            </p>
            <p className="text-sm text-gray-700 mt-3">
              The session began with Mr. Smith providing an update on the
              overall project timeline. He noted that development was
              progressing according to plan, but the testing phase might
              require an additional week due to unforeseen technical issues.
              After discussion, the team agreed to extend the testing deadline
              until October 15, 2025.
            </p>
            <p className="text-sm text-gray-700 mt-3">
              The conversation then shifted to marketing strategies. Ms. Lee
              proposed launching a social media campaign ahead of the official
              product release to build anticipation among potential users. The
              idea was well received by all participants, and she committed to
              preparing the campaign drafts by October 1, 2025.
            </p>
          </div>
        </section>
        {/* Right Content: Transcript */}
        <aside className="w-full lg:w-96 bg-white rounded-xl shadow p-4 md:p-6 flex flex-col h-[calc(100vh-6rem)] lg:h-[calc(100vh-3rem)]">
          <h2 className="text-lg font-semibold mb-4">Transkrip</h2>

          {/* Scrollable transcript */}
        <div className="flex-1 space-y-4 pr-2 overflow-y-auto">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-1">
              <div className="text-xs text-gray-500">00:{i.toString().padStart(2, "0")}</div>
              <div className="flex items-start gap-2">
                <Play className="w-4 h-4 text-blue-600 mt-1 shrink-0" />
                <div>
                  <p className="text-sm font-medium">Naufal Zhafransyah</p>
                  <p className="text-sm text-gray-700 break-words">
                    Halo semuanya perkenalkan belajar kali ini kita akan belajar bagaimana caranya?
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

          {/* Audio controls (tetap di bawah) */}
          <div className="mt-6 shrink-0">
            {/* Progress bar */}
            <div className="flex items-center gap-3 md:gap-4">
              <span className="text-xs text-gray-500 min-w-[40px] text-center">00:00</span>
              <div className="flex-1 h-2 bg-gray-200 rounded-full">
                <div className="h-2 w-1/2 bg-blue-600 rounded-full"></div>
              </div>
              <span className="text-xs text-gray-500 min-w-[40px] text-center">00:33</span>
            </div>

            {/* Control buttons */}
            <div className="flex items-center justify-center gap-4 md:gap-8 mt-4">
              <div className="flex items-center justify-center gap-4 md:gap-8">
                {/* Tombol mundur */}
                <button className="relative flex items-center justify-center w-12 h-12 md:w-10 md:h-10 text-blue-700 touch-manipulation">
                  <RotateCcw className="w-8 h-8" />
                  <span className="absolute text-xs font-bold">3</span>
                </button>

                {/* Tombol play/pause */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center justify-center bg-blue-700 text-white rounded-full w-32 md:w-24 h-12 md:h-10 shadow-md hover:bg-blue-800 active:bg-blue-900 transition text-sm font-medium gap-2 touch-manipulation"
                >
                  {isPlaying ? <Pause className="w-5 h-5 md:w-4 md:h-4" /> : <Play className="w-5 h-5 md:w-4 md:h-4" />}
                  {isPlaying ? "Berhenti" : "Mainkan"}
                </button>

                {/* Tombol maju */}
                <button className="relative flex items-center justify-center w-12 h-12 md:w-10 md:h-10 text-blue-700 touch-manipulation">
                  <RotateCw className="w-8 h-8" />
                  <span className="absolute text-xs font-bold">3</span>
                </button>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
