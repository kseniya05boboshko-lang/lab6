<template>
  <nav>
    <router-link to="/">Главная</router-link> |
    <router-link to="/add">Добавить</router-link> |
    <router-link to="/about">О нас</router-link>
  </nav>
  <router-view />
</template>

<style>
nav { margin-bottom: 20px; }
nav a { margin-right: 10px; }
</style>