import React from 'react';

const ResumeDetail = ({ resume, onClose }) => {
    if (!resume) return null;

    const getCategoryColor = (category) => {
        const colors = {
            'Programming': 'bg-blue-100 text-blue-800',
            'Framework': 'bg-purple-100 text-purple-800',
            'Database': 'bg-green-100 text-green-800',
            'DevOps': 'bg-red-100 text-red-800',
            'Cloud': 'bg-yellow-100 text-yellow-800',
            'Tool': 'bg-gray-100 text-gray-800',
            'Testing': 'bg-indigo-100 text-indigo-800',
            'Markup': 'bg-orange-100 text-orange-800',
            'Architecture': 'bg-cyan-100 text-cyan-800',
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-white/20">
                {/* Header Section */}
                <div className="px-8 py-8 bg-gradient-to-br from-slate-900 to-indigo-950 text-white relative">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl font-black border border-white/20">
                            {resume.candidateName.charAt(0)}
                        </div>
                        <div>
                            <h2 className="text-3xl font-black tracking-tight mb-1">{resume.candidateName}</h2>
                            <div className="flex flex-wrap gap-4 text-sm text-slate-300 font-medium">
                                <span className="flex items-center gap-1.5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                    {resume.email}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    {resume.phoneNumber}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-10 dark:bg-slate-900 transition-colors">
                    {/* Top Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Match Index</p>
                            <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{(resume.matchScore * 100).toFixed(0)}%</p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Skills Found</p>
                            <p className="text-2xl font-black text-slate-800 dark:text-slate-100">{resume.extractedSkills?.length || 0}</p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 md:col-span-2">
                            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Source File</p>
                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300 truncate">{resume.fileName}</p>
                        </div>
                    </div>

                    {/* Skills Visualization */}
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-black text-slate-800 dark:text-slate-100 tracking-tight">Extracted Intelligence</h3>
                            <div className="flex gap-2">
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600">Low-Confidence</span>
                                <div className="w-8 h-2 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-600">High-Confidence</span>
                                <div className="w-8 h-2 bg-blue-500 rounded-full"></div>
                            </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-3">
                            {resume.extractedSkills && resume.extractedSkills.map((skill, idx) => (
                                <div
                                    key={skill.id || idx}
                                    className={`group relative px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-300
                                        ${getCategoryColor(skill.category)} hover:scale-105 cursor-help border-black/5`}
                                    style={{ opacity: 0.5 + (skill.confidence * 0.5) }}
                                >
                                    <span className="flex items-center gap-2">
                                        {skill.skillName}
                                        <span className="text-[8px] opacity-40">({skill.frequency}x)</span>
                                    </span>
                                    
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 p-2 bg-slate-900 text-white rounded-lg text-[10px] opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10 shadow-xl">
                                        Category: {skill.category}<br/>
                                        Confidence: {(skill.confidence * 100).toFixed(1)}%
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                    <button 
                        onClick={onClose}
                        className="btn-secondary"
                    >
                        Close Insights
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResumeDetail;
