import axios from 'axios'
const backendUrl = process.env.REACT_APP_BACKEND_URL;
console.log("Checks",backendUrl);

// Profile Api          
export const getProfileAPI = async () => {
    const res = await axios.get(`${backendUrl}/api/profile`);
    return res;
};
// Skill Api
export const getSkillApi = async () => {
    const res = await axios.get(`${backendUrl}/api/skill`);
    return res.data;
};

// Project Api
export const getProjectsApi = async () => {
    const res = await axios.get(`${backendUrl}/api/projects`);
    return res;
};