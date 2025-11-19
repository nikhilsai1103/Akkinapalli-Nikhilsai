import React, { useState } from 'react';
import { 
  Users, BookOpen, GraduationCap, BellRing, Search, 
  Plus, Sparkles, TrendingUp, FileText 
} from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { AIModal } from '../components/AIModal';
import { MOCK_STUDENTS, MOCK_COURSES, MOCK_ANNOUNCEMENTS } from '../data/mock';
import { analyzeData, generateAnnouncement } from '../services/gemini';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'announcements'>('overview');
  const [showAI, setShowAI] = useState(false);
  const [aiMode, setAiMode] = useState<'analysis' | 'generate_notice'>('analysis');
  const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);

  // Analytics Data Preparation
  const deptData = MOCK_COURSES.map(c => ({
    name: c.code,
    students: c.studentsEnrolled
  }));

  const handleAIAnalysis = async (query: string) => {
    const context = JSON.stringify({ 
      students: MOCK_STUDENTS.map(s => ({ major: s.major, gpa: s.gpa, year: s.year, attendance: s.attendance })),
      courses: MOCK_COURSES.map(c => ({ name: c.name, enrolled: c.studentsEnrolled }))
    });
    return await analyzeData(query, context);
  };

  const handleGenerateNotice = async (topic: string) => {
    const content = await generateAnnouncement(topic, 'formal');
    // Auto add to list for demo
    const newNotice = {
      id: Date.now().toString(),
      title: topic,
      content: content,
      date: new Date().toISOString().split('T')[0],
      author: 'Admin (AI Assisted)',
      isAIGenerated: true
    };
    setAnnouncements([newNotice, ...announcements]);
    return `Announcement Generated Successfully!\n\n**Preview:**\n${content}`;
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Admin Dashboard</h2>
          <p className="text-slate-500">Manage your institution efficiently</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => { setAiMode('generate_notice'); setShowAI(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Draft Notice</span>
          </button>
          <button 
            onClick={() => { setAiMode('analysis'); setShowAI(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 font-medium transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI Assistant</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value={MOCK_STUDENTS.length} icon={<Users className="w-6 h-6" />} color="blue" trend="+12% vs last year" />
        <StatCard title="Active Courses" value={MOCK_COURSES.length} icon={<BookOpen className="w-6 h-6" />} color="purple" />
        <StatCard title="Avg Attendance" value="91%" icon={<TrendingUp className="w-6 h-6" />} color="green" trend="+2.4%" />
        <StatCard title="Active Faculty" value="24" icon={<GraduationCap className="w-6 h-6" />} color="orange" />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Course Enrollment Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="students" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity / Quick Students */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
             <h3 className="text-lg font-bold text-slate-800">Top Students</h3>
             <button className="text-sm text-indigo-600 font-medium hover:underline">View All</button>
          </div>
          <div className="space-y-4 overflow-y-auto pr-2 flex-1 max-h-[300px] custom-scrollbar">
            {MOCK_STUDENTS.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                  {student.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-slate-900 text-sm">{student.name}</h4>
                  <p className="text-xs text-slate-500">{student.major}</p>
                </div>
                <span className="text-sm font-bold text-emerald-600">{student.gpa.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Announcements Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Recent Notices</h3>
            <div className="flex gap-2">
               <span className="text-xs font-medium px-2 py-1 bg-indigo-50 text-indigo-700 rounded border border-indigo-100">
                  {announcements.length} Active
               </span>
            </div>
         </div>
         <div className="divide-y divide-slate-100">
            {announcements.map((item) => (
              <div key={item.id} className="p-6 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                   <h4 className="font-semibold text-slate-900">{item.title}</h4>
                   <span className="text-xs text-slate-400">{item.date}</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{item.content}</p>
                <div className="mt-3 flex items-center gap-2">
                   <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">By {item.author}</span>
                   {item.isAIGenerated && (
                     <span className="flex items-center gap-1 text-[10px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full border border-purple-100">
                        <Sparkles className="w-3 h-3" /> AI Generated
                     </span>
                   )}
                </div>
              </div>
            ))}
         </div>
      </div>

      {/* AI Modal */}
      <AIModal 
        isOpen={showAI} 
        onClose={() => setShowAI(false)} 
        title={aiMode === 'analysis' ? "Data Analyst AI" : "Announcement Generator"}
        description={aiMode === 'analysis' ? "Ask questions about student performance, course loads, or attendance trends." : "Describe the topic for the announcement and I'll draft it for you."}
        onSend={aiMode === 'analysis' ? handleAIAnalysis : handleGenerateNotice}
        initialMessage={aiMode === 'analysis' ? "Hello Admin! I have access to the current student and course database. What would you like to know?" : "What is the subject of the announcement you wish to broadcast?"}
      />

    </div>
  );
};
