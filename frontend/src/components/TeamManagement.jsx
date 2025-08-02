import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  Trash2
} from 'lucide-react';
import { mockEmployees, mockLeaveRequests } from '../mockData';

const TeamManagement = ({ user, userRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const filteredEmployees = mockEmployees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || employee.department.toLowerCase() === filterDepartment.toLowerCase();
    return matchesSearch && matchesDepartment;
  });

  // Get unique departments
  const departments = [...new Set(mockEmployees.map(emp => emp.department))];

  const getWorkModeColor = (workMode) => {
    switch (workMode) {
      case 'Office': return 'bg-green-100 text-green-800';
      case 'Home': return 'bg-blue-100 text-blue-800';
      case 'Field': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (isOnline) => {
    return isOnline ? 'bg-green-500' : 'bg-gray-400';
  };

  // Calculate team stats
  const totalEmployees = mockEmployees.length;
  const presentToday = mockEmployees.filter(emp => emp.attendanceToday.status === "Working" || emp.attendanceToday.status === "Completed").length;
  const workingFromHome = mockEmployees.filter(emp => emp.workMode === "Home").length;
  const onLeave = mockLeaveRequests.filter(req => req.status === "Approved" && new Date(req.startDate) <= new Date() && new Date(req.endDate) >= new Date()).length;

  if (userRole !== 'admin') {
    return (
      <div className="text-center py-12">
        <Users className="mx-auto h-16 w-16 text-[#6B7280] mb-4" />
        <h3 className="text-lg font-medium text-[#1F2937] mb-2">Access Denied</h3>
        <p className="text-[#6B7280]">You need administrator privileges to view team management.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center text-sm text-[#6B7280] mb-2">
            <span>Home</span>
            <span className="mx-2">/</span>
            <span className="text-[#F97316]">Team Management</span>
          </div>
          <h1 className="text-3xl font-bold text-[#1F2937]">Team Management</h1>
          <p className="text-[#6B7280] mt-1">Manage your team members and monitor their activities</p>
        </div>
        
        <Button className="bg-[#F97316] hover:bg-[#EA580C] text-white">
          <UserPlus className="mr-2 h-4 w-4" />
          Add Employee
        </Button>
      </div>

      {/* Team Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-[#F97316]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-[#1F2937]">{totalEmployees}</div>
                <div className="text-sm text-[#6B7280]">Total Employees</div>
              </div>
              <Users className="h-8 w-8 text-[#F97316]" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-[#1F2937]">{presentToday}</div>
                <div className="text-sm text-[#6B7280]">Present Today</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-[#1F2937]">{workingFromHome}</div>
                <div className="text-sm text-[#6B7280]">Working From Home</div>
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
                <div className="text-2xl font-bold text-[#1F2937]">{onLeave}</div>
                <div className="text-sm text-[#6B7280]">On Leave</div>
              </div>
              <Calendar className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search employees by name, role, or email..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex space-x-3">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
              >
                <option value="all">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept.toLowerCase()}>{dept}</option>
                ))}
              </select>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-[#F97316] text-white' : 'border-[#F97316] text-[#F97316]'}
              >
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-[#F97316] text-white' : 'border-[#F97316] text-[#F97316]'}
              >
                List
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Grid/List View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <Card key={employee.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src={employee.profileImage} 
                        alt={employee.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusIcon(employee.isOnline)} rounded-full border-2 border-white`}></div>
                    </div>
                    <div>
                      <CardTitle className="text-[#1F2937] text-lg">{employee.name}</CardTitle>
                      <div className="text-sm text-[#6B7280]">{employee.role}</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <Badge className={getWorkModeColor(employee.workMode)}>
                    {employee.workMode}
                  </Badge>
                  <Badge variant="outline" className="text-[#F97316] border-[#F97316]">
                    {employee.department}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2 text-[#6B7280]">
                    <Mail className="h-3 w-3" />
                    <span>{employee.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[#6B7280]">
                    <Phone className="h-3 w-3" />
                    <span>{employee.phone}</span>
                  </div>
                </div>

                <div className="bg-[#F9FAFB] p-3 rounded-lg">
                  <div className="text-xs font-medium text-[#1F2937] mb-2">Today's Activity</div>
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <div className="text-[#6B7280]">Punch In</div>
                      <div className="font-medium text-[#1F2937]">{employee.attendanceToday.punchIn}</div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">Working Hours</div>
                      <div className="font-medium text-[#1F2937]">{employee.attendanceToday.workingHours}</div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">Status</div>
                      <Badge className={`text-xs ${
                        employee.attendanceToday.status === 'Working' ? 'bg-green-100 text-green-800' :
                        employee.attendanceToday.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {employee.attendanceToday.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <Button variant="outline" size="sm" className="text-[#F97316] border-[#F97316] hover:bg-[#FED7AA]">
                    <Edit className="mr-2 h-3 w-3" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-50">
                    <Trash2 className="mr-2 h-3 w-3" />
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F9FAFB] border-b">
                  <tr>
                    <th className="text-left py-3 px-6 font-medium text-[#1F2937]">Employee</th>
                    <th className="text-left py-3 px-6 font-medium text-[#1F2937]">Department</th>
                    <th className="text-left py-3 px-6 font-medium text-[#1F2937]">Work Mode</th>
                    <th className="text-left py-3 px-6 font-medium text-[#1F2937]">Status</th>
                    <th className="text-left py-3 px-6 font-medium text-[#1F2937]">Today's Hours</th>
                    <th className="text-left py-3 px-6 font-medium text-[#1F2937]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee, index) => (
                    <tr key={employee.id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-[#F9FAFB]/50'}`}>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <img 
                              src={employee.profileImage} 
                              alt={employee.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusIcon(employee.isOnline)} rounded-full border-2 border-white`}></div>
                          </div>
                          <div>
                            <div className="font-medium text-[#1F2937]">{employee.name}</div>
                            <div className="text-sm text-[#6B7280]">{employee.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <Badge variant="outline" className="text-[#F97316] border-[#F97316]">
                          {employee.department}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={getWorkModeColor(employee.workMode)}>
                          {employee.workMode}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={`${
                          employee.attendanceToday.status === 'Working' ? 'bg-green-100 text-green-800' :
                          employee.attendanceToday.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {employee.attendanceToday.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-[#1F2937] font-medium">{employee.attendanceToday.workingHours}</div>
                        <div className="text-xs text-[#6B7280]">In: {employee.attendanceToday.punchIn}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="text-[#F97316] border-[#F97316] hover:bg-[#FED7AA]">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-50">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Employees Message */}
      {filteredEmployees.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="mx-auto h-16 w-16 text-[#6B7280] mb-4" />
            <h3 className="text-lg font-medium text-[#1F2937] mb-2">No employees found</h3>
            <p className="text-[#6B7280]">
              {searchTerm || filterDepartment !== 'all' 
                ? 'Try adjusting your search or filter criteria.' 
                : 'Add your first employee to get started.'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TeamManagement;