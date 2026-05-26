import {defineStore} from "pinia";
import {api, BASE_API} from "@/services/api.ts";
import type {StatisticsInterface} from "@/interfaces/statistics.interface.ts";
import {ref} from "vue";

export const useStatStore = defineStore('stat', () => {

  const statistics = ref<StatisticsInterface[] | null>(null)

  async function getStatistics(){
    const {data} = await api().get(BASE_API.stats);
    if (data && data.status === 'success') {
      statistics.value = [
        {
          name: 'Минут медитации',
          value: data.data.summary.total_minutes,
          topColor: '#69B09C',
          bottomColor: '#2B5B54'
        },
        {
          name: 'Спокойных дней',
          value: data.data.summary.total_calm,
          topColor: '#69B069',
          bottomColor: '#2B5B33'
        },
        {
          name: 'Расслабленных дней',
          value: data.data.summary.total_relax,
          topColor: '#69A1B0',
          bottomColor: '#2B505B'
        },
        {
          name: 'Фокусированных дней',
          value: data.data.summary.total_focus,
          topColor: '#9CB069',
          bottomColor: '#595B2B'
        },
        {
          name: 'Тревожных дней',
          value: data.data.summary.total_anxiety,
          topColor: '#B0696A',
          bottomColor: '#5B2B2C'
        }
      ];
    } else {
      return data;
    }
  }


  return {getStatistics, statistics};
})
