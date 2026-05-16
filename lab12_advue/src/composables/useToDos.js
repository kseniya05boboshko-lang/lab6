import { ref } from 'vue'

const API_BASE = 'http://localhost:3000/todos'

export function useTodos() {
  const todos = ref([])

  const loadTodos = async () => {
    try {
      const res = await fetch(API_BASE)
      if (!res.ok) throw new Error()
      todos.value = await res.json()
      localStorage.setItem('todos', JSON.stringify(todos.value))
    } catch {
      const stored = localStorage.getItem('todos')
      if (stored) todos.value = JSON.parse(stored)
    }
  }

  const persistToLocal = () => {
    localStorage.setItem('todos', JSON.stringify(todos.value))
  }

  const addTodo = async (title) => {
    if (!title.trim()) return
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), completed: false })
      })
      if (!res.ok) throw new Error()
      const newTodo = await res.json()
      todos.value.push(newTodo)
      persistToLocal()
    } catch {
      alert('Ошибка при добавлении задачи')
    }
  }

  const toggleTodo = async (id) => {
  const todo = todos.value.find(t => t.id === id)
  if (!todo) return
  const newCompleted = !todo.completed
  try {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: newCompleted })
    })
    if (!res.ok) throw new Error()
    todo.completed = newCompleted
    persistToLocal()
  } catch {
    alert('Ошибка при изменении статуса')
  }
}

  const deleteTodo = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
      if (!res.ok && res.status !== 204) throw new Error()
      todos.value = todos.value.filter(t => t.id !== id)
      persistToLocal()
    } catch {
      alert('Ошибка при удалении задачи')
    }
  }

  loadTodos()
  return { todos, addTodo, toggleTodo, deleteTodo }
}