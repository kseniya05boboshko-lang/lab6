<template>
  <div>Удаление задачи...</div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTodos } from '../composables/TodosStore'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const { deleteTodo, getTodoById } = useTodos()

onMounted(() => {
  const todo = getTodoById(id)
  if (todo) {
    deleteTodo(id)
    alert('Task deleted')
  } else {
    alert('Задача не найдена')
  }
  router.replace('/')
})
</script>