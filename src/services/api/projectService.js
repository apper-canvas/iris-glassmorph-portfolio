import projectsData from "@/services/mockData/projects.json";

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const projectService = {
  getAll: async () => {
    await delay(300);
    return [...projectsData];
  },

  getById: async (id) => {
    await delay(200);
    const project = projectsData.find(p => p.Id === parseInt(id));
    if (!project) {
      throw new Error("Project not found");
    }
    return { ...project };
  },

  getFeatured: async () => {
    await delay(250);
    return projectsData.slice(0, 3).map(p => ({ ...p }));
  }
};