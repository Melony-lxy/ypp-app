<!-- 更改纪念钞属性 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
	<view class="pop-header">
		选择单位
		<uni-icons type="closeempty" size="24" @tap="closePop" color="#999"></uni-icons>
	</view>
    <view class="pop-body">
		sdfsdf
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref } from "vue"
const emits = defineEmits(['callBack'])
const popup = ref(null)

const openPop = (v) => {
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}
// const checkboxChange = (e)=> {
// 	emits('callBack', e.detail.data.text)
// 	closePop()
// }

defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
 
  ::v-deep {
	.uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;	
	}
  }
  
  .pop-header {
	height: 88rpx;
	line-height: 88rpx;
	position: relative;
	text-align: center;
	font-weight: 600;
	font-size: 32rpx;
	padding: 0 26rpx;
	color: #656565;
	
	.uniui-closeempty {
	  position: absolute;
	  right: 24rpx;
	  top: 0;
	}
  }
  
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 30rpx 28rpx;
	  max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  background: #F8F8F8;
	  border-radius: 0 0 20rpx 20rpx;
  }
}
</style>
