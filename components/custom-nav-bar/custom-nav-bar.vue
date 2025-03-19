<template>
	<view class="navi-space"></view>
	<view class="custom-nav-bar" @touchmove.prevent>
		<view class="header-info">
			<slot name="left"></slot>
			<view class="back-navi" v-if="isShowBack"><image @click="navBack" class="back-button" src="/static/images/head/back_image.png"></image></view>
			<view class="title"><slot></slot></view>
			<view class="right"><slot name="right"></slot></view>
		</view>
	</view>
</template>

<script setup>
const props = defineProps({
  isShowBack: {
	type: Boolean,
	default: true
  }
})
const navBack = () => {
  uni.navigateBack({ delta: 1 })
}
</script>

<style scoped lang="scss">
.navi-space {
	height: 206rpx;
}
.custom-nav-bar {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 206rpx;
  padding-top: 80rpx;
  background: #fff;
  border-bottom: 1rpx solid #EBEBEB;

  .back-button {
    width: 48rpx;
    height: 48rpx;
  }

  .header-info {
    height: 126rpx;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: space-between;

	line-height: 34rpx;
	.back-navi {
		min-width: 100rpx;
		margin-left: 16rpx;
		text-align: left;
	}
	.title { 
		flex: 1; 
		text-align: center;
		font-weight: 500;
		font-size: 34rpx;
		color: #2C2E3A;
	}
	.right { padding-right: 28rpx; text-align: right; min-width: 100rpx; }
  }
}
</style>