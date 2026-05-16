<template>
  <li class="todo-item">
    <input
      type="checkbox"
      :checked="todo.completed"
      @click.prevent="emit('toggle', todo.id)"
    />
    <span :class="{ completed: todo.completed }">{{ todo.title }}</span>
    <button @click="emit('deleteRequest', todo.id)" class="delete-btn">🗑️</button>
  </li>
</template>

<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
})
const emit = defineEmits(['toggle', 'deleteRequest'])
</script>