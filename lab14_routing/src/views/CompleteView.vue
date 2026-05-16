<template>
  <div>Изменение статуса...</div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTodos } from '../composables/TodosStore'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const { toggleTodo, getTodoById } = useTodos()

onMounted(() => {
  const todo = getTodoById(id)
  if (todo) {
    toggleTodo(id)
    alert('Task status has been changed')
  } else {
    alert('Задача не найдена')
  }
  router.replace('/')
})
</script>