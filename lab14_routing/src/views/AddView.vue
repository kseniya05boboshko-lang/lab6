<template>
  <div>
    <h1>Новая задача</h1>
    <form @submit.prevent="submit">
      <input type="text" v-model="title" placeholder="Название задачи" />
      <button type="submit">Добавить</button>
    </form>
    <p><router-link to="/">Назад к списку</router-link></p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTodos } from '../composables/TodosStore'

const title = ref('')
const { addTodo } = useTodos()
const router = useRouter()

const submit = () => {
  if (title.value.trim()) {
    addTodo(title.value)
    router.push('/')
  }
}
</script>