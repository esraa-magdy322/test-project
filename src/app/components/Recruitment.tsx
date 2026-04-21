import { useState } from 'react';
import { UserPlus, Briefcase, Star, MapPin, DollarSign, Clock, TrendingUp, Filter } from 'lucide-react';

const jobListings = [
  { id: 1, title: 'Senior Frontend Developer', department: 'Engineering', type: 'Full-time', location: 'San Francisco, CA', salary: '$120k - $160k', applicants: 45, status: 'Active' },
  { id: 2, title: 'Product Manager', department: 'Product', type: 'Full-time', location: 'New York, NY', salary: '$130k - $180k', applicants: 32, status: 'Active' },
  { id: 3, title: 'UX Designer', department: 'Design', type: 'Full-time', location: 'Remote', salary: '$90k - $130k', applicants: 67, status: 'Active' },
  { id: 4, title: 'Sales Executive', department: 'Sales', type: 'Full-time', location: 'Chicago, IL', salary: '$80k - $110k', applicants: 28, status: 'Closed' },
];

const candidates = [
  { id: 1, name: 'Alice Cooper', position: 'Senior Frontend Developer', email: 'alice@email.com', phone: '+1 234 567 8900', score: 95, skills: ['React', 'TypeScript', 'Node.js'], status: 'Interview', avatar: 'AC' },
  { id: 2, name: 'Bob Wilson', position: 'Product Manager', email: 'bob@email.com', phone: '+1 234 567 8901', score: 88, skills: ['Product Strategy', 'Agile', 'Analytics'], status: 'Screening', avatar: 'BW' },
  { id: 3, name: 'Carol Davis', position: 'UX Designer', email: 'carol@email.com', phone: '+1 234 567 8902', score: 92, skills: ['Figma', 'User Research', 'Prototyping'], status: 'Offer', avatar: 'CD' },
  { id: 4, name: 'David Lee', position: 'Senior Frontend Developer', email: 'david@email.com', phone: '+1 234 567 8903', score: 91, skills: ['Vue.js', 'JavaScript', 'CSS'], status: 'Interview', avatar: 'DL' },
  { id: 5, name: 'Eva Martinez', position: 'UX Designer', email: 'eva@email.com', phone: '+1 234 567 8904', score: 86, skills: ['Adobe XD', 'UI Design', 'Wireframing'], status: 'Applied', avatar: 'EM' },
];

const pipeline = [
  { stage: 'Applied', count: 124, color: 'bg-chart-1' },
  { stage: 'Screening', count: 45, color: 'bg-chart-2' },
  { stage: 'Interview', count: 28, color: 'bg-chart-3' },
  { stage: 'Offer', count: 8, color: 'bg-chart-4' },
  { stage: 'Hired', count: 5, color: 'bg-success' },
];

export function Recruitment() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'candidates' | 'pipeline'>('candidates');

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { label: 'Best Fit', color: 'bg-success-light text-success' };
    if (score >= 80) return { label: 'Good Fit', color: 'bg-primary/10 text-primary' };
    return { label: 'Average', color: 'bg-muted text-muted-foreground' };
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'Applied': 'bg-chart-1/10 text-chart-1',
      'Screening': 'bg-chart-2/10 text-chart-2',
      'Interview': 'bg-chart-3/10 text-chart-3',
      'Offer': 'bg-chart-4/10 text-chart-4',
      'Active': 'bg-success-light text-success',
      'Closed': 'bg-muted text-muted-foreground',
    };
    return colors[status] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Recruitment</h1>
          <p className="text-muted-foreground">Manage job listings and candidate applications</p>
        </div>
        <button className="bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
          <UserPlus className="w-5 h-5" />
          <span>Post New Job</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
            <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Open Positions</p>
          <h3 className="text-xl sm:text-3xl font-bold">24</h3>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-chart-1/10 flex items-center justify-center mb-4">
            <UserPlus className="w-5 h-5 sm:w-6 sm:h-6 text-chart-1" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Applicants</p>
          <h3 className="text-xl sm:text-3xl font-bold">210</h3>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-chart-3/10 flex items-center justify-center mb-4">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-chart-3" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">In Interview</p>
          <h3 className="text-xl sm:text-3xl font-bold">28</h3>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-success/10 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-success" />
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm mb-1">Hired (MTD)</p>
          <h3 className="text-xl sm:text-3xl font-bold">5</h3>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar bg-card border border-border rounded-xl p-1">
        <button
          onClick={() => setActiveTab('candidates')}
          className={`flex-1 min-w-[140px] sm:min-w-0 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'candidates'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Ranking
        </button>
        <button
          onClick={() => setActiveTab('jobs')}
          className={`flex-1 min-w-[140px] sm:min-w-0 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'jobs'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Listings
        </button>
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`flex-1 min-w-[140px] sm:min-w-0 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all text-sm sm:text-base ${
            activeTab === 'pipeline'
              ? 'bg-gradient-to-r from-primary-gradient-from to-primary-gradient-to text-white shadow-lg'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          Pipeline
        </button>
      </div>

      {/* Content */}
      {activeTab === 'candidates' && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">Top Candidates</h3>
              <p className="text-sm text-muted-foreground">AI-ranked candidates based on skills match</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>
          <div className="p-6 space-y-4">
            {candidates.sort((a, b) => b.score - a.score).map((candidate, index) => {
              const scoreBadge = getScoreBadge(candidate.score);
              return (
                <div key={candidate.id} className="p-5 bg-muted/50 rounded-xl hover:shadow-md transition-all border border-transparent hover:border-primary/20">
                  <div className="flex items-start gap-4">
                    {/* Rank */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                      index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white shadow-lg' :
                      index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600 text-white shadow-lg' :
                      index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {index + 1}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-lg mb-1">{candidate.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{candidate.position}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{candidate.email}</span>
                            <span>{candidate.phone}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <Star className="w-5 h-5 text-warning fill-warning" />
                            <span className="text-2xl font-bold">{candidate.score}</span>
                          </div>
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${scoreBadge.color}`}>
                            {scoreBadge.label}
                          </span>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="flex items-center gap-2 mb-3">
                        {candidate.skills.map((skill, idx) => (
                          <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-xs font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Status */}
                      <div className="flex items-center justify-between">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(candidate.status)}`}>
                          {candidate.status}
                        </span>
                        <button className="text-sm font-medium text-primary hover:underline">
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'jobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobListings.map((job) => (
            <div key={job.id} className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-gradient-from to-primary-gradient-to flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                  {job.status}
                </span>
              </div>

              <h3 className="font-bold text-lg mb-2">{job.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{job.department}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{job.salary}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-primary" />
                  <span className="font-bold">{job.applicants}</span>
                  <span className="text-sm text-muted-foreground">applicants</span>
                </div>
                <button className="text-sm font-medium text-primary hover:underline">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'pipeline' && (
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h3 className="font-bold text-lg mb-6">Hiring Pipeline</h3>
          <div className="grid grid-cols-5 gap-4">
            {pipeline.map((stage) => (
              <div key={stage.stage} className="text-center">
                <div className={`${stage.color} h-2 rounded-full mb-3`} />
                <p className="text-2xl font-bold mb-1">{stage.count}</p>
                <p className="text-sm text-muted-foreground">{stage.stage}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-muted rounded-xl">
            <h4 className="font-bold mb-2">Pipeline Insights</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Your hiring funnel shows a 59% conversion rate from screening to interview stage.
            </p>
            <p className="text-sm text-success">⬆ 12% improvement from last quarter</p>
          </div>
        </div>
      )}
    </div>
  );
}
