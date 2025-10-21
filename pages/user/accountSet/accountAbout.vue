<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">关于艺品品</text>
			</view>
		</view>

		<view class="view-body">
			<view class="view-ypp">
				<image class="image-ypp" src="/static/logo/kpy-ypp.gif" mode="widthFix"></image>
				<view class="text-version">Version {{appVersion}}_{{appVersionCode}}</view>
			</view>
			<view class="view-little-many">
				<view class="view-line-box" @click="clickPolicy(1)">
					<view class="view-name">
						隐私政策
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line-box" @click="clickPolicy(0)">
					<view class="view-name">
						用户协议
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line-box" @click="clickPolicy(4)">
					<view class="view-name">
						买卖双方协议
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-line-box" @click="clickJumpCertificate()">
					<view class="view-name">
						证照信息
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>
		</view>

	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import config from '@/config.js';
	const globalConfig = ref(config);

	const appVersion = ref('');
	const appVersionCode = ref('');

	const clickPolicy = (index) => {
		let site = globalConfig.value.appInfo.agreements[index]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		});
	};
	const clickJumpCertificate = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/certificateInformation'
		})
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		appVersion.value = systemInfo.appVersion;
		appVersionCode.value = systemInfo.appVersionCode;
	})
</script>

<style scoped lang="scss">
	.container {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.header {
			width: 100vw;
			flex: 0 0 206rpx;
			background: #FFFFFF;


			.header-little {
				width: 100vw;
				height: 60rpx;
				display: flex;
				justify-content: center;
				position: relative;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
					top: 118rpx;
				}

				.title-text {
					margin-top: 126rpx;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 28rpx;
			overflow-y: scroll;


			.view-ypp {
				display: flex;
				flex-direction: column;
				align-items: center;
				background: #FFFFFF;
				border-radius: 20rpx 20rpx 0 0;
				padding: 100rpx 0;

				.image-ypp {
					width: 300rpx;
				}

				.text-version {
					color: #ABABAB;
					font-size: 24rpx;
					margin-top: 10rpx;
				}
			}

			.view-little-many {
				display: flex;
				flex-direction: column;
				align-items: center;
				background: #FFFFFF;
				border-radius: 0 0 20rpx 20rpx;
				padding: 0 28rpx;

				.view-line-box {
					width: 100%;
					height: 102rpx;

					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					border-top: 2rpx solid #F3F3F3;

					.view-name {
						display: flex;
						flex-direction: row;
						display: flex;
						flex-direction: row;
						align-items: center;
						column-gap: 10rpx;
					}

					.image-enter {
						width: 16rpx;
						height: 28rpx;
					}
				}
			}

			.view-out {
				display: flex;
				align-items: center;
				justify-content: center;
				height: 102rpx;
				margin-top: 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}



		}






	}
</style>