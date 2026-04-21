import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, XCircle, AlertCircle, Filter, Download } from 'lucide-react';

const attendanceData = [
  { id: 1, date: 'Mon, Apr 14', employee: 'Sarah Johnson', checkIn: '08:55 AM', checkOut: '06:10 PM', hours: '9h 15m', status: 'Present' },
  { id: 2, date: 'Mon, Apr 14', employee: 'Michael Chen', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: '9h 0m', status: 'Present' },
  { id: 3, date: 'Mon, Apr 14', employee: 'Emma Williams', checkIn: '09:15 AM', checkOut: '06:30 PM', hours: '9h 15m', status: 'Late' },
  { id: 4, date: 'Mon, Apr 14', employee: 'James Brown', checkIn: '-', checkOut: '-', hours: '-', status: 'Absent' },
  { id: 5, date: 'Mon, Apr 14', employee: 'Olivia Davis', checkIn: '08:45 AM', checkOut: '06:00 PM', hours: '9h 15m', status: 'Present' },
];

const leaveRequests = [
  { id: 1, employee: 'Sarah Johnson', type: 'Vacation', from: 'Apr 20, 2026', to: 'Apr 22, 2026', days: 3, status: 'Pending', reason: 'Family vacation' },
  { id: 2, employee: 'Michael Chen', type: 'Sick Leave', from: 'Apr 15, 2026', to: 'Apr 15, 2026', days: 1, status: 'Approved', reason: 'Medical appointment' },
  { id: 3, employee: 'Emma Williams', type: 'Personal', from: 'Apr 25, 2026', to: 'Apr 26, 2026', days: 2, status: 'Pending', reason: 'Personal matter' },
  { id: 4, employee: 'James Brown', type: 'Vacation', from: 'May 1, 2026', to: 'May 5, 2026', days: 5, status: 'Rejected', reason: 'Conflict with project deadline' },
];

export function Attendance() {
  const [activeTab, setActiveTab] = useState<'today' | 'history' | 'leave'>('today');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present':
        return { icon: CheckCircle, color: 'bg-success-light text-success' };
      case 'Absent':
        return { icon: XCircle, color: 'bg-destructive/10 text-destructive' };
      case 'Late':
        return { icon: AlertCircle, color: 'bg-warning-light text-warning' };
      default:
        return { icon: Clock, color: 'bg-muted text-muted-foreground' };
    }
  };

  const getLeaveStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-success-light text-success';
      case 'Rejected':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-warning-light text-warning';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Attendance & Leave</h1>
          <p className="text-muted-foreground">Track employee attendance and manage leave requests</p>
        </div>
        <button className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
          <Download className="w-5 h-5" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-success-light flex items-center justify-center">
              <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-success" />
            </div>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Present Today</p>
          <h3 className="text-xl sm:text-3xl font-bold">1,189</h3>
          <p className="text-[10px] sm:text-xs text-success mt-1">95.3% rate</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-warning-light flex items-center justify-center">
              <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-warning" />
            </div>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Late Arrivals</p>
          <h3 className="text-xl sm:text-3xl font-bold">23</h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">1.8% of total</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-destructive" />
            </div>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Absent</p>
          <h3 className="text-xl sm:text-3xl font-bold">35</h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">2.8% of total</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">On Leave</p>
          <h3 className="text-xl sm:text-3xl font-bold">12</h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">Approved</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar bg-card border border-border rounded-xl p-1">
        <button
          onClick={() => setActiveTab('today')}
          className={`flex-1 min-w-[120px] sm:min-w-0 py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'today'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Today
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 min-w-[120px] sm:min-w-0 py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'history'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          History
        </button>
        <button
          onClick={() => setActiveTab('leave')}
          className={`flex-1 min-w-[120px] sm:min-w-0 py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'leave'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Leave Requests
        </button>
      </div>

      {/* Content */}
      {activeTab === 'today' && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h3 className="font-bold text-lg">Today's Attendance Log</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-sm">Employee</th>
                  <th className="text-left py-4 px-6 font-medium text-sm">Check In</th>
                  <th className="text-left py-4 px-6 font-medium text-sm">Check Out</th>
                  <th className="text-left py-4 px-6 font-medium text-sm">Hours Worked</th>
                  <th className="text-left py-4 px-6 font-medium text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((record) => {
                  const statusBadge = getStatusBadge(record.status);
                  const StatusIcon = statusBadge.icon;
                  return (
                    <tr key={record.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-6 font-medium">{record.employee}</td>
                      <td className="py-4 px-6 text-muted-foreground">{record.checkIn}</td>
                      <td className="py-4 px-6 text-muted-foreground">{record.checkOut}</td>
                      <td className="py-4 px-6 text-muted-foreground">{record.hours}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${statusBadge.color}`}>
                          <StatusIcon className="w-4 h-4" />
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-card rounded-2xl p-6 border border-border text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-bold text-lg mb-2">Attendance History</h3>
          <p className="text-muted-foreground mb-4">View past attendance records and trends</p>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all">
            View Full History
          </button>
        </div>
      )}

      {activeTab === 'leave' && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="font-bold text-lg">Leave Requests</h3>
          </div>
          <div className="p-6 space-y-4">
            {leaveRequests.map((request) => (
              <div key={request.id} className="p-5 bg-muted rounded-xl hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold mb-1">{request.employee}</h4>
                    <p className="text-sm text-muted-foreground">{request.type}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getLeaveStatusBadge(request.status)}`}>
                    {request.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">From</p>
                    <p className="text-sm font-medium">{request.from}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">To</p>
                    <p className="text-sm font-medium">{request.to}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{request.reason}</p>
                {request.status === 'Pending' && (
                  <div className="flex gap-2">
                    <button className="flex-1 bg-success text-success-foreground px-4 py-2 rounded-lg font-medium hover:shadow-md transition-all">
                      Approve
                    </button>
                    <button className="flex-1 bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-medium hover:shadow-md transition-all">
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
