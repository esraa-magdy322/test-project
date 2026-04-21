import { Users, Briefcase, TrendingUp, Calendar, ArrowUp, ArrowDown, UserPlus, CheckCircle, AlertTriangle, Clock, Activity } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { month: 'Jan', score: 72 }, { month: 'Feb', score: 75 }, { month: 'Mar', score: 78 },
  { month: 'Apr', score: 82 }, { month: 'May', score: 85 }, { month: 'Jun', score: 87 },
];
const attendanceData = [
  { day: 'Mon', attendance: 95, productivity: 88 }, { day: 'Tue', attendance: 92, productivity: 90 },
  { day: 'Wed', attendance: 96, productivity: 92 }, { day: 'Thu', attendance: 94, productivity: 89 },
  { day: 'Fri', attendance: 90, productivity: 85 },
];
const departmentPerformance = [
  { dept: 'Engineering', score: 92 }, { dept: 'Sales', score: 88 },
  { dept: 'Marketing', score: 85 }, { dept: 'HR', score: 90 }, { dept: 'Finance', score: 87 },
];
const deptColors = ['#10b981', '#14b8a6', '#f59e0b', '#818cf8', '#f43f5e'];

const activities = [
  { title: 'New Employee Joined', description: 'Sarah Johnson — Senior Developer', time: '2h ago', icon: UserPlus, color: 'text-primary', bg: 'bg-primary/10' },
  { title: 'Performance Alert', description: '3 employees need attention', time: '4h ago', icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10' },
  { title: 'Leave Approved', description: '5 requests processed', time: '5h ago', icon: CheckCircle, color: 'text-chart-4', bg: 'bg-chart-4/10' },
  { title: 'Pending Reviews', description: '12 reviews due this week', time: '1d ago', icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted' },
];

const kpis = [
  { label: 'Total Employees', value: '1,247', change: '+12%', up: true, icon: Users },
  { label: 'Active Projects', value: '64', change: '+8%', up: true, icon: Briefcase },
  { label: 'Attendance Rate', value: '93.5%', change: '-2%', up: false, icon: Calendar },
  { label: 'Avg Performance', value: '87/100', change: '+5%', up: true, icon: TrendingUp },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg px-3 py-2 text-xs shadow-xl">
        <p className="text-muted-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="font-semibold">{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export function Dashboard() {
  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Good morning, John 👋</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Here's what's happening with your team today.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-lg">
          <Activity className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs text-muted-foreground">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {kpis.map(({ label, value, change, up, icon: Icon }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${up ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                {up ? <ArrowUp className="w-2.5 h-2.5 inline mr-0.5" /> : <ArrowDown className="w-2.5 h-2.5 inline mr-0.5" />}
                {change}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mb-0.5 truncate uppercase tracking-wider font-medium">{label}</p>
            <p className="text-xl font-bold text-foreground">{value}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="bg-card border border-border rounded-xl p-4 hover:border-primary/20 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Performance Trend</h3>
              <p className="text-xs text-muted-foreground mt-0.5">6-month average</p>
            </div>
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">+20.8%</span>
          </div>
          <div className="h-[180px] sm:h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData} margin={{ left: -20, right: 5 }}>
                <defs>
                  <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--border)" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--border)" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} fill="url(#perfGrad)" dot={false} activeDot={{ r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-4 hover:border-primary/20 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Weekly Overview</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Attendance vs Productivity</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground"><span className="w-2 h-2 rounded-full bg-primary inline-block" />Attend.</span>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground"><span className="w-2 h-2 rounded-full bg-chart-4 inline-block" />Prod.</span>
            </div>
          </div>
          <div className="h-[180px] sm:h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData} margin={{ left: -20, right: 5 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--border)" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--border)" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
                <Bar dataKey="attendance" fill="var(--primary)" radius={[3, 3, 0, 0]} maxBarSize={22} />
                <Bar dataKey="productivity" fill="var(--chart-4)" radius={[3, 3, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-4 hover:border-primary/20 transition-all">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-foreground">Department Performance</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Current month scores</p>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentPerformance} layout="vertical" margin={{ left: 0, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--border)" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} domain={[70, 100]} />
                <YAxis dataKey="dept" type="category" stroke="var(--border)" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={75} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
                <Bar dataKey="score" radius={[0, 3, 3, 0]} maxBarSize={16}>
                  {departmentPerformance.map((_, i) => <Cell key={i} fill={deptColors[i % deptColors.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-4 hover:border-primary/20 transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Activity</h3>
            <button className="text-xs text-primary hover:opacity-80 transition-opacity">View all</button>
          </div>
          <div className="space-y-3">
            {activities.map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} className="flex gap-3 items-start">
                  <div className={`w-7 h-7 rounded-lg ${a.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Icon className={`w-3.5 h-3.5 ${a.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{a.title}</p>
                    <p className="text-[11px] text-muted-foreground truncate mt-0.5">{a.description}</p>
                  </div>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0 mt-0.5">{a.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-foreground mb-0.5">Quick Actions</h3>
            <p className="text-xs text-muted-foreground">Common HR tasks at your fingertips</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-primary hover:opacity-90 text-white text-xs font-semibold rounded-lg transition-all active:scale-95">
              + Add Employee
            </button>
            <button className="px-4 py-2 bg-card hover:bg-muted border border-border text-foreground text-xs font-semibold rounded-lg transition-all">
              Run Payroll
            </button>
            <button className="px-4 py-2 bg-card hover:bg-muted border border-border text-foreground text-xs font-semibold rounded-lg transition-all">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
