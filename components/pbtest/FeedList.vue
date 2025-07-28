<template>
  <div>
    <div v-for="i in 40" :key="i" class="item">
      {{ tab }} 内容项 {{ i }}
    </div>
  </div>
</template>

<script setup>
defineProps({ tab: String })
</script>

<style scoped>
.item {
  background: white;
  margin: 10px;
  padding: 16px;
  border-radius: 6px;
}
</style>
