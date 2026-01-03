import axios from "axios";

const backendUrl = process.env.REACT_APP_BACKEND_URL;
/* =======================
   PROFILE APIS
*/

export const getProfileAPI = async () => {
  const res = await axios.get(`${backendUrl}/api/profile`);
  return res;
};

export const createProfileAPI = async (formData) => {
  const res = await axios.post(
    `${backendUrl}/api/profile`,
    formData
  );
  return res;
};

export const updateProfileAPI = async (formData) => {
  const res = await axios.put(
    `${backendUrl}/api/profile`,
    formData
  );
  return res;
};

export const deleteProfileAPI = async () => {
  const res = await axios.delete(
    `${backendUrl}/api/profile`
  );
  return res;
};
/*======================= 
Skill Apis
*/
export const getSkillApi = async () => {
  const res = await axios.get(`${backendUrl}/api/skill`);
  return res.data;
};

export const createSkillApi = async (formData) => {
  const res = await axios.post(`${backendUrl}/api/skill`, formData);
  return res.data;
};

export const updateSkillApi = async (formData) => {
  const res = await axios.put(`${backendUrl}/api/skill`, formData);
  return res.data;
};

export const deleteSkillApi = async (id) => {
  const res = await axios.delete(`${backendUrl}/api/skill/${id}`);
  return res.data;
};

/*======================= 
Projects Apis
======================= */
export const getProjectsApi = async () => {
  const res = await axios.get(`${backendUrl}/api/projects`);
  return res;
};

export const createProjectApi = async (formData) => {
  const res = await axios.post(`${backendUrl}/api/projects`, formData);
  return res.data;
};

export const updateProjectApi = async (id, formData) => {
  const res = await axios.put(
    `${backendUrl}/api/projects/${id}`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};

export const deleteProjectApi = async (id) => {
  const res = await axios.delete(`${backendUrl}/api/projects/${id}`);
  return res.data;
};

// Login Api
export const loginAdminAPI = async (data) => {
  return axios.post(`${backendUrl}/api/admin/login`, data);
};