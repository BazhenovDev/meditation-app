import { defineStore } from 'pinia'
import {computed, ref} from 'vue'
import { api, BASE_API } from '@/services/api.ts'
import type {
  Meditation,
  MeditationsList,
  MeditationState
} from '@/interfaces/meditations.interface.ts'
import { STATE_TYPE } from '@/constants/states.constants.ts'

export const useMeditations = defineStore('meditations', () => {
  const meditations = ref<MeditationsList | null>(null);
  const state = ref<STATE_TYPE | null>(null)
  const currentMeditation = ref<Meditation | null>(null)

  async function getMeditations(): Promise<void> {
    try {
      const { data } = await api().get<MeditationsList>(BASE_API.meditations)
      meditations.value = data
    } catch (error) {
      console.error(error)
    }
  }

  async function setState(type: STATE_TYPE, value: number): Promise<boolean> {
    try {
      const { data } = await api().post<MeditationState>(BASE_API.stats, {
        type: type,
        value: value,
      })
      if (data && data.status === 'success') {
        state.value = type
        return true;
      } else {
        return false;
      }
    } catch (e) {
      if (e instanceof Error) {
        console.log(e.message)
        return false;
      }
      console.log(e)
      return false;
    }
  }

  function getState(): STATE_TYPE | null {
    return state.value;
  }

  function setCurrentMeditation(meditation: Meditation): void {
    currentMeditation.value = meditation
  }

  return { meditations, getMeditations, setState, getState, currentMeditation, setCurrentMeditation }
})
