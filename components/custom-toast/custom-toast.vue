<!-- 定义toast组件 -->
<template>
  <view class="custom-toast" v-if="isShow">
    <text>{{message}}</text>
  </view>
</template>
 
 <script setup>
import { ref } from 'vue'
const isShow = ref(false)
const message = ref('')
const duration = ref(1500)

const show = (options) => {
  message.value = options.message
  isShow.value = true
  
  setTimeout(() => {
	isShow.value = false
  }, options.duration || duration.value)
}

defineExpose({ show })
 </script>
 
<style scoped lang="scss">
.custom-toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 24rpx 40rpx;
  background: rgba(0,0,0,0.8);
  color: #fff;
  border-radius: 12rpx;
  z-index: 9999;
  font-size: 30rpx;
}
</style>