import React, { useState } from 'react';
import { 
  Book, Calendar, Clock, Award, Sparkles, ChevronRight, Star
} from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { AIModal } from '../components/AIModal';
import { MOCK_GRADES, MOCK_COURSES } from '../data/mock';
import { askStudyAssistant } from '../services/gemini';

export const StudentDashboard: React.FC = () => {
  const [showAI, setShowAI] = useState(false);
  
  // Mock logged in student data
  const studentInfo = {
    name: "Alice Johnson",
    major: "Computer Science",
    gpa: 3.8,
    semester: 6
  };

  const myGrades = MOCK_GRADES.filter(g => g.studentId === 's1'); // Hardcoded for Alice
  const myCourses = MOCK_COURSES.slice(0, 3); // Mock active courses

  const handleTutorQuestion = async (question: string) => {
    return await askStudyAssistant(question, studentInfo.major);
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Welcome Header */}
      <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl shadow-indigo-200 flex items-center justify-between relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {studentInfo.name}!</h1>
          <p className="text-indigo-100 opacity-90">You have 2 classes today. Keep up the great work!</p>
        </div>
        <div className="relative z-10 hidden md:block">
          <button 
            onClick={() => setShowAI(true)}
            className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-colors"
          >
            <Sparkles className="w-5 h-5" />
            <span>AI Study Tutor</span>
          </button>
        </div>
        {/* Decorative circles */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="absolute left-20 bottom-0 w-32 h-32 bg-indigo-400 opacity-20 rounded-full blur-xl"></div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard title="Current GPA" value={studentInfo.gpa} icon={<Star className="w-6 h-6" />} color="orange" />
        <StatCard title="Credits Earned" value="84" icon={<Award className="w-6 h-6" />} color="green" />
        <StatCard title="Attendance" value="95%" icon={<Clock className="w-6 h-6" />} color="blue" />
        <StatCard title="Assignments" value="3 Pending" icon={<Book className="w-6 h-6" />} color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Schedule / Courses */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-slate-800">Current Courses</h3>
          <div className="space-y-4">
            {myCourses.map(course => (
              <div key={course.id} className="bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg">
                    {course.code.slice(0,2)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{course.name}</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                      <Clock className="w-3 h-3" /> {course.schedule}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Instructor</span>
                  <p className="text-sm font-medium text-slate-700">{course.instructor}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-slate-800 mt-8">Recent Grades</h3>
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Course</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Semester</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myGrades.map((grade, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{grade.courseId === 'c1' ? 'Intro to Programming' : 'Linear Algebra'}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{grade.semester}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${grade.grade.startsWith('A') ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {grade.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{grade.score}/100</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4">Upcoming Events</h3>
             <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center justify-center bg-indigo-50 rounded-lg w-12 h-12 text-indigo-600 shrink-0">
                    <span className="text-xs font-bold uppercase">Oct</span>
                    <span className="font-bold text-lg leading-none">24</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Science Fair 2024</p>
                    <p className="text-xs text-slate-500">Main Auditorium • 10:00 AM</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col items-center justify-center bg-indigo-50 rounded-lg w-12 h-12 text-indigo-600 shrink-0">
                    <span className="text-xs font-bold uppercase">Nov</span>
                    <span className="font-bold text-lg leading-none">02</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Midterm Exams Start</p>
                    <p className="text-xs text-slate-500">Campus Wide • All Day</p>
                  </div>
                </div>
             </div>
          </div>
          
          {/* AI Teaser */}
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl p-6 text-white text-center">
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
               <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-lg mb-2">Need Help Studying?</h3>
            <p className="text-indigo-100 text-sm mb-4">Our AI tutor can explain complex concepts or help you prepare for exams.</p>
            <button 
              onClick={() => setShowAI(true)}
              className="w-full py-2 bg-white text-indigo-600 rounded-lg font-bold text-sm hover:bg-indigo-50 transition-colors"
            >
              Start Session
            </button>
          </div>
        </div>

      </div>

      <AIModal 
        isOpen={showAI} 
        onClose={() => setShowAI(false)} 
        title="AI Study Tutor"
        description={`Your personal academic assistant for ${studentInfo.major}.`}
        onSend={handleTutorQuestion}
        initialMessage={`Hi ${studentInfo.name}! I'm here to help with your ${studentInfo.major} studies. What are you working on today?`}
      />

    </div>
  );
};
