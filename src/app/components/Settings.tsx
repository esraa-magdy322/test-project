import { useState } from 'react';
import { Building, Users, Bell, Shield, Globe, Palette, Moon, Sun } from 'lucide-react';

export function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    performanceAlerts: true,
    leaveRequests: true,
    newHires: false,
  });

  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your company settings and preferences</p>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Company Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Company Info */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Building className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Company Information</h3>
                <p className="text-sm text-muted-foreground">Update your company details</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Company Name</label>
                <input
                  type="text"
                  defaultValue="Acme Corporation"
                  className="w-full px-4 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Industry</label>
                  <select className="w-full px-4 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none">
                    <option>Technology</option>
                    <option>Healthcare</option>
                    <option>Finance</option>
                    <option>Retail</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company Size</label>
                  <select className="w-full px-4 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none">
                    <option>1000-5000</option>
                    <option>500-1000</option>
                    <option>100-500</option>
                    <option>1-100</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Address</label>
                <input
                  type="text"
                  defaultValue="123 Main St, San Francisco, CA 94105"
                  className="w-full px-4 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none"
                />
              </div>
            </div>
          </div>

          {/* Roles & Permissions */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-chart-2" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Roles & Permissions</h3>
                <p className="text-sm text-muted-foreground">Manage user access levels</p>
              </div>
            </div>

            <div className="space-y-3">
              {['Admin', 'HR Manager', 'Manager', 'Employee'].map((role) => (
                <div key={role} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium">{role}</span>
                  </div>
                  <button className="text-sm text-primary hover:underline">Edit</button>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Bell className="w-6 h-6 text-warning" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Notification Settings</h3>
                <p className="text-sm text-muted-foreground">Choose what alerts you receive</p>
              </div>
            </div>

            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {key === 'email' && 'Receive notifications via email'}
                      {key === 'push' && 'Receive push notifications'}
                      {key === 'performanceAlerts' && 'Get alerted about performance changes'}
                      {key === 'leaveRequests' && 'Notifications for leave approvals'}
                      {key === 'newHires' && 'Get notified when new employees join'}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) =>
                        setNotifications({ ...notifications, [key]: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          {/* Theme */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-chart-4/10 flex items-center justify-center">
                <Palette className="w-6 h-6 text-chart-4" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Theme</h3>
                <p className="text-sm text-muted-foreground">Choose your appearance</p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setTheme('light');
                  document.documentElement.classList.remove('dark');
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  theme === 'light'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Sun className="w-5 h-5" />
                  <div className="text-left">
                    <p className="font-medium">Light Mode</p>
                    <p className="text-xs text-muted-foreground">Classic bright theme</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => {
                  setTheme('dark');
                  document.documentElement.classList.add('dark');
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  theme === 'dark'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Moon className="w-5 h-5" />
                  <div className="text-left">
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-xs text-muted-foreground">Easy on the eyes</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Language */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Globe className="w-6 h-6 text-success" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Language</h3>
                <p className="text-sm text-muted-foreground">Select your language</p>
              </div>
            </div>

            <select className="w-full px-4 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Chinese</option>
            </select>
          </div>

          {/* Save Button */}
          <button className="w-full bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white py-4 rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
