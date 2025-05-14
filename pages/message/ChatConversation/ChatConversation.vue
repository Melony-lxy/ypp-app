<template>
	<view class="content">
		<!-- use-chat-record-mode：开启聊天记录模式 -->
		<!-- use-virtual-list：开启虚拟列表模式 -->
		<!-- cell-height-mode：设置虚拟列表模式高度不固定 -->
		<!-- safe-area-inset-bottom：开启底部安全区域适配 -->
		<!-- bottom-bg-color：设置slot="bottom"容器的背景色，这里设置为和chat-input-bar的背景色一致 -->
		<z-paging ref="pagingChatRef" v-model="dataList" use-chat-record-mode use-virtual-list cell-height-mode="dynamic" safe-area-inset-bottom bottom-bg-color="#F8F8F8" @query="queryList">
			<!-- 顶部提示文字 -->
			<template #top>
				<view class="view-header">
					<image class="image-back" @click="clickBack" src="/static/images/head/back_image.png"></image>
					<view class="text-name">{{nickName}}</view>
				</view>
			</template>

			<!-- style="transform: scaleY(-1)"必须写，否则会导致列表倒置！！！ -->
			<!-- 注意不要直接在chat-item组件标签上设置style，因为在微信小程序中是无效的，请包一层view -->
			<!-- flow 消息的流向。in：收到的消息 out：发出的消息 -->
			<template #cell="{item,index}">
				<view style="transform: scaleY(-1); padding-top: 20rpx; padding-bottom: 20rpx;">
					<view class="view-message-box" :style="{flexDirection:item.flow==='out'?'row-reverse':'row'}">
						<image class="image-avatar" :src="item.avatar"></image>
						<view class="view-qipao" :style="{background:item.flow==='out'?'#FFDD6D':'#FFFFFF'}">
							<view class="view-xx-text" v-if="item.type===TencentCloudChat.TYPES.MSG_TEXT">
								{{item.payload.text}}
							</view>
							<view class="view-audit-text" v-if="item.type===TencentCloudChat.TYPES.MSG_SOUND" @click="palyAuditClick(item.payload.url)">
								[语音消息]
							</view>
						</view>
					</view>

				</view>
			</template>

			<!-- 底部聊天输入框 -->
			<template #bottom>
				<!-- <view class="palyAuditClick" @click="palyAuditClick" style="height: 40rpx;">播放录音</view>
				<view class="stopAuditClick" @click="stopAuditClick" style="height: 40rpx;">暂停录音</view> -->
				<view class="view-input">
					<view v-if="inputType=='text'" class="view-text">
						<view class="view-caozuo">
							<image src="/static/images/message/keyboard-button.png" class="image-anniu" style="margin-bottom: 14rpx;" @click="openVoice" />
							<textarea class="view-shuru" v-model="textValue" @focus="focusMethod" @confirm="doSend" :auto-height="true" :adjust-position="false" maxlength="-1" placeholder="发消息" confirm-type="send" placeholder-style="margin-left: 10rpx; font-size: 26rpx" />
							<image src="/static/images/message/emoji-button.png" class="image-anniu" style="margin-bottom: 14rpx; margin-right: 20rpx;" @click="openEmoji" />
							<image v-if="!textValue" src="/static/images/message/add-button.png" class="image-anniu" style="margin-bottom: 14rpx;" @click="openMedia" />
							<view v-if="textValue" class="view-send-button" @click="doSend">发送</view>
						</view>
						<view class="view-media" v-if="ifAdd">
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/take-photo-button.png" />拍照
							</view>
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/pic-botton.png" />图片
							</view>
							<view class="shu-center" @click="selectVideo">
								<image class="image-media" src="/static/images/message/video-button.png" />视频
							</view>
							<view class="shu-center">
								<image class="image-media" src="/static/images/message/make-video-button.png" />录制
							</view>
						</view>
						<view class="view-emoji" v-if="ifEmoji">
							<text class="text-biaoq" v-for="(item,index) in emojisArr" @click="shuruEmoji(item)">{{item}}</text>
						</view>
					</view>
					<view v-if="inputType=='voice'" class="view-voice">
						<image src="/static/images/message/keyboard-button.png" class="image-anniu" @click="openText" />
						<view class="view-azsh" @touchstart="touchstartMethod" @touchend="touchendMethod">按住 说话</view>
						<image src="/static/images/message/emoji-button.png" class="image-anniu" style="margin-right: 20rpx;" @click="openEmoji" />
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
	const recorderManager = uni.getRecorderManager();
	const innerAudioContext = uni.createInnerAudioContext();

	const chat = TencentCloudChat.create({
		SDKAppID: config.appInfo.SDKAppID,
	});

	const dataList = ref([]);
	const pagingChatRef = ref(null);

	const inputType = ref('text');
	const ifAdd = ref(false);
	const ifEmoji = ref(false);

	const textValue = ref('');
	const audioTempUrl = ref('');

	// 表情数组（如果不需要切换表情面板则不用写）
	const emojisArr = ref(
		['😊', '😁', '😀', '😃', '😣', '😞',
			'😩', '😫', '😲', '😟', '😦', '😜',
			'😳', '😋', '😥', '😰', '🤠', '😎',
			'😇', '😉', '😭', '😈', '😕', '😏',
			'😘', '😤', '😡', '😅', '😬', '😺',
			'😻', '😽', '😼', '🙈', '🙉', '🙊',
			'🔥', '👍', '👎', '👌', '✌️', '🙏',
			'💪', '👻'
		]);


	// 对方用户ID，用来确定对话唯一性
	const oppositeUserID = ref('');
	const nickName = ref('');
	// 消息列表
	const messageList = ref([]);
	// 用于续拉，分页续拉时需传入该字段
	const nextReqMessageID = ref('');
	// 表示是否已经拉完所有消息
	const isCompleted = ref(false);

	const onMessageReceived = (event) => {
		// event.data - 存储 Message 对象的数组 - [Message]
		const messageList = event.data;
		console.log("消息列表messageList: " + JSON.stringify(messageList));
		pagingChatRef.value.addChatRecordData(messageList);
		messageList.forEach((message) => {
			if (message.type === TencentCloudChat.TYPES.MSG_TEXT) {
				// 文本消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.TextPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_IMAGE) {
				// 图片消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.ImagePayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_SOUND) {
				// 音频消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.AudioPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_VIDEO) {
				// 视频消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.VideoPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_FILE) {
				// 文件消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.FilePayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_CUSTOM) {
				// 自定义消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.CustomPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_MERGER) {
				// 合并消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.MergerPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_LOCATION) {
				// 地理位置消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.LocationPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_GRP_TIP) {
				// 群提示消息 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.GroupTipPayload
			} else if (message.type === TencentCloudChat.TYPES.MSG_GRP_SYS_NOTICE) {
				// 群系统通知 - https://web.sdk.qcloud.com/im/doc/v3/zh-cn/Message.html#.GroupSystemNoticePayload
				const { operationType, userDefinedField } = message.payload;
				// operationType - 操作类型
				// userDefinedField - 用户自定义字段（对应 operationType 为 255）
				// 使用 RestAPI 在群组中发送系统通知时，接入侧可从 userDefinedField 拿到自定义通知的内容。
			}
		});
	};
	chat.on(TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);

	const queryList = (pageNo, pageSize) => {
		let params = { conversationID: `C2C${oppositeUserID.value}`, nextReqMessageID: nextReqMessageID.value };
		let promise = chat.getMessageList(params);
		promise.then(function(imResponse) {
			console.log("消息列表imResponse: " + JSON.stringify(imResponse));
			let newItems = imResponse.data.messageList.reverse();
			nextReqMessageID.value = imResponse.data.nextReqMessageID;
			isCompleted.value = imResponse.data.isCompleted;
			pagingChatRef.value.completeByNoMore(newItems, isCompleted.value);
		}).catch(function(error) {
			console.error("getMessageList error:", error);
			pagingChatRef.value.complete(false);
		});
	};

	// 发送文本消息
	const doSend = (msg) => {
		// 发送文本消息，Web 端与小程序端相同
		// 1. 创建消息实例，接口返回的实例可以上屏
		let message = chat.createTextMessage({
			to: oppositeUserID.value,
			conversationType: TencentCloudChat.TYPES.CONV_C2C,
			// 消息优先级，用于群聊。如果某个群的消息超过了频率限制，后台会优先下发高优先级的消息
			// priority: TencentCloudChat.TYPES.MSG_PRIORITY_NORMAL,
			payload: {
				text: textValue.value
			},
			// 如果您发消息需要已读回执，需购买旗舰版或企业版套餐，并且创建消息时将 needReadReceipt 设置为 true
			needReadReceipt: true
			// 消息自定义数据（云端保存，会发送到对端，程序卸载重装后还能拉取到）
			// cloudCustomData: 'your cloud custom data'
		});
		// 2. 发送消息
		let promise = chat.sendMessage(message);
		promise.then(function(imResponse) {
			// 发送成功
			console.log(JSON.stringify(imResponse));
			pagingChatRef.value.addChatRecordData([imResponse.data.message]);
			textValue.value = '';
		}).catch(function(imError) {
			// 发送失败
			console.warn('sendMessage error:', imError);
		});
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const shuruEmoji = (item) => {
		textValue.value += item;
	}

	const focusMethod = () => {
		ifEmoji.value = false;
		ifAdd.value = false;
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

	//录音相关逻辑
	const touchstartMethod = () => {
		console.log('开始录音');
		console.log('开始录音');
		// 录音部分参数
		const recordOptions = {
			duration: 60000, // 录音的时长，单位 ms，最大值 600000（10 分钟）
			sampleRate: 44100, // 采样率
			numberOfChannels: 1, // 录音通道数
			encodeBitRate: 192000, // 编码码率
			format: 'aac' // 音频格式，选择此格式创建的音频消息，可以在即时通信 IM 全平台（Android、iOS、微信小程序和Web）互通
		};
		recorderManager.start(recordOptions);
	}
	const touchendMethod = () => {
		console.log('结束录音');
		console.log('录音结束');
		recorderManager.stop();
	};
	const palyAuditClick = (auditUrl) => {
		console.log('播放录音');
		innerAudioContext.src = auditUrl;
		innerAudioContext.play();
	};
	const stopAuditClick = () => {
		console.log('停止播放录音');
		innerAudioContext.stop();
	};


	//视频相关逻辑
	const selectVideo = () => {
		uni.chooseVideo({
			sourceType: ['camera', 'album'],
			success: function(res) {
				console.log("--视频res: " + JSON.stringify(res));
			}
		});
	}


	onLoad((options) => {
		oppositeUserID.value = options.oppositeUserID;
		nickName.value = options.nick;

		recorderManager.onStop((res) => {
			console.log('recorder stop' + JSON.stringify(res));
			audioTempUrl.value = res.tempFilePath;

			const message = chat.createAudioMessage({
				to: oppositeUserID.value,
				conversationType: TencentCloudChat.TYPES.CONV_C2C,
				payload: {
					file: res
				},
			});

			// 5. 发送消息
			let promise = chat.sendMessage(message);
			promise.then(function(imResponse) {
				// 发送成功
				console.log(imResponse);
			}).catch(function(imError) {
				// 发送失败
				console.warn('sendMessage error:', imError);
			});
		});
	});
	onUnload((options) => {
		chat.off(TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageReceived);
	})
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
			// height: auto;
			margin-top: 20rpx;
			display: flex;
			column-gap: 16rpx;
			padding: 0 28rpx;

			.image-avatar {
				width: 70rpx;
				height: 70rpx;
				border-radius: 100%;
			}

			.view-qipao {
				padding: 10rpx 20rpx;
				max-width: 70vw;
				display: flex;
				font-weight: 400;
				font-size: 30rpx;
				color: #141C20;
				line-height: 46rpx;
				border-radius: 8rpx;
				word-break: break-all;

				.view-xx-text {}

				.view-audit-text {
					// width: 100rpx;
				}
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

					.view-send-button {
						width: 110rpx;
						height: 60rpx;
						margin-bottom: 10rpx;
						background: #FFC400;
						border-radius: 15rpx;

						display: flex;
						align-items: center;
						justify-content: center;

						font-weight: 600;
						font-size: 26rpx;
						color: #FFFFFF;
						line-height: 26rpx;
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