<template>
	<view class="content">
		<!-- use-chat-record-mode：开启聊天记录模式 -->
		<!-- use-virtual-list：开启虚拟列表模式 -->
		<!-- cell-height-mode：设置虚拟列表模式高度不固定 -->
		<!-- safe-area-inset-bottom：开启底部安全区域适配 -->
		<!-- bottom-bg-color：设置slot="bottom"容器的背景色，这里设置为和chat-input-bar的背景色一致 -->
		<z-paging ref="pagingChatRef" v-model="dataList" use-chat-record-mode use-virtual-list cell-height-mode="dynamic" safe-area-inset-bottom bottom-bg-color="#F8F8F8" @query="queryList" @keyboardHeightChange="keyboardHeightChange" @hidedKeyboard="hidedKeyboard">
			<!-- 顶部提示文字 -->
			<template #top>
				<view class="view-header">
					<image class="image-back" src="/static/images/head/back_image.png"></image>
					<view class="text-name">{{nickName}}</view>
				</view>
			</template>

			<!-- style="transform: scaleY(-1)"必须写，否则会导致列表倒置！！！ -->
			<!-- 注意不要直接在chat-item组件标签上设置style，因为在微信小程序中是无效的，请包一层view -->
			<template #cell="{item,index}">
				<view style="transform: scaleY(-1)">
					<view class="view-message-box">
						<image class="image-avatar" :src="item.avatar"></image>
						<view class="view-qipao">消息111</view>
					</view>
				</view>
			</template>

			<!-- 底部聊天输入框 -->
			<template #bottom>
				<view class="view-input">
					<view v-if="inputType=='text'" class="view-text">
						<view class="view-caozuo">
							<image src="/static/images/message/keyboard-button.png" class="image-anniu" style="margin-bottom: 14rpx;" @click="openVoice" />
							<textarea class="view-shuru" :auto-height="true" maxlength="-1" placeholder="发消息" placeholder-style="margin-left: 10rpx; font-size: 26rpx" />
							<image src="/static/images/message/add-button.png" class="image-anniu" style="margin-bottom: 14rpx; margin-right: 20rpx;" @click="openEmoji" />
							<image src="/static/images/message/add-button.png" class="image-anniu" style="margin-bottom: 14rpx;" @click="openMedia" />
						</view>
						<view class="view-media" v-if="ifAdd">
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/take-photo-button.png"></image>
								拍照
							</view>
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/pic-botton.png"></image>
								图片
							</view>
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/video-button.png"></image>
								视频
							</view>
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/make-video-button.png"></image>
								录制
							</view>
						</view>
						<view class="view-emoji" v-if="ifEmoji">
							<text class="text-biaoq" v-for="(item,index) in emojisArr">{{item}}</text>
						</view>
					</view>
					<view v-if="inputType=='voice'" class="view-voice">
						<image src="/static/images/message/keyboard-button.png" class="image-anniu" @click="openText" />
						<view class="view-azsh">按住 说话</view>
						<image src="/static/images/message/add-button.png" class="image-anniu" style="margin-right: 20rpx;" @click="openEmoji" />
						<image src="/static/images/message/add-button.png" class="image-anniu" @click="openMedia" />
					</view>

				</view>
			</template>
		</z-paging>
	</view>
</template>

<script setup>
	import { computed, ref } from "vue";
	import { onLoad, onUnload } from '@dcloudio/uni-app';
	import config from '@/config.js';
	import TencentCloudChat from '@tencentcloud/chat';

	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});

	const dataList = ref([]);
	const pagingChatRef = ref(null);

	const inputType = ref('text');
	const ifAdd = ref(false);
	const ifEmoji = ref(false);

	// 表情数组（如果不需要切换表情面板则不用写）
	const emojisArr = ref(['😊', '😁', '😀', '😃', '😣', '😞', '😩', '😫', '😲', '😟', '😦', '😜', '😳', '😋', '😥', '😰', '🤠', '😎', '😇', '😉', '😭', '😈', '😕', '😏', '😘', '😤', '😡', '😅', '😬', '😺', '😻', '😽', '😼', '🙈', '🙉', '🙊', '🔥', '👍', '👎', '👌', '✌️', '🙏', '💪', '👻']);


	// 对方用户ID，用来确定对话唯一性
	const oppositeUserID = ref('');
	const nickName = ref('');
	// 消息列表
	const messageList = ref([]);
	// 用于续拉，分页续拉时需传入该字段
	const nextReqMessageID = ref('');
	// 表示是否已经拉完所有消息
	const isCompleted = ref(false);

	const queryList = (pageNo, pageSize) => {
		let params = { conversationID: `C2C${oppositeUserID.value}`, nextReqMessageID: nextReqMessageID.value };
		let promise = chat.getMessageList(params);
		promise.then(function(imResponse) {
			console.log("imResponse: " + JSON.stringify(imResponse));
			let newItems = imResponse.data.messageList;
			newItems = [...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems, ...newItems]
			nextReqMessageID.value = imResponse.data.nextReqMessageID;
			isCompleted.value = imResponse.data.isCompleted;
			pagingChatRef.value.completeByNoMore(newItems, isCompleted.value);
		}).catch(function(error) {
			console.error("getMessageList error:", error);
			pagingChatRef.value.complete(false);
		});
	};
	// 监听键盘高度改变，请不要直接通过uni.onKeyboardHeightChange监听，否则可能导致z-paging内置的键盘高度改变监听失效（如果不需要切换表情面板则不用写）
	const keyboardHeightChange = (res) => {
		// this.$refs.inputBar.updateKeyboardHeightChange(res);
	};
	// 用户尝试隐藏键盘，此时如果表情面板在展示中，应当通知chatInputBar隐藏表情面板（如果不需要切换表情面板则不用写）
	const hidedKeyboard = () => {
		// this.$refs.inputBar.hidedKeyboard();
	};
	// 发送新消息
	const doSend = (msg) => {
		uni.showLoading({
			title: '发送中...'
		})
	};

	const openMedia = () => {
		inputType.value = 'text';
		ifEmoji.value = false;
		ifAdd.value = true;
	};
	const openEmoji = () => {
		inputType.value = 'text';
		ifAdd.value = false;
		ifEmoji.value = true;
	};
	const openText = () => {
		inputType.value = 'text';
	};
	const openVoice = () => {
		inputType.value = 'voice';
	};


	onLoad((options) => {
		oppositeUserID.value = options.oppositeUserID;
		nickName.value = options.nick;
		// 打开某个会话时，第一次拉取消息列表

	});
</script>

<style scoped lang="scss">
	.content {
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				margin-top: 118rpx;
				margin-left: 16rpx;
			}

			.text-name {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 20rpx;
				margin-top: 126rpx;
			}
		}

		.view-message-box {
			width: 100vw;
			height: auto;
			border: 1rpx solid;
			margin-top: 20rpx;
			display: flex;

			.image-avatar {
				width: 70rpx;
				height: 70rpx;
				border-radius: 100%;
			}

			.view-qipao {
				max-width: 70vw;
				height: 200rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background: green;
			}
		}

		.view-input {
			width: 100vw;
			// height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.image-anniu {
				width: 52rpx;
				height: 52rpx;
			}

			.view-voice {
				display: flex;
				align-items: center;
				padding: 28rpx 28rpx 68rpx;
				// margin-top: 28rpx;

				.view-azsh {
					// width: 550rpx;
					height: 80rpx;
					margin: 0 20rpx;
					background: #F8F8F8;
					border-radius: 40rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					flex: 1;
				}
			}

			.view-text {
				padding: 28rpx 28rpx 0;
				display: flex;
				flex-direction: column;

				.view-caozuo {
					display: flex;
					align-items: flex-end;
					margin-bottom: 50rpx;

					::v-deep {
						.uni-textarea-placeholder {
							font-family: PingFangSC, PingFang SC;
							color: #C2C2C2;
						}

						.uni-textarea-textarea {
							font-family: PingFangSC, PingFang SC;
							color: #2C2E3A;
						}
					}

					.view-shuru {
						flex: 1;
						margin: 0 20rpx;
						background: #F8F8F8;
						border-radius: 40rpx;
						padding: 22rpx 32rpx;
						font-size: 26rpx;
					}
				}

				.view-media {
					display: flex;
					margin-top: 50rpx;
					// border: 1rpx solid;
					justify-content: space-between;
					margin-bottom: 100rpx;

					.shu-center {
						display: flex;
						flex-direction: column;
						align-items: center;
						font-weight: 500;
						font-size: 26rpx;
						color: #656565;
						line-height: 26rpx;
					}

					.image-media {
						width: 116rpx;
						height: 116rpx;
						margin-bottom: 4rpx;
					}
				}

				.view-emoji {
					display: flex;
					align-content: flex-start;
					flex-wrap: wrap;
					overflow-y: auto;
					height: 400rpx;
					// border: 1rpx solid;
					margin-bottom: 50rpx;

					.text-biaoq {
						font-size: 50rpx;
						margin-left: 15rpx;
						margin-top: 20rpx;
					}
				}



			}
		}
	}
</style>