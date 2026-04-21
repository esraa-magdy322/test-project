import { useState } from 'react';
import {
  LayoutDashboard, Users, TrendingUp, Calendar, UserPlus,
  DollarSign, BarChart3, Settings, Search, Bell, Menu, X,
  Activity, ChevronRight, Sun, Moon,
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
    { name: 'Employees', icon: Users, page: 'employees' },
    { name: 'Performance', icon: TrendingUp, page: 'performance', highlight: true },
    { name: 'Attendance', icon: Calendar, page: 'attendance' },
    { name: 'Recruitment', icon: UserPlus, page: 'recruitment' },
    { name: 'Payroll', icon: DollarSign, page: 'payroll' },
    { name: 'Analytics', icon: BarChart3, page: 'analytics' },
    { name: 'Settings', icon: Settings, page: 'settings' },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileSidebarOpen(false);
  };

  const pageTitles: Record<string, string> = {
    dashboard: 'Dashboard', employees: 'Employees', performance: 'Performance',
    attendance: 'Attendance', recruitment: 'Recruitment', payroll: 'Payroll',
    analytics: 'Analytics', settings: 'Settings',
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Mobile overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 lg:relative flex flex-col
        transition-all duration-300 ease-in-out
        ${mobileSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
        ${sidebarOpen ? 'lg:w-56' : 'lg:w-0 lg:overflow-hidden'}
        bg-sidebar border-r border-sidebar-border
      `}>
        {/* Logo */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm text-sidebar-foreground leading-none">Performix HR</p>
              <p className="text-[10px] text-sidebar-foreground/50 leading-none mt-0.5">v3.2 Enterprise</p>
            </div>
          </div>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 hover:bg-sidebar-accent rounded-md text-sidebar-foreground/60"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.name}
                onClick={() => handleNavigate(item.page)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150
                  ${isActive
                    ? 'bg-primary/15 text-primary border border-primary/25'
                    : 'text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground border border-transparent'
                  }
                `}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="font-medium whitespace-nowrap">{item.name}</span>
                {item.highlight && !isActive && (
                  <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/15 text-primary border border-primary/25">
                    AI
                  </span>
                )}
                {isActive && <ChevronRight className="ml-auto w-3.5 h-3.5 opacity-50" />}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-sidebar-border">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-sidebar-accent transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-sidebar-foreground truncate">John Doe</p>
              <p className="text-[10px] text-sidebar-foreground/50 truncate">HR Manager</p>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top bar */}
        <header className="h-14 bg-sidebar border-b border-border flex items-center justify-between px-4 lg:px-5 flex-shrink-0">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-sidebar-accent rounded-lg text-muted-foreground transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:block p-2 hover:bg-sidebar-accent rounded-lg text-muted-foreground transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-1.5 text-sm">
              <span className="text-muted-foreground">Pages</span>
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
              <span className="font-semibold text-foreground">{pageTitles[currentPage] || 'Dashboard'}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-1.5 w-48 bg-input border border-border text-foreground placeholder-muted-foreground rounded-lg text-xs
                  focus:outline-none focus:border-ring focus:w-56 transition-all"
              />
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 hover:bg-sidebar-accent rounded-lg text-muted-foreground hover:text-foreground transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications */}
            <button className="relative p-2 hover:bg-sidebar-accent rounded-lg text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
            </button>

            {/* Avatar */}
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center text-white text-[10px] font-bold cursor-pointer">
              JD
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-background p-4 lg:p-5">
          {children}
        </main>
      </div>
    </div>
  );
}
