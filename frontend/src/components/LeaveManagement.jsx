import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Calendar, 
  Plus, 
  FileText, 
  Clock, 
  CheckCircle, 
  XCircle,
  Download,
  Search,
  Filter
} from 'lucide-react';
import { mockLeaveRequests, mockEmployees } from '../mockData';

const LeaveManagement = ({ user, userRole }) => {
  const [showNewLeaveForm, setShowNewLeaveForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [newLeave, setNewLeave] = useState({
    type: 'Annual Leave',
    startDate: '',
    endDate: '',
    reason: '',
    days: 0
  });

  // Get leave requests based on user role
  const getLeaveRequests = () => {
    if (userRole === 'admin') {
      return mockLeaveRequests;
    } else {
      return mockLeaveRequests.filter(request => request.employeeId === user.id);
    }
  };

  const leaveRequests = getLeaveRequests();
  const currentUserData = userRole === 'employee' ? user : mockEmployees[0];

  const filteredRequests = leaveRequests.filter(request => {
    const matchesSearch = request.employeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || request.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleDateChange = (field, value) => {
    setNewLeave(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'startDate' || field === 'endDate') {
        if (updated.startDate && updated.endDate) {
          const start = new Date(updated.startDate);
          const end = new Date(updated.endDate);
          const timeDiff = end.getTime() - start.getTime();
          const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
          updated.days = dayDiff > 0 ? dayDiff : 0;
        }
      }
      return updated;
    });
  };

  const handleSubmitLeave = (e) => {
    e.preventDefault();
    // Here you would typically send the request to the backend
    console.log('New leave request:', newLeave);
    setShowNewLeaveForm(false);
    setNewLeave({
      type: 'Annual Leave',
      startDate: '',
      endDate: '',
      reason: '',
      days: 0
    });
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'denied': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'denied': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  // Calculate leave stats
  const totalRequests = leaveRequests.length;
  const approvedRequests = leaveRequests.filter(req => req.status === 'Approved').length;
  const pendingRequests = leaveRequests.filter(req => req.status === 'Pending').length;
  const deniedRequests = leaveRequests.filter(req => req.status === 'Denied').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center text-sm text-[#6B7280] mb-2">
            <span>Home</span>
            <span className="mx-2">/</span>
            <span className="text-[#F97316]">Leave Management</span>
          </div>
          <h1 className="text-3xl font-bold text-[#1F2937]">Leave Management</h1>
          <p className="text-[#6B7280] mt-1">
            {userRole === 'admin' ? 'Manage team leave requests' : 'Track your leave applications'}
          </p>
        </div>
        
        <Button 
          onClick={() => setShowNewLeaveForm(!showNewLeaveForm)}
          className="bg-[#F97316] hover:bg-[#EA580C] text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          {userRole === 'admin' ? 'New Leave Request' : 'Apply for Leave'}
        </Button>
      </div>

      {/* Leave Overview Stats */}
      {userRole === 'employee' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="relative w-24 h-24 mx-auto mb-4">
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
                    strokeDashoffset={251 - (currentUserData.leaveBalance.remaining / currentUserData.leaveBalance.total) * 251}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold text-[#1F2937]">{currentUserData.leaveBalance.remaining}</div>
                  <div className="text-xs text-[#6B7280]">Days</div>
                </div>
              </div>
              <div className="text-sm font-medium text-[#1F2937]">Remaining Leave</div>
              <div className="text-xs text-[#6B7280]">Out of {currentUserData.leaveBalance.total} days</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-[#1F2937]">{currentUserData.leaveBalance.used}</div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-500" />
                </div>
              </div>
              <div className="text-sm font-medium text-[#1F2937]">Used This Year</div>
              <div className="text-xs text-[#6B7280]">Annual: {currentUserData.leaveBalance.annual}, Sick: {currentUserData.leaveBalance.sick}</div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-[#F97316]">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-[#1F2937]">{currentUserData.leaveBalance.total}</div>
                <div className="w-10 h-10 bg-[#FED7AA] rounded-full flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#F97316]" />
                </div>
              </div>
              <div className="text-sm font-medium text-[#1F2937]">Total Entitlement</div>
              <div className="text-xs text-[#6B7280]">Per year allocation</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Admin Stats */}
      {userRole === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-[#F97316]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">{totalRequests}</div>
                  <div className="text-sm text-[#6B7280]">Total Requests</div>
                </div>
                <FileText className="h-8 w-8 text-[#F97316]" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-yellow-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">{pendingRequests}</div>
                  <div className="text-sm text-[#6B7280]">Pending Approval</div>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-green-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">{approvedRequests}</div>
                  <div className="text-sm text-[#6B7280]">Approved</div>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-red-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-[#1F2937]">{deniedRequests}</div>
                  <div className="text-sm text-[#6B7280]">Denied</div>
                </div>
                <XCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* New Leave Application Form */}
      {showNewLeaveForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-[#1F2937]">New Leave Application</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitLeave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="leaveType" className="text-[#1F2937]">Leave Type</Label>
                  <select
                    id="leaveType"
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
                    value={newLeave.type}
                    onChange={(e) => setNewLeave(prev => ({ ...prev, type: e.target.value }))}
                  >
                    <option value="Annual Leave">Annual Leave</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Personal Leave">Personal Leave</option>
                    <option value="Emergency Leave">Emergency Leave</option>
                  </select>
                </div>
                
                <div>
                  <Label className="text-[#1F2937]">Duration: {newLeave.days} day(s)</Label>
                  <div className="mt-1 text-sm text-[#6B7280]">
                    Will be calculated based on dates selected
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate" className="text-[#1F2937]">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newLeave.startDate}
                    onChange={(e) => handleDateChange('startDate', e.target.value)}
                    className="mt-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="endDate" className="text-[#1F2937]">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newLeave.endDate}
                    onChange={(e) => handleDateChange('endDate', e.target.value)}
                    className="mt-1 focus:ring-[#F97316] focus:border-[#F97316]"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reason" className="text-[#1F2937]">Reason for Leave</Label>
                <Textarea
                  id="reason"
                  placeholder="Please provide a reason for your leave request..."
                  value={newLeave.reason}
                  onChange={(e) => setNewLeave(prev => ({ ...prev, reason: e.target.value }))}
                  className="mt-1 focus:ring-[#F97316] focus:border-[#F97316] min-h-[100px]"
                  required
                />
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowNewLeaveForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-[#F97316] hover:bg-[#EA580C] text-white"
                >
                  Submit Application
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                placeholder={userRole === 'admin' ? "Search by employee or leave type..." : "Search leave requests..."}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex space-x-3">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] focus:border-[#F97316] outline-none"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="denied">Denied</option>
              </select>
              <Button variant="outline" className="border-[#F97316] text-[#F97316] hover:bg-[#FED7AA]">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leave Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    {userRole === 'admin' && (
                      <div>
                        <div className="font-medium text-[#1F2937]">{request.employeeName}</div>
                        <div className="text-sm text-[#6B7280]">Employee ID: {request.employeeId}</div>
                      </div>
                    )}
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(request.status)}>
                        {getStatusIcon(request.status)}
                        <span className="ml-1">{request.status}</span>
                      </Badge>
                      <Badge variant="outline" className="text-[#F97316] border-[#F97316]">
                        {request.type}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-[#6B7280]">Start Date</div>
                      <div className="font-medium text-[#1F2937]">{new Date(request.startDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">End Date</div>
                      <div className="font-medium text-[#1F2937]">{new Date(request.endDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">Duration</div>
                      <div className="font-medium text-[#1F2937]">{request.days} day(s)</div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">Applied Date</div>
                      <div className="font-medium text-[#1F2937]">{new Date(request.appliedDate).toLocaleDateString()}</div>
                    </div>
                  </div>
                  
                  {request.reason && (
                    <div className="mt-3 p-3 bg-[#F9FAFB] rounded-lg">
                      <div className="text-[#6B7280] text-sm mb-1">Reason:</div>
                      <div className="text-[#1F2937] text-sm">{request.reason}</div>
                    </div>
                  )}
                </div>

                {userRole === 'admin' && request.status === 'Pending' && (
                  <div className="flex flex-col space-y-2 ml-4">
                    <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Approve
                    </Button>
                    <Button size="sm" variant="destructive">
                      <XCircle className="mr-2 h-4 w-4" />
                      Deny
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Requests Message */}
      {filteredRequests.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Calendar className="mx-auto h-16 w-16 text-[#6B7280] mb-4" />
            <h3 className="text-lg font-medium text-[#1F2937] mb-2">No leave requests found</h3>
            <p className="text-[#6B7280]">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria.' 
                : userRole === 'admin' 
                  ? 'No leave requests from the team yet.' 
                  : 'You haven\'t applied for any leave yet.'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default LeaveManagement;