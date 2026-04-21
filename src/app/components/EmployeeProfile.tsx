import { useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Award, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceHistory = [
  { month: 'Jan', score: 85 },
  { month: 'Feb', score: 87 },
  { month: 'Mar', score: 89 },
  { month: 'Apr', score: 90 },
  { month: 'May', score: 91 },
  { month: 'Jun', score: 92 },
];

const attendanceRecords = [
  { date: 'Mon, Apr 7', checkIn: '09:00 AM', checkOut: '06:15 PM', hours: '9h 15m', status: 'Present' },
  { date: 'Tue, Apr 8', checkIn: '08:55 AM', checkOut: '06:00 PM', hours: '9h 5m', status: 'Present' },
  { date: 'Wed, Apr 9', checkIn: '09:10 AM', checkOut: '06:30 PM', hours: '9h 20m', status: 'Present' },
  { date: 'Thu, Apr 10', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: '9h 0m', status: 'Present' },
  { date: 'Fri, Apr 11', checkIn: '-', checkOut: '-', hours: '-', status: 'On Leave' },
];

const tasks = [
  { id: 1, title: 'Complete Q2 Performance Reviews', deadline: 'Apr 20, 2026', status: 'In Progress', progress: 60 },
  { id: 2, title: 'Update Employee Handbook', deadline: 'Apr 25, 2026', status: 'Completed', progress: 100 },
  { id: 3, title: 'Implement New Onboarding Process', deadline: 'May 5, 2026', status: 'In Progress', progress: 35 },
  { id: 4, title: 'Budget Planning for Q3', deadline: 'Apr 30, 2026', status: 'Not Started', progress: 0 },
];

interface EmployeeProfileProps {
  employeeId: number;
  onBack: () => void;
}

export function EmployeeProfile({ employeeId, onBack }: EmployeeProfileProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'performance' | 'tasks'>('overview');

  const employee = {
    id: employeeId,
    name: 'Sarah Johnson',
    role: 'Senior Developer',
    department: 'Engineering',
    email: 'sarah.j@company.com',
    phone: '+1 234 567 8900',
    location: 'San Francisco, CA',
    joinDate: 'Jan 15, 2024',
    status: 'Active',
    performance: 92,
    attendance: 96,
    avatar: 'SJ',
    color: 'from-chart-1 to-chart-2',
    manager: 'Michael Chen',
    employeeId: 'EMP-1247',
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Award },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'performance', label: 'Performance', icon: TrendingUp },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Employees</span>
      </button>

      {/* Profile Header */}
      <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-gradient-from/10 to-primary-gradient-to/10 rounded-full -mr-32 -mt-32 blur-3xl lg:block hidden" />

        <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Avatar */}
          <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br ${employee.color} flex items-center justify-center text-white font-bold text-2xl sm:text-3xl shadow-xl flex-shrink-0`}>
            {employee.avatar}
          </div>

          {/* Info */}
          <div className="flex-1 w-full text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold mb-2">{employee.name}</h1>
                <p className="text-base sm:text-lg text-muted-foreground mb-1">{employee.role}</p>
                <p className="text-sm text-muted-foreground">
                  {employee.department} • {employee.employeeId}
                </p>
              </div>
              <span className="px-4 py-2 rounded-xl bg-success-light text-success font-medium text-sm">
                {employee.status}
              </span>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-xl md:bg-transparent md:p-0">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider font-semibold">Email</p>
                  <p className="text-sm font-medium truncate">{employee.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-xl md:bg-transparent md:p-0">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider font-semibold">Phone</p>
                  <p className="text-sm font-medium truncate">{employee.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-xl md:bg-transparent md:p-0">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider font-semibold">Location</p>
                  <p className="text-sm font-medium truncate">{employee.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Performance Score</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold">{employee.performance}/100</h3>
            <p className="text-xs text-success font-medium">⬆ 5%</p>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-chart-1 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Attendance Rate</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-bold">{employee.attendance}%</h3>
            <p className="text-xs text-success font-medium">⬆ 2%</p>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-chart-3 to-chart-4 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-1">Join Date</p>
          <h3 className="text-2xl font-bold">{employee.joinDate}</h3>
          <p className="text-xs text-muted-foreground mt-1">Reporting to {employee.manager}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
        {/* Tab Headers */}
        <div className="border-b border-border overflow-x-auto no-scrollbar">
          <div className="flex min-w-max sm:min-w-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-4 font-medium transition-all text-sm sm:text-base ${
                    isActive
                      ? 'text-primary border-b-2 border-primary bg-primary/5'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold mb-4">Employee Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Employee ID</span>
                      <span className="font-medium">{employee.employeeId}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Department</span>
                      <span className="font-medium">{employee.department}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Position</span>
                      <span className="font-medium">{employee.role}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Manager</span>
                      <span className="font-medium">{employee.manager}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Join Date</span>
                      <span className="font-medium">{employee.joinDate}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="p-4 bg-success-light rounded-xl">
                      <p className="text-sm text-success mb-1">Tasks Completed</p>
                      <p className="text-2xl font-bold text-success">24/30</p>
                    </div>
                    <div className="p-4 bg-warning-light rounded-xl">
                      <p className="text-sm text-warning mb-1">Pending Reviews</p>
                      <p className="text-2xl font-bold text-warning">3</p>
                    </div>
                    <div className="p-4 bg-accent-light rounded-xl">
                      <p className="text-sm text-accent mb-1">Team Projects</p>
                      <p className="text-2xl font-bold text-accent">5</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Attendance Tab */}
          {activeTab === 'attendance' && (
            <div className="space-y-4">
              <h3 className="font-bold mb-4">Recent Attendance</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Check In</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Check Out</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Hours</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceRecords.map((record, index) => (
                      <tr key={index} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{record.date}</td>
                        <td className="py-3 px-4">{record.checkIn}</td>
                        <td className="py-3 px-4">{record.checkOut}</td>
                        <td className="py-3 px-4">{record.hours}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              record.status === 'Present'
                                ? 'bg-success-light text-success'
                                : 'bg-warning-light text-warning'
                            }`}
                          >
                            {record.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Performance Tab */}
          {activeTab === 'performance' && (
            <div className="space-y-6">
              <h3 className="font-bold mb-4">Performance Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#0d9488" strokeWidth={3} dot={{ fill: '#0d9488', r: 6 }} />
                </LineChart>
              </ResponsiveContainer>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-xl">
                  <p className="text-sm text-muted-foreground mb-2">Task Completion Rate</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold">94%</p>
                    <p className="text-sm text-success mb-1">⬆ 3%</p>
                  </div>
                </div>
                <div className="p-4 bg-muted rounded-xl">
                  <p className="text-sm text-muted-foreground mb-2">Deadline Adherence</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold">91%</p>
                    <p className="text-sm text-success mb-1">⬆ 5%</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tasks Tab */}
          {activeTab === 'tasks' && (
            <div className="space-y-4">
              <h3 className="font-bold mb-4">Current Tasks</h3>
              {tasks.map((task) => (
                <div key={task.id} className="p-4 bg-muted rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium mb-1">{task.title}</h4>
                      <p className="text-sm text-muted-foreground">Due: {task.deadline}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        task.status === 'Completed'
                          ? 'bg-success-light text-success'
                          : task.status === 'In Progress'
                          ? 'bg-warning-light text-warning'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{task.progress}%</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
