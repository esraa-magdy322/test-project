import { Zap, TrendingUp, Users, Calendar, DollarSign, Shield, CheckCircle, ArrowRight, Star, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
  onSwitchToCorporate?: () => void;
}

export function LandingPage({ onGetStarted, onSignIn, onSwitchToCorporate }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: Zap,
      title: 'Smart Performance Engine',
      description: 'AI-powered performance evaluation that automatically calculates scores based on real business data.',
      gradient: 'from-chart-1 to-chart-2',
    },
    {
      icon: Users,
      title: 'Employee Management',
      description: 'Centralized employee database with profiles, documents, and complete lifecycle management.',
      gradient: 'from-chart-2 to-chart-3',
    },
    {
      icon: Calendar,
      title: 'Attendance & Leave',
      description: 'Track attendance, manage leaves, and monitor work hours with automated approval workflows.',
      gradient: 'from-chart-3 to-chart-4',
    },
    {
      icon: DollarSign,
      title: 'Payroll Automation',
      description: 'Streamline salary processing, generate payslips, and manage bonuses and deductions effortlessly.',
      gradient: 'from-chart-4 to-chart-5',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards and reports to make data-driven HR decisions.',
      gradient: 'from-chart-5 to-chart-1',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, role-based access, and compliance with global data protection standards.',
      gradient: 'from-chart-1 to-primary',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'HR Director, TechCorp',
      avatar: 'SM',
      rating: 5,
      text: 'Performix HR transformed our HR operations. The performance engine alone saved us 20 hours per week.',
    },
    {
      name: 'Michael Zhang',
      role: 'CEO, StartupHub',
      avatar: 'MZ',
      rating: 5,
      text: 'Best HRMS platform we\'ve used. Intuitive, powerful, and the team support is exceptional.',
    },
    {
      name: 'Emily Johnson',
      role: 'VP Operations, GlobalCo',
      avatar: 'EJ',
      rating: 5,
      text: 'The analytics features helped us reduce attrition by 15%. Highly recommend!',
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '29',
      description: 'Perfect for small teams',
      features: ['Up to 50 employees', 'Basic performance tracking', 'Attendance management', 'Email support'],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '79',
      description: 'Most popular choice',
      features: ['Up to 500 employees', 'Advanced performance engine', 'Full payroll automation', 'Priority support', 'Custom reports'],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: ['Unlimited employees', 'Dedicated account manager', 'Custom integrations', '24/7 premium support', 'Advanced security'],
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl tracking-tight">Performix HR</h1>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              {onSwitchToCorporate && (
                <button
                  onClick={onSwitchToCorporate}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Corporate View
                </button>
              )}
              <button onClick={onSignIn} className="text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <a href="#features" className="block py-2 text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#testimonials" className="block py-2 text-muted-foreground hover:text-foreground transition-colors">
                Testimonials
              </a>
              <a href="#pricing" className="block py-2 text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <button onClick={onSignIn} className="block w-full text-left py-2 text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </button>
              <button
                onClick={onGetStarted}
                className="w-full bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[500px] h-[500px] bg-primary-gradient-to/10 rounded-full -top-48 -right-48 blur-3xl" />
          <div className="absolute w-[500px] h-[500px] bg-primary-gradient-from/10 rounded-full top-1/2 -left-48 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Smart HRMS Platform</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Transform Your HR
                <span className="block mt-2 bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to bg-clip-text text-transparent">
                  With AI-Powered Intelligence
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Performix HR combines powerful automation with smart analytics to help you manage your workforce efficiently. From performance tracking to payroll, we've got you covered.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-8 py-4 rounded-xl font-medium hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 rounded-xl font-medium border-2 border-border hover:border-primary hover:bg-primary/5 transition-all">
                  Watch Demo
                </button>
              </div>

              <div className="flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold">10K+</p>
                  <p className="text-sm text-muted-foreground">Companies Trust Us</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">98%</p>
                  <p className="text-sm text-muted-foreground">Customer Satisfaction</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">4.9/5</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>

            <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              {/* Dashboard Preview Mockup */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to rounded-3xl blur-3xl opacity-20" />
                <div className="relative bg-card rounded-3xl p-8 border border-border shadow-2xl">
                  <div className="space-y-4">
                    {/* Mini KPI Cards */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-5 h-5 text-chart-1" />
                          <span className="text-xs text-muted-foreground">Employees</span>
                        </div>
                        <p className="text-2xl font-bold">1,247</p>
                      </div>
                      <div className="bg-muted rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-5 h-5 text-success" />
                          <span className="text-xs text-muted-foreground">Performance</span>
                        </div>
                        <p className="text-2xl font-bold">87/100</p>
                      </div>
                    </div>

                    {/* Mini Chart */}
                    <div className="bg-muted rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium">Performance Trend</span>
                        <span className="text-xs text-success">⬆ 5%</span>
                      </div>
                      <div className="h-24 flex items-end justify-between gap-2">
                        {[70, 75, 78, 82, 85, 87].map((height, i) => (
                          <div key={i} className="flex-1 bg-gradient-to-t from-primary-gradient-from to-primary-gradient-to rounded-t-lg opacity-80" style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    </div>

                    {/* Mini Employees List */}
                    <div className="space-y-2">
                      {['Sarah J.', 'Michael C.', 'Emma W.'].map((name, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center text-white text-xs font-bold">
                            {name[0]}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{name}</p>
                            <p className="text-xs text-muted-foreground">Developer</p>
                          </div>
                          <div className="text-sm font-bold text-success">9{i}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Manage Your Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to streamline your HR operations and boost productivity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-8 border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold mb-2">10,000+</p>
              <p className="text-white/80">Active Companies</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">500K+</p>
              <p className="text-white/80">Employees Managed</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">99.9%</p>
              <p className="text-white/80">Uptime Guarantee</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">24/7</p>
              <p className="text-white/80">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Loved by HR Teams Worldwide</h2>
            <p className="text-xl text-muted-foreground">
              See what our customers have to say
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">
              Choose the perfect plan for your organization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-card rounded-2xl p-8 border-2 transition-all duration-300 ${
                  plan.highlighted
                    ? 'border-primary shadow-2xl scale-105'
                    : 'border-border hover:border-primary/50 hover:shadow-xl'
                }`}
              >
                {plan.highlighted && (
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6">{plan.description}</p>
                <div className="mb-6">
                  {plan.price === 'Custom' ? (
                    <p className="text-4xl font-bold">Custom</p>
                  ) : (
                    <div>
                      <span className="text-4xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={onGetStarted}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white hover:shadow-lg'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-32 -right-32 blur-3xl" />
              <div className="absolute w-64 h-64 bg-white/10 rounded-full -bottom-32 -left-32 blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4">Ready to Transform Your HR?</h2>
              <p className="text-xl text-white/80 mb-8">
                Join thousands of companies already using Performix HR
              </p>
              <button
                onClick={onGetStarted}
                className="bg-white text-primary px-8 py-4 rounded-xl font-medium hover:shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-2"
              >
                <span>Get Started for Free</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-sm text-white/60 mt-4">No credit card required • 14-day free trial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-xl">Performix HR</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Smart HRMS platform for modern businesses
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Community</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Performix HR. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
