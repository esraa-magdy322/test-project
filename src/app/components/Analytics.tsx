import { TrendingUp, TrendingDown, Users, UserMinus, Briefcase, Calendar } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const performanceTrend = [
  { month: 'Jan', score: 82 },
  { month: 'Feb', score: 83 },
  { month: 'Mar', score: 84 },
  { month: 'Apr', score: 86 },
  { month: 'May', score: 87 },
  { month: 'Jun', score: 87.5 },
];

const attritionData = [
  { month: 'Jan', attrition: 2.5, hires: 8 },
  { month: 'Feb', attrition: 3.1, hires: 12 },
  { month: 'Mar', attrition: 2.8, hires: 15 },
  { month: 'Apr', attrition: 2.2, hires: 10 },
  { month: 'May', attrition: 1.9, hires: 14 },
  { month: 'Jun', attrition: 2.1, hires: 16 },
];

const departmentDistribution = [
  { name: 'Engineering', value: 450, color: '#0d9488' },
  { name: 'Sales', value: 320, color: '#6366f1' },
  { name: 'Marketing', value: 180, color: '#f59e0b' },
  { name: 'Product', value: 140, color: '#ec4899' },
  { name: 'HR', value: 80, color: '#8b5cf6' },
  { name: 'Finance', value: 77, color: '#14b8a6' },
];

const attendanceTrend = [
  { week: 'Week 1', rate: 94 },
  { week: 'Week 2', rate: 95 },
  { week: 'Week 3', rate: 93 },
  { week: 'Week 4', rate: 96 },
];

export function Analytics() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Analytics</h1>
          <p className="text-muted-foreground">HR Intelligence & Data Visualization</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-chart-1/10 flex items-center justify-center">
              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-chart-1" />
            </div>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Headcount</p>
          <h3 className="text-xl sm:text-3xl font-bold mb-1">1,247</h3>
          <p className="text-[10px] sm:text-xs text-success">⬆ 5.2%</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
              <UserMinus className="w-5 h-5 sm:w-6 sm:h-6 text-destructive" />
            </div>
            <TrendingDown className="w-4 h-4 text-destructive" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Attrition</p>
          <h3 className="text-xl sm:text-3xl font-bold mb-1">2.1%</h3>
          <p className="text-[10px] sm:text-xs text-success">⬇ 0.8%</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Hires (Q2)</p>
          <h3 className="text-xl sm:text-3xl font-bold mb-1">67</h3>
          <p className="text-[10px] sm:text-xs text-success">⬆ 12%</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-warning" />
            </div>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Avg Tenure</p>
          <h3 className="text-xl sm:text-3xl font-bold mb-1">3.2y</h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground">Stable</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-1">Performance Trend</h3>
            <p className="text-sm text-muted-foreground">Company-wide average performance score</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={performanceTrend}>
              <defs>
                <linearGradient id="performanceAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" domain={[80, 90]} />
              <Tooltip />
              <Area type="monotone" dataKey="score" stroke="#0d9488" strokeWidth={3} fill="url(#performanceAreaGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Attrition vs Hiring */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-1">Attrition vs Hiring</h3>
            <p className="text-sm text-muted-foreground">Monthly comparison</p>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={attritionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="attrition" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', r: 5 }} name="Attrition %" />
              <Line type="monotone" dataKey="hires" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} name="New Hires" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-1">Employee Distribution</h3>
            <p className="text-sm text-muted-foreground">By department</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Attendance Trend */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-1">Attendance Rate</h3>
            <p className="text-sm text-muted-foreground">Last 4 weeks</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceTrend}>
              <defs>
                <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" stroke="#64748b" />
              <YAxis stroke="#64748b" domain={[90, 100]} />
              <Tooltip />
              <Bar dataKey="rate" fill="url(#attendanceGradient)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to rounded-2xl p-8 text-white">
        <h3 className="font-bold text-2xl mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <h4 className="font-bold mb-2">Retention Improving</h4>
            <p className="text-sm text-white/80">
              Attrition rate has decreased by 0.8% this quarter, indicating improved employee satisfaction.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <h4 className="font-bold mb-2">Hiring Momentum</h4>
            <p className="text-sm text-white/80">
              Strong hiring in Q2 with 67 new employees, primarily in Engineering and Sales departments.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
            <h4 className="font-bold mb-2">Performance Growth</h4>
            <p className="text-sm text-white/80">
              Company-wide performance score increased from 82 to 87.5 over the last 6 months.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
