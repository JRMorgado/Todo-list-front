import apiClient from "./axiosConfig";

export default {
  async createTodo(task) {
    try {
      const response = await apiClient.post("/add", { task: task });
      return response;
    } catch (error) {
      throw error;
    }
  },

  async getTodos() {
    try {
      const response = await apiClient.get("/get");
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  async editTodo(id) {
    try {
      const response = await apiClient.put(`/update/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  async deleteTodo(id) {
    try {
      const response = await apiClient.delete(`/delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  },
};
