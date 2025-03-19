<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">证照信息</text>
			</view>
		</view>
		<image class="image-background" src="/static/images/information/certificate-background.png"></image>
		<view class="view-body">
			<view>统一社会信用代码：<text class="text-blue">91310101MADNDP2P8J </text></view>
			<view>App服务备案号：<text class="text-blue">沪ICP备2024081529号-3A </text></view>
			<view>增值电信业务经营许可证：<text class="text-blue">沪B2-20241533</text></view>
			<view>沪ICP备2024081529号</view>
			<view>上海易品品信息科技有限公司</view>
			<view>地址：上海市黄浦区龙华东路818号海外滩金融A座</view>
			<view>电话：400-6080-660</view>
		</view>
	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow-y: hidden;

		.header {
			width: 750rpx;
			flex: 0 0 206rpx;
			background: #FFFFFF;


			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					// width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 244rpx;
				}
			}
		}

		.image-background {
			width: 750rpx;
			height: 306rpx;
		}

		.view-body {
			flex: 1;
			width: 750rpx;
			margin-top: -78rpx;
			background: #FFFFFF;
			border-radius: 40rpx 40rpx 12rpx 12rpx;
			display: flex;
			flex-direction: column;
			overflow: hidden;
			z-index: 999;

			padding-top: 28rpx;
			padding-left: 34rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 28rpx;
			line-height: 60rpx;
			color: #2C2E3A;

			.text-blue {
				color: #00B0F9;
			}

		}






	}
</style>