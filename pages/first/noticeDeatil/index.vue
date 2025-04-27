<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">咨讯详情</text>
		</view>
		<text class="text-first-title">{{title}}</text>
		<text class="text-time">{{time}}</text>
		<view class="view-body">
			<rich-text :nodes="strings" class="rich-text"></rich-text>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	const strings = ref('');
	const title = ref('');
	const time = ref('');
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	// onMounted(() => {



	// });
	onLoad((options) => {
		if (options) {
			strings.value = JSON.parse(decodeURIComponent(options.content)) || '';
			
			strings.value = strings.value.replace(
				/<img/g,
				'<img style="max-width: 670rpx; height: auto;"'
			);
			
			
			title.value = options.title;
			time.value = options.time;


		}
	});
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

		.text-first-title {
			display: flex;

			margin-left: 28rpx;
			margin-top: 26rpx;

			width: 694rpx;
			// height: 108rpx;
			font-weight: 600;
			font-size: 40rpx;
			color: #2C2E3A;
			line-height: 54rpx;
			text-align: left;
			font-style: normal;
		}

		.text-time {
			margin-left: 28rpx;
			margin-top: 16rpx;
			font-weight: 400;
			font-size: 28rpx;
			color: #ABABAB;
			line-height: 28rpx;
			margin-bottom: 24rpx;
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 32rpx;
			padding-right: 32rpx;
			overflow-y: auto;


		}
	}
</style>