<template>
  <div class="register-form">
    <h2>VeeValidate - Регистрация</h2>
    <form @submit="onSubmit">
      <div class="field">
        <label for="email">Email</label>
        <input
          id="email"
          type="email"
          v-model="email"
          v-bind="emailAttrs"
          :class="{ 'is-valid': metaEmail.valid && email, 'is-invalid': metaEmail.touched && !metaEmail.valid }"
        />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>
      </div>

      <div class="field">
        <label for="password">Пароль</label>
        <input
          id="password"
          type="password"
          v-model="password"
          v-bind="passwordAttrs"
          :class="{ 'is-valid': metaPassword.valid && password, 'is-invalid': metaPassword.touched && !metaPassword.valid }"
        />
        <div class="criteria-list">
          <ul>
            <li :class="{ met: criteria.lengthMet }">Длина не менее 8</li>
            <li :class="{ met: criteria.digitsMet }">Цифры</li>
            <li :class="{ met: criteria.lowerMet }">Буквы нижнего регистра</li>
            <li :class="{ met: criteria.upperMet }">Буквы верхнего регистра</li>
            <li :class="{ met: criteria.specialMet }">Спецсимволы</li>
          </ul>
        </div>
        <span v-if="errors.password" class="error">{{ errors.password }}</span>
      </div>

      <div class="field">
        <label>
          <input type="checkbox" v-model="agreed" />
          I agree with license agreement
        </label>
      </div>

      <button type="submit" :disabled="!isFormValid">Зарегистрироваться</button>
    </form>
  </div>
</template>

<script setup>
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { computed, watch, ref } from 'vue'

// Схема валидации
const schema = yup.object({
  email: yup.string().email('Введите корректный email').required('Email обязателен'),
  password: yup.string()
    .min(8, 'Минимум 8 символов')
    .matches(/[0-9]/, 'Требуется хотя бы одна цифра')
    .matches(/[a-z]/, 'Требуется буква нижнего регистра')
    .matches(/[A-Z]/, 'Требуется буква верхнего регистра')
    .matches(/[^a-zA-Z0-9]/, 'Требуется спецсимвол')
    .required('Пароль обязателен')
})

// useForm
const { handleSubmit, errors } = useForm({
  validationSchema: schema,
  initialValues: { email: '', password: '' }
})

// Поля
const { value: email, meta: metaEmail, attrs: emailAttrs } = useField('email')
const { value: password, meta: metaPassword, attrs: passwordAttrs } = useField('password')

// Флажок согласия
const agreed = ref(false)

// Критерии пароля (для отображения)
const criteria = computed(() => {
  const pwd = password.value || ''
  return {
    lengthMet: pwd.length >= 8,
    digitsMet: /[0-9]/.test(pwd),
    lowerMet: /[a-z]/.test(pwd),
    upperMet: /[A-Z]/.test(pwd),
    specialMet: /[^a-zA-Z0-9]/.test(pwd)
  }
})

// Общая валидность формы
const isFormValid = computed(() => {
  return metaEmail.valid && metaPassword.valid && agreed.value
})

// Обработчик отправки
const onSubmit = handleSubmit(values => {
  alert('Регистрация успешна!\n' + JSON.stringify(values, null, 2))
})
</script>

<style scoped>
.register-form {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.field {
  margin-bottom: 16px;
}
label {
  display: block;
  margin-bottom: 4px;
}
input[type="email"], input[type="password"] {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
input.is-valid {
  border-color: green;
  background-color: #e8f5e9;
}
input.is-invalid {
  border-color: red;
  background-color: #ffebee;
}
.error {
  color: red;
  font-size: 12px;
}
.criteria-list ul {
  list-style: none;
  padding: 0;
  margin: 8px 0 0;
}
.criteria-list li {
  font-size: 12px;
  color: red;
}
.criteria-list li.met {
  color: green;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 4px;
  cursor: pointer;
}
button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>