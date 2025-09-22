import React, { useState, useMemo } from "react";
import {
  Calendar,
  Clock,
  Play,
  MoreVertical,
  Download,
  Share2,
  Trash2,
  Eye,
  Users,
  Mic,
  CheckCircle,
  Search,
  Filter,
  X,
} from "lucide-react";
import { useNavigate } from 'react-router';

interface Meeting {
  id: string;
  name: string;
  date: string;
  time: string;
  duration: string;
  status: "completed" | "in-progress" | "scheduled";
  participants?: number;
  fileSize?: string;
  audioQuality?: string;
}

function MeetingList() {
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [showDateFilter, setShowDateFilter] = useState(false);

  const navigate = useNavigate();

  // Mock data
  const [meetings] = useState<Meeting[]>([
    {
      id: "1",
      name: "Review Quarterly Performance",
      date: "2025-09-21",
      time: "14:30",
      duration: "45:32",
      status: "completed",
      participants: 8,
      fileSize: "23.5 MB",
      audioQuality: "High",
    },
    {
      id: "2",
      name: "Project Kickoff Meeting",
      date: "2025-09-20",
      time: "10:00",
      duration: "1:12:45",
      status: "completed",
      participants: 12,
      fileSize: "65.3 MB",
      audioQuality: "High",
    },
    {
      id: "3",
      name: "Weekly Team Standup",
      date: "2025-09-19",
      time: "09:30",
      duration: "28:15",
      status: "completed",
      participants: 6,
      fileSize: "18.2 MB",
      audioQuality: "Medium",
    },
    {
      id: "4",
      name: "Client Presentation",
      date: "2025-09-18",
      time: "15:45",
      duration: "56:30",
      status: "completed",
      participants: 4,
      fileSize: "41.7 MB",
      audioQuality: "High",
    },
    {
      id: "5",
      name: "Budget Planning Session",
      date: "2025-09-17",
      time: "13:15",
      duration: "1:35:20",
      status: "completed",
      participants: 10,
      fileSize: "89.1 MB",
      audioQuality: "High",
    },
  ]);

  const [showDropdown, setShowDropdown] = useState<string | null>(null);

  // Format date
  const formatDisplayDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Filter + search
  const filteredMeetings = useMemo(() => {
    let filtered = meetings;

    if (searchQuery.trim()) {
      filtered = filtered.filter((meeting) =>
        meeting.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (dateFilter) {
      filtered = filtered.filter((meeting) => meeting.date === dateFilter);
    }

    filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return filtered;
  }, [meetings, searchQuery, dateFilter]);

  const clearFilters = () => {
    setSearchQuery("");
    setDateFilter("");
    setShowDateFilter(false);
  };

  const handleViewDetails = (id: string) => {
    console.log("View details:", id);
    setShowDropdown(null);
    navigate(`/dashboard/rapatDetail/${id}`);
  };

  const handlePlayRecording = (id: string) => {
    console.log("Play recording:", id);
    setShowDropdown(null);
  };

  const handleDownload = (id: string) => {
    console.log("Download recording:", id);
    setShowDropdown(null);
  };

  const handleShare = (id: string) => {
    console.log("Share recording:", id);
    setShowDropdown(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus recording ini?")) {
      console.log("Delete recording:", id);
    }
    setShowDropdown(null);
  };

  const getStatusBadge = (status: Meeting["status"]) => {
    const base =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border";
    if (status === "completed")
      return (
        <span
          className={`${base} border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400`}
        >
          <CheckCircle className="w-3 h-3 mr-1" />
          Selesai
        </span>
      );
    if (status === "in-progress")
      return (
        <span
          className={`${base} border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400`}
        >
          <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse" />
          Berlangsung
        </span>
      );
    if (status === "scheduled")
      return (
        <span
          className={`${base} border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-400`}
        >
          <Calendar className="w-3 h-3 mr-1" />
          Terjadwal
        </span>
      );
  };

  const hasActiveFilters = searchQuery.trim() || dateFilter;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Daftar Rapat
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Kelola dan review semua recording meeting Anda
          </p>
        </div>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama meeting..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            {/* Date Filter */}
            <div className="relative">
              <button
                onClick={() => setShowDateFilter(!showDateFilter)}
                className={`flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 ${
                  dateFilter ? "ring-2 ring-blue-500 border-blue-500" : ""
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Tanggal</span>
                {dateFilter && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
              </button>
              {showDateFilter && (
                <div className="absolute right-0 top-12 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10 p-4">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Filter berdasarkan tanggal:
                    </label>
                    <input
                      type="date"
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => setDateFilter("")}
                        className="flex-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        Reset
                      </button>
                      <button
                        onClick={() => setShowDateFilter(false)}
                        className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
              >
                <X className="w-4 h-4" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Menampilkan {filteredMeetings.length} dari {meetings.length} meeting
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMeetings.map((meeting) => (
          <div
            key={meeting.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {meeting.name}
                    </h3>
                    {getStatusBadge(meeting.status)}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {formatDisplayDate(meeting.date)} • {meeting.time}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{meeting.duration}</span>
                  </div>
                  {meeting.participants && (
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{meeting.participants} peserta</span>
                    </div>
                  )}
                </div>

                {meeting.fileSize && (
                  <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-500">
                    {/* <span>Format: MP3</span> */}
                    <span>Size: {meeting.fileSize}</span>
                    {/* <span>Quality: {meeting.audioQuality}</span> */}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 mt-4">
                <button
                  onClick={() => handlePlayRecording(meeting.id)}
                  className="h-9 w-9 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-md"
                >
                  <Play className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleViewDetails(meeting.id)}
                  className="h-9 w-9 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <div className="relative">
                  <button
                    onClick={() =>
                      setShowDropdown(
                        showDropdown === meeting.id ? null : meeting.id
                      )
                    }
                    className="h-9 w-9 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  {showDropdown === meeting.id && (
                    <div className="absolute right-0 top-10 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg z-10">
                      <div className="py-1">
                        <button
                          onClick={() => handleViewDetails(meeting.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          Lihat Detail
                        </button>
                        <button
                          onClick={() => handlePlayRecording(meeting.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Putar Recording
                        </button>
                        <div className="border-t border-gray-200 dark:border-gray-600 my-1"></div>
                        <button
                          onClick={() => handleDownload(meeting.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </button>
                        <button
                          onClick={() => handleShare(meeting.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                        </button>
                        <div className="border-t border-gray-200 dark:border-gray-600 my-1"></div>
                        <button
                          onClick={() => handleDelete(meeting.id)}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Hapus
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State - No meetings */}
      {meetings.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <Mic className="w-8 h-8 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Belum ada meeting
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Mulai meeting pertama Anda untuk melihat daftar recording di sini
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 mx-auto">
            <Mic className="w-4 h-4" />
            Mulai Meeting Baru
          </button>
        </div>
      )}

      {/* Empty State - No filtered results */}
      {meetings.length > 0 && filteredMeetings.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Tidak ada hasil
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Tidak ditemukan meeting yang sesuai dengan filter Anda
          </p>
          <button
            onClick={clearFilters}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* Overlay for closing dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowDropdown(null)}
        ></div>
      )}
    </div>
  );
}

export default MeetingList;
