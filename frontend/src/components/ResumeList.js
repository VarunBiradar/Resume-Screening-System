import React from 'react';

const ResumeList = ({ resumes, onDeleteResume, onSelectResume }) => {
    const getRankColor = (score) => {
        if (score >= 0.8) return 'bg-green-100 text-green-800';
        if (score >= 0.6) return 'bg-yellow-100 text-yellow-800';
        return 'bg-red-100 text-red-800';
    };

    const getRankLabel = (score) => {
        if (score >= 0.8) return 'Excellent';
        if (score >= 0.6) return 'Good';
        return 'Poor';
    };

    if (resumes.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow-lg p-6">
                <p className="text-gray-500 text-center">No resumes uploaded yet</p>
            </div>
        );
    }

    return (
        <div className="glass-card overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white/50 dark:bg-slate-900/50">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Ranked Candidates</h2>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Live Results</span>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 dark:bg-slate-900/50">
                            <th className="py-4 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Candidate Info</th>
                            <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Compatibility</th>
                            <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expertise</th>
                            <th className="py-4 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {resumes.map((resume, index) => (
                            <tr 
                                key={resume.id} 
                                className="group hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors"
                            >
                                <td className="py-5 px-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/40 dark:to-indigo-900/40 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400 text-sm border border-blue-200 dark:border-blue-900/50">
                                            {resume.candidateName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{resume.candidateName}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-500">{resume.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-5 px-4 text-center">
                                    <div className="inline-flex flex-col items-center">
                                        <div className={`text-lg font-black ${resume.matchScore >= 0.8 ? 'text-green-600 dark:text-green-400' : resume.matchScore >= 0.6 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400 dark:text-slate-600'}`}>
                                            {(resume.matchScore * 100).toFixed(0)}%
                                        </div>
                                        <span className={`badge ${getRankColor(resume.matchScore)} mt-1 text-[8px]`}>
                                            {getRankLabel(resume.matchScore)}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-5 px-4">
                                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">{resume.totalSkillsMatched} Match{resume.totalSkillsMatched !== 1 ? 'es' : ''}</p>
                                    <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full transition-all duration-1000 ${resume.matchScore >= 0.8 ? 'bg-green-500' : resume.matchScore >= 0.6 ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                                            style={{ width: `${resume.matchScore * 100}%` }}
                                        ></div>
                                    </div>
                                </td>
                                <td className="py-5 px-8 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => onSelectResume(resume.id)}
                                            className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-all"
                                            title="View Details"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => onDeleteResume(resume.id)}
                                            className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all"
                                            title="Delete Entry"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResumeList;
