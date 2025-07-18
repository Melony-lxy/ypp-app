<template>
	<view class="page-one-price">
		<!-- 一键查询pop -->
		<uni-popup ref="oneTouchSearchPop" type="bottom" @change="searchPopChange" :safeArea="false">
			<view class="view-chajia-pop">
				<view class="popup-header">
					<text class="text-title">一键查价</text>
					<image @click="closePopup" class="image-cha" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="text-tishi">选择模式</view>
				<view class="mode-panel">
					<view class="mode-cell" @tap="handleInput">
						<image class="icon" src="/static/images/home/input-icon.png"></image>
						<view class="txt-info">手动输入</view>
					</view>
					<view class="mode-cell" @tap="handlePhoto">
						<image class="icon" src="/static/images/home/camera-icon.png"></image>
						<view class="txt-info">拍照识别</view>
					</view>
				</view>
			</view>
		</uni-popup>

		<uni-popup ref="loginPopRef" type="center" @change="searchPopChange">
			<view class="view-login-pop">
				<image class="image-login" src="/static/images/first/goon_shibie.png"></image>
				<image @click="closeLoginPop" class="image-cha-white" src="/static/images/first/guanbi_white.png"></image>
				<view class="view-button-login" @click="jmupPopToLogin"></view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";

	const emit = defineEmits(['close']);

	const oneTouchSearchPop = ref(null);
	const loginPopRef = ref(null);

	const searchPopChange = (e) => {
		e.show ? uni.hideTabBar({ animation: false }) : uni.showTabBar({ animation: true });
		if (!e.show) {
			emit('close');
		};
	}

	onMounted(() => {
		oneTouchSearchPop.value.open();
		// loginPopRef.value.open();
	})
</script>

<style scoped lang="scss">
	.page-one-price {

		.view-chajia-pop {
			width: 100vw;
			height: 574rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.popup-header {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 34rpx;
				position: relative;

				.text-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					position: absolute;
					right: 32rpx;
				}
			}

			.text-tishi {
				display: block;
				margin-top: 34rpx;
				margin-left: 28rpx;
				margin: 34rpx 28rpx 20rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.mode-panel {
				display: flex;
				align-items: center;
				justify-content: space-between;
				margin: 0 28rpx;

				.mode-cell {
					width: 335rpx;
					height: 276rpx;
					background: #fff;
					border-radius: 12rpx;
					text-align: center;

					.txt-info {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
					}

					.icon {
						width: 202rpx;
						height: 118rpx;
						margin: 44rpx 0 34rpx;
					}

					&:active {
						opacity: 0.85;
					}
				}
			}
		}

		.view-popup {
			width: 100vw;
			height: 574rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.popup-header {
				display: flex;
				align-items: center;
				margin-top: 34rpx;
				margin-left: 348rpx;

				.text-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					margin-left: 270rpx;
				}
			}

			.text-tishi {
				display: block;
				margin-top: 34rpx;
				margin-left: 28rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.popup-content {
				display: flex;
				flex-direction: row;
				margin-top: 30rpx;

				.image-cha {
					display: block;
					width: 336rpx;
					height: 276rpx;
					margin-left: 25rpx;
				}
			}

		}

		.view-login-pop {
			width: 750rpx;
			height: 899rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			position: relative;

			.image-login {
				width: 750rpx;
				height: 899rpx;
			}

			.image-cha-white {
				width: 56rpx;
				height: 56rpx;
				margin-top: -56rpx;
			}

			.view-button-login {
				width: 442rpx;
				height: 94rpx;
				position: absolute;
				top: 655rpx;
			}
		}

	}
</style>