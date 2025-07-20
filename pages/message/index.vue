<template>
	<view class="container-message">
		<view class="view-head">
			<view class="view-title">消息</view>
		</view>
		<view class="view-line"></view>
		<view class="view-body">
			<view class="view-message-box" @click="clickJumpNotification">
				<image class="image-tou" src="/static/images/message/system-notification-list.png"></image>
				<view class="text-big">系统通知</view>
				<view class="text-little">点击查看通知消息</view>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
			<view class="view-little-line"></view>
			<view class="view-message-box" @click="clickJumpTUIConversation">
				<image class="image-tou" src="/static/images/message/message-list.png"></image>
				<view v-if="textMsg" class="view-hong">{{textMsg}}</view>
				<view class="text-big">消息列表</view>
				<view class="text-little">点击查看列表消息</view>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { computed, ref, reactive } from "vue";
	import { onHide, onShow, onLoad, onUnload } from '@dcloudio/uni-app';
	const textMsg = ref('');
	const clickJumpNotification = () => {
		// uni.showToast({
		// 	icon: 'none',
		// 	title: '正在开发中，敬请期待...'
		// })
		uni.navigateTo({
			url: '/pages/message/systemNotice/systemNotice'
		})
	}
	const clickJumpTUIConversation = () => {
		// #ifndef APP-HARMONY 
		uni.navigateTo({
			url: '/TUIKit/components/TUIConversation/index'
		})
		// #endif 

		// #ifdef APP-HARMONY 
		uni.navigateTo({
			url: '/pages/message/ChatConversationList/ChatConversationList'
		})
		// #endif 
	}
	const reloadGeShuCount = (data) => {
		// console.log(JSON.stringify(data))
		textMsg.value = data.textMsg;
	}

	onShow(() => {
		if (textMsg.value) {
			uni.setTabBarBadge({
				index: 2,
				text: textMsg.value
			});
		} else {
			uni.removeTabBarBadge({
				index: 2
			});
		}
	});
	onLoad(() => {
		uni.$on('reloadGeShuCountOn', reloadGeShuCount)
	});
	onUnload(() => {
		uni.$off('reloadGeShuCountOn', reloadGeShuCount)
	});
</script>

<style scoped lang="scss">
	.container-message {
		width: 100vw;
		// margin-left: calc(50vw - 375rpx);
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;

			.view-title {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				margin-top: 130rpx;
			}
		}

		.view-line {
			width: 100vw;
			height: 2rpx;
			border: 1rpx solid #F8F8F8;
		}

		.view-body {
			flex: 1;
			width: 100vw;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;
			// align-items: center;

			.view-message-box {
				height: 98rpx;
				margin: 30rpx 28rpx 28rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				position: relative;

				.image-tou {
					width: 92rpx;
					height: 92rpx;
					position: absolute;
					left: 0;
				}

				.view-hong {
					width: 42rpx;
					height: 32rpx;
					background: #FF5500;
					border-radius: 8rpx;
					font-weight: 400;
					font-size: 18rpx;
					color: #FFFFFF;
					line-height: 18rpx;
					display: flex;
					justify-content: center;
					align-items: center;
					position: absolute;
					top: 0;
					left: 60rpx;
				}

				.text-big {
					font-weight: 400;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					position: absolute;
					top: 10rpx;
					left: 112rpx;
				}

				.text-little {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					position: absolute;
					bottom: 12rpx;
					left: 112rpx;
				}

				.image-enter {
					width: 12rpx;
					height: 20rpx;
					position: absolute;
					right: 0;
				}
			}

			.view-little-line {
				display: block;
				width: auto;
				margin: 0 48rpx;
				height: 1rpx;
				border: 1rpx solid #F3F3F3;
			}

		}
	}
</style>