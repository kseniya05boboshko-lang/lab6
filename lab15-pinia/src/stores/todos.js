import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref([])
  const loadTodos = () => {
    const stored = localStorage.getItem('todos')
    if (stored) {
      todos.value = JSON.parse(stored)
    } else {
      todos.value = []
    }
  }
  watch(todos, (newVal) => {
    localStorage.setItem('todos', JSON.stringify(newVal))
  }, { deep: true })
  const getNextId = () => {
    if (todos.value.length === 0) return 1
    const maxId = Math.max(...todos.value.map(t => t.id))
    return maxId + 1
  }
  function addTodo(title) {
    if (!title.trim()) return
    todos.value.push({
      id: getNextId(),
      title: title.trim(),
      completed: false
    })
  }
  function toggleTodo(id) {
    const numericId = Number(id)
    const todo = todos.value.find(t => t.id === numericId)
    if (todo) todo.completed = !todo.completed
  }
  function deleteTodo(id) {
    const numericId = Number(id)
    todos.value = todos.value.filter(t => t.id !== numericId)
    todos.value.forEach((todo, idx) => {
      todo.id = idx + 1
    })
  }

  loadTodos()

  return { todos, addTodo, toggleTodo, deleteTodo }
})