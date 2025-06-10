<template>
  <view>
    <input
      type="text"
      :value="displayValue"
      @input="onInput"
      maxlength="20"
      placeholder="请输入密码"
    />
  </view>
</template>

<script setup>
import { ref } from 'vue'

const realValue = ref('')      // 真实密码
const displayValue = ref('')   // 展示用的点

const onInput = (e) => {
  const input = e.detail.value
  if (input.length > displayValue.value.length) {
    // 新增，取最后一个非点字符
    const newChar = input.replace(/●/g, '').slice(-1)
    if (newChar) realValue.value += newChar
  } else {
    // 删除
    realValue.value = realValue.value.slice(0, input.length)
  }
  displayValue.value = '●'.repeat(realValue.value.length)

  console.log("realValue.value: " + JSON.stringify(realValue.value));
  console.log("displayValue.value: " + JSON.stringify(displayValue.value));
}
</script> 