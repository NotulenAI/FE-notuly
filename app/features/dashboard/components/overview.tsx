import React, { useState, useEffect } from "react";
import {
  FileText,
  Mic,
  Sparkles,
  Upload,
  Calendar,
  Clock,
  Filter,
  Search,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Play,
  MoreVertical as Menu,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "~/components/ui/dialog";
import { useNavigate } from "react-router";

export function DashboardOverview() {
  const [activeView, setActiveView] = useState<"timeline" | "summaries">(
    "timeline"
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [recordingDialogOpen, setRecordingDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [meetingName, setMeetingName] = useState("");
  const [roomName, setRoomName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const navigate = useNavigate();

  const handleStartRecording = () => {
    console.log("Submitting recording:", { meetingName, roomName });
    if (meetingName.trim() && roomName.trim()) {
      navigate("/dashboard/instant-recording", {
        state: {
          meetingName: meetingName.trim(),
          roomName: roomName.trim(),
        },
      });
      setRecordingDialogOpen(false);
      setMeetingName("");
      setRoomName("");
    } else {
      alert("Please fill in both meeting name and room name");
    }
  };

  const handleFileUpload = () => {
    if (selectedFile) {
      console.log("Uploading file:", selectedFile);
      setUploadDialogOpen(false);
      setSelectedFile(null);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = [
        "audio/mp3",
        "audio/wav",
        "audio/m4a",
        "audio/mpeg",
      ];
      if (
        allowedTypes.includes(file.type) ||
        file.name.toLowerCase().match(/\.(mp3|wav|m4a)$/)
      ) {
        setSelectedFile(file);
      } else {
        alert("Please select a valid audio file (MP3, WAV, or M4A)");
      }
    }
  };

  // Mock data
  const recentNotes = [
    {
      id: "1",
      category: "UI/UX Design Discussion",
      title: "UI/UX Design Discussion",
      date: "Tue Jul 7 2025",
      duration: "45 min",
      room: "Room A01",
      summary: "Focused on improving user flows.",
      type: "recording",
      status: "Recording"
    },
    {
      id: "2",
      category: "Sprint Planning",
      title: "Sprint Planning",
      date: "Wed, Jul 9 2025",
      duration: "30 min",
      room: "Room A02",
      summary: "Outlined sprint backlog and priorities.",
      type: "upload",
      status: "Upload"
    },
    {
      id: "3",
      category: "UI/UX Design Discussion",
      title: "UI/UX Design Discussion",
      date: "Tue Jul 7 2025",
      duration: "45 min",
      room: "Room A01",
      summary: "Focused on improving user flows.",
      type: "recording",
      status: "Recording"
    },
    {
      id: "4",
      category: "UI/UX Design Discussion",
      title: "UI/UX Design Discussion",
      date: "Tue Jul 7 2025",
      duration: "45 min",
      room: "Room A01",
      summary: "Focused on improving user flows.",
      type: "recording",
      status: "Recording"
    },
    {
      id: "5",
      category: "Sprint Planning",
      title: "Sprint Planning",
      date: "Wed, Jul 9 2025",
      duration: "30 min",
      room: "Room A02",
      summary: "Outlined sprint backlog and priorities.",
      type: "upload",
      status: "Upload"
    },
    {
      id: "6",
      category: "UI/UX Design Discussion",
      title: "UI/UX Design Discussion",
      date: "Tue Jul 7 2025",
      duration: "45 min",
      room: "Room A01",
      summary: "Focused on improving user flows.",
      type: "recording",
      status: "Recording"
    },
    {
      id: "7",
      category: "Upload",
      title: "Client Feedback Meeting",
      date: "Fri, Jul 10 2025",
      duration: "35 min",
      room: "Room A01",
      summary: "Discussed client requirements and feedback.",
      type: "upload",
    },
    {
      id: "8",
      category: "Recording",
      title: "Technical Review",
      date: "Mon, Jul 13 2025",
      duration: "40 min",
      room: "Room C01",
      summary: "Reviewed technical architecture.",
      type: "recording",
    },
    {
      id: "9",
      category: "Upload",
      title: "User Testing Results",
      date: "Tue, Jul 14 2025",
      duration: "25 min",
      room: "Room A03",
      summary: "Analyzed user testing feedback.",
      type: "upload",
    },
    {
      id: "10",
      category: "Recording",
      title: "Stakeholder Meeting",
      date: "Wed, Jul 15 2025",
      duration: "55 min",
      room: "Room B01",
      summary: "Project updates and next steps.",
      type: "recording",
    },
  ];

  // Filter notes based on search term
  const filteredNotes = recentNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.room.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredNotes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedNotes = filteredNotes.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 shadow-sm ${
            currentPage === 1
              ? "bg-[#023169] text-white shadow-md"
              : "text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md"
          }`}
        >
          1
        </button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis1" className="px-2 py-2 text-sm text-gray-500 dark:text-gray-400">
            ...
          </span>
        );
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
            currentPage === i
              ? "bg-blue-50 text-blue-600 border border-blue-100"
              : "text-gray-600 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
          }`}
        >
          {i}
        </button>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="ellipsis2" className="px-2 py-2 text-sm text-gray-500 dark:text-gray-400">
            ...
          </span>
        );
      }
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 shadow-sm ${
            currentPage === totalPages
              ? "bg-[#023169] text-white shadow-md"
              : "text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 hover:shadow-md"
          }`}
        >
          {totalPages}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="px-6 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Meetings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Your central hub for meeting transcripts, histories, and action
            items
          </p>
        </div>

        {/* Recording Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Instant Recording */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm md:col-span-1 flex flex-col">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Instant Recording
            </h2>

            <div className="flex items-center gap-4 mb-6 flex-grow">
              <div className="w-16 h-16 bg-[#9AC6FD40] dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <img
                  src="/assets/icons/ic_microphone.svg"
                  alt="Microphone"
                  className="w-6 h-6"
                />
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm text-center max-w-xs mx-auto">
                "Capture your meeting in one click."
              </p>
            </div>

            <div className="mt-auto">
              <Button
                onClick={() => setRecordingDialogOpen(true)}
                className="w-full h-14 text-base font-medium bg-[#034391] hover:bg-[#022d6b] text-white"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Recording
              </Button>
            </div>
          </div>

          {/* Upload File */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm md:col-span-2 flex flex-col">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Upload File & Transcribe
            </h2>

            <div className="border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg p-6 mb-6 flex-grow">
              <div className="text-center flex-grow">
                <img
                  src="/assets/icons/ic_up.svg"
                  alt="Upload"
                  className="w-16 h-16 mx-auto mb-4"
                />
                <div className="space-y-1">
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Drag & drop your audio file here
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    Supports MP3, WAV, M4A files up to 100MB
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto flex justify-center">
              <Button
                onClick={() => setUploadDialogOpen(true)}
                className="h-14 text-base font-medium bg-[#034391] hover:bg-[#022d6b] text-white"
              >
                Choose File
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => setActiveView("timeline")}
              className={`flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors ${
                activeView === "timeline" ? "bg-gray-100 text-gray-900" : ""
              }`}
            >
              <List className="w-4 h-4" />
              Timeline
            </Button>
            <Button
              variant="ghost"
              onClick={() => setActiveView("summaries")}
              className={`flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors ${
                activeView === "summaries" ? "bg-gray-100 text-gray-900" : ""
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Summaries
            </Button>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <Search className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <Input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full sm:w-64 bg-white dark:bg-gray-800 border-0 text-gray-900 dark:text-white placeholder-gray-400 rounded-lg shadow-sm focus:ring-0 transition-colors"
              />
            </div>
            <Button variant="ghost" size="sm" className="text-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800">
              <Calendar className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        {activeView === "timeline" ? (
          <>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden mt-6">
              {/* Desktop Table Header - Full Width */}
              <div className="hidden lg:flex items-center gap-4 bg-gray-50 dark:bg-gray-900 px-6 py-3 text-sm text-gray-500">
                <div className="w-[160px]">Category</div>
                <div className="w-[120px]">Meeting Date</div>
                <div className="w-[100px]">Duration</div>
                <div className="w-[120px]">Room</div>
                <div className="flex-1">Meeting Title</div>
                <div className="w-[140px]">AI Summary</div>
                <div className="w-[40px]"></div>
              </div>

              {/* Content */}
              <div>
                {paginatedNotes.length > 0 ? (
                  paginatedNotes.map((note) => (
                    <div
                      key={note.id}
                      onClick={() => navigate(`/dashboard/transcription/${note.id}`, { state: note })}
                      className="p-4 lg:px-6 lg:py-4 hover:bg-gray-50/80 dark:hover:bg-gray-800/50 transition-colors duration-200 cursor-pointer"
                    >
                      {/* Desktop Layout */}
                      <div className="hidden lg:flex items-center gap-4">
                        <div className="w-[160px]">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                              note.status === "Recording"
                                ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                : "bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                            }`}
                          >
                            {note.status === "Recording" ? (
                              <img
                                src="/assets/icons/ic_microphone.svg"
                                alt="Microphone"
                                className="w-3 h-3"
                              />
                            ) : (
                              <img
                                src="/assets/icons/ic_doc_up.svg"
                                alt="Document Upload"
                                className="w-3 h-3"
                              />
                            )}
                            {note.status}
                          </span>
                        </div>
                        <div className="w-[120px] text-sm text-gray-600 dark:text-gray-400">
                          {note.date}
                        </div>
                        <div className="w-[100px] text-sm text-gray-600 dark:text-gray-400">
                          {note.duration}
                        </div>
                        <div className="w-[120px] text-sm text-gray-600 dark:text-gray-400">
                          {note.room}
                        </div>
                        <div className="flex-1 text-sm text-gray-900">
                          {note.title}
                        </div>
                        <div className="w-[140px] text-sm text-gray-600 truncate">
                          {note.summary}
                        </div>
                        <div className="w-[40px] flex justify-end">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="w-8 h-8 p-0 text-gray-400 hover:text-gray-600"
                          >
                            <span className="sr-only">Open menu</span>
                            <Menu className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Mobile Layout */}
                      <div className="lg:hidden space-y-3">
                        <div className="flex items-center justify-between">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                              note.status === "Recording"
                                ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                : "bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                            }`}
                          >
                            {note.status === "Recording" ? (
                              <img
                                src="/assets/icons/ic_microphone.svg"
                                alt="Microphone"
                                className="w-3 h-3"
                              />
                            ) : (
                              <img
                                src="/assets/icons/ic_doc_up.svg"
                                alt="Document Upload"
                                className="w-3 h-3"
                              />
                            )}
                            {note.status}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {note.date}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {note.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {note.summary}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                          <span>{note.room}</span>
                          <span>{note.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                    No meetings found matching your search.
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-6">
            {paginatedNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
                {paginatedNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => navigate(`/dashboard/transcription/${note.id}`, { state: note })}
                    className=" bg-white dark:bg-gray-800 rounded-xl p-6 space-y-4 dark:border-gray-700 shadow-md hover:shadow-lg dark:hover:bg-gray-700 transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                          note.status === "Recording"
                            ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                            : "bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        }`}
                      >
                        {note.status === "Recording" ? (
                          <img
                            src="/assets/icons/ic_microphone.svg"
                            alt="Microphone"
                            className="w-3 h-3"
                          />
                        ) : (
                          <img
                            src="/assets/icons/ic_doc_up.svg"
                            alt="Document Upload"
                            className="w-3 h-3"
                          />
                        )}
                        {note.status}
                      </span>
                      <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <Menu className="w-4 h-4" />
                      </Button>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                        {note.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {note.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {note.room}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {note.duration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <Sparkles className="w-12 h-12 text-gray-300 dark:text-gray-500 mx-auto mb-4" />
                <p>No meetings found matching your search.</p>
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {filteredNotes.length > 0 && (
        <div className="px-4 py-6 flex flex-col sm:flex-row items-center justify-between mt-6">
          <div className="text-sm text-gray-600 dark:text-gray-400 order-2 sm:order-1">
            Showing {startIndex + 1}-
            {Math.min(startIndex + itemsPerPage, filteredNotes.length)} of{" "}
            {filteredNotes.length} results
          </div>

          <div className="flex items-center space-x-1 order-1 sm:order-2">
            {/* Previous Button */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300
                        bg-white dark:bg-gray-700 
                        rounded-lg 
                        shadow-md hover:shadow-lg 
                        dark:hover:bg-gray-700 
                        disabled:opacity-50 disabled:cursor-not-allowed 
                        transition-all duration-200"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline ml-1">Previous</span>
            </button>

            {/* Page Numbers */}
            <div className="hidden sm:flex items-center space-x-1">
              {Array.from({ length: totalPages }, (_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`flex items-center justify-center px-3 py-2 text-sm font-medium
                                rounded-lg shadow-md hover:shadow-lg 
                                transition-all duration-200
                                ${
                                  currentPage === page
                                    ? "bg-blue-100 text-blue-700 dark:bg-blue-800 dark:text-white"
                                    : "bg-white text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                                }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300
                        bg-white dark:bg-gray-700 
                        rounded-lg 
                        shadow-md hover:shadow-lg 
                        dark:hover:bg-gray-700 
                        disabled:opacity-50 disabled:cursor-not-allowed 
                        transition-all duration-200"
            >
              <span className="hidden sm:inline mr-1">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      </div>

      {/* Recording Dialog */}
      <Dialog open={recordingDialogOpen} onOpenChange={setRecordingDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white">Start New Recording</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Meeting Name
              </label>
              <Input
                value={meetingName}
                onChange={(e) => setMeetingName(e.target.value.slice(0, 20))}
                placeholder="Enter meeting name (max 20 chars)"
                maxLength={20}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {meetingName.length}/20 characters
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Room Name
              </label>
              <Input
                value={roomName}
                onChange={(e) => setRoomName(e.target.value.slice(0, 10))}
                placeholder="Enter room name (max 10 chars)"
                maxLength={10}
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {roomName.length}/10 characters
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRecordingDialogOpen(false)}
              className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              Cancel
            </Button>
            <Button
              onClick={handleStartRecording}
              disabled={!meetingName.trim() || !roomName.trim()}
              className="bg-[#034391] hover:bg-[#022d6b] text-white"
            >
              Start Recording
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="text-gray-900 dark:text-white">Upload Audio File</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-gray-400 dark:hover:border-gray-500 transition-colors bg-white dark:bg-gray-700">
              <Upload className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Drag & drop your audio file here or
              </p>
              <input
                type="file"
                accept=".mp3,.wav,.m4a,audio/mp3,audio/wav,audio/m4a"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 cursor-pointer transition-colors"
              >
                Choose File
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Supports MP3, WAV, M4A files up to 100MB
              </p>
            </div>
            {selectedFile && (
              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setUploadDialogOpen(false);
                setSelectedFile(null);
              }}
              className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              Cancel
            </Button>
            <Button onClick={handleFileUpload} disabled={!selectedFile} className="bg-[#034391] hover:bg-[#022d6b] text-white">
              Upload & Transcribe
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}