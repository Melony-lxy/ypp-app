<template>
	<view class="view-update-version">
		<view class="view-hj">
			<view class="view-bbgx">版本更新</view>
			<view class="view-fbxbb">发布新版本了，马上更新体验吧！</view>
			<label class="label-ljgx" @click="clickUpdate">立即更新</label>
		</view>
		<image @click="clickBack" class="image-white-guan" src="/static/images/first/guanbi_white.png"></image>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";

	const clickUpdate = () => {
		plus.runtime.openURL('https://appgallery.huawei.com/app/detail?id=ypp.huawei.com');
	}
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}
</script>

<style scoped lang="scss">
	.view-update-version {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 100vw;
		height: 100vh;
		background: rgba(0, 0, 0, 0.5);
		font-family: PingFangSC, PingFang SC;

		.view-hj {
			display: flex;
			flex-direction: column;
			align-items: center;
			padding-top: 250rpx;
			width: 516rpx;
			height: 550rpx;
			background: url('/static/components/huo_jian.png');
			background-repeat: no-repeat;
			background-size: contain;

			.view-bbgx {
				color: #2C2E3A;
				font-size: 36rpx;
				font-weight: 600;
			}

			.view-fbxbb {
				color: #656565;
				font-size: 28rpx;
				font-weight: 400;
				margin-top: 30rpx;
			}

			.label-ljgx {
				height: 84rpx;
				width: 440rpx;
				background: #FFC400;
				border-radius: 48rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				color: #FFFFFF;
				font-size: 30rpx;
				font-weight: 400;
				margin-top: 50rpx;
			}
		}

		.image-white-guan {
			display: flex;
			width: 56rpx;
			height: 56rpx;
			margin-top: 50rpx;
		}
	}
</style>