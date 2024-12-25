<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提出议价</text>
		</view>
		<view class="view-body">
			<image class="image-cgyj" src="/static/images/discussPrice/yijia_success.png"></image>
			<text class="text-ycgyj">已成功发出议价</text>
			<label class="label-ckfblb" @click="clickGoPriceList">查看发布列表</label>
			<view class="view-fhsy" @click="clickGoFirst">
				返回首页
				<image class="image-kuozhan" src="/static/images/discussPrice/yellow_kuozhan.png"></image>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickGoFirst = () => {
		uni.switchTab({
			url: '/pages/index'
		});

	};
	const clickGoPriceList = () => {
		uni.redirectTo({
			url: '/pages/discussPrice/sellerPrice/index'
		});
	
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
			border-bottom: 2rpx solid #F3F3F3;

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
			align-items: center;

			.image-cgyj {
				width: 282rpx;
				height: 256rpx;
				margin-top: 90rpx;
			}

			.text-ycgyj {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 36rpx;
				color: #FFC400;
				line-height: 50rpx;
				margin-top: 16rpx;
			}

			.label-ckfblb {
				width: 694rpx;
				height: 104rpx;
				margin-top: 140rpx;
				background: #FFC400;
				border-radius: 52rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-fhsy {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFC400;
				line-height: 32rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				margin-top: 44rpx;
			}

			.image-kuozhan {
				width: 16rpx;
				height: 24rpx;
				margin-left: 8rpx;
			}


		}
	}
</style>