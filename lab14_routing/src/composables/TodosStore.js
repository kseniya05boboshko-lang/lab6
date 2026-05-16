import { ref, watch } from 'vue'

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

const addTodo = (title) => {
  if (!title.trim()) return
  todos.value.push({
    id: getNextId(),
    title: title.trim(),
    completed: false
  })
}

const toggleTodo = (id) => {
  const numericId = Number(id)
  const todo = todos.value.find(t => t.id === numericId)
  if (todo) todo.completed = !todo.completed
}

const deleteTodo = (id) => {
  const numericId = Number(id)
  todos.value = todos.value.filter(t => t.id !== numericId)
  todos.value.forEach((todo, index) => {
    todo.id = index + 1
  })
}

const getTodoById = (id) => {
  const numericId = Number(id)
  return todos.value.find(t => t.id === numericId)
}

loadTodos()

export function useTodos() {
  return { todos, addTodo, toggleTodo, deleteTodo, getTodoById }
}