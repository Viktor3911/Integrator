<script setup>
import logo from '../assets/icons/logo.svg'
</script>

<template>
  <header class="header">
    <router-link to="/" class="header__brand">
      <span class="header__logo">
        <img :src="logo" alt="Логотип KidsConnect" />
      </span>
      <span class="header__title">KidsConnect</span>
    </router-link>
  </header>
</template>

<style scoped>
.header {
  background: var(--color-primary);
  border-radius: var(--radius-panel);
  padding: 12px 40px;
}

.header__brand {
  display: inline-flex;
  align-items: center;
  gap: 18px;
}

.header__logo {
  width: 76px;
  height: 76px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header__logo img {
  width: 58px;
  height: 65px;
}

.header__title {
  font-family: var(--font-logo);
  font-weight: 600;
  font-size: 32px;
  color: var(--color-white);
}

@media (max-width: 768px) {
  .header {
    padding: 10px 20px;
  }

  .header__logo {
    width: 56px;
    height: 56px;
  }

  .header__logo img {
    width: 43px;
    height: 48px;
  }

  .header__title {
    font-size: 24px;
  }
}
</style>
