import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  Home,
  User,
  Settings,
  Menu,
  Sun,
  Moon,
  LogOut,
  ChevronDown,
  MessageSquare,
  History,
  Clock,
  Plus,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";
import { cn } from "~/lib/utils";

// Menu items
const items = [ 
  {
    title: "Dashboard",
    url: "/dashboard/welcome",
    icon: Home,
  },
  {
    title: "Rapat",
    url: "/dashboard/rapat",
    icon: Settings,
  },
  {
    title: "Chatbot",
    url: "/dashboard/chatbot",
    icon: MessageSquare,
  },
];

// Chatbot history items
const chatHistory = [
  { id: 1, title: "Cara membuat proposal", time: "2 jam lalu" },
  { id: 2, title: "Template surat resmi", time: "1 hari lalu" },
  { id: 3, title: "Panduan meeting online", time: "3 hari lalu" },
  { id: 4, title: "Cara membuat proposal", time: "2 jam lalu" },
  { id: 5, title: "Template surat resmi", time: "1 hari lalu" },
  { id: 6, title: "Panduan meeting online", time: "3 hari lalu" },
  { id: 7, title: "Cara membuat proposal", time: "2 jam lalu" },
  { id: 8, title: "Template surat resmi", time: "1 hari lalu" },
  { id: 9, title: "Panduan meeting online", time: "3 hari lalu" },
  { id: 10, title: "Cara membuat proposal", time: "2 jam lalu" },
  { id: 11, title: "Template surat resmi", time: "1 hari lalu" },
  { id: 12, title: "Panduan meeting online", time: "3 hari lalu" },
];

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState("Dashboard");

  // Mock user data
  const currentUser = {
    name: "John Doe",
    email: "john.doe@company.com",
    avatar: null,
  };

  // Update activeItem based on current route
  useEffect(() => {
    const currentItem = items.find((item) => item.url === location.pathname);
    setActiveItem(currentItem ? currentItem.title : "Dashboard");
  }, [location.pathname]);

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin logout?")) {
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  const getUserInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div
        className={cn(
          "border-r bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out flex flex-col",
          sidebarOpen ? "w-64" : "w-16"
        )}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  PT PAL
                </span>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="h-8 w-8 text-gray-700 dark:text-gray-200 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Menu size={16} />
            </Button>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex-1 p-4 space-y-2">
          {sidebarOpen ? (
            <Button
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              onClick={() => navigate("/dashboard/meeting")}
            >
              <Plus size={16} />
              New Meeting
            </Button>
          ) : (
            <div className="mb-6 flex justify-center">
              <Button
                size="icon"
                className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white relative group shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
                onClick={() => navigate("/dashboard/meeting")}
              >
                <Plus size={20} />
                {/* Tooltip untuk collapsed sidebar */}
                <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 transform translate-x-2 group-hover:translate-x-0">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-xl shadow-xl border border-white/20 text-sm whitespace-nowrap font-medium">
                    New Meeting
                    {/* Arrow pointer */}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-blue-500"></div>
                  </div>
                </div>
              </Button>
            </div>
          )}

          <nav className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.title;

              return (
                <div key={item.title} className="relative group">
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={cn(
                      "w-full justify-start h-10 transition-all duration-200 text-gray-700 dark:text-gray-300",
                      !sidebarOpen && "justify-center px-2",
                      isActive
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                        : "hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                    )}
                    onClick={() => {
                      setActiveItem(item.title);
                      navigate(item.url);
                    }}
                  >
                    <Icon
                      size={18}
                      className={cn("shrink-0", sidebarOpen && "mr-3")}
                    />
                    {sidebarOpen && (
                      <>
                        <span className="font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="ml-auto h-5 px-1.5 text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                  </Button>

                  {/* Enhanced Tooltip for collapsed sidebar */}
                  {!sidebarOpen && (
                    <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 transform translate-x-2 group-hover:translate-x-0">
                      <div className="bg-gray-900 text-white px-4 py-2 rounded-xl shadow-xl border border-gray-700 text-sm whitespace-nowrap font-medium">
                        {item.title}
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="ml-2 h-4 px-1.5 text-xs bg-white/20 text-white border-0"
                          >
                            {item.badge}
                          </Badge>
                        )}
                        {/* Arrow pointer */}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Chatbot History - hanya tampil jika sidebar terbuka */}
          {sidebarOpen && (
            <div className="mt-12">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3 flex items-center">
                <History size={14} className="mr-2" />
                Chat History
              </h3>

              {/* Bungkus chat history list */}
              <div className="space-y-1 max-h-[45vh] overflow-y-auto pr-1-">
                {chatHistory.map((chat) => (
                  <button
                    key={chat.id}
                    className="w-full text-left p-2 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 group"
                  >
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate group-hover:text-gray-900 dark:group-hover:text-white">
                      {chat.title}
                    </p>
                    <div className="flex items-center mt-1">
                      <Clock
                        size={10}
                        className="text-gray-400 dark:text-gray-500 mr-1"
                      />
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {chat.time}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Copyright Section */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          {sidebarOpen && (
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              © 2025 PT PAL Indonesia
            </p>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="border-b bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {activeItem}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                className="h-9 w-9 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </Button>

              <Separator orientation="vertical" className="h-6" />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="h-9 px-3 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-7 w-7">
                        <AvatarImage
                          src={currentUser.avatar}
                          alt={currentUser.name}
                        />
                        <AvatarFallback className="bg-blue-600 text-white text-xs">
                          {getUserInitials(currentUser.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-left hidden md:block">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {currentUser.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {currentUser.email}
                        </p>
                      </div>
                      <ChevronDown
                        size={14}
                        className="text-gray-500 dark:text-gray-400"
                      />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{currentUser.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {currentUser.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Preferences
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
