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
  ChevronRight,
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
import { Separator } from "~/components/ui/separator";
import { cn } from "~/lib/utils";
import Tooltip from "./tooltip";

// Menu items configuration
const navigationItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
];

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  const navigate = useNavigate();
  const location = useLocation();

  // Mock user data
  const currentUser = {
    name: "John Doe",
    email: "john.doe@company.com",
    avatar: null,
  };

  // Update active item based on current route
  useEffect(() => {
    const currentItem = navigationItems.find(
      (item) => item.url === location.pathname
    );
    setActiveItem(currentItem ? currentItem.title : "Dashboard");
  }, [location.pathname]);

  // Apply dark mode to document
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin logout?")) {
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Breadcrumb logic - Fixed
  const getBreadcrumbItems = () => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    const items = [{ title: "Meetings", path: "/dashboard" }];

    if (pathSegments.includes("instant-recording")) {
      items.push({ title: "Instant Recording", path: location.pathname });
    }

    if (pathSegments.includes("transcription")) {
    items.push({ title: "Transcription", path: location.pathname });
  }

    return items;
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Sidebar */}
      <aside
        className={cn(
          "bg-white dark:bg-gray-800",
          "transition-all duration-300 ease-in-out flex flex-col",
          sidebarOpen ? "w-64" : "w-16"
        )}
      >
        {/* Sidebar Header */}
        <div className="p-4">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center space-x-3">
                <div className="font-bold text-[#023169] dark:text-[#4A9EFF] text-2xl font-jakarta">
                  Notuly
                </div>
                <div className="w-8 h-8 rounded-lg bg-[#023169]/10 dark:bg-[#4A9EFF]/20 flex items-center justify-center">
                  <img
                    src="/assets/icons/ic_mic_dashboard.svg"
                    alt="Notuly Logo"
                    className="w-6 h-6"
                  />
                </div>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="h-10 w-10 rounded-xl transition-all duration-200 text-gray-600 hover:text-[#023169] hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700/50"
            >
              <Menu size={20} />
            </Button>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.title;

              return (
                <div key={item.title} className="relative group">
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    className={cn(
                      "w-full h-11 transition-all duration-200 rounded-lg",
                      !sidebarOpen && "justify-center px-3",
                      sidebarOpen && "justify-start",
                      isActive
                        ? "bg-[#023169] dark:bg-[#4A9EFF] text-white hover:bg-[#023169]/90 dark:hover:bg-[#4A9EFF]/90 shadow-md"
                        : cn(
                            "text-[#023169] dark:text-gray-300",
                            "hover:bg-[#023169]/10 dark:hover:bg-gray-700",
                            "hover:text-[#023169] dark:hover:text-white"
                          )
                    )}
                    onClick={() => {
                      setActiveItem(item.title);
                      navigate(item.url);
                    }}
                  >
                    <Icon
                      size={20}
                      className={cn("shrink-0", sidebarOpen && "mr-3")}
                    />
                    {sidebarOpen && (
                      <span className="font-medium text-left flex-1">
                        {item.title}
                      </span>
                    )}
                  </Button>

                  {/* Tooltip for collapsed sidebar */}
                  {!sidebarOpen && (
                    <Tooltip title={item.title} />
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="flex h-16 items-center justify-between px-6">
            {/* Fixed Breadcrumb - Horizontal Layout */}
            <nav aria-label="Breadcrumb" className="flex items-center space-x-1">
              {getBreadcrumbItems().map((item, index, array) => (
                <React.Fragment key={item.path}>
                  {index === array.length - 1 ? (
                    <span className="text-gray-900 dark:text-white font-medium text-sm">
                      {item.title}
                    </span>
                  ) : (
                    <>
                      <a
                        href={item.path}
                        className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors duration-150"
                      >
                        {item.title}
                      </a>
                      <ChevronRight 
                        size={16} 
                        className="text-gray-400 dark:text-gray-500 mx-1" 
                      />
                    </>
                  )}
                </React.Fragment>
              ))}
            </nav>

            {/* Header Actions */}
            <div className="flex items-center space-x-3">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDarkMode}
                className="h-10 w-10 rounded-xl transition-all duration-200 text-gray-600 hover:text-[#023169] hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700/50"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </Button>

              <Separator orientation="vertical" className="h-6" />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="h-12 px-4 rounded-xl transition-all duration-200 text-gray-700 hover:text-[#023169] hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700/50"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8 ring-2 ring-[#023169]/20 dark:ring-[#4A9EFF]/30">
                        <AvatarImage
                          src={currentUser.avatar ?? undefined}
                          alt={currentUser.name}
                        />
                        <AvatarFallback className="bg-[#023169] dark:bg-[#4A9EFF] text-white text-sm font-medium">
                          {getUserInitials(currentUser.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="text-left hidden md:block">
                        <p className="text-sm font-medium text-[#023169] dark:text-white">
                          {currentUser.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {currentUser.email}
                        </p>
                      </div>

                      <ChevronDown
                        size={16}
                        className="text-gray-500 dark:text-gray-400 transition-transform duration-200"
                      />
                    </div>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56 shadow-lg">
                  <DropdownMenuLabel className="pb-2">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {currentUser.name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {currentUser.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Profile Settings
                  </DropdownMenuItem>

                  <DropdownMenuItem className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Preferences
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-600 dark:text-red-400 cursor-pointer focus:bg-red-50 dark:focus:bg-red-900/20"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <div className="p-6 h-full">{children ?? <Outlet />}</div>
        </main>
      </div>
    </div>
  );
}