import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/resumes';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const resumeService = {
    uploadResume: (file, requiredSkills) => {
        const formData = new FormData();
        formData.append('file', file);
        if (requiredSkills && requiredSkills.length > 0) {
            requiredSkills.forEach(skill => {
                formData.append('requiredSkills', skill);
            });
        }

        return apiClient.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },

    getAllResumes: () => {
        return apiClient.get('/');
    },

    getResumesByScore: (minScore) => {
        return apiClient.get(`/filter?minScore=${minScore}`);
    },

    getResumeById: (id) => {
        return apiClient.get(`/${id}`);
    },

    getResumeSkills: (id) => {
        return apiClient.get(`/${id}/skills`);
    },

    deleteResume: (id) => {
        return apiClient.delete(`/${id}`);
    },
};

export default apiClient;
