<template>
	<view class="custom-nav-bar" @touchmove.prevent>
		<image @click="navBack" class="back-button" src="/static/images/head/back_image.png"></image>
	
		<view class="header-info">
			<slot></slot>
		</view>
	</view>
</template>

<script setup>
const navBack = () => {
  uni.navigateBack({ delta: 1 })
}
</script>

<style scoped lang="scss">
.custom-nav-bar {
  position: relative;
  width: 750rpx;
  height: 206rpx;
  padding-top: 80rpx;
  background: #fff;
  border-bottom: 1rpx solid #EBEBEB;

  .back-button {
    width: 48rpx;
    height: 48rpx;
    position: absolute;
    left: 16rpx;
    bottom: 40rpx;
  }

  .header-info {
    height: 126rpx;
    text-align: center;
    flex-direction: column;
    display: flex;
    align-items: center;
    justify-content: center;
	font-weight: 500;
	font-size: 34rpx;
	color: #2C2E3A;
	line-height: 34rpx;


  }
}
</style>