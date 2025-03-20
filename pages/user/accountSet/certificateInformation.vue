<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			</view>
		</view>
		<image class="image-background" src="/static/images/information/certificate-background.png"></image>
		<view class="view-body">
			<view>统一社会信用代码：<text class="text-blue" @click="clickLicense">91310101MADNDP2P8J </text></view>
			<view>App服务备案号：<text class="text-blue" @click="jumpGxb">沪ICP备2024081529号-3A </text></view>
			<view>增值电信业务经营许可证：<text class="text-blue" @click="jumpGxb">沪B2-20241533</text></view>
			<view>沪ICP备2024081529号</view>
			<view>上海易品品信息科技有限公司</view>
			<view>地址：上海市黄浦区龙华东路818号海外滩金融A座</view>
			<view>电话：400-6080-660</view>
		</view>
		<view class="view-image-box" v-if="ifLicense">
			<view class="view-head">
				<image @click="clickClose" class="image-cha" src="/static/images/head/close.png">
				</image>
			</view>
			<movable-area class="view-license-box">
				<movable-view class="view-move" :scale="true" direction="all" :out-of-bounds="true">
					<image class="image-license" src="/static/images/business_license.jpg"></image>
				</movable-view>
			</movable-area>
		</view>


	</view>

</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";
	const ifLicense = ref(false);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const jumpGxb = () => {
		uni.navigateTo({
			url: '/pages/common/webview/index?title=工信部备案查询&url=https://beian.miit.gov.cn/'
		})
	};
	const clickLicense = () => {
		ifLicense.value = true;
	};
	const clickClose = () => {
		ifLicense.value = false;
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

		.view-image-box {
			width: 100vw;
			height: 100vh;
			z-index: 2222;
			background: #FFFFFF;
			position: fixed;
			display: flex;
			flex-direction: column;

			.view-head {
				width: 750rpx;
				height: 228rpx;
				background: #FFFFFF;
				display: flex;

				.image-cha {
					width: 36rpx;
					height: 36rpx;
					margin-top: 152rpx;
					margin-left: 28rpx;
				}

			}

			.view-license-box {
				flex: 1;
				background: rgba(44, 46, 58, 0.5);
				width: 750rpx;

				.view-move {
					width: 750rpx;
					height: 530rpx;

					.image-license {
						width: 750rpx;
						height: 530rpx;
					}
				}
			}
		}




	}
</style>