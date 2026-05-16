<template>
  <form @submit.prevent="submit">
    <input
      type="text"
      v-model="newTitle"
      placeholder="Новая задача..."
      class="todo-input"
    />
    <button type="submit">Добавить</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const newTitle = ref('')

const submit = () => {
  if (newTitle.value.trim()) {
    emit('add', newTitle.value.trim())
    newTitle.value = ''
  }
}
</script>

<style scoped>
.todo-input {
  padding: 8px;
  font-size: 16px;
  margin-right: 8px;
}
</style>