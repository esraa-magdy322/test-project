import { useState } from 'react';
import { Mail, Lock, ArrowRight, Eye, EyeOff, Activity, TrendingUp, Users, Shield } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
  onSwitchToRegister: () => void;
}

const stats = [
  { icon: Users, label: 'Active Employees', value: '12,480' },
  { icon: TrendingUp, label: 'Productivity Score', value: '94.2%' },
  { icon: Activity, label: 'Attendance Rate', value: '97.8%' },
  { icon: Shield, label: 'Data Compliance', value: '100%' },
];

export function Login({ onLogin, onSwitchToRegister }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 800);
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left — Brand */}
      <div className="hidden lg:flex lg:w-[55%] flex-col relative overflow-hidden bg-sidebar border-r border-border">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/5 blur-[90px] pointer-events-none" />

        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground tracking-tight">Performix HR</span>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center px-12 pb-16">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-primary">Enterprise HR Platform</span>
            </div>
            <h1 className="text-5xl font-bold text-foreground mb-5 leading-tight">
              Manage your<br />
              <span className="gradient-text">entire workforce</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-md">
              From recruitment to retirement — Performix brings all your HR operations into one powerful, intelligent platform.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                <Icon className="w-4 h-4 text-primary mb-2" />
                <p className="text-xl font-bold text-foreground mb-0.5">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 p-10 border-t border-border">
          <p className="text-xs text-muted-foreground">© 2026 Performix HR · Enterprise Edition · v3.2.0</p>
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Performix HR</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-1">Sign in</h2>
            <p className="text-sm text-muted-foreground">Welcome back. Enter your credentials to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-input border border-border text-foreground placeholder-muted-foreground rounded-lg text-sm
                    focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/20 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider">Password</label>
                <button type="button" className="text-xs text-primary hover:opacity-80 transition-opacity">Forgot?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-2.5 bg-input border border-border text-foreground placeholder-muted-foreground rounded-lg text-sm
                    focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/20 transition-all"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <input type="checkbox" id="remember" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-border bg-input accent-primary cursor-pointer" />
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">Keep me signed in</label>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-primary hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed
                text-primary-foreground font-semibold rounded-lg text-sm flex items-center justify-center gap-2
                transition-all active:scale-[0.98] mt-2">
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Continue</span><ArrowRight className="w-4 h-4" /></>
              }
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {['Google', 'Microsoft'].map((provider) => (
              <button key={provider} type="button"
                className="flex items-center justify-center gap-2 py-2.5 bg-card border border-border
                  hover:border-primary/30 text-sm font-medium text-foreground rounded-lg transition-all">
                {provider}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            New to Performix?{' '}
            <button type="button" onClick={onSwitchToRegister} className="text-primary font-semibold hover:opacity-80 transition-opacity">
              Create account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
