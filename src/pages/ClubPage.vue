<script setup>
import { reactive } from 'vue'
import ScheduleRow from '../components/ScheduleRow.vue'
import { clubDetails } from '../data/clubs.js'
import photo from '../assets/photo-athletics.png'
import chevronLeftIcon from '../assets/icons/chevron-left.svg'
import pinIcon from '../assets/icons/pin.svg'
import personIcon from '../assets/icons/person.svg'
import networkIcon from '../assets/icons/network.svg'
import capIcon from '../assets/icons/icon-cap.svg'
import groupIcon from '../assets/icons/icon-group.svg'
import goalIcon from '../assets/icons/icon-goal.svg'
import clockIcon from '../assets/icons/clock.svg'
import chevronUpIcon from '../assets/icons/chevron-up-20.svg'

const club = clubDetails
const program = reactive(club.program.map((level) => ({ ...level })))
const programOpen = reactive({ value: true })

function toggleLevel(level) {
  level.expanded = !level.expanded
}
</script>

<template>
  <main class="panel club">
    <div class="club__toolbar">
      <router-link to="/" class="club__back">
        <img :src="chevronLeftIcon" alt="" />
        <span>Назад</span>
      </router-link>
      <button type="button" class="club__map">
        <span>На карте</span>
        <img :src="pinIcon" alt="" />
      </button>
    </div>

    <h1 class="club__title">{{ club.title }}</h1>

    <section class="club__hero block">
      <img :src="photo" alt="Занятие по лёгкой атлетике" class="club__photo" />
      <div class="club__hero-body">
        <div class="club__hero-top">
          <span class="badge badge--outline">{{ club.status }}</span>
          <span class="badge badge--free">{{ club.badge }}</span>
        </div>
        <ul class="club__info">
          <li class="club__info-row">
            <img :src="personIcon" alt="" />
            <span>{{ club.age }}</span>
          </li>
          <li class="club__info-row">
            <img :src="networkIcon" alt="" />
            <span>{{ club.address }}</span>
          </li>
          <li class="club__info-row">
            <img :src="pinIcon" alt="" />
            <span>{{ club.venue }}</span>
          </li>
        </ul>
        <button type="button" class="club__enroll">Записаться</button>
      </div>
    </section>

    <section class="club__block block">
      <div class="club__columns">
        <div class="club__column">
          <h2 class="club__block-title">ГРУППЫ</h2>
          <p class="club__stage">{{ club.groups.stage }}</p>
          <ul class="club__group-rows">
            <li class="club__group-row">
              <img :src="capIcon" alt="" />
              <span>{{ club.groups.teacher }}</span>
            </li>
            <li class="club__group-row">
              <img :src="groupIcon" alt="" />
              <span>{{ club.groups.seats }}</span>
            </li>
            <li class="club__group-row">
              <img :src="goalIcon" alt="" />
              <span>{{ club.groups.duration }}</span>
            </li>
          </ul>
        </div>
        <div class="club__column">
          <h2 class="club__block-title">РАСПИСАНИЕ ЗАНЯТИЙ</h2>
          <div class="club__schedule">
            <div class="club__schedule-row">
              <img :src="clockIcon" alt="" />
              <span class="club__schedule-days">{{ club.schedule.days }}</span>
            </div>
            <ScheduleRow :days="club.schedule.days" :slots="club.schedule.slots" />
          </div>
        </div>
      </div>
    </section>

    <section class="club__block block">
      <h2 class="club__block-title">ОПИСАНИЕ</h2>
      <p class="club__description">{{ club.description }}</p>
    </section>

    <section class="club__block block">
      <button type="button" class="club__program-header" @click="programOpen.value = !programOpen.value">
        <h2 class="club__block-title">СОДЕРЖАНИЕ ПРОГРАММЫ</h2>
        <img
          :src="chevronUpIcon"
          alt=""
          class="club__chevron"
          :class="{ 'club__chevron--closed': !programOpen.value }"
        />
      </button>

      <div v-if="programOpen.value" class="club__program">
        <div v-for="level in program" :key="level.title" class="club__level">
          <button type="button" class="club__level-header" @click="toggleLevel(level)">
            <h3 class="club__level-title">{{ level.title }}</h3>
            <img
              :src="chevronUpIcon"
              alt=""
              class="club__chevron"
              :class="{ 'club__chevron--closed': !level.expanded }"
            />
          </button>
          <div v-if="level.expanded" class="club__level-body">
            <div v-for="(group, i) in level.groups" :key="i" class="club__level-group">
              <p v-for="line in group.intro" :key="line">{{ line }}</p>
              <ul>
                <li v-for="item in group.items" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.club__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.club__back,
.club__map {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 20px;
  background: var(--color-white);
  border-radius: 5px;
  font-size: 16px;
}

.club__back img {
  width: 20px;
  height: 20px;
}

.club__map img {
  width: 18px;
  height: 18px;
}

.club__title {
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-dark);
  margin-bottom: 20px;
}

.club__hero {
  display: flex;
  gap: 20px;
  padding: 20px;
}

.club__photo {
  width: 200px;
  height: 200px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.club__hero-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

.club__hero-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.badge {
  display: inline-flex;
  align-items: center;
  height: 25px;
  padding: 0 15px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.badge--free {
  background: var(--color-accent);
  color: var(--color-white);
}

.badge--outline {
  border: 1px solid var(--color-accent);
  color: var(--color-text-dark);
}

.club__info {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
}

.club__info-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.club__info-row img {
  width: 18px;
  height: 18px;
}

.club__enroll {
  align-self: flex-end;
  margin-top: auto;
  width: 138px;
  height: 40px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 16px;
  font-weight: 600;
  border-radius: 5px;
  transition: background 0.2s;
}

.club__enroll:hover {
  background: var(--color-primary-dark);
}

.club__block {
  margin-top: 20px;
  padding: 20px;
}

.club__block-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-primary);
}

.club__columns {
  display: flex;
  gap: 20px;
}

.club__column:first-child {
  flex: 0 0 412px;
}

.club__column:last-child {
  flex: 1;
  min-width: 0;
}

.club__stage {
  margin-top: 10px;
  font-weight: 500;
}

.club__group-rows {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
}

.club__group-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.club__group-row img {
  width: 20px;
  height: 20px;
}

.club__schedule {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.club__schedule-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.club__schedule-row img {
  width: 18px;
  height: 18px;
}

.club__schedule-days {
  font-weight: 500;
}

.club__description {
  margin-top: 12px;
  font-size: 14px;
  max-width: 1150px;
}

.club__program-header,
.club__level-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  text-align: left;
}

.club__chevron {
  width: 20px;
  height: 20px;
  transition: transform 0.2s;
}

.club__chevron--closed {
  transform: rotate(180deg);
}

.club__program {
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.club__level-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-primary);
}

.club__level-body {
  margin-top: 10px;
  padding-left: 10px;
  font-size: 14px;
  color: #000000;
  display: flex;
  flex-direction: column;
}

.club__level-group p {
  line-height: 1.5;
}

.club__level-group ul {
  list-style: none;
}

.club__level-group li {
  position: relative;
  padding-left: 14px;
  line-height: 1.5;
}

.club__level-group li::before {
  content: '·';
  position: absolute;
  left: 2px;
}

@media (max-width: 900px) {
  .club__hero {
    flex-direction: column;
  }

  .club__photo {
    width: 100%;
    height: auto;
    max-height: 280px;
  }

  .club__hero-top {
    flex-wrap: wrap;
  }

  .club__enroll {
    margin-top: 20px;
  }

  .club__columns {
    flex-direction: column;
  }

  .club__column {
    flex: 1 1 auto;
  }
}
</style>
