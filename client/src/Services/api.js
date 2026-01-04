import axios from "axios";

export const getProfileAPI = async () => {
  return axios.get("/api/profile");
};

export const getSkillApi = async () => {
  const res = await axios.get("/api/skill");
  return res.data;
};

export const getProjectsApi = async () => {
  return axios.get("/api/projects");
};
