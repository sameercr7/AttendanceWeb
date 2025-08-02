import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  FolderOpen, 
  Clock, 
  Play, 
  Pause, 
  Plus, 
  Filter, 
  Search,
  Calendar,
  Users,
  MoreHorizontal
} from 'lucide-react';
import { mockEmployees } from '../mockData';

const Projects = ({ user, userRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTimers, setActiveTimers] = useState(new Set());

  // Get projects based on user role
  const getProjects = () => {
    if (userRole === 'admin') {
      // Admin sees all projects from all employees
      return mockEmployees.flatMap(employee => 
        employee.projects.map(project => ({
          ...project,
          assignedTo: employee.name,
          assignedToRole: employee.role,
          assignedToImage: employee.profileImage
        }))
      );
    } else {
      // Employee sees only their projects
      return user.projects || [];
    }
  };

  const projects = getProjects();

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.projectId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || project.status.toLowerCase().includes(filterStatus.toLowerCase());
    return matchesSearch && matchesFilter;
  });

  const handleTimerToggle = (projectId) => {
    setActiveTimers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(projectId)) {
        newSet.delete(projectId);
      } else {
        newSet.add(projectId);
      }
      return newSet;
    });
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in progress': return 'bg-[#FED7AA] text-[#F97316]';
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (progress) => {
    if (progress >= 90) return 'border-green-500';
    if (progress >= 60) return 'border-[#F97316]';
    if (progress >= 30) return 'border-yellow-500';
    return 'border-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center text-sm text-[#6B7280] mb-2">
            <span>Home</span>
            <span className="mx-2">/</span>
            <span className="text-[#F97316]">Projects</span>
          </div>
          <h1 className="text-3xl font-bold text-[#1F2937]">Projects</h1>
          <p className="text-[#6B7280] mt-1">
            {userRole === 'admin' ? 'Manage all team projects' : 'Track your project progress'}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="border-[#F97316] text-[#F97316] hover:bg-[#FED7AA]">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          {userRole === 'admin' && (
            <Button className="bg-[#F97316] hover:bg-[#EA580C] text-white">
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Button>
          )}
        </div>
      </div>

      {/* Search and Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search projects..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="planning">Planning</option>
              <option value="ongoing">Ongoing</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Project Stats for Admin */}
      {userRole === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-[#F97316]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">{projects.length}</div>
                  <div className="text-sm text-[#6B7280]">Total Projects</div>
                </div>
                <FolderOpen className="h-8 w-8 text-[#F97316]" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">
                    {projects.filter(p => p.status === 'Completed').length}
                  </div>
                  <div className="text-sm text-[#6B7280]">Completed</div>
                </div>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">
                    {projects.filter(p => p.status === 'In Progress').length}
                  </div>
                  <div className="text-sm text-[#6B7280]">In Progress</div>
                </div>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-yellow-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">
                    {Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length)}%
                  </div>
                  <div className="text-sm text-[#6B7280]">Avg. Progress</div>
                </div>
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} className={`border-l-4 ${getPriorityColor(project.progress)} hover:shadow-lg transition-shadow`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-[#1F2937] text-lg">{project.name}</CardTitle>
                  <div className="text-sm text-[#6B7280]">{project.projectId}</div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between mt-2">
                <Badge className={getStatusColor(project.status)}>
                  {project.status}
                </Badge>
                {userRole === 'admin' && project.assignedTo && (
                  <div className="flex items-center space-x-2">
                    <img 
                      src={project.assignedToImage} 
                      alt={project.assignedTo}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs text-[#6B7280]">{project.assignedTo}</span>
                  </div>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#6B7280]">Progress</span>
                  <span className="text-sm font-medium text-[#1F2937]">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2">
                  <div 
                    className="h-full bg-[#F97316] rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  />
                </Progress>
              </div>

              {/* Time Tracking */}
              <div className="bg-[#F9FAFB] p-3 rounded-lg space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-[#6B7280]">
                    <Clock className="mr-1 h-3 w-3" />
                    Today
                  </div>
                  <span className="font-medium text-[#1F2937]">{project.todayHours}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7280]">Total</span>
                  <span className="font-medium text-[#1F2937]">{project.totalHours}</span>
                </div>
                {project.deadline && (
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-[#6B7280]">
                      <Calendar className="mr-1 h-3 w-3" />
                      Deadline
                    </div>
                    <span className="text-xs text-[#F97316]">{new Date(project.deadline).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              {/* Timer Button */}
              <Button
                onClick={() => handleTimerToggle(project.id)}
                className={`w-full ${
                  activeTimers.has(project.id)
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-[#F97316] hover:bg-[#EA580C]'
                } text-white transition-colors`}
              >
                {activeTimers.has(project.id) ? (
                  <>
                    <Pause className="mr-2 h-4 w-4" />
                    Stop Timer
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Start Timer
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Projects Message */}
      {filteredProjects.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FolderOpen className="mx-auto h-16 w-16 text-[#6B7280] mb-4" />
            <h3 className="text-lg font-medium text-[#1F2937] mb-2">No projects found</h3>
            <p className="text-[#6B7280]">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria.' 
                : userRole === 'admin' 
                  ? 'Create a new project to get started.' 
                  : 'No projects assigned to you yet.'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Projects;