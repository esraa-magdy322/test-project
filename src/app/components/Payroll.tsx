import { DollarSign, TrendingUp, Download, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const payrollData = [
  { month: 'Jan', amount: 450000 },
  { month: 'Feb', amount: 465000 },
  { month: 'Mar', amount: 470000 },
  { month: 'Apr', amount: 485000 },
  { month: 'May', amount: 490000 },
  { month: 'Jun', amount: 495000 },
];

const payslips = [
  { id: 1, employee: 'Sarah Johnson', employeeId: 'EMP-1247', department: 'Engineering', salary: 8500, bonus: 500, deductions: 850, net: 8150, status: 'Paid', date: 'Apr 1, 2026' },
  { id: 2, employee: 'Michael Chen', employeeId: 'EMP-1248', department: 'Product', salary: 9000, bonus: 600, deductions: 900, net: 8700, status: 'Paid', date: 'Apr 1, 2026' },
  { id: 3, employee: 'Emma Williams', employeeId: 'EMP-1249', department: 'Design', salary: 7500, bonus: 400, deductions: 750, net: 7150, status: 'Paid', date: 'Apr 1, 2026' },
  { id: 4, employee: 'James Brown', employeeId: 'EMP-1250', department: 'Sales', salary: 7000, bonus: 300, deductions: 700, net: 6600, status: 'Processing', date: 'Apr 1, 2026' },
  { id: 5, employee: 'Olivia Davis', employeeId: 'EMP-1251', department: 'HR', salary: 7800, bonus: 450, deductions: 780, net: 7470, status: 'Paid', date: 'Apr 1, 2026' },
];

export function Payroll() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Payroll</h1>
          <p className="text-muted-foreground">Compensation & Payslips</p>
        </div>
        <button className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
          <Download className="w-5 h-5" />
          <span>Export Reports</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Total Payroll</p>
          <h3 className="text-xl sm:text-3xl font-bold">$495K</h3>
          <p className="text-[10px] sm:text-xs text-success mt-1">This month</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-success/10 flex items-center justify-center mb-4">
            <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-success" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Paid</p>
          <h3 className="text-xl sm:text-3xl font-bold">1,189</h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">Employees</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-warning/10 flex items-center justify-center mb-4">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-warning" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Processing</p>
          <h3 className="text-xl sm:text-3xl font-bold">58</h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">Payslips</p>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-chart-1/10 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-chart-1" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Avg Salary</p>
          <h3 className="text-xl sm:text-3xl font-bold">$8,200</h3>
          <p className="text-[10px] sm:text-xs text-success mt-1">⬆ 3%</p>
        </div>
      </div>

      {/* Payroll Trend */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="mb-6">
          <h3 className="font-bold text-lg mb-1">Payroll Trend</h3>
          <p className="text-sm text-muted-foreground">Monthly payroll expenses over time</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={payrollData}>
            <defs>
              <linearGradient id="payrollGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Bar dataKey="amount" fill="url(#payrollGradient)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Payslips Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="font-bold text-lg">Recent Payslips</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left py-4 px-6 font-medium text-sm">Employee</th>
                <th className="text-left py-4 px-6 font-medium text-sm">Department</th>
                <th className="text-right py-4 px-6 font-medium text-sm">Salary</th>
                <th className="text-right py-4 px-6 font-medium text-sm">Bonus</th>
                <th className="text-right py-4 px-6 font-medium text-sm">Deductions</th>
                <th className="text-right py-4 px-6 font-medium text-sm">Net Pay</th>
                <th className="text-left py-4 px-6 font-medium text-sm">Status</th>
                <th className="text-left py-4 px-6 font-medium text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {payslips.map((payslip) => (
                <tr key={payslip.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium">{payslip.employee}</p>
                      <p className="text-xs text-muted-foreground">{payslip.employeeId}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-muted-foreground">{payslip.department}</td>
                  <td className="py-4 px-6 text-right font-medium">${payslip.salary.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right text-success">${payslip.bonus.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right text-destructive">-${payslip.deductions.toLocaleString()}</td>
                  <td className="py-4 px-6 text-right font-bold">${payslip.net.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                        payslip.status === 'Paid'
                          ? 'bg-success-light text-success'
                          : 'bg-warning-light text-warning'
                      }`}
                    >
                      {payslip.status === 'Paid' ? (
                        <CheckCircle className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {payslip.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button className="text-sm font-medium text-primary hover:underline">
                      View Slip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-gradient-to-br from-chart-1/10 to-transparent rounded-2xl p-5 sm:p-6 border border-border shadow-sm">
          <h4 className="font-bold text-sm sm:text-base mb-2">Total Salaries</h4>
          <p className="text-2xl sm:text-3xl font-bold text-chart-1 mb-1">$425,800</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Base</p>
        </div>
        <div className="bg-gradient-to-br from-success/10 to-transparent rounded-2xl p-5 sm:p-6 border border-border shadow-sm">
          <h4 className="font-bold text-sm sm:text-base mb-2">Total Bonuses</h4>
          <p className="text-2xl sm:text-3xl font-bold text-success mb-1">$45,200</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Performance</p>
        </div>
        <div className="bg-gradient-to-br from-destructive/10 to-transparent rounded-2xl p-5 sm:p-6 border border-border shadow-sm">
          <h4 className="font-bold text-sm sm:text-base mb-2">Deductions</h4>
          <p className="text-2xl sm:text-3xl font-bold text-destructive mb-1">$24,000</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Taxes & Alt</p>
        </div>
      </div>
    </div>
  );
}
