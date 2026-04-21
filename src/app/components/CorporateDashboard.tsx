import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  DollarSign,
  UserPlus,
  Building2,
  BarChart3,
  Settings,
  Search,
  Bell,
  ChevronDown,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const attendanceTrend = [
  { date: 'Mon', attendance: 95 },
  { date: 'Tue', attendance: 94 },
  { date: 'Wed', attendance: 96 },
  { date: 'Thu', attendance: 95 },
  { date: 'Fri', attendance: 92 },
  { date: 'Sat', attendance: 88 },
  { date: 'Sun', attendance: 85 },
];

const departmentData = [
  { name: 'Engineering', value: 320, color: '#2563eb' },
  { name: 'Sales', value: 180, color: '#10b981' },
  { name: 'Marketing', value: 120, color: '#f59e0b' },
  { name: 'HR', value: 45, color: '#8b5cf6' },
  { name: 'Finance', value: 80, color: '#ec4899' },
];

const recentCheckIns = [
  { name: 'Sarah Johnson', time: '09:00 AM', status: 'on-time' },
  { name: 'Michael Chen', time: '09:15 AM', status: 'on-time' },
  { name: 'Emma Williams', time: '09:30 AM', status: 'late' },
  { name: 'Robert Garcia', time: '08:55 AM', status: 'on-time' },
];

const leaveRequests = [
  { name: 'David Lee', type: 'Sick Leave', days: '2 days', date: 'Apr 20-21', status: 'pending' },
  { name: 'Lisa Anderson', type: 'Vacation', days: '5 days', date: 'May 1-5', status: 'pending' },
  { name: 'Tom Wilson', type: 'Personal', days: '1 day', date: 'Apr 22', status: 'pending' },
];

interface CorporateDashboardProps {
  onSwitchToPerformix?: () => void;
  onNavigate?: (page: string) => void;
}

export function CorporateDashboard({ onSwitchToPerformix, onNavigate }: CorporateDashboardProps = {}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'leaves', label: 'Leaves', icon: FileText },
    { id: 'payroll', label: 'Payroll', icon: DollarSign },
    { id: 'recruitment', label: 'Recruitment', icon: UserPlus },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex relative overflow-hidden">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 lg:relative lg:translate-x-0 w-64 bg-white border-r border-gray-200 h-full overflow-y-auto transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2563eb] rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">HR System</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            <XCircle className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate(item.id);
                      } else {
                        setActiveTab(item.id);
                      }
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#2563eb] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-600"
              >
                <LayoutDashboard className="w-6 h-6" />
              </button>

              {/* Search */}
              <div className="flex-1 max-w-xl hidden sm:block">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 border border-transparent focus:border-[#2563eb] focus:bg-white rounded-lg outline-none transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Design Switcher */}
              {onSwitchToPerformix && (
                <button
                  onClick={onSwitchToPerformix}
                  className="hidden sm:block px-4 py-2 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                >
                  Switch to Performix
                </button>
              )}

              {/* Notifications */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Profile */}
              <button className="flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors overflow-hidden">
                <div className="w-8 h-8 bg-[#2563eb] rounded-full flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                  JD
                </div>
                <div className="text-left hidden sm:block overflow-hidden">
                  <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
                  <p className="text-[10px] text-gray-500 truncate">HR Manager</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {/* Page Title */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Status as of {new Date().toLocaleDateString()}</p>
            </div>
            {onSwitchToPerformix && (
              <button
                onClick={onSwitchToPerformix}
                className="sm:hidden w-full px-4 py-2 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-lg text-sm font-medium"
              >
                Switch to Performix
              </button>
            )}
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
            {/* Total Employees */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#2563eb]" />
                </div>
                <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-md">↑ 12</span>
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Total Employees</p>
              <h3 className="text-2xl font-bold text-gray-900">745</h3>
            </div>

            {/* Active Employees */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-xs text-gray-500 font-medium">97.7%</span>
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Active</p>
              <h3 className="text-2xl font-bold text-gray-900">728</h3>
            </div>

            {/* On Leave */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-xs text-gray-500 font-medium">2.3%</span>
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">On Leave</p>
              <h3 className="text-2xl font-bold text-gray-900">17</h3>
            </div>

            {/* Attendance Today */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-xs text-green-600 font-medium">↑ 2%</span>
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Attendance</p>
              <h3 className="text-2xl font-bold text-gray-900">95.2%</h3>
            </div>

            {/* Payroll Summary */}
            <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow sm:col-span-2 xl:col-span-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-pink-600" />
                </div>
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">Payroll (MTD)</p>
              <h3 className="text-2xl font-bold text-gray-900">$485K</h3>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Attendance Trend */}
            <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Attendance Trend</h3>
                <p className="text-sm text-gray-600">Daily performance over last 7 days</p>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendanceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                    <XAxis dataKey="date" stroke="#6b7280" axisLine={false} tickLine={false} />
                    <YAxis stroke="#6b7280" axisLine={false} tickLine={false} domain={[80, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="attendance"
                      stroke="#2563eb"
                      strokeWidth={3}
                      dot={{ fill: '#2563eb', r: 4 }}
                      activeDot={{ r: 8 }}
                      name="Attendance %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Department Distribution */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Departments</h3>
                <p className="text-sm text-gray-600">Workforce distribution</p>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Check-ins */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Today's Activity</h3>
                <button className="text-sm text-[#2563eb] font-semibold hover:underline">View Log</button>
              </div>
              <div className="space-y-4">
                {recentCheckIns.map((checkIn, index) => (
                  <div key={index} className="flex items-center justify-between p-3.5 bg-gray-50/50 hover:bg-gray-50 rounded-xl transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2563eb] rounded-full flex items-center justify-center text-white text-xs font-bold group-hover:scale-110 transition-transform">
                        {checkIn.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{checkIn.name}</p>
                        <p className="text-xs text-gray-500">{checkIn.time}</p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        checkIn.status === 'on-time'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {checkIn.status === 'on-time' ? 'On Time' : 'Late'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Leave Requests */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Leave Requests</h3>
                <span className="px-2.5 py-1 bg-blue-50 text-[#2563eb] rounded-full text-xs font-bold">
                  {leaveRequests.length} Pending
                </span>
              </div>
              <div className="space-y-4">
                {leaveRequests.map((request, index) => (
                  <div key={index} className="p-4 bg-gray-50/50 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gray-200 rounded-lg flex items-center justify-center text-gray-600 font-bold text-xs">
                          {request.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{request.name}</p>
                          <p className="text-xs text-gray-500">{request.type} • {request.days}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-medium text-gray-400">{request.date}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold shadow-md shadow-green-600/10 transition-all">
                        Approve
                      </button>
                      <button className="py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg text-xs font-bold transition-all">
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
