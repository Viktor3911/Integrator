<script setup>
import { reactive } from 'vue'
import { catalogCategories } from '../data/clubs.js'
import chevronIcon from '../assets/icons/chevron-down.svg'

const categories = reactive(
  catalogCategories.map((c) => ({ ...c, expanded: Boolean(c.expanded) })),
)

const gender = reactive({ male: true, female: true })

function toggle(category) {
  if (category.children) category.expanded = !category.expanded
}
</script>

<template>
  <aside class="filters">
    <h2 class="filters__heading">Фильтры</h2>

    <div class="filters__panel block">
      <div class="filters__group">
        <p class="filters__label">Возраст</p>
        <button type="button" class="filters__select">
          <span>Любой</span>
          <img :src="chevronIcon" alt="" class="filters__chevron" />
        </button>
      </div>

      <div class="filters__group">
        <p class="filters__label">Пол</p>
        <div class="filters__checkboxes">
          <label class="checkbox">
            <input v-model="gender.male" type="checkbox" />
            <span class="checkbox__box"></span>
            <span>Мужской</span>
          </label>
          <label class="checkbox">
            <input v-model="gender.female" type="checkbox" />
            <span class="checkbox__box"></span>
            <span>Женский</span>
          </label>
        </div>
      </div>

      <p class="filters__label">Каталог</p>
      <ul class="filters__catalog">
        <li v-for="category in categories" :key="category.name">
          <button type="button" class="filters__row" @click="toggle(category)">
            <span class="filters__name">
              {{ category.name }}
              <span v-if="category.count" class="filters__count">{{ category.count }}</span>
            </span>
            <img
              :src="chevronIcon"
              alt=""
              class="filters__chevron"
              :class="{ 'filters__chevron--open': category.expanded }"
            />
          </button>
          <ul v-if="category.children && category.expanded" class="filters__children">
            <li v-for="child in category.children" :key="child.name" class="filters__child">
              <span class="filters__bullet">•</span>
              {{ child.name }}
              <span class="filters__count">{{ child.count }}</span>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.filters__heading {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
}

.filters__panel {
  padding: 10px 20px 20px;
  font-size: 14px;
}

.filters__group {
  margin-bottom: 15px;
}

.filters__label {
  font-weight: 600;
  margin-bottom: 15px;
}

.filters__select {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 5px 10px;
  border-bottom: 1px solid var(--color-primary);
  font-size: 14px;
}

.filters__chevron {
  width: 15px;
  height: 15px;
  transition: transform 0.2s;
}

.filters__chevron--open {
  transform: rotate(180deg);
}

.filters__checkboxes {
  display: flex;
  gap: 20px;
}

.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.checkbox input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox__box {
  width: 16px;
  height: 16px;
  border: 1px solid var(--color-primary);
  border-radius: 4px;
  flex-shrink: 0;
  position: relative;
}

.checkbox input:checked + .checkbox__box {
  background: var(--color-primary);
}

.checkbox input:checked + .checkbox__box::after {
  content: '';
  position: absolute;
  left: 4.5px;
  top: 1.5px;
  width: 5px;
  height: 9px;
  border: solid var(--color-white);
  border-width: 0 1.7px 1.7px 0;
  transform: rotate(45deg);
}

.filters__catalog {
  display: flex;
  flex-direction: column;
}

.filters__row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 7.5px 0;
  font-size: 14px;
  text-align: left;
}

.filters__name {
  display: inline-flex;
  gap: 10px;
}

.filters__count {
  color: var(--color-primary);
}

.filters__children {
  padding-bottom: 7.5px;
}

.filters__child {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2.5px 0;
}

.filters__bullet {
  font-size: 20px;
  line-height: 1;
}
</style>
