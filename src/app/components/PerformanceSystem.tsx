import { useState } from 'react';
import { Zap, TrendingUp, TrendingDown, Award, AlertTriangle, Calendar, CheckCircle, Clock, Target, Users, Trophy, Star } from 'lucide-react';

const employees = [
  { id: 1, name: 'Sarah Johnson', role: 'Senior Developer', department: 'Engineering', score: 92, attendance: 96, tasks: 95, deadlines: 91, feedback: 90, avatar: 'SJ', trend: 'up', change: 5 },
  { id: 2, name: 'Michael Chen', role: 'Product Manager', department: 'Product', score: 88, attendance: 94, tasks: 90, deadlines: 88, feedback: 85, avatar: 'MC', trend: 'up', change: 3 },
  { id: 3, name: 'Emma Williams', role: 'UX Designer', department: 'Design', score: 90, attendance: 98, tasks: 92, deadlines: 89, feedback: 88, avatar: 'EW', trend: 'up', change: 4 },
  { id: 4, name: 'Robert Garcia', role: 'DevOps Engineer', department: 'Engineering', score: 89, attendance: 95, tasks: 88, deadlines: 90, feedback: 89, avatar: 'RG', trend: 'up', change: 2 },
  { id: 5, name: 'Olivia Davis', role: 'HR Specialist', department: 'HR', score: 91, attendance: 97, tasks: 93, deadlines: 90, feedback: 89, avatar: 'OD', trend: 'stable', change: 0 },
  { id: 6, name: 'James Brown', role: 'Sales Lead', department: 'Sales', score: 85, attendance: 89, tasks: 84, deadlines: 83, feedback: 87, avatar: 'JB', trend: 'down', change: -3 },
  { id: 7, name: 'Sophia Martinez', role: 'Marketing Manager', department: 'Marketing', score: 87, attendance: 92, tasks: 89, deadlines: 85, feedback: 87, avatar: 'SM', trend: 'up', change: 2 },
  { id: 8, name: 'William Taylor', role: 'Finance Analyst', department: 'Finance', score: 86, attendance: 93, tasks: 87, deadlines: 84, feedback: 86, avatar: 'WT', trend: 'stable', change: 0 },
];

const departmentStats = [
  { name: 'Engineering', avgScore: 90, employees: 45, trend: 'up', topPerformer: 'Sarah Johnson' },
  { name: 'Product', avgScore: 87, employees: 28, trend: 'up', topPerformer: 'Michael Chen' },
  { name: 'Design', avgScore: 88, employees: 22, trend: 'stable', topPerformer: 'Emma Williams' },
  { name: 'Sales', avgScore: 84, employees: 38, trend: 'down', topPerformer: 'David Lee' },
  { name: 'HR', avgScore: 89, employees: 15, trend: 'up', topPerformer: 'Olivia Davis' },
  { name: 'Marketing', avgScore: 86, employees: 25, trend: 'up', topPerformer: 'Sophia Martinez' },
];

const insights = [
  { type: 'success', icon: Trophy, title: 'Top Department This Month', description: 'Engineering team achieved 90% average performance score', color: 'text-success bg-success-light' },
  { type: 'warning', icon: AlertTriangle, title: 'Performance Drop Alert', description: '3 employees showing declining performance trend', color: 'text-warning bg-warning-light' },
  { type: 'info', icon: Target, title: 'Q2 Goal Progress', description: 'Company-wide performance target: 75% achieved', color: 'text-primary bg-primary/10' },
  { type: 'alert', icon: Users, title: 'High Performers Ready for Promotion', description: '5 employees consistently scoring above 90', color: 'text-accent bg-accent-light' },
];

const alerts = [
  { employee: 'James Brown', issue: 'Performance score dropped 8% in last 30 days', severity: 'high', action: 'Schedule 1-on-1 meeting' },
  { employee: 'Lisa Anderson', issue: 'Attendance rate below target (85%)', severity: 'medium', action: 'Review attendance policy' },
  { employee: 'Alex Thompson', issue: 'Multiple missed deadlines (4 in last month)', severity: 'high', action: 'Assess workload distribution' },
];

export function PerformanceSystem() {
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'leaderboard' | 'insights'>('leaderboard');

  const getScoreLabel = (score: number) => {
    if (score >= 90) return { label: 'Excellent', icon: '⭐', color: 'text-success' };
    if (score >= 75) return { label: 'Good', icon: '👍', color: 'text-primary' };
    return { label: 'Needs Improvement', icon: '⚠️', color: 'text-warning' };
  };

  const selectedEmployeeData = employees.find(e => e.id === selectedEmployee);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl lg:block hidden" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-3xl lg:block hidden" />

        <div className="relative">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              <Zap className="w-10 h-10 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">Performix Engine</h1>
              <p className="text-white/80 text-sm sm:text-base">Evaluation & Intelligence</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-white/10">
              <p className="text-white/70 text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-1">Company Avg</p>
              <p className="text-xl sm:text-2xl font-bold">87.5</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-white/10">
              <p className="text-white/70 text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-1">Top Talent</p>
              <p className="text-xl sm:text-2xl font-bold">12</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-white/10">
              <p className="text-white/70 text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-1">Avg Growth</p>
              <p className="text-xl sm:text-2xl font-bold">+3.2%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-white/10">
              <p className="text-white/70 text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-1">Depts</p>
              <p className="text-xl sm:text-2xl font-bold">6</p>
            </div>
          </div>
        </div>
      </div>

      {/* View Mode Tabs */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar bg-card border border-border rounded-xl p-1">
        <button
          onClick={() => setViewMode('leaderboard')}
          className={`flex-1 min-w-[150px] sm:min-w-0 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            viewMode === 'leaderboard'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Leaderboard
        </button>
        <button
          onClick={() => setViewMode('insights')}
          className={`flex-1 min-w-[150px] sm:min-w-0 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            viewMode === 'insights'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Insights
        </button>
      </div>

      {/* Leaderboard View */}
      {viewMode === 'leaderboard' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Employee Rankings */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3 className="font-bold text-xl mb-6">Top Performers</h3>
              <div className="space-y-3">
                {employees.slice().sort((a, b) => b.score - a.score).map((employee, index) => {
                  const scoreLabel = getScoreLabel(employee.score);
                  const isTop3 = index < 3;
                  const medalColors = ['from-yellow-400 to-yellow-600', 'from-gray-400 to-gray-600', 'from-orange-400 to-orange-600'];

                  return (
                    <div
                      key={employee.id}
                      onClick={() => setSelectedEmployee(employee.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                        selectedEmployee === employee.id
                          ? 'border-primary bg-primary/5 shadow-md'
                          : 'border-border bg-muted/50 hover:bg-muted'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Rank */}
                        <div className="flex-shrink-0">
                          {isTop3 ? (
                            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${medalColors[index]} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                              {index + 1}
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold text-lg">
                              {index + 1}
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold truncate">{employee.name}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${scoreLabel.color} bg-muted`}>
                              {scoreLabel.icon} {scoreLabel.label}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{employee.role} • {employee.department}</p>
                        </div>

                        {/* Score */}
                        <div className="text-right flex-shrink-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-2xl font-bold">{employee.score}</p>
                            {employee.trend === 'up' && (
                              <div className="flex items-center text-success text-sm">
                                <TrendingUp className="w-4 h-4" />
                                <span>+{employee.change}</span>
                              </div>
                            )}
                            {employee.trend === 'down' && (
                              <div className="flex items-center text-destructive text-sm">
                                <TrendingDown className="w-4 h-4" />
                                <span>{employee.change}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">Performance Score</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="space-y-6">
            {selectedEmployeeData ? (
              <div className="bg-card rounded-2xl p-6 border border-border sticky top-6">
                <h3 className="font-bold text-lg mb-6">Score Breakdown</h3>

                {/* Circular Progress */}
                <div className="flex flex-col items-center mb-6">
                  <div className="relative w-40 h-40">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="none"
                        className="text-muted"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="url(#scoreGradient)"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${(selectedEmployeeData.score / 100) * 440} 440`}
                        className="transition-all duration-1000"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%">
                          <stop offset="0%" stopColor="#0d9488" />
                          <stop offset="100%" stopColor="#6366f1" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <p className="text-4xl font-bold">{selectedEmployeeData.score}</p>
                      <p className="text-sm text-muted-foreground">/ 100</p>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="font-bold text-lg">{selectedEmployeeData.name}</p>
                    <p className="text-sm text-muted-foreground">{selectedEmployeeData.role}</p>
                  </div>
                </div>

                {/* Component Scores */}
                <div className="space-y-4">
                  {/* Attendance */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-chart-1" />
                        <span className="text-sm font-medium">Attendance</span>
                      </div>
                      <span className="text-sm font-bold">{selectedEmployeeData.attendance}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-chart-1 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${selectedEmployeeData.attendance}%` }}
                      />
                    </div>
                  </div>

                  {/* Tasks */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-chart-2" />
                        <span className="text-sm font-medium">Task Completion</span>
                      </div>
                      <span className="text-sm font-bold">{selectedEmployeeData.tasks}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-chart-2 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${selectedEmployeeData.tasks}%` }}
                      />
                    </div>
                  </div>

                  {/* Deadlines */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-chart-3" />
                        <span className="text-sm font-medium">Deadline Adherence</span>
                      </div>
                      <span className="text-sm font-bold">{selectedEmployeeData.deadlines}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-chart-3 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${selectedEmployeeData.deadlines}%` }}
                      />
                    </div>
                  </div>

                  {/* Feedback */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-chart-4" />
                        <span className="text-sm font-medium">Manager Feedback</span>
                      </div>
                      <span className="text-sm font-bold">{selectedEmployeeData.feedback}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-chart-4 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${selectedEmployeeData.feedback}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-success-light to-transparent rounded-xl border border-success/20">
                  <p className="text-sm font-medium text-success mb-1">Performance Trend</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedEmployeeData.trend === 'up' && `Performance increased by ${selectedEmployeeData.change}% this month`}
                    {selectedEmployeeData.trend === 'down' && `Performance decreased by ${Math.abs(selectedEmployeeData.change)}% this month`}
                    {selectedEmployeeData.trend === 'stable' && 'Performance stable this month'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-card rounded-2xl p-6 border border-border text-center sticky top-6">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-bold mb-2">Select an Employee</h3>
                <p className="text-sm text-muted-foreground">
                  Click on any employee to view their detailed performance breakdown
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Insights View */}
      {viewMode === 'insights' && (
        <div className="space-y-6">
          {/* Insights Panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <div
                  key={index}
                  className={`p-6 rounded-2xl border border-border ${insight.color} animate-in fade-in slide-in-from-bottom-4`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${insight.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1">{insight.title}</h4>
                      <p className="text-sm opacity-80">{insight.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Department Performance */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-bold text-xl mb-6">Department Performance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departmentStats.map((dept, index) => (
                <div
                  key={index}
                  className="p-5 bg-muted rounded-xl hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold">{dept.name}</h4>
                    {dept.trend === 'up' && <TrendingUp className="w-5 h-5 text-success" />}
                    {dept.trend === 'down' && <TrendingDown className="w-5 h-5 text-destructive" />}
                    {dept.trend === 'stable' && <div className="w-5 h-1 bg-muted-foreground rounded" />}
                  </div>
                  <div className="mb-3">
                    <p className="text-3xl font-bold mb-1">{dept.avgScore}</p>
                    <p className="text-xs text-muted-foreground">Average Score</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-muted-foreground mb-1">{dept.employees} employees</p>
                    <p className="text-primary">Top: {dept.topPerformer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts Section */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-6 h-6 text-warning" />
              <h3 className="font-bold text-xl">Performance Alerts</h3>
            </div>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div
                  key={index}
                  className={`p-5 rounded-xl border-l-4 ${
                    alert.severity === 'high'
                      ? 'bg-destructive/5 border-destructive'
                      : 'bg-warning/5 border-warning'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-bold mb-1">{alert.employee}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{alert.issue}</p>
                      <p className="text-sm font-medium text-primary">
                        Suggested Action: {alert.action}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        alert.severity === 'high'
                          ? 'bg-destructive text-destructive-foreground'
                          : 'bg-warning text-warning-foreground'
                      }`}
                    >
                      {alert.severity.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
