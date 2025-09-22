import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Separator } from "~/components/ui/separator";
import {
  BarChart3,
  Users,
  Calendar,
  TrendingUp,
  MessageSquare,
  FileText,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function Test() {
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Test Page
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          This is a test page to demonstrate the sidebar layout with proper dark
          mode support.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Total Users
            </CardTitle>
            <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              2,350
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400">+20.1%</span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Meetings
            </CardTitle>
            <Calendar className="h-4 w-4 text-green-600 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              48
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400">+12%</span>{" "}
              this week
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Chat Sessions
            </CardTitle>
            <MessageSquare className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              124
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              <span className="text-green-600 dark:text-green-400">+8.2%</span>{" "}
              today
            </p>
          </CardContent>
        </Card>

        {/* <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Active Projects
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              12
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              <span className="text-red-600 dark:text-red-400">-2</span> from
              last week
            </p>
          </CardContent>
        </Card> */}
      </div>

      {/* Main Content Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* <Card className="lg:col-span-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">
              Recent Activities
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Latest activities from your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  New meeting scheduled with Development Team
                </p>
                <div className="flex items-center space-x-2">
                  <Clock className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    2 hours ago
                  </p>
                </div>
              </div>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              >
                Meeting
              </Badge>
            </div>

            <Separator className="bg-gray-200 dark:bg-gray-700" />

            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Chatbot conversation completed
                </p>
                <div className="flex items-center space-x-2">
                  <Clock className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    4 hours ago
                  </p>
                </div>
              </div>
              <Badge
                variant="secondary"
                className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
              >
                Chatbot
              </Badge>
            </div>

            <Separator className="bg-gray-200 dark:bg-gray-700" />

            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Document template updated
                </p>
                <div className="flex items-center space-x-2">
                  <Clock className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    1 day ago
                  </p>
                </div>
              </div>
              <Badge
                variant="secondary"
                className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
              >
                Document
              </Badge>
            </div>
          </CardContent>
        </Card> */}

        {/* Quick Actions */}
        {/* <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">
              Quick Actions
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Meeting
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Start Chat
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <FileText className="mr-2 h-4 w-4" />
              Create Document
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              View Reports
            </Button>
          </CardContent>
        </Card> */}
      </div>

      {/* Sample Content Section
      <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-gray-900 dark:text-white">
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            <span>Sample Content</span>
          </CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            This section demonstrates proper dark mode implementation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Halaman ini menunjukkan bahwa sidebar sudah berfungsi dengan baik dan tema dark mode 
            sudah diimplementasikan dengan proper. Semua komponen menggunakan warna yang konsisten 
            dan kontras yang baik untuk readability.
          </p>
          
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              Dark Mode Ready
            </Badge>
            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              Responsive Design
            </Badge>
            <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
              Modern UI
            </Badge>
          </div>
          
          <Separator className="bg-gray-200 dark:bg-gray-700" />
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Light Mode Features
              </h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Clean white background</li>
                <li>• High contrast text</li>
                <li>• Professional appearance</li>
              </ul>
            </div>
            
            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Dark Mode Features  
              </h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• Easy on the eyes</li>
                <li>• Proper color contrast</li>
                <li>• Consistent theming</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}
