import { useState } from 'react';
import { Search, Filter, Plus, MoreVertical, Mail, Phone, MapPin, TrendingUp, Calendar, Award } from 'lucide-react';

const employees = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Senior Developer',
    department: 'Engineering',
    email: 'sarah.j@company.com',
    phone: '+1 234 567 8900',
    location: 'San Francisco, CA',
    status: 'Active',
    performance: 92,
    attendance: 96,
    avatar: 'SJ',
    color: 'from-chart-1 to-chart-2',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager',
    department: 'Product',
    email: 'michael.c@company.com',
    phone: '+1 234 567 8901',
    location: 'New York, NY',
    status: 'Active',
    performance: 88,
    attendance: 94,
    avatar: 'MC',
    color: 'from-chart-2 to-chart-3',
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'UX Designer',
    department: 'Design',
    email: 'emma.w@company.com',
    phone: '+1 234 567 8902',
    location: 'Los Angeles, CA',
    status: 'Active',
    performance: 90,
    attendance: 98,
    avatar: 'EW',
    color: 'from-chart-3 to-chart-4',
  },
  {
    id: 4,
    name: 'James Brown',
    role: 'Sales Lead',
    department: 'Sales',
    email: 'james.b@company.com',
    phone: '+1 234 567 8903',
    location: 'Chicago, IL',
    status: 'On Leave',
    performance: 85,
    attendance: 89,
    avatar: 'JB',
    color: 'from-chart-4 to-chart-5',
  },
  {
    id: 5,
    name: 'Olivia Davis',
    role: 'HR Specialist',
    department: 'HR',
    email: 'olivia.d@company.com',
    phone: '+1 234 567 8904',
    location: 'Austin, TX',
    status: 'Active',
    performance: 91,
    attendance: 97,
    avatar: 'OD',
    color: 'from-chart-5 to-chart-1',
  },
  {
    id: 6,
    name: 'Robert Garcia',
    role: 'DevOps Engineer',
    department: 'Engineering',
    email: 'robert.g@company.com',
    phone: '+1 234 567 8905',
    location: 'Seattle, WA',
    status: 'Active',
    performance: 89,
    attendance: 95,
    avatar: 'RG',
    color: 'from-chart-1 to-chart-3',
  },
];

interface EmployeesProps {
  onViewProfile: (employeeId: number) => void;
}

export function Employees({ onViewProfile }: EmployeesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || emp.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const getPerformanceBadge = (score: number) => {
    if (score >= 90) return { label: 'Excellent', color: 'bg-success text-success-foreground' };
    if (score >= 75) return { label: 'Good', color: 'bg-warning text-warning-foreground' };
    return { label: 'Needs Improvement', color: 'bg-destructive text-destructive-foreground' };
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Employees</h1>
          <p className="text-muted-foreground">Manage your team members and their information</p>
        </div>
        <button className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
          <Plus className="w-5 h-5" />
          <span>Add Employee</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm">
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Total Employees</p>
          <p className="text-xl sm:text-2xl font-bold">{employees.length}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm">
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Active</p>
          <p className="text-xl sm:text-2xl font-bold text-success">
            {employees.filter((e) => e.status === 'Active').length}
          </p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm">
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">On Leave</p>
          <p className="text-xl sm:text-2xl font-bold text-warning">
            {employees.filter((e) => e.status === 'On Leave').length}
          </p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border shadow-sm">
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Avg Score</p>
          <p className="text-xl sm:text-2xl font-bold text-primary">
            {Math.round(employees.reduce((acc, e) => acc + e.performance, 0) / employees.length)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or role..."
              className="w-full pl-12 pr-4 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none text-sm"
            />
          </div>

          {/* Department Filter */}
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full pl-12 pr-10 py-3 bg-muted border border-transparent focus:border-ring focus:bg-background rounded-xl transition-all outline-none appearance-none cursor-pointer min-w-[200px] text-sm"
            >
              <option value="all">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Product">Product</option>
              <option value="Design">Design</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
              <Plus className="w-4 h-4 rotate-45" />
            </div>
          </div>
        </div>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee, index) => {
          const performanceBadge = getPerformanceBadge(employee.performance);

          return (
            <div
              key={employee.id}
              className="bg-card rounded-2xl p-6 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => onViewProfile(employee.id)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${employee.color} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {employee.avatar}
                </div>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Info */}
              <div className="mb-4">
                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                  {employee.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-1">{employee.role}</p>
                <p className="text-xs text-muted-foreground">{employee.department}</p>
              </div>

              {/* Contact */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{employee.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{employee.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{employee.location}</span>
                </div>
              </div>

              {/* Status & Performance */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    employee.status === 'Active'
                      ? 'bg-success-light text-success'
                      : 'bg-warning-light text-warning'
                  }`}
                >
                  {employee.status}
                </span>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="font-bold text-sm">{employee.performance}</span>
                </div>
              </div>

              {/* Performance Badge */}
              <div className="mt-3">
                <div className={`px-3 py-1.5 rounded-lg text-xs font-medium text-center ${performanceBadge.color}`}>
                  {performanceBadge.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredEmployees.length === 0 && (
        <div className="bg-card rounded-2xl p-12 border border-border text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-bold text-lg mb-2">No employees found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedDepartment('all');
            }}
            className="text-primary font-medium hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
