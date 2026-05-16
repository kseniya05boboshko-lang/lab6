<template>
  <div>
    <AddTodo @add="addTodo" />
    <ul v-if="todos.length">
      <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo"
        @toggle="toggleTodo" @deleteRequest="openDeletePopup(todo.id)" />
    </ul>
    <p v-else>Нет задач</p>

    <Popup v-model="showPopup">
      <template #header>Подтверждение удаления</template>
      <p>Вы уверены, что хотите удалить эту задачу?</p>
      <template #footer>
        <button @click="showPopup = false">Отмена</button>
        <button @click="confirmDelete" class="danger">Удалить</button>
      </template>
    </Popup>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodos } from '../composables/useToDos'
import AddTodo from './AddTodo.vue'
import TodoItem from './TodoItem.vue'
import Popup from './Popup.vue'

const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
const showPopup = ref(false)
const pendingDeleteId = ref(null)

const openDeletePopup = (id) => {
  pendingDeleteId.value = id
  showPopup.value = true
}

const confirmDelete = () => {
  if (pendingDeleteId.value !== null) {
    deleteTodo(pendingDeleteId.value)
    pendingDeleteId.value = null
  }
  showPopup.value = false
}
</script>