import { defineStore } from "pinia";
import Todo from "@/services/Todo";

export const useTodoStore = defineStore("todo", () => {
  async function createTodo(task) {
    try {
      const response = await Todo.createTodo(task);
      return response;
    } catch (error) {
      throw error;
    }
  }
  async function getTodos() {
    try {
      const response = await Todo.getTodos();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async function editTodo(id) {
    try {
      const response = await Todo.editTodo(id);
      return response.status;
    } catch (error) {
      throw error;
    }
  }

  async function deleteTodo(id) {
    try {
      const response = await Todo.deleteTodo(id);
      return response.status;
    } catch (error) {
      throw error;
    }
  }

  return {
    createTodo,
    getTodos,
    editTodo,
    deleteTodo,
  };
});
