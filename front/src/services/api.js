import axios from 'axios';
import { API_BASE_URL } from '../config';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Overview API
export const getOverview = () => api.get('/overview');
export const getAbsencesByClass = () => api.get('/absences-by-class');
export const getAbsencesBySubject = () => api.get('/absences-by-subject');

// Monthly Trends API
export const getMonthlyTrends = () => api.get('/monthly-trends');
export const getMonthlyByClass = () => api.get('/monthly-by-class');
export const getHeatmap = () => api.get('/heatmap');

// Risk Detection API
export const getRiskClasses = (threshold = 50) => api.get(`/risk-classes?threshold=${threshold}`);
export const getRiskStudents = (threshold = 20) => api.get(`/risk-students?threshold=${threshold}`);

// Data Management API
export const getClasses = () => api.get('/classes');
export const getSubjects = () => api.get('/subjects');
export const getStudents = () => api.get('/students');
export const addAbsence = (data) => api.post('/absences', data);

export default api;

