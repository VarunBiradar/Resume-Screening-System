import React, { useState, useEffect } from 'react';
import ResumeUpload from './components/ResumeUpload';
import ResumeList from './components/ResumeList';
import ResumeDetail from './components/ResumeDetail';
import './App.css';

function App() {
    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState(null);
    const [loading, setLoading] = useState(false);
    const [minScore, setMinScore] = useState(0.0);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const fetchResumes = async (score = 0.0) => {
        setLoading(true);
        try {
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/resumes';
            const url = score > 0
                ? `${API_URL}/filter?minScore=${score}`
                : API_URL;

            const response = await fetch(url);
            const data = await response.json();

            if (data.success) {
                setResumes(data.data);
            }
        } catch (error) {
            console.error('Error fetching resumes:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResumes(minScore);
    }, [minScore]);

    const handleUploadSuccess = (newResume) => {
        setResumes([newResume, ...resumes]);
    };

    const handleDeleteResume = async (id) => {
        if (window.confirm('Are you sure you want to delete this resume?')) {
            try {
                const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/resumes';
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE',
                });
                const data = await response.json();

                if (data.success) {
                    setResumes(resumes.filter(r => r.id !== id));
                    setSelectedResume(null);
                }
            } catch (error) {
                console.error('Error deleting resume:', error);
            }
        }
    };

    const handleSelectResume = async (id) => {
        try {
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/resumes';
            const response = await fetch(`${API_URL}/${id}`);
            const data = await response.json();

            if (data.success) {
                setSelectedResume(data.data);
            }
        } catch (error) {
            console.error('Error fetching resume details:', error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 selection:bg-blue-100 dark:selection:bg-blue-900">
            {/* Decorative Background Elements */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-200/30 dark:bg-blue-900/20 rounded-full blur-[120px]"></div>
                <div className="absolute top-[40%] -right-[10%] w-[30%] h-[30%] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Header */}
            <header className="relative overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
                <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
                            TalentLens AI
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Smart Resume Screening & Extraction</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex gap-4">
                            <a href="#" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Dashboard</a>
                        </nav>
                        
                        {/* Theme Toggle */}
                        <button 
                            onClick={toggleTheme}
                            className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
                            title="Toggle Light/Dark Mode"
                        >
                            {theme === 'light' ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            )}
                        </button>

                        <div className="hidden md:block h-8 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
                        <button className="hidden md:block px-4 py-2 bg-slate-900 dark:bg-blue-600 text-white text-sm font-bold rounded-lg hover:shadow-lg transition-all">
                            Admin Portal
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-6 py-12 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                    <div className="glass-card p-6 border-l-4 border-l-blue-500">
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Processed</p>
                        <h4 className="text-2xl font-bold dark:text-white">{resumes.length} Resumes</h4>
                    </div>
                    <div className="glass-card p-6 border-l-4 border-l-green-500">
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Avg. Match</p>
                        <h4 className="text-2xl font-bold dark:text-white">
                            {resumes.length > 0 
                                ? (resumes.reduce((acc, r) => acc + r.matchScore, 0) / resumes.length * 100).toFixed(1) 
                                : 0}%
                        </h4>
                    </div>
                    <div className="glass-card p-6 border-l-4 border-l-purple-500">
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Top Candidate</p>
                        <h4 className="text-2xl font-bold truncate dark:text-white">
                            {resumes.length > 0 ? (resumes.sort((a,b) => b.matchScore - a.matchScore)[0].candidateName) : 'N/A'}
                        </h4>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Upload & Filters */}
                    <div className="lg:col-span-4 space-y-6">
                        <ResumeUpload onUploadSuccess={handleUploadSuccess} />
                        
                        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Match Accuracy</h3>
                                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-[10px] font-black rounded uppercase">Threshold</span>
                            </div>
                            
                            <div className="space-y-4">
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.1"
                                    value={minScore}
                                    onChange={(e) => setMinScore(parseFloat(e.target.value))}
                                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <div className="flex justify-between items-end">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Broad</span>
                                    <span className="text-3xl font-black text-blue-600 dark:text-blue-400">{(minScore * 100).toFixed(0)}<span className="text-sm ml-1">%</span></span>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Strict</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: List */}
                    <div className="lg:col-span-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20 glass-card">
                                <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">Analyzing Candidates...</p>
                            </div>
                        ) : (
                            <ResumeList
                                resumes={resumes}
                                onDeleteResume={handleDeleteResume}
                                onSelectResume={handleSelectResume}
                            />
                        )}
                    </div>
                </div>
            </main>

            {/* Resume Detail Modal */}
            {selectedResume && (
                <ResumeDetail
                    resume={selectedResume}
                    onClose={() => setSelectedResume(null)}
                />
            )}
        </div>
    );
}

export default App;
