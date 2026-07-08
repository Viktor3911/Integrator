<script setup>
import ScheduleRow from './ScheduleRow.vue'
import placeholderIcon from '../assets/icons/img-placeholder.svg'
import personIcon from '../assets/icons/person.svg'
import networkIcon from '../assets/icons/network.svg'
import pinIcon from '../assets/icons/pin.svg'

defineProps({
  club: { type: Object, required: true },
})
</script>

<template>
  <article class="card block">
    <div class="card__image">
      <img :src="placeholderIcon" alt="" class="card__image-placeholder" />
    </div>

    <div class="card__body">
      <div class="card__top">
        <h3 class="card__title">{{ club.title }}</h3>
        <div class="card__badges">
          <span
            v-for="badge in club.badges"
            :key="badge.text"
            class="badge"
            :class="`badge--${badge.type}`"
          >
            {{ badge.text }}
            <span v-if="badge.note" class="badge__note">{{ badge.note }}</span>
          </span>
        </div>
      </div>

      <p class="card__tag">{{ club.tag }}</p>

      <ul class="card__info">
        <li class="card__info-row">
          <img :src="personIcon" alt="" />
          <span>{{ club.age }}</span>
        </li>
        <li class="card__info-row">
          <img :src="networkIcon" alt="" />
          <span>{{ club.address }}</span>
        </li>
        <li class="card__info-row">
          <img :src="pinIcon" alt="" />
          <span>{{ club.venue }}</span>
        </li>
      </ul>

      <div class="card__bottom">
        <ScheduleRow :days="club.days" :slots="club.slots" />
        <router-link :to="`/club/${club.id}`" class="card__more">Подробнее</router-link>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  gap: 10px;
  padding: 20px;
}

.card__image {
  flex: 0 0 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card__image-placeholder {
  width: 172px;
  height: 176px;
}

.card__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.card__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  min-height: 40px;
}

.card__title {
  font-size: 16px;
  font-weight: 600;
  white-space: pre-line;
}

.card__badges {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 25px;
  padding: 0 15px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.badge--free,
.badge--price {
  background: var(--color-accent);
  color: var(--color-white);
}

.badge--outline {
  border: 1px solid var(--color-accent);
  color: var(--color-text-dark);
  font-weight: 600;
}

.card__tag {
  margin-top: 10px;
  font-size: 14px;
  color: var(--color-accent);
}

.card__info {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.card__info-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card__info-row img {
  width: 18px;
  height: 18px;
}

.card__bottom {
  margin-top: auto;
  padding-top: 10px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
}

.card__more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 125px;
  height: 37px;
  flex-shrink: 0;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 14px;
  font-weight: 500;
  border-radius: 5px;
  transition: background 0.2s;
}

.card__more:hover {
  background: var(--color-primary-dark);
}

@media (max-width: 900px) {
  .card {
    flex-direction: column;
  }

  .card__image {
    flex-basis: auto;
  }

  .card__top {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
