<template>
	<view>
		<uni-popup type="bottom" ref="invitePointRef" @change="changePop" :safeArea="false">
			<view class="view-invite">
				<image class="image-close" src="/static/images/lottery/white-close.png" @click="invitePointRef.close()" />
				<view class="view-sh"></view>
				<view class="view-zh"></view>
				<view class="view-x">
					<view v-for="(item,index) in activityTaskList" :key="index" class="little-box">
						<view class="center-style">
							<image class="image-txhy" :src="item.image" />
							<view>
								<view class="text-yqhy">{{item.name}}</view>
								<view class="text-jf">{{item.description}}<text v-if="item.point">积分+{{item.point}}</text></view>
							</view>
						</view>
						<label class="label-qyq" :style="`opacity: ${item.complete ? 0.3 : 1}`" @click="clickJump(item.url,item.remark,item.shareInfo||'')">{{item.buttonName}}</label>
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup type="bottom" :safe-area="false" ref="shareRef">
			<view class="view-share">
				<view class="view-fxz">分享至</view>
				<image class="image-close" src="/static/images/head/close_grey.png" @click="shareRef.close()"></image>
				<view class="view-ge-list">
					<view class="view-ge" @click="shareWechat('WXSceneSession')">
						<image class="image-pyq" src="/static/images/share/wechat_lt.png"></image>
						微信好友
					</view>
					<view class="view-ge" @click="shareWechat('WXSceneTimeline')">
						<image class="image-pyq" src="/static/images/share/wechat_pyq.png"></image>
						朋友圈
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { taskList } from '@/api/lottery/lottery.js';

	const invitePointRef = ref(null);
	const activityTaskList = ref([]);

	const shareInfo = ref({});
	const urlJump = ref('');

	const emit = defineEmits(['close']);

	const clickJump = (url, remark, _shareInfo) => {
		if (remark === 'navigateTo') {
			uni.navigateTo({
				url
			});
			invitePointRef.value.close();
		} else if (remark === 'switchTab') {
			uni.switchTab({
				url
			});
			invitePointRef.value.close();
		} else if (remark === 'wx') {
			shareInfo.value = _shareInfo;
			urlJump.value = url;
			shareRef.value.open();
		}
	};

	const shareRef = ref(null);
	const shareWechat = (shareType) => {
		let url = urlJump.value;
		uni.share({
			provider: "weixin",
			scene: shareType,
			type: 0,
			href: url,
			title: shareInfo.value.title,
			summary: shareInfo.value.summary,
			imageUrl: shareInfo.value.imageUrl + '?imageMogr2/thumbnail/200x',
			success: function(res) {
				console.log("success:" + JSON.stringify(res));
				invitePointRef.value.close();
			},
			fail: function(err) {
				console.log("fail:" + JSON.stringify(err));
				invitePointRef.value.close();
			}
		});
	}



	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	};
	const dealInit = () => {
		taskList().then(res => {
			console.log("res: " + JSON.stringify(res, null, 2));
			activityTaskList.value = res.data?.activityTaskList || [];
		})
	};
	onShow(() => {
		dealInit();
	});
	onMounted(() => {
		invitePointRef.value.open();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-invite {
		display: flex;
		flex-direction: column;
		width: 100vw;
		font-family: PingFangSC, PingFang SC;
		position: relative;
		// border: 1rpx solid;

		.image-close {
			width: 44rpx;
			height: 44rpx;
			margin-left: 674rpx;
		}

		.view-sh {
			width: 100vw;
			height: 308rpx;
			background: url(/static/images/lottery/zrw-di.png);
			background-size: 750rpx 308rpx;
			background-repeat: no-repeat;
		}

		.view-zh {
			width: 100vw;
			height: 591rpx;
			background: #FFE9E5;
		}

		.view-x {
			width: 100vw;
			height: 620rpx;
			// background: #FFE9E5;
			overflow-y: auto;
			// border: 1rpx solid;
			position: absolute;
			bottom: 80rpx;

			.little-box {
				height: 164rpx;
				margin: 24rpx 28rpx 0;
				background: #FFFFFF;
				box-shadow: 0rpx 6rpx 12rpx 0rpx rgba(0, 0, 0, 0.07);
				border-radius: 20rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 16rpx;

				&:first-child {
					// margin-top: -100rpx;
				}

				.image-txhy {
					width: 100rpx;
					height: 102rpx;
					margin-right: 12rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-yqhy {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-jf {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					margin-top: 24rpx;

					text {
						font-weight: 600;
						color: #FF5500;
					}
				}

				.label-qyq {
					flex-grow: 0;
					flex-shrink: 0;
					width: 148rpx;
					height: 66rpx;
					background: url(/static/images/lottery/little-red-btn.png);
					background-size: contain;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 500;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
				}
			}
		}
	}

	.view-share {
		width: 100vw;
		height: 358rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		position: relative;

		.view-fxz {
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
			display: flex;
			justify-content: center;
			padding: 32rpx 0;
		}

		.image-close {
			width: 34rpx;
			height: 34rpx;
			position: absolute;
			right: 24rpx;
			top: 34rpx;
		}

		.view-ge-list {
			display: flex;
			flex-wrap: wrap;

			.view-ge {
				font-weight: 400;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				margin: 0 40rpx;
			}

			.image-pyq {
				width: 100rpx;
				height: 100rpx;
				margin-bottom: 18rpx;
			}
		}
	}
</style>