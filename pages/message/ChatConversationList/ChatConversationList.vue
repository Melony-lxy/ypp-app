<template>
	<view class="container-conversation-list">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">聊天消息</text>
		</view>
		<template v-if="conversationList&&conversationList.length>0">
			<view class="view-body">
				<view class="view-chat-user" v-for="(item,index) in conversationList" @click="clickJumpChat(item.userProfile?.userID,item.userProfile?.nick)">
					<image :src="item.userProfile?.avatar" class="image-avatar"></image>
					<view class="view-xiaoxi-box">
						<view class="text-name">{{item.userProfile?.nick}}</view>
						<view class="text-lastmessage">{{item.lastMessage?.messageForShow}}</view>
					</view>
					<view class="text-time">{{item.lastMessage?.timeAgo}}</view>
				</view>
			</view>
		</template>
		<template v-else>
			<view class="view-body-no">
				<image class="image-no" src="/static/images/message/no-message.png"></image>
				<view class="text-no">暂无消息记录</view>
			</view>
		</template>
	</view>
</template>

<script setup>
	import { computed, ref, reactive } from "vue";
	import { onLoad, onUnload } from '@dcloudio/uni-app';
	import config from '@/config.js';
	import TencentCloudChat from '@tencentcloud/chat';

	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});

	const conversationList = ref([]);
	const timer = ref(null);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const clickJumpChat = (userID, nick) => {
		uni.navigateTo({
			url: `/pages/message/ChatConversation/ChatConversation?oppositeUserID=${userID}&nick=${nick}`
		})
	}

	const formatTimeAgo = (timestamp) => {
		// 先把秒转成毫秒
		const date = new Date(timestamp * 1000)
		const now = new Date()
		const diff = (now - date) / 1000 // 秒差

		if (diff < 60) {
			return `${Math.floor(diff)}秒前`
		} else if (diff < 3600) {
			return `${Math.floor(diff / 60)}分钟前`
		} else if (diff < 86400) {
			return `${Math.floor(diff / 3600)}小时前`
		} else if (diff < 172800) {
			return '昨天'
		} else {
			// 判断是否今年
			if (date.getFullYear() === now.getFullYear()) {
				// 今年只显示 月-日
				return `${date.getMonth() + 1}月${date.getDate()}日`
			} else {
				// 不是今年显示 年-月-日
				return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
			}
		}
	};
	const updateTimeAgo = () => {
		conversationList.value.forEach(item => {
			item.lastMessage.timeAgo = formatTimeAgo(item.lastMessage?.lastTime);
		});
	};

	onLoad((options) => {
		// 获取所有的 C2C 会话
		let promise = chat.getConversationList({
			type: TencentCloudChat.TYPES.CONV_C2C
		});
		promise.then(function(imResponse) {
			// console.log("用户列表imResponse: " + JSON.stringify(imResponse));
			conversationList.value = imResponse.data.conversationList;
			updateTimeAgo();
		});

		// 启动定时器，每分钟更新一次
		timer.value = setInterval(() => {
			updateTimeAgo();
		}, 5 * 1000);

	});
	onUnload(() => {
		if (timer.value) clearInterval(timer.value)
	})
</script>

<style scoped lang="scss">
	.container-conversation-list {
		background: #FFFFFF;
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		font-family: PingFangSC, PingFang SC;

		.space-style {
			display: flex;
			align-items: center;
			justify-content: space-between;
		}

		.view-header {
			width: 100vw;
			flex: 0 0 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			justify-content: center;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				left: 16rpx;
				top: 118rpx;
				position: absolute;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
			}
		}

		.view-body-no {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			align-items: center;

			.image-no {
				width: 124rpx;
				height: 126rpx;
				margin-top: 120rpx;
			}

			.text-no {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-top: 24rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			overflow-y: auto;

			.view-chat-user {
				height: 94rpx;
				margin: 0 28rpx 44rpx;
				// border: 1rpx solid red;
				flex-grow: 0;
				flex-shrink: 0;
				display: flex;
				align-items: center;
				justify-content: space-between;
				position: relative;

				.image-avatar {
					width: 92rpx;
					height: 92rpx;
					border-radius: 100%;
				}

				.view-xiaoxi-box {
					position: absolute;
					left: 112rpx;
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					height: 100%;
					padding: 12rpx 0 10rpx;

					.text-name {
						font-weight: 400;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.text-lastmessage {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						max-width: 60vw;
						overflow: hidden;
					}

				}

				.text-time {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}
			}

		}
	}
</style>