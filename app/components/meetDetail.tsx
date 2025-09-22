import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, MapPin, Users, FileText, MessageSquare } from 'lucide-react';

const MeetingDetailPage = () => {
  const [activeTab, setActiveTab] = useState('summary');

  // Data contoh untuk detail rapat
  const meetingData = {
    id: 1,
    title: "Rapat Evaluasi Q4 2024",
    date: "15 Januari 2025",
    time: "09:00 - 11:00 WIB",
    location: "Ruang Meeting Lt. 2",
    attendees: ["John Doe", "Jane Smith", "Bob Johnson", "Alice Brown"],
    status: "Selesai",
    summary: "Rapat evaluasi Q4 2024 membahas pencapaian target penjualan yang mencapai 95% dari target awal. Tim berhasil melampaui ekspektasi di beberapa divisi, terutama digital marketing dengan pertumbuhan 120%. Namun, ada beberapa kendala di divisi operasional yang perlu diperbaiki untuk Q1 2025. Keputusan utama adalah mengalokasikan budget tambahan untuk training tim dan meningkatkan sistem monitoring performance.",
    transcript: [
      {
        speaker: "John Doe",
        time: "09:05",
        message: "Selamat pagi semuanya, mari kita mulai rapat evaluasi Q4 hari ini."
      },
      {
        speaker: "Jane Smith",
        time: "09:06",
        message: "Terima kasih John. Saya akan presentasikan hasil pencapaian penjualan terlebih dahulu."
      },
      {
        speaker: "Jane Smith",
        time: "09:07",
        message: "Alhamdulillah, kita berhasil mencapai 95% dari target penjualan Q4. Digital marketing bahkan mencapai 120%."
      },
      {
        speaker: "Bob Johnson",
        time: "09:15",
        message: "Luar biasa! Tapi saya perlu sampaikan bahwa divisi operasional mengalami sedikit kendala."
      },
      {
        speaker: "Alice Brown",
        time: "09:16",
        message: "Bisa dijelaskan lebih detail kendala apa yang terjadi, Bob?"
      },
      {
        speaker: "Bob Johnson",
        time: "09:17",
        message: "Ada delay di beberapa pengiriman karena sistem inventory yang perlu diupgrade."
      },
      {
        speaker: "John Doe",
        time: "09:25",
        message: "Okay, kita perlu alokasi budget untuk upgrade sistem dan training tim untuk Q1 2025."
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header dengan tombol back */}
        {/* <div className="mb-6">
          <button className="flex items-center text-blue-600 hover:text-blue-800 mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Kembali ke Daftar Rapat
          </button>
        </div> */}

        {/* Card Info Utama Rapat */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold text-gray-800">{meetingData.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              meetingData.status === 'Selesai' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {meetingData.status}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center text-gray-600">
              <Calendar className="w-5 h-5 mr-3" />
              <span>{meetingData.date}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Clock className="w-5 h-5 mr-3" />
              <span>{meetingData.time}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-3" />
              <span>{meetingData.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users className="w-5 h-5 mr-3" />
              <span>{meetingData.attendees.length} Peserta</span>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Peserta:</h3>
            <div className="flex flex-wrap gap-2">
              {meetingData.attendees.map((attendee, index) => (
                <span 
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  {attendee}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card dengan Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md">
          {/* Tab Headers */}
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('summary')}
                className={`flex items-center px-6 py-3 text-sm font-medium ${
                  activeTab === 'summary'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="w-4 h-4 mr-2" />
                Summary
              </button>
              <button
                onClick={() => setActiveTab('transcript')}
                className={`flex items-center px-6 py-3 text-sm font-medium ${
                  activeTab === 'transcript'
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Transkrip Chat
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'summary' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Ringkasan Rapat</h2>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    {meetingData.summary}
                  </p>
                </div>
                
                {/* Bisa tambahkan section lain untuk summary */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">Key Points:</h3>
                  <ul className="list-disc list-inside text-blue-800 space-y-1">
                    <li>Target penjualan Q4 tercapai 95%</li>
                    <li>Digital marketing melampaui target (120%)</li>
                    <li>Kendala di divisi operasional</li>
                    <li>Perlu upgrade sistem inventory</li>
                    <li>Alokasi budget untuk training tim Q1 2025</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'transcript' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Transkrip Percakapan</h2>
                <div className="space-y-4">
                  {meetingData.transcript.map((chat, index) => (
                    <div key={index} className="border-l-4 border-blue-200 pl-4 py-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-800">{chat.speaker}</span>
                        <span className="text-sm text-gray-500">{chat.time}</span>
                      </div>
                      <p className="text-gray-700">{chat.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingDetailPage;