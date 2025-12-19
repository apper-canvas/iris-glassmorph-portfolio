import tagsData from "@/services/mockData/tags.json";

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const tagService = {
  getAll: async () => {
    await delay(200);
    return [...tagsData];
  },

  getByCategory: async (category) => {
    await delay(150);
    return tagsData.filter(t => t.category === category).map(t => ({ ...t }));
  },

  getFeatured: async () => {
    await delay(180);
    return tagsData.slice(0, 12).map(t => ({ ...t }));
  }
};