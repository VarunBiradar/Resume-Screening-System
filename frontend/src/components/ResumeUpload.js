import React from 'react';

const ResumeUpload = ({ onUploadSuccess }) => {
    const [file, setFile] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');
    const [requiredSkills, setRequiredSkills] = React.useState([
        'Java', 'Spring Boot', 'REST API', 'MySQL', 'Git',
        'Docker', 'Kubernetes', 'AWS', 'Microservices'
    ]);

    const defaultSkills = [
        'Java', 'Spring Boot', 'REST API', 'MySQL', 'Git',
        'Docker', 'Kubernetes', 'AWS', 'Microservices', 'Python',
        'JavaScript', 'React', 'Node.js', 'PostgreSQL', 'MongoDB'
    ];

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            const validTypes = ['application/pdf', 'text/plain', 'application/msword'];
            if (validTypes.includes(selectedFile.type)) {
                setFile(selectedFile);
                setError('');
            } else {
                setError('Please select a PDF, TXT, or DOC file');
                setFile(null);
            }
        }
    };

    const handleSkillToggle = (skill) => {
        setRequiredSkills(prev =>
            prev.includes(skill)
                ? prev.filter(s => s !== skill)
                : [...prev, skill]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!file) {
            setError('Please select a file');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/resumes';
            const response = await fetch(`${API_URL}/upload`, {
                method: 'POST',
                body: (() => {
                    const formData = new FormData();
                    formData.append('file', file);
                    requiredSkills.forEach(skill => {
                        formData.append('requiredSkills', skill);
                    });
                    return formData;
                })(),
            });

            const data = await response.json();

            if (data.success) {
                setFile(null);
                setError('');
                onUploadSuccess(data.data);
                document.getElementById('fileInput').value = '';
            } else {
                setError(data.message || 'Upload failed');
            }
        } catch (err) {
            setError('Error uploading file: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-8 animate-fade-in transition-all hover:shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Analyze Resume</h2>
                    <p className="text-slate-500 text-xs">Upload PDF, TXT or Word files</p>
                </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                    <label className="block text-slate-600 text-xs font-bold uppercase tracking-widest mb-3">
                        Resume Document
                    </label>
                    <div className="relative">
                        <input
                            id="fileInput"
                            type="file"
                            onChange={handleFileChange}
                            accept=".pdf,.txt,.doc,.docx"
                            className="hidden"
                        />
                        <label 
                            htmlFor="fileInput"
                            className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-3xl cursor-pointer transition-all duration-300
                                ${file ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}`}
                        >
                            <span className="text-3xl mb-2">{file ? '📄' : '☁️'}</span>
                            <span className="text-sm font-semibold text-slate-700">
                                {file ? file.name : 'Click to select or drag and drop'}
                            </span>
                            <span className="text-[10px] text-slate-400 mt-1 uppercase font-black">
                                Max size: 10MB
                            </span>
                        </label>
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-4">
                        <label className="text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">
                            Required Expertise
                        </label>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">{requiredSkills.length} Selected</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {defaultSkills.map(skill => (
                            <button
                                key={skill}
                                type="button"
                                onClick={() => handleSkillToggle(skill)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 
                                    ${requiredSkills.includes(skill) 
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-105' 
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                            >
                                {skill}
                            </button>
                        ))}
                    </div>
                </div>

                {error && (
                    <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-xl animate-shake">
                        <p className="text-xs font-bold">{error}</p>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading || !file}
                    className="btn-primary w-full flex items-center justify-center gap-2 group"
                >
                    {loading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Analyzing...</span>
                        </>
                    ) : (
                        <>
                            <span>Screen Resume</span>
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default ResumeUpload;
