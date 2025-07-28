<template>
  <div class="sticky-tabs">
    <div
      v-for="tab in tabs"
      :key="tab"
      class="tab"
      :class="{ active: tab === activeTab }"
      @click="$emit('change-tab', tab)"
    >
      {{ tab }}
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  tabs: Array,
  activeTab: String
})
const emit = defineEmits(['change-tab'])
</script>

<style scoped>
.sticky-tabs {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  background-color: #ffffff;
  border-bottom: 1px solid #e0e0e0;
}

.tab {
  flex: 1;
  text-align: center;
  padding: 12px 0;
  cursor: pointer;
  font-size: 16px;
  color: #333;
}

.tab.active {
  color: #ff4466;
  font-weight: bold;
  border-bottom: 2px solid #ff4466;
}
</style>
