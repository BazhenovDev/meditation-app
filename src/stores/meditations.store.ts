import { defineStore } from 'pinia'
import { ref } from 'vue'
import { BASE_API, http } from '@/services/api.ts'
import type { MeditationsList } from '@/interfaces/meditations.interface.ts'

export const useMeditations = defineStore('meditations', ()=> {
  const meditations = ref<MeditationsList | null>(null)

  async function getMeditations(): Promise<void> {

    try {
    const { data } = await http.get<MeditationsList>(BASE_API.meditations)
    meditations.value = data;
    } catch (error) {
      console.error(error)
    }
  }

  return { meditations, getMeditations }
})
