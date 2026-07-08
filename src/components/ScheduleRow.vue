<script setup>
import clockIcon from '../assets/icons/clock.svg'

defineProps({
  days: { type: String, required: true },
  slots: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="schedule">
    <img :src="clockIcon" alt="" class="schedule__icon" />
    <span class="schedule__days">{{ days }}</span>
    <span v-for="slot in slots" :key="slot" class="schedule__chip">{{ slot }}</span>
  </div>
</template>

<style scoped>
.schedule {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.schedule__icon {
  width: 18px;
  height: 18px;
}

.schedule__days {
  font-weight: 500;
  margin-right: 4px;
}

.schedule__chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 137px;
  height: 28px;
  background: var(--color-chip);
  border-radius: 5px;
  font-size: 14px;
}
</style>
