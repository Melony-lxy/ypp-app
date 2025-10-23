<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">隐私设置</text>
			</view>
		</view>
		<view class="view-body">
			<view class="view-little-many">
				<view class="view-line-box" @click="clickJumpBlackList">
					<view class="view-name">
						黑名单用户
					</view>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";

	const clickJumpBlackList = () => {
		uni.navigateTo({
			url: '/pages/user/blackList/blackList'
		})
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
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

			.view-little-many {
				display: flex;
				flex-direction: column;
				align-items: center;
				background: #FFFFFF;
				border-radius: 12rpx;

				.view-line-box {
					height: 102rpx;
					width: 100%;
					padding: 0 28rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					border-bottom: 1rpx solid #F3F3F3;

					.view-name {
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
		}
	}
</style>