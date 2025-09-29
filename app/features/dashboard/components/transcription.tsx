import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  Calendar,
  Globe,
  Play,
  CornerUpLeft,
  CornerUpRight,
  Sparkles,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";

export default function MeetingTranscriptionBody() {
  const location = useLocation();
  const navigate = useNavigate();

  // Header konten bagian tanggal & bahasa
  const today = "Tue, Jul 7 2025";
  const language = "Bahasa Indonesia";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header Konten */}
      <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400 text-sm mb-6">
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
      <div className="flex flex-1 gap-6">
        {/* Left Content */}
        <div className="flex-1 flex flex-col gap-6">
          {/* AI Tools */}
          <section className="bg-white rounded-xl shadow p-6">
            <div className="flex items-start gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-blue-600 mt-1" />
              <h2 className="text-lg font-semibold">
                Jelaskan apa maksud developing
              </h2>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              Jadi, "developing" maksudnya adalah proses penciptaan atau
              pengembangan sesuatu agar sesuai dengan tujuan yang diharapkan,
              contohnya pengembangan aplikasi, fitur baru, atau sistem yang
              didiskusikan dalam suatu proyek atau tim.
            </p>
            <div className="flex items-center border rounded-lg overflow-hidden">
              <Input
                type="text"
                value="Tolong jelaskan sebenarnya apa maksud dari Developing bersama ?"
                readOnly
                className="border-0 flex-1 text-sm"
              />
              <Button
                variant="ghost"
                className="rounded-none bg-gray-100 hover:bg-gray-200"
              >
                ⬆
              </Button>
            </div>
          </section>

          {/* Minutes of Meeting */}
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Minutes of Meeting (MoM)
            </h2>
            <p className="text-sm text-gray-700 space-y-3">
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
          </section>
        </div>

        {/* Right Content: Transcript */}
        <aside className="w-80 bg-white rounded-xl shadow p-6 flex flex-col">
          <h2 className="text-lg font-semibold mb-4">Transkrip</h2>
          <div className="flex-1 space-y-4 overflow-y-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-1">
                <div className="text-xs text-gray-500">00:19</div>
                <div className="flex items-start gap-2">
                  <Play className="w-4 h-4 text-blue-600 mt-1" />
                  <div>
                    <p className="text-sm font-medium">Naufal Zhafransyah</p>
                    <p className="text-sm text-gray-700">
                      Halo semuanya perkenalkan belajar kali ini kita akan belajar
                      bagaimana caranya?
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Audio controls */}
          <div className="mt-6">
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-500">00:00</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full">
                <div className="h-1 w-1/2 bg-blue-600 rounded-full"></div>
              </div>
              <span className="text-xs text-gray-500">00:33</span>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4">
              <Button variant="ghost" size="icon">
                <CornerUpLeft className="w-5 h-5" />
              </Button>
              <Button className="rounded-full w-12 h-12 bg-blue-600 text-white">
                <Play className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon">
                <CornerUpRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
