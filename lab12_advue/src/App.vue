<template>
  <main>
    <h1>Advanced Vue - ToDo List</h1>
    <TodoList />
  </main>
</template>

<script setup>
import TodoList from './components/TodoList.vue'
</script>

<style>
* {
  box-sizing: border-box;
}
body {
  font-family: Arial, sans-serif;
  margin: 20px;
}
</style>