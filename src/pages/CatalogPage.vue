<script setup>
import { ref } from 'vue'
import ClubCard from '../components/ClubCard.vue'
import FiltersPanel from '../components/FiltersPanel.vue'
import { sections } from '../data/clubs.js'
import searchIcon from '../assets/icons/search.svg'
import pinIcon from '../assets/icons/pin.svg'

const tabs = ['Все', 'Платные', 'Бесплатные']
const activeTab = ref('Все')
</script>

<template>
  <main class="panel catalog">
    <div class="catalog__toolbar">
      <div class="catalog__toolbar-left">
        <label class="catalog__search">
          <img :src="searchIcon" alt="" />
          <input type="text" placeholder="Поиск" />
        </label>
        <div class="catalog__tabs">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            class="catalog__tab"
            :class="{ 'catalog__tab--active': activeTab === tab }"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>
      <button type="button" class="catalog__map">
        <span>На карте</span>
        <img :src="pinIcon" alt="" />
      </button>
    </div>

    <div class="catalog__content">
      <div class="catalog__sections">
        <section v-for="section in sections" :key="section.id" class="catalog__section">
          <h2 class="catalog__section-title">{{ section.title }}</h2>
          <div class="catalog__cards">
            <ClubCard v-for="club in section.clubs" :key="club.id" :club="club" />
          </div>
        </section>
      </div>
      <FiltersPanel />
    </div>
  </main>
</template>

<style scoped>
.catalog__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.catalog__toolbar-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.catalog__search {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 241px;
  height: 40px;
  padding: 0 18px;
  background: var(--color-white);
  border-radius: 5px;
}

.catalog__search img {
  width: 18px;
  height: 18px;
}

.catalog__search input {
  width: 100%;
  background: transparent;
  font-size: 14px;
}

.catalog__search input::placeholder {
  color: var(--color-accent);
}

.catalog__tabs {
  display: flex;
  align-items: center;
}

.catalog__tab {
  height: 40px;
  padding: 0 20px;
  border-radius: 5px;
  font-size: 16px;
}

.catalog__tab--active {
  background: var(--color-white);
}

.catalog__map {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 20px;
  background: var(--color-white);
  border-radius: 5px;
  font-size: 16px;
  flex-shrink: 0;
}

.catalog__map img {
  width: 18px;
  height: 18px;
}

.catalog__content {
  display: flex;
  align-items: flex-start;
  gap: 40px;
}

.catalog__sections {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.catalog__section-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
}

.catalog__cards {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.catalog__content :deep(.filters) {
  width: 330px;
  flex-shrink: 0;
}

@media (max-width: 1100px) {
  .catalog__content {
    flex-direction: column-reverse;
  }

  .catalog__content :deep(.filters) {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .catalog__toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .catalog__map {
    justify-content: center;
  }
}
</style>
