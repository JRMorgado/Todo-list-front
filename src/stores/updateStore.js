import { defineStore } from "pinia";
import { ref } from "vue";

export const useUpdateStore = defineStore("update", () => {
  const update = ref(200);

  function updateValue(val) {
    update.value = val;
  }

  return {
    update,
    updateValue,
  };
});
