<script setup lang="ts">

import ButtonTransparent from "@/components/ButtonTransparent.vue";
import BackButtonIcon from "@/components/Icons/BackButtonIcon.vue";
import RepeatIcon from "@/components/Icons/RepeatIcon.vue";
import ButtonCircle from "@/components/Icons/ButtonCircle.vue";
import PauseIcon from "@/components/Icons/PauseIcon.vue";
import {useMeditations} from "@/stores/meditations.store.ts";
import {computed, onMounted, onUnmounted, ref} from "vue";
import PlayIcon from "@/components/Icons/PlayIcon.vue";
import ConfirmIcon from "@/components/Icons/ConfirmIcon.vue";
import {useRouter} from "vue-router";
import {STATE_TYPE} from "@/constants/states.constants.ts";

const meditationsStore = useMeditations();

const meditation = computed(() => meditationsStore.currentMeditation);
const timeInSeconds = ref<number>(0);
const meditationStatus = ref<string>('pause');
const router = useRouter();

const currentTimer = computed(() => {
  const minutes = Math.floor(timeInSeconds.value / 60);
  const seconds = timeInSeconds.value % 60;
  if (timeInSeconds.value === 0 && timer.value) {
    clearInterval(timer.value);
    meditationStatus.value = 'confirm';
  }
  return `${minutes}:${seconds === 0 ? '00' : seconds < 10 ? `0${seconds}` : seconds}`;
})

onMounted(() => {
  if (meditation.value?.duration_min) {
    timeInSeconds.value = meditation.value.duration_min * 60;
    // timeInSeconds.value = 5;
  } else {
    timeInSeconds.value = 0;
  }
})


const timer = ref<ReturnType<typeof setInterval> | null>(null);

function play() {
  meditationStatus.value = 'play';
  timer.value = setInterval(() => {
    timeInSeconds.value -= 1;
  }, 1000)
}

function repeat() {
  if (timer.value) {
    clearInterval(timer.value);
  }
  meditationStatus.value = 'pause';
  if (meditation.value?.duration_min) {
    timeInSeconds.value = meditation.value.duration_min * 60
  }
}

function pause() {
  meditationStatus.value = 'pause';
  if (timer.value) {
    clearInterval(timer.value);
  }
}

async function back() {
  if (timer.value) {
    clearInterval(timer.value);
  }
  const meditationTime = Math.floor(meditation!.value!.duration_min - (timeInSeconds.value / 60))
  if (meditationTime > 0) {
    await meditationsStore.setState(STATE_TYPE.MINUTES, meditationTime);
  }
  await router.push({name: 'main'});
}

async function confirm(minutes: number) {
  await meditationsStore.setState(STATE_TYPE.MINUTES, minutes);
  await router.push({name: 'main'});
}

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value);
  }
})
</script>

<template>
  <main class="timer">
    <div class="timer__circle">
      {{ currentTimer }}
    </div>
    <div class="timer__info">
      <h3 class="timer__title">
        Ежедневная
      </h3>
      <p class="timer__description">
        Стандартная медитация для ежедневной осознанности
      </p>
    </div>
    <div class="timer__actions">
      <ButtonTransparent @click="back">
        <BackButtonIcon/>
      </ButtonTransparent>
      <ButtonCircle
        @click="meditationStatus === 'pause' ? play() : meditationStatus === 'play' ? pause() : confirm(meditation!.duration_min)">
        <PauseIcon v-if="meditationStatus === 'play'"/>
        <PlayIcon v-else-if="meditationStatus === 'pause'"/>
        <ConfirmIcon v-else-if="meditationStatus === 'confirm'"/>
      </ButtonCircle>
      <ButtonTransparent @click="repeat">
        <RepeatIcon/>
      </ButtonTransparent>
    </div>
  </main>
</template>

<style scoped>
.timer {
  display: flex;
  flex-direction: column;
  gap: 27px;
  justify-content: center;
  align-items: center;
}

.timer__circle {
  background-image: url("../assets/images/timer.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  height: 250px;
  width: 250px;
  display: grid;
  place-items: center;
  font-size: 44px;
  color: var(--text-primary-color);
  font-weight: 400;
}

.timer__info {
  text-align: center;
}

.timer__title {
  font-size: 35px;
  font-weight: 500;
  color: var(--text-primary-color);
}

.timer__description {
  font-weight: 400;
  font-size: 25px;
  line-height: 30px;
  color: var(--text-primary-color);
  opacity: 0.5;
}

.timer__actions {
  display: flex;
  align-items: center;
  gap: 33px;
}
</style>
