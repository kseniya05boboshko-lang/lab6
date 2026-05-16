<template>
  <div v-if="todo">
    <h1>Задача #{{ todo.id }}</h1>
    <p><strong>{{ todo.title }}</strong></p>
    <p>Статус: {{ todo.completed ? 'Выполнена' : 'Не выполнена' }}</p>
    <div>
      <router-link :to="`/task/${todo.id}/complete`">Отметить выполненной</router-link>
      |
      <router-link :to="`/task/${todo.id}/delete`">Удалить задачу</router-link>
    </div>
    <p><router-link to="/">Назад к списку</router-link></p>
  </div>
  <div v-else>
    <p>Задача не найдена</p>
    <router-link to="/">Вернуться на главную</router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useTodoStore } from '../stores/todos'
import { storeToRefs } from 'pinia'

const route = useRoute()
const id = route.params.id
const todoStore = useTodoStore()
const { getTodoById } = storeToRefs(todoStore)
import { computed } from 'vue'
const todo = computed(() => todoStore.todos.find(t => t.id === Number(id)))
</script>