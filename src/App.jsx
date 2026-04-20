import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, LayoutDashboard, CheckSquare, FileText, Award, 
  TrendingUp, Calendar, UserCircle, LogOut, Bell, Search, 
  Clock, MapPin, Laptop, Activity, Download, BookOpen, 
  Users, UploadCloud, UserPlus, Image as ImageIcon, Edit3,
  CheckCircle, Trash2, Edit2, Mail, Phone, ChevronRight
} from 'lucide-react';

// --- MOCK DATA ---
const SAMPLE_STUDENT = {
  name: "Aman Sharma",
  id: "BT2021001",
  year: "3rd Year",
  branch: "Computer Science",
  degree: "Bachelor of Technology",
  cgpa: 8.6,
  email: "aman.sharma@sspsit.edu.in",
  phone: "+91 91234 56789",
  parentPhone: "+91 98765 43210",
  photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aman",
  classTeacher: "Dr. Priya Singh",
  teacherContact: "+91 89654 32109"
};

const SAMPLE_TEACHER = {
  name: "Dr. Priya Singh",
  id: "FAC-CS-042",
  qualification: "Ph.D. in Computer Science",
  position: "Associate Professor",
  designation: "Class Teacher (CSE 3rd Year)",
  email: "priya.singh@sspsit.edu.in",
  phone: "+91 89654 32109",
  subjects: ["Data Structures", "Algorithms", "Database Management"],
  photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya"
};

const SUBJECTS = [
  "Data Structures", "Algorithms", "Web Development", 
  "Operating Systems", "Computer Networks", "Database Management"
];

// --- COMPONENTS ---

const CircularProgress = ({ percentage, label, colorClass = "text-emerald-600", size = 120 }) => {
  const radius = size * 0.4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90">
          <circle cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
          <circle
            cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth="8" fill="transparent"
            strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
            className={`${colorClass} transition-all duration-1000`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-slate-900">{percentage}%</div>
      </div>
      <span className="text-sm font-medium text-slate-500">{label}</span>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white border border-emerald-500/10 p-5 rounded-2xl flex items-center space-x-4 shadow-sm">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 ${color.replace('bg-', 'text-')}`}><Icon size={22} /></div>
    <div>
      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all font-bold ${active ? 'sidebar-item-active shadow-md' : 'text-slate-400 hover:bg-emerald-50 hover:text-emerald-600'}`}
  >
    <Icon size={20} />
    <span>{label}</span>
  </button>
);

// --- MAIN APP ---

export default function App() {
  const [role, setRole] = useState(null); // 'student' or 'teacher'
  const [view, setView] = useState('dashboard');
  const [isLogged, setIsLogged] = useState(false);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setIsLogged(true);
  };

  const handleLogout = () => {
    setIsLogged(false);
    setRole(null);
    setView('dashboard');
  };

  if (!isLogged) return <LoginView onLogin={handleLogin} />;

  const user = role === 'student' ? SAMPLE_STUDENT : SAMPLE_TEACHER;

  return (
    <div className="flex h-screen bg-white font-outfit overflow-hidden text-slate-900">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col p-6 space-y-8 shadow-xl">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 flex-shrink-0 animate-float drop-shadow-md">
            <img src="/logo.png" alt="ASC College Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-bold text-xl leading-none">SSPSIT <br/><span className="text-xs text-emerald-600 font-black uppercase tracking-tighter">Institute of Tech</span></h1>
        </div>

        <div className="flex items-center space-x-4 p-4 bg-emerald-50/50 rounded-2xl border border-emerald-500/10">
          <img src={user.photo} className="w-12 h-12 rounded-full border-2 border-emerald-500/50" alt="profile" />
          <div className="overflow-hidden">
            <p className="font-bold truncate text-slate-900">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{role === 'student' ? user.id : user.position}</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
          {role === 'student' ? (
            <>
              <SidebarItem active={view === 'dashboard'} icon={LayoutDashboard} label="Dashboard" onClick={() => setView('dashboard')} />
              <SidebarItem active={view === 'attendance'} icon={CheckSquare} label="Attendance" onClick={() => setView('attendance')} />
              <SidebarItem active={view === 'documents'} icon={FileText} label="Documents" onClick={() => setView('documents')} />
              <SidebarItem active={view === 'results'} icon={Award} label="Results" onClick={() => setView('results')} />
              <SidebarItem active={view === 'progress'} icon={TrendingUp} label="Progress" onClick={() => setView('progress')} />
              <SidebarItem active={view === 'schedule'} icon={Calendar} label="Schedule" onClick={() => setView('schedule')} />
              <SidebarItem active={view === 'profile'} icon={UserCircle} label="About You" onClick={() => setView('profile')} />
            </>
          ) : (
            <>
              <SidebarItem active={view === 'dashboard'} icon={LayoutDashboard} label="Dashboard" onClick={() => setView('dashboard')} />
              <SidebarItem active={view === 'takeAttendance'} icon={Users} label="Take Attendance" onClick={() => setView('takeAttendance')} />
              <SidebarItem active={view === 'upload'} icon={UploadCloud} label="Upload Files" onClick={() => setView('upload')} />
              <SidebarItem active={view === 'registration'} icon={UserPlus} label="Student Reg" onClick={() => setView('registration')} />
              <SidebarItem active={view === 'profile'} icon={UserCircle} label="About You" onClick={() => setView('profile')} />
            </>
          )}
        </nav>

        <button onClick={handleLogout} className="flex items-center space-x-3 text-rose-400 hover:bg-rose-500/10 p-4 rounded-xl transition-all font-medium">
          <LogOut size={20} /><span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-emerald-50/30">
        <header className="h-20 border-b border-slate-200 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md z-10 shadow-sm">
          <div>
            <h2 className="text-2xl font-bold capitalize text-slate-900">{view.replace(/([A-Z])/g, ' $1')}</h2>
            <p className="text-slate-500 text-sm">Welcome back, {user.name.split(' ')[0]}</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-emerald-600 bg-white border border-slate-100 rounded-lg relative transition-colors">
              <Bell size={20} /><span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-emerald-600 bg-white border border-slate-100 rounded-lg transition-colors"><Search size={20} /></button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto animate-fade-in space-y-8">
            {role === 'student' ? <StudentContent view={view} setView={setView} user={user} /> : <TeacherContent view={view} setView={setView} user={user} />}
          </div>
        </main>
      </div>
    </div>
  );
}

// --- LOGIN VIEW ---

function LoginView({ onLogin }) {
  const [role, setRole] = useState('student');
  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(circle_at_50%_0%,_#34d39966,_transparent_70%)]"></div>
      <div className="bg-white/90 backdrop-blur-xl border border-emerald-500/10 w-full max-w-md p-10 rounded-[3rem] shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="w-28 h-28 flex items-center justify-center mx-auto mb-6 animate-float drop-shadow-2xl">
            <img src="/logo.png" alt="ASC College Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">SSPSIT Portal</h1>
          <p className="text-slate-500 mt-2 font-medium">College Management System</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
          <button onClick={() => setRole('student')} className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${role === 'student' ? 'bg-emerald-600 text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Student</button>
          <button onClick={() => setRole('teacher')} className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${role === 'teacher' ? 'bg-emerald-600 text-white shadow-xl' : 'text-slate-500 hover:text-slate-900'}`}>Teacher</button>
        </div>
        <div className="space-y-5">
          <Input label={`${role === 'student' ? 'Student' : 'Faculty'} ID`} placeholder={role === 'student' ? 'BT2021001' : 'FAC-CS-042'} />
          <Input label="Password" type="password" placeholder="••••••••" />
          <button onClick={() => onLogin(role)} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 rounded-2xl shadow-2xl shadow-emerald-600/40 transition-all transform hover:-translate-y-1 mt-6 text-lg uppercase tracking-wider">Sign In</button>
        </div>
      </div>
    </div>
  );
}

// --- PORTAL CONTENT COMPONENTS ---

function StudentContent({ view, setView, user }) {
  if (view === 'dashboard') return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white border border-emerald-500/10 p-8 rounded-3xl flex justify-center shadow-sm"><CircularProgress percentage={78} label="Theory Attendance" /></div>
        <div className="bg-white border border-emerald-500/10 p-8 rounded-3xl flex justify-center shadow-sm"><CircularProgress percentage={85} label="Practical Attendance" /></div>
        <div className="bg-white border border-emerald-500/10 p-8 rounded-3xl flex justify-center shadow-sm"><CircularProgress percentage={81} label="Overall Average" /></div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <StatCard icon={CheckSquare} label="Attendance" value="81%" color="bg-emerald-600" />
        <StatCard icon={TrendingUp} label="Current CGPA" value="8.6" color="bg-emerald-600" />
        <StatCard icon={FileText} label="Assignments" value="12/14" color="bg-amber-600" />
        <StatCard icon={Calendar} label="Next Exam" value="In 4 Days" color="bg-rose-600" />
      </div>
    </>
  );
  return <div className="text-slate-500 font-bold italic bg-emerald-100/50 p-10 rounded-3xl border border-dashed border-emerald-200">View Module: <span className="text-emerald-700">{view}</span> is ready for deployment.</div>;
}

function TeacherContent({ view, setView, user }) {
  if (view === 'dashboard') return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={Calendar} label="Total Classes" value="124" color="bg-emerald-600" />
        <StatCard icon={Users} label="Active Students" value="842" color="bg-emerald-600" />
        <StatCard icon={CheckCircle} label="Avg Attendance" value="84%" color="bg-emerald-600" />
        <StatCard icon={UploadCloud} label="Docs Uploaded" value="48" color="bg-amber-600" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        <div onClick={() => setView('takeAttendance')} className="bg-white border border-emerald-500/10 p-8 rounded-[2.5rem] cursor-pointer hover:bg-emerald-50 transition-all text-center shadow-sm group">
          <div className="bg-emerald-600/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-emerald-600 group-hover:scale-110 transition-transform">
            <Users size={40} />
          </div>
          <h3 className="font-black text-xl text-slate-900">Take Attendance</h3>
          <p className="text-slate-500 text-sm mt-2">Mark daily presence</p>
        </div>
        <div onClick={() => setView('upload')} className="bg-white border border-emerald-500/10 p-8 rounded-[2.5rem] cursor-pointer hover:bg-emerald-50 transition-all text-center shadow-sm group">
          <div className="bg-emerald-600/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-emerald-600 group-hover:scale-110 transition-transform">
            <UploadCloud size={40} />
          </div>
          <h3 className="font-black text-xl text-slate-900">Upload Files</h3>
          <p className="text-slate-500 text-sm mt-2">Share study materials</p>
        </div>
        <div onClick={() => setView('registration')} className="bg-white border border-emerald-500/10 p-8 rounded-[2.5rem] cursor-pointer hover:bg-emerald-50 transition-all text-center shadow-sm group">
          <div className="bg-emerald-600/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-emerald-600 group-hover:scale-110 transition-transform">
            <UserPlus size={40} />
          </div>
          <h3 className="font-black text-xl text-slate-900">Register Student</h3>
          <p className="text-slate-500 text-sm mt-2">Add new enrollment</p>
        </div>
      </div>
    </>
  );
  return <div className="text-slate-500 font-bold italic bg-emerald-100/50 p-10 rounded-3xl border border-dashed border-emerald-200">Management Module: <span className="text-emerald-700">{view}</span> in progress.</div>;
}

const Input = ({ label, placeholder, type = "text" }) => (
  <div className="space-y-2">
    <label className="block text-xs font-black text-slate-500 uppercase tracking-tighter">{label}</label>
    <input 
      type={type} 
      placeholder={placeholder} 
      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white outline-none transition-all placeholder-slate-400 text-slate-900 font-medium" 
    />
  </div>
);
