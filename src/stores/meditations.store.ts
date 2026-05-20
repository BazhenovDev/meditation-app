import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api, BASE_API } from '@/services/api.ts'
import type { MeditationsList, MeditationState } from '@/interfaces/meditations.interface.ts'
import { STATE_TYPE } from '@/constants/states.constants.ts'

export const useMeditations = defineStore('meditations', () => {
  const meditations = ref<MeditationsList | null>(null);
  const state = ref<STATE_TYPE | null>(null)

  async function getMeditations(): Promise<void> {
    try {
      const { data } = await api().get<MeditationsList>(BASE_API.meditations)
      meditations.value = data
    } catch (error) {
      console.error(error)
    }
  }

  async function setState(type: STATE_TYPE): Promise<boolean> {
    try {
      const { data } = await api().post<MeditationState>(BASE_API.setState, {
        type: type,
        value: 1,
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

  return { meditations, getMeditations, setState, getState }
})
