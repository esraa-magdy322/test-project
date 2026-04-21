import { useState } from 'react';
import { Mail, Lock, User, Building, ArrowRight, Eye, EyeOff, Activity, CheckCircle } from 'lucide-react';

interface RegisterProps {
  onRegister: () => void;
  onSwitchToLogin: () => void;
}

const features = [
  'Unlimited employee profiles',
  'AI-powered performance insights',
  'Automated payroll processing',
  'Real-time attendance tracking',
  'Compliance & audit reports',
];

export function Register({ onRegister, onSwitchToLogin }: RegisterProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', company: '', role: 'hr' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onRegister(); }, 800);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left — Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background order-2 lg:order-1">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Performix HR</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-1">Create your account</h2>
            <p className="text-sm text-muted-foreground">Start your 30-day free trial. No credit card required.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {[
              { label: 'Full Name', name: 'name', type: 'text', icon: User, placeholder: 'Jane Smith' },
              { label: 'Work Email', name: 'email', type: 'email', icon: Mail, placeholder: 'you@company.com' },
              { label: 'Company', name: 'company', type: 'text', icon: Building, placeholder: 'Acme Corp' },
            ].map(({ label, name, type, icon: Icon, placeholder }) => (
              <div key={name}>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">{label}</label>
                <div className="relative">
                  <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type={type} name={name} value={(formData as any)[name]} onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-input border border-border text-foreground placeholder-muted-foreground rounded-lg text-sm
                      focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/20 transition-all"
                    required
                  />
                </div>
              </div>
            ))}

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">Your Role</label>
              <select name="role" value={formData.role} onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-input border border-border text-foreground rounded-lg text-sm
                  focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/20 transition-all">
                <option value="hr">HR Manager</option>
                <option value="manager">Department Manager</option>
                <option value="employee">Employee</option>
                <option value="executive">Executive / C-Suite</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange}
                  placeholder="Min. 8 characters"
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

            <p className="text-xs text-muted-foreground leading-relaxed">
              By creating an account you agree to our{' '}
              <span className="text-primary cursor-pointer hover:opacity-80">Terms of Service</span>{' '}
              and <span className="text-primary cursor-pointer hover:opacity-80">Privacy Policy</span>.
            </p>

            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-primary hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed
                text-primary-foreground font-semibold rounded-lg text-sm flex items-center justify-center gap-2
                transition-all active:scale-[0.98]">
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Create account</span><ArrowRight className="w-4 h-4" /></>
              }
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <button type="button" onClick={onSwitchToLogin} className="text-primary font-semibold hover:opacity-80 transition-opacity">Sign in</button>
          </p>
        </div>
      </div>

      {/* Right — Features */}
      <div className="hidden lg:flex lg:w-[45%] flex-col relative overflow-hidden bg-sidebar border-l border-border order-1 lg:order-2">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground tracking-tight">Performix HR</span>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center px-12 pb-16">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-3 leading-snug">
              Everything your team needs,<br />
              <span className="gradient-text">in one place.</span>
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Trusted by 5,000+ companies worldwide to manage their most valuable asset — their people.
            </p>
          </div>

          <ul className="space-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm text-foreground/80">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 p-5 bg-card border border-border rounded-xl">
            <p className="text-sm text-muted-foreground italic mb-3 leading-relaxed">
              "Performix transformed how we manage our 800+ employees. Setup took less than a day."
            </p>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center text-white text-xs font-bold">
                SR
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Sarah Rodriguez</p>
                <p className="text-xs text-muted-foreground">VP People Ops · TechCorp</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 p-10 border-t border-border">
          <p className="text-xs text-muted-foreground">SOC2 · GDPR · ISO 27001 certified</p>
        </div>
      </div>
    </div>
  );
}
