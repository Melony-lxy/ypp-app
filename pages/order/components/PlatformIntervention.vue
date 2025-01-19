<!-- 平台介入 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
    <view class="pop-header">
		<view></view>
		<view class="title">平台介入</view>
		<view class="icon-cell">
			<uni-icons @click="closePop" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty" size="22"></uni-icons>
		</view>
	</view>
    
	<view class="pop-body">
		<view class="t1">请通过以下途径联系平台介入，我们将重新为</view>
		<view class="t">联系邮箱:yipinpin2024@16</view>
		<view class="t" @click="makePhoneCall">联系方式:400-6080-660 <image class="phone-icon" src="/static/images/order/phone.png"></image><text class="phone">拨打电话</text></view>
	</view>
  </uni-popup>
</template>

<script setup>
import { computed, ref, nextTick } from "vue"
const popup = ref(null)
const openPop = () => {
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}

const makePhoneCall = ()=> {
	uni.makePhoneCall({
		phoneNumber: '400-6080-660' 
	})
}

defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
  .pop-header {
	height: 88rpx;
	line-height: 88rpx;
	position: relative;
	text-align: center;
	font-weight: 600;
	font-size: 32rpx;
	padding: 0 26rpx;
	color: #656565;
	display: flex;
	align-items: center;
	justify-content: space-between;
	
	.title { flex: 1; text-align: center;}
	
	.close-btn {
		line-height: 50rpx;
	}
  }
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 30rpx 28rpx;
	  max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  padding-bottom: 290rpx;
  }
  
  .t1 {
	  font-weight: 600;
	  font-size: 28rpx;
	  color: #2C2E3A;
	  margin-bottom: 10rpx;
	  padding-top: 6rpx;
	  
  }
  .t {
	  font-weight: 400;
	  font-size: 30rpx;
	  color: #2C2E3A;
	  padding: 6rpx 0;
	  
	  .phone-icon {
		width: 28rpx;
		height: 28rpx;
		display: inline-block;
		vertical-align: middle;
		margin: -3rpx 4rpx 0;
	  }
	  
	  .phone { 
		  font-weight: 500;
		  font-size: 28rpx;
		  color: #FFC400;
	  }
  }
  ::v-deep {
    .uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;
    }
  }
}
</style>
