<template>
  <div>Изменение статуса...</div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTodoStore } from '../stores/todos'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const todoStore = useTodoStore()

onMounted(() => {
  const todo = todoStore.todos.find(t => t.id === Number(id))
  if (todo) {
    todoStore.toggleTodo(id)
    alert('Task status has been changed')
  } else {
    alert('Задача не найдена')
  }
  router.replace('/')
})
</script>