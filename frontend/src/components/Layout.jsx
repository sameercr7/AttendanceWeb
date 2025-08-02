import React from 'react';
import { Button } from './ui/button';
import { 
  Building, 
  Home, 
  FolderOpen, 
  Calendar, 
  Users, 
  Bell, 
  Sun, 
  LogOut,
  User
} from 'lucide-react';
import { toast } from '../hooks/use-toast';

const Layout = ({ children, user, userRole, currentPage, onPageChange, onLogout }) => {
  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit'
  });

  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'short' });

  const handleLogout = () => {
    toast({
      title: "Logged out successfully",
      description: "See you next time!",
    });
    onLogout();
  };

  const navigationItems = userRole === 'admin' ? [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'leave', label: 'Leave', icon: Calendar },
    { id: 'team', label: 'Team', icon: Users },
  ] : [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'leave', label: 'Leave', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 fixed w-full top-0 z-50">
        <div className="max-w-full mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Building className="h-8 w-8 text-[#F97316]" />
              <span className="text-2xl font-bold text-[#1F2937]">MSCAPE</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'bg-[#F97316] text-white shadow-md' 
                        : 'text-[#6B7280] hover:text-[#F97316] hover:bg-[#FED7AA]/20'
                    }`}
                    onClick={() => onPageChange(item.id)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </nav>

            {/* Right section */}
            <div className="flex items-center space-x-4">
              {/* Date/Time */}
              <div className="hidden lg:flex items-center space-x-2 text-[#6B7280] text-sm">
                <Sun className="h-4 w-4 text-[#F97316]" />
                <span>{currentDate} | {currentTime} {currentDay}</span>
              </div>

              {/* Notifications */}
              <div className="relative">
                <Bell className="h-5 w-5 text-[#6B7280] hover:text-[#F97316] cursor-pointer transition-colors" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-[#F97316] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">3</span>
                </div>
              </div>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <img 
                  src={user.profileImage || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&auto=format"} 
                  alt="Profile" 
                  className="h-8 w-8 rounded-full object-cover"
                />
                <div className="hidden md:block text-right">
                  <div className="text-sm font-medium text-[#1F2937]">
                    {user.name || user.username}
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    {user.role || (userRole === 'admin' ? 'Administrator' : 'Employee')}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-[#6B7280] hover:text-[#F97316] p-2"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex items-center justify-around">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`flex flex-col items-center space-y-1 p-2 ${
                  isActive ? 'text-[#F97316]' : 'text-[#6B7280]'
                }`}
                onClick={() => onPageChange(item.id)}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;