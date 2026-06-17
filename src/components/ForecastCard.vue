<script setup>
const props = defineProps({
  day: { type: String, required: true },
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <div class="bg-dark-card rounded-xl p-4 text-center shadow hover:bg-dark-row-hover transition">
    <p class="text-sm text-gray-300 mb-2">{{ day }}</p>
    <p class="text-lg font-semibold capitalize mb-2">{{ description }}</p>
    <div class="flex justify-center gap-3 text-sm">
      <span class="text-blue-300">Min: {{ min }}°</span>
      <span class="text-orange-300">Max: {{ max }}°</span>
    </div>
  </div>
</template>
