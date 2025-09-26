<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">我的积分</text>
		</view>
		<view class="view-zjf">
			<view class="text-zjf-name">总积分</view>
			<view class="text-zjf-value">{{totalPoint}}</view>
			<view class="view-zjf-ab-hz" @click="invitePointRef.open()">
				<image class="image-ydyb" src="/static/images/lottery/ydyb.png"></image>
				<view class="text-zjf-btn">赚积分</view>
			</view>
		</view>
		<z-paging ref="pagingRef" class="view-body" v-model="dataList" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="text-jfmx">积分明细</view>
			<view class="view-list-box" v-for="item in dataList">
				<view class="between-style">
					<view class="text-reason">{{item.reason}}</view>
					<view class="text-jf-add" v-if="Number(item.reward)>0">+{{item.reward}}</view>
					<view class="text-jf-subtract" v-else>{{item.reward}}</view>
				</view>
				<view class="between-style" style="margin-top: 24rpx;">
					<view class="text-sj">时间：{{item.createTime}}</view>
					<view class="center-style" v-if="item.nickName">
						<image class="image-touxiang" :src="item.avatar||'/static/images/profile.png'" />
						<text class="text-nicheng">{{item.nickName||'未知'}}</text>
					</view>
				</view>
			</view>
		</z-paging>
		<uni-popup type="bottom" ref="invitePointRef">
			<view class="view-invite">
				<image class="image-close" src="/static/images/lottery/white-close.png" @click="invitePointRef.close()" />
				<view class="view-sh"></view>
				<view class="view-x">
					<view class="little-box" style="margin-top: -100rpx;">
						<view class="center-style">
							<image class="image-txhy" src="/static/images/lottery/yaoqing.png" />
							<view>
								<view class="text-yqhy">邀请好友一起玩</view>
								<view class="text-jf">每邀请一位好友<text>积分+100</text></view>
							</view>
						</view>
						<label class="label-qyq" @click="toInviteShare">去邀请</label>
					</view>
					<view class="little-box">
						<view class="center-style">
							<image class="image-txhy" src="/static/images/lottery/jiaoyi.png" />
							<view>
								<view class="text-yqhy">每日完成交易满20元</view>
								<view class="text-jf">每日一次完成可得<text>积分+10</text></view>
							</view>
						</view>
						<label class="label-qyq" @click="clickJumpFirst">去完成</label>
					</view>
					<view class="little-box">
						<view class="center-style">
							<image class="image-txhy" src="/static/images/lottery/qiandao.png" />
							<view>
								<view class="text-yqhy">每日签到</view>
								<view class="text-jf">完成签到可得<text>积分+5</text></view>
							</view>
						</view>
						<label class="label-qyq" v-if="!hasCheckIn" @click="clickCheckIn">去签到</label>
						<label class="label-qyq" v-else style="opacity: 0.3;" @click="clickCheckIn">已签到</label>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getPoints } from '@/api/member/member.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { activityPage, myCheckIn, taskToInvite } from '@/api/lottery/lottery.js';
	const pagingRef = ref(null);
	const dataList = ref([]);
	const totalPoint = ref(0);
	const invitePointRef = ref(null);

	const currentActivity = ref(null);
	const hasCheckIn = ref(false);
	const source = ref('');

	const clickBack = () => {
		uni.navigateBack({ delta: 1 });
	};
	const clickCheckIn = () => {
		uni.navigateTo({
			url: `/pages/member/checkIn/checkIn?activityId=${currentActivity.value?.id}`
		});
	};
	const toInviteShare = () => {
		uni.navigateTo({
			url: `/pages/member/invite/index?source=${source.value}`
		});
	};
	const clickJumpFirst = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	}
	const queryList = async (pageNo, pageSize) => {
		try {
			const res = await getPoints({ pageNum: pageNo, pageSize: pageSize })
			if (res.code == 200) {
				totalPoint.value = res.otherData || 0
				pagingRef.value.completeByNoMore(res.rows, !res.hasNext);
			} else {
				pagingRef.value.completeByNoMore([], true);
			}
		} catch (error) {
			console.error('查询列表失败:', error);
			pagingRef.value.complete(false);
		}
	};
	const dealInit = () => {
		taskToInvite().then(res => {
			source.value = res.data?.source;
		});
		activityPage().then(res => {
			const data = res.data;
			currentActivity.value = data.currentActivity;
			myCheckIn({ activityId: currentActivity.value.id }).then(res => {
				hasCheckIn.value = res.data.hasCheckIn;
			})
		});
	};
	onShow(() => {
		dealInit();
	});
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

	.container {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 100vw;
			height: 204rpx;
			background-image: url('/static/images/warehouse/inviteList/invite_head.png');
			background-size: cover;
			background-position: center;
			display: flex;
			justify-content: center;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 122rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-top: 128rpx;
			}
		}

		.view-zjf {
			margin: 20rpx 28rpx;
			height: 136rpx;
			background: linear-gradient(180deg, #FFEACD 0%, #FFFFFF 100%);
			border-radius: 24rpx;
			border-radius: 24rpx;
			position: relative;
			padding: 20rpx 28rpx;

			.text-zjf-name {
				font-weight: 400;
				font-size: 28rpx;
				color: #BF7D2B;
				line-height: 40rpx;
			}

			.text-zjf-value {
				font-weight: 600;
				font-size: 44rpx;
				color: #BF7D2B;
				line-height: 48rpx;
				margin-top: 8rpx;
			}

			.view-zjf-ab-hz {
				display: flex;
				align-items: end;
				position: absolute;
				right: 20rpx;
				top: 22rpx;

				.text-zjf-btn {
					width: 182rpx;
					height: 56rpx;
					margin-left: -50rpx;
					margin-bottom: 8rpx;
					background: #FFC400;
					border-radius: 28rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.image-ydyb {
					width: 74rpx;
					height: 92rpx;
				}
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: scroll;
			background: #FFFFFF;
			border-radius: 32rpx 32rpx 0rpx 0rpx;
			padding: 24rpx 28rpx;

			.text-jfmx {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.view-list-box {
				flex-grow: 0;
				flex-shrink: 0;
				border-bottom: 2rpx solid #F3F3F3;
				position: relative;
				padding: 28rpx 0;


				.text-reason {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-jf-add {
					font-weight: 600;
					font-size: 32rpx;
					color: #FF5500;
					line-height: 32rpx;
				}

				.text-jf-subtract {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-sj {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.image-touxiang {
					width: 36rpx;
					height: 36rpx;
					border-radius: 100%;
					margin-right: 8rpx;
				}

				.text-nicheng {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}
			}

		}


		.view-invite {
			display: flex;
			flex-direction: column;
			width: 100vw;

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

			.view-x {
				width: 100vw;
				height: 591rpx;
				background: #FFE9E5;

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

					.image-txhy {
						width: 100rpx;
						height: 102rpx;
						margin-right: 12rpx;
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
	}
</style>