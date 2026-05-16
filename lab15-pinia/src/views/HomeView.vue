<template>
  <div>
    <h1>Список задач</h1>
    <ul v-if="todos.length" class="task-list">
      <li v-for="todo in todos" :key="todo.id">
        <span class="task-number">{{ todo.id }}.</span>
        <router-link :to="`/task/${todo.id}`">
          <span :class="{ completed: todo.completed }">{{ todo.title }}</span>
        </router-link>
      </li>
    </ul>
    <p v-else>Нет задач. Добавьте первую!</p>
  </div>
</template>

<script setup>
import { useTodoStore } from '../stores/todos'
import { storeToRefs } from 'pinia'

const todoStore = useTodoStore()
const { todos } = storeToRefs(todoStore)
</script>

<style scoped>
.task-list {
  list-style: none;
  padding-left: 0;
}
.task-list li {
  margin: 8px 0;
}
.task-number {
  font-weight: bold;
  margin-right: 8px;
  color: #2c3e50;
}
.completed {
  text-decoration: line-through;
  color: gray;
}
</style>