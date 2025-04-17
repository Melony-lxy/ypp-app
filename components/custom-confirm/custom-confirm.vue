<!-- 定义确认弹出窗组件 -->
<template>
  <uni-popup ref="customConfirm" type="center" :animation="false" :mask-click="maskClick">
    <view class="confirm-confirm">
      <view class="confirm-title">{{ props.title }}</view>
      <view class="confirm-content">
		  <slot></slot>
	  </view>
      <view class="confirm-group">
        <button v-if="showCancelBtn" class="confirm-button" @click="close">{{ props.cancelText }}</button>
        <button class="confirm-button btn-ok" @click="submitHandle">
          {{ props.confirmText }}
        </button>
      </view>
    </view>
  </uni-popup>
</template>
 
 <script setup>
import { ref } from 'vue'
const customConfirm = ref(null)

const props = defineProps({
  title: {
    type: String,
    default: "确认",
  },
  confirmText: {
    type: String,
    default: "确认",
  },
  cancelText: {
    type: String,
    default: "取消",
  },
  check: {
    type: Function,
    default: () => {}
  },
  maskClick: {
    type: Boolean,
    default: true
  },
  showCancelBtn: {
    type: Boolean,
    default: true
  }
})

const emits = defineEmits(['sumitEvent', 'cancelEvent'])

const open = () => {
  customConfirm.value.open()
}

const close = ()=> {
  if(emits('cancelEvent')) emits('cancelEvent')
  customConfirm.value.close()
}
const submitHandle = () => {
  if(emits('sumitEvent')) emits('sumitEvent')
  customConfirm.value.close()
}

// const confirm = () => {
// 	return new Promise((resolve, reject) => {
// 	  resolve()
// 	})	
// }
defineExpose({ open, close })
 </script>
 
<style scoped lang="scss">
.confirm-confirm {
  background: #fff;
  width: 654rpx;
  border-radius: 16rpx;
  backdrop-filter: blur(10px);
  overflow: hidden;

  .confirm-title {
    text-align: center;
    font-weight: 600;
    font-size: 34rpx;
    color: #2c2e3a;
    line-height: 34rpx;
    padding: 40rpx 24rpx;
  }

  .confirm-content {
    color: #2c2e3a;
    font-weight: 400;
    font-size: 30rpx;
    padding: 14rpx 28rpx 72rpx;
	line-height: 48rpx;  
  }

  .confirm-group {
    display: flex;
    border-top: 1rpx solid #eaeaea;

    .confirm-button {
      flex: 1;
      border: none;
      border-radius: 0;
      font-size: 34rpx;
      background: #fff;
	  font-weight: 600;

      &:active {
        background: #eee;
      }

      &.btn-ok {
        color: #ffc400;
        border-left: 1rpx solid #eaeaea !important;
      }

      &:after {
        display: none;
      }
    }
  }
}
</style>