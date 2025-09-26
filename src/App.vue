<script setup lang="ts">
import InputNumber from 'primevue/inputnumber';
import { ref } from 'vue';
const value1 = ref<number | null>(null);
const value2 = ref<number | null>(null);
const value3 = ref<number | null>(null);
const value4 = ref<number | null>(null);
</script>

<template>
<InputNumber v-model="value1" inputId="integeronly" fluid />
<InputNumber v-model="value2" inputId="withoutgrouping" :useGrouping="false" fluid />
<InputNumber v-model="value3" inputId="minmaxfraction" :minFractionDigits="2" :maxFractionDigits="5" fluid />
<InputNumber v-model="value4" inputId="minmax" :min="0" :max="100" fluid />
</template>

<style scoped>
</style>
