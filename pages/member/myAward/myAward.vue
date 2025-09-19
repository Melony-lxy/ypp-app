<template>
	<view class="page-my-award">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我的奖品</view>
		</view>
		<view class="view-body">
			<view class="view-item" v-for="(item,index) in myAwardList">
				<view class="center-style">
					<image class="image-award" :src="item.awardImage" mode="aspectFit" />
					<view>
						<view class="text-name">{{item.awardName}}</view>
						<view class="text-jf">中奖时间：{{item.lotteryTime}}</view>
						<view class="text-jf">消耗积分：{{item.point}}</view>
					</view>
				</view>
				<view class="center-style" style=" margin-top: 16rpx;" v-if="item.happy!=2&&item.happy!=3">
					<image style="width: 26rpx; height: 26rpx; margin-right: 4rpx;" src="/static/images/discussPrice/clock.png"></image>
					<view class="notice-text">兑换剩余时间:</view>
					<view v-if="item.dateDjsVo">
						<uni-countdown :day="item.dateDjsVo.d" :hour="item.dateDjsVo.h" :minute="item.dateDjsVo.m" :second="item.dateDjsVo.s" />
					</view>
					<text v-else class="notice-text">支付已超时</text>
				</view>
				<view class="center-style" style=" margin-top: 16rpx;" v-if="item.happy==2">
					<image style="width: 26rpx; height: 26rpx; margin-right: 4rpx;" src="/static/images/order/exclamation-point.png"></image>
					<view class="notice-text">用户未按规定时间内填写邮寄地址</view>
				</view>
				<image v-if="item.happy==2" class="image-status" src="/static/images/consignmentWarehouse/yi-zuofei.png"></image>
				<view class="view-button-box" v-if="item.happy!=2">
					<button class="label-yellow" v-if="item.happy!=3" @click="txAddress(item.activityPrizeRecordId)">填写地址</button>
					<button class="label-yellow" @click="clickDetail(item.activityPrizeRecordId)">查看详情</button>
				</view>
			</view>
		</view>
		<AddressPop v-if="isShowAddressPop" @close="isShowAddressPop=false" @updateAddress="updateAddress" />
		<custom-confirm ref="authenticationPopDom" title="" confirmText="立即认证" cancelText="稍后认证" @sumitEvent="goToNameAuth">
			<view style="text-align: center;">您还未实名认证，请先去实名哦～</view>
		</custom-confirm>
	</view>
</template>

<script setup>
	import { ref, onMounted, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { myAwards, awardUserAddress } from '@/api/lottery/lottery.js';
	import { diffTime } from '@/utils/common.js';
	import AddressPop from '@/components/addressPop/AddressPop.vue';
	import store from '@/store';
	import { goToNameAuth } from '@/utils/common';

	const isAuthentication = computed(() => [2, 3].includes(store.state.user.finishLevel));
	const authenticationPopDom = ref(null);

	const myAwardList = ref([]);
	const isShowAddressPop = ref(false);
	const activityPrizeRecordId = ref('');

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	const clickDetail = (activityPrizeRecordId) => {
		uni.navigateTo({
			url: `/pages/member/awardDetail/awardDetail?activityPrizeRecordId=${activityPrizeRecordId}`
		});
	};

	const txAddress = (_activityPrizeRecordId) => {
		if (!isAuthentication.value) {
			authenticationPopDom.value.open();
		} else {
			activityPrizeRecordId.value = _activityPrizeRecordId;
			isShowAddressPop.value = true;
		}

	}

	const updateAddress = async (item) => {
		console.log("item: " + JSON.stringify(item));
		try {
			isShowAddressPop.value = false;
			uni.showLoading()
			const res = await awardUserAddress({ activityPrizeRecordId: activityPrizeRecordId.value, addressId: item.id });
			dealInit();
		} catch (error) {
			console.error('填写地址失败:', error);
		} finally {
			uni.hideLoading();
		}
	}

	const dealInit = () => {
		myAwards().then(res => {
			const _myAwardList = res.data?.myAwardList || [];
			_myAwardList.forEach(p => {
				if (p.claimEndTimestamp > p.nowTimestamp) {
					p.dateDjsVo = diffTime(p.nowTimestamp * 1000, p.claimEndTimestamp * 1000)
				}
			})
			myAwardList.value = _myAwardList;
		})
	}

	onLoad(() => {
		dealInit();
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

	.page-my-award {
		width: 100vw;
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
			position: relative;

			.image-head {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 118rpx;
				left: 16rpx;
			}

			.text-th {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: auto;
			padding: 28rpx 28rpx 0;

			.view-item {
				background: #FFFFFF;
				margin-bottom: 20rpx;
				padding: 36rpx 20rpx;
				position: relative;

				.image-award {
					width: 156rpx;
					height: 156rpx;
					border-radius: 12rpx;
					margin-right: 16rpx;
					// border: 1rpx solid;
				}

				.text-name {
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
					margin-top: 22rpx;
				}

				.notice-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.uni-countdown {
					display: inline-block;

					::v-deep {

						.uni-countdown__number,
						.uni-countdown__splitor {
							color: #bf7d2b !important;
							font-size: 26rpx !important;
						}
					}
				}

				.image-status {
					width: 136rpx;
					height: 118rpx;
					position: absolute;
					top: 44rpx;
					right: 24rpx;
				}

				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;
					margin-top: 10rpx;

					.label-yellow {
						background: #FFC400 !important;
						color: #FFFFFF;
					}

					button {
						background: none !important;
						padding: 14rpx 28rpx;
						border-radius: 28rpx;
						margin: 0;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;

						&:after {
							display: none;
						}
					}

					::v-deep {
						uni-button[disabled] {
							opacity: 0.3;
						}
					}
				}
			}
		}
	}
</style>