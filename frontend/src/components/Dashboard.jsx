import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Clock, 
  LogIn, 
  LogOut, 
  Calendar, 
  Users, 
  FolderOpen, 
  CalendarDays,
  MessageCircle,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';
import { mockEmployees, mockLeaveRequests, mockMeetings, mockHolidays } from '../mockData';

const Dashboard = ({ user, userRole }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [workingTime, setWorkingTime] = useState("06:43:37");
  const [isPunchedIn, setIsPunchedIn] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      if (isPunchedIn) {
        // Update working time (mock increment)
        const now = new Date();
        const punchInTime = new Date();
        punchInTime.setHours(10, 5, 0); // 10:05 AM punch in time
        const diff = now - punchInTime;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setWorkingTime(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isPunchedIn]);

  const handlePunchToggle = () => {
    setIsPunchedIn(!isPunchedIn);
  };

  // Get current user data for employee view
  const currentUserData = userRole === 'employee' ? user : mockEmployees[0];
  
  // Admin dashboard stats
  const totalEmployees = mockEmployees.length;
  const presentToday = mockEmployees.filter(emp => emp.attendanceToday.status === "Working").length;
  const onLeave = mockLeaveRequests.filter(req => req.status === "Approved").length;
  const pendingLeaves = mockLeaveRequests.filter(req => req.status === "Pending").length;

  if (userRole === 'admin') {
    return (
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-[#F97316] to-[#FB923C] text-white rounded-2xl p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Hi, Administrator</h1>
              <h2 className="text-4xl font-bold mb-1">Good Morning</h2>
              <p className="text-xl opacity-90">Manage your team effectively</p>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center">
                <Users className="w-16 h-16" />
              </div>
            </div>
          </div>
        </div>

        {/* Admin Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-[#F97316]">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[#6B7280]">Total Employees</CardTitle>
              <Users className="h-4 w-4 text-[#F97316]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#1F2937]">{totalEmployees}</div>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-full bg-[#FED7AA] rounded-full h-2">
                  <div className="bg-[#F97316] h-2 rounded-full w-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[#6B7280]">Present Today</CardTitle>
              <LogIn className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#1F2937]">{presentToday}</div>
              <p className="text-xs text-[#6B7280] mt-1">
                {Math.round((presentToday / totalEmployees) * 100)}% attendance
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[#6B7280]">On Leave</CardTitle>
              <Calendar className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#1F2937]">{onLeave}</div>
              <p className="text-xs text-[#6B7280] mt-1">Approved today</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[#6B7280]">Pending Requests</CardTitle>
              <Clock className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#1F2937]">{pendingLeaves}</div>
              <p className="text-xs text-[#6B7280] mt-1">Awaiting approval</p>
            </CardContent>
          </Card>
        </div>

        {/* Team Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Present Today */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-[#1F2937] flex items-center">
                  <Users className="mr-2 h-5 w-5 text-[#F97316]" />
                  Team Status Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockEmployees.map((employee) => (
                    <div key={employee.id} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={employee.profileImage} 
                          alt={employee.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-medium text-[#1F2937]">{employee.name}</div>
                          <div className="text-sm text-[#6B7280]">{employee.role}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          employee.workMode === 'Office' ? 'bg-green-100 text-green-800' :
                          employee.workMode === 'Home' ? 'bg-blue-100 text-blue-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {employee.workMode}
                        </div>
                        <div className={`w-3 h-3 rounded-full ${employee.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            {/* Pending Approvals */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#1F2937] text-sm">Pending Approvals</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockLeaveRequests.filter(req => req.status === "Pending").map((request) => (
                  <div key={request.id} className="bg-[#FED7AA] p-3 rounded-lg">
                    <div className="font-medium text-[#1F2937] text-sm">{request.employeeName}</div>
                    <div className="text-xs text-[#6B7280]">{request.type} - {request.days} days</div>
                    <div className="flex space-x-2 mt-2">
                      <Button size="xs" className="bg-[#F97316] hover:bg-[#EA580C] text-white text-xs px-2 py-1 h-6">
                        Approve
                      </Button>
                      <Button size="xs" variant="outline" className="text-xs px-2 py-1 h-6">
                        Decline
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#1F2937] text-sm">Today's Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">Average Hours</span>
                    <span className="text-sm font-medium text-[#1F2937]">7.5 hrs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">On Time</span>
                    <span className="text-sm font-medium text-green-600">{presentToday}/{totalEmployees}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">Late Arrivals</span>
                    <span className="text-sm font-medium text-red-600">0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Employee Dashboard
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Attendance Widget */}
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-[#1F2937]">Attendance</CardTitle>
            <ChevronRight className="h-4 w-4 text-[#6B7280]" />
          </CardHeader>
          <CardContent className="text-center">
            {/* Circular Progress Ring */}
            <div className="relative w-48 h-48 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#FED7AA"
                  strokeWidth="6"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#F97316"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray="264"
                  strokeDashoffset="66"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-3xl font-bold text-[#1F2937]">{workingTime}</div>
                <div className="text-sm text-[#6B7280]">Working Hours</div>
              </div>
            </div>

            {/* Punch Status */}
            <div className="bg-[#1F2937] text-white p-3 rounded-lg mb-4">
              <div className="flex justify-between items-center">
                <div className="text-left">
                  <div className="text-xs opacity-75">Punch in</div>
                  <div className="font-medium">{currentUserData.attendanceToday.punchIn}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs opacity-75">Punch out</div>
                  <div className="font-medium">{currentUserData.attendanceToday.punchOut || "00:00"}</div>
                </div>
              </div>
            </div>

            <Button
              onClick={handlePunchToggle}
              className={`w-full ${
                isPunchedIn 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-[#F97316] hover:bg-[#EA580C]'
              } text-white`}
            >
              {isPunchedIn ? (
                <>
                  <LogOut className="mr-2 h-4 w-4" />
                  Punch Out
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Punch In
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Center Column - Welcome & Status */}
      <div className="space-y-6">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-[#F97316] to-[#FB923C] text-white rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold mb-1">Hi, {currentUserData.name}</h1>
              <h2 className="text-2xl font-bold mb-1">Good Morning</h2>
              <p className="text-sm opacity-90">Have a good day</p>
            </div>
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
              <Clock className="w-10 h-10" />
            </div>
          </div>
        </div>

        {/* Quick Status Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#FED7AA] rounded-full -translate-y-8 translate-x-8"></div>
            <CardContent className="p-4 relative">
              <FolderOpen className="h-6 w-6 text-[#F97316] mb-2" />
              <div className="text-sm font-medium text-[#1F2937]">Project</div>
              <div className="text-xs text-[#6B7280]">Active: {currentUserData.projects.length}</div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#FED7AA] rounded-full -translate-y-8 translate-x-8"></div>
            <CardContent className="p-4 relative">
              <Calendar className="h-6 w-6 text-[#F97316] mb-2" />
              <div className="text-sm font-medium text-[#1F2937]">Leave</div>
              <div className="flex items-center space-x-1">
                <div className="text-xs text-[#6B7280]">Last:</div>
                <div className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded">Denied</div>
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#FED7AA] rounded-full -translate-y-8 translate-x-8"></div>
            <CardContent className="p-4 relative">
              <CalendarDays className="h-6 w-6 text-[#F97316] mb-2" />
              <div className="text-sm font-medium text-[#1F2937]">Holiday</div>
              <div className="text-xs text-[#6B7280]">Next: Christmas</div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#FED7AA] rounded-full -translate-y-8 translate-x-8"></div>
            <CardContent className="p-4 relative">
              <MessageCircle className="h-6 w-6 text-[#F97316] mb-2" />
              <div className="text-sm font-medium text-[#1F2937]">Meeting</div>
              <div className="text-xs text-[#6B7280]">Today: {mockMeetings.length}</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Column - Calendar & Leave Stats */}
      <div className="space-y-6">
        {/* Calendar Widget */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#1F2937] text-sm">Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-4">
              <div className="text-2xl font-bold text-[#1F2937]">November 2024</div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                <div key={day} className="p-2 font-medium text-[#6B7280]">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {Array.from({length: 30}, (_, i) => i + 1).map((day) => (
                <div 
                  key={day} 
                  className={`p-2 rounded ${
                    day === 20 ? 'bg-[#F97316] text-white' : 'text-[#1F2937] hover:bg-[#FED7AA]'
                  } cursor-pointer transition-colors`}
                >
                  {day}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Leave Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#1F2937] text-sm">Leave Balance</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#FED7AA"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#F97316"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray="251"
                  strokeDashoffset="50"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-[#1F2937]">{currentUserData.leaveBalance.remaining}</div>
                <div className="text-xs text-[#6B7280]">Days Left</div>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Total</span>
                <span className="text-[#1F2937] font-medium">{currentUserData.leaveBalance.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Used</span>
                <span className="text-[#1F2937] font-medium">{currentUserData.leaveBalance.used}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Remaining</span>
                <span className="text-[#F97316] font-medium">{currentUserData.leaveBalance.remaining}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;