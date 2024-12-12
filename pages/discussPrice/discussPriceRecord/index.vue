<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">议价记录</text>
		</view>
		<view class="view-body">
			1
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const selectType = ref(0)
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelect = (typeVo) => {
		selectType.value = typeVo;
	};
	const clickJumpName = () => {
		if(selectType.value==1){
			uni.navigateTo({
				url: '/pages/information/personalNmaeAuth/index'
			});
		}else if(selectType.value==2){
			uni.navigateTo({
				url: '/pages/information/enterpriseNmaeAuth/index'
			});
		}else{
			uni.showToast({
				title: '请先选择实名认证的类型',
				icon: 'none'
			});
		}
	};
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 750rpx;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 4rpx solid #F3F3F3;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-left: 244rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 40rpx;


			
		}
	}
</style>