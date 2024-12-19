<!-- 平台介入 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom">
    <view class="pop-header">
		<view></view>
		<view class="title">选择提现到账账户</view>
		<view class="icon-cell">
			<uni-icons @click="closePop" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty" size="22"></uni-icons>
		</view>
	</view>
    
	<view class="pop-body">
	  <view class="card-item current">
		<image class="bank-logo" src="/static/images/information/zs-logo.png"></image>
		<text class="bank-name">中国招商银行(6688)</text>
	  </view>
	  <view class="card-item">
	  	<image class="bank-logo" src="/static/images/information/zs-logo.png"></image>
	  	<text class="bank-name">中国招商银行(6688)</text>
	  </view>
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
  
  .card-item {
	 border-bottom: 2rpx solid #F3F3F3;
	 padding: 34rpx 0;
	 width: 100%;
	 
	 &.current {
		 background: url('/static/images/information/checkbox.png') no-repeat right center;
		 background-size: 30rpx 30rpx;
	 }
	 
	 .bank-logo {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		vertical-align: middle;
		margin: -8rpx 10rpx 0 0;
	 }
	 .bank-name {
		font-weight: 400;
		font-size: 30rpx;
		color: #2C2E3A; 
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
