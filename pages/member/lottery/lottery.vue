<template>
	<view class="view-lottery">
		<image class="image-back" src="/static/images/lottery/back.png" />
		<image class="image-share" src="/static/images/lottery/share.png" />
		<view class="view-up">
			<view class="vew-up-up">
				<image class="image-0-yuane" src="/static/images/lottery/0-yuan-cdj.png" />
				<image class="image-10-jf" src="/static/images/lottery/10-jf-ndj.png" />
				<view class="view-gift">

				</view>
				<image class="image-dwcdj" src="/static/images/lottery/click-me.gif" mode="widthFix" />
			</view>
			<view class="view-up-xia">
				<view class="view-wdcjm">
					<view class="between-style" style="padding: 20rpx 50rpx 0 56rpx;">
						<view class="center-style">
							<view class="text-wdcjm1">我的抽奖码</view>
							<view class="text-wdcjm2">(共{{lotteryCodeCount}}张)</view>
						</view>
						<view class="center-style">
							<image class="image-ice" src="/static/images/lottery/ice.png"></image>
							<view class="text-zjgl">中奖概率:{{rate}}‰</view>
						</view>
					</view>
					<view class="view-cjm-box">
						<view v-for="(item,index) in lotteryCodeList">
							<view class="center-style" v-if="index<4" style="display: flex; align-items: center; justify-content: center;">
								<view class="text-cjm-name">抽奖码：</view>
								<view class="text-cjm-value">{{item}}</view>
							</view>
						</view>
					</view>
					<view class="view-ckqb">
						<view class="text-ckqb">查看全部</view>
						<image class="image-kz" src="/static/images/head/brown_kuozhan.png"></image>
					</view>
				</view>
				<view class="view-yqhy"></view>
				<view class="view-lszj">

				</view>
				<view class="view-huan">
					<image class="image-left" src="/static/images/lottery/left-huan.png"></image>
					<image class="image-right" src="/static/images/lottery/right-huan.png"></image>
				</view>
			</view>
		</view>
		<view class="view-low">
			<view class="shu-center-style">
				<image class="image-big" src="/static/images/lottery/tab-dwcdj.png" />
				<view class="tab-text">点我抽大奖</view>
			</view>
			<view class="shu-center-style">
				<image class="image-little" src="/static/images/lottery/tab-wdjp.png" />
				<view class="tab-text">我的奖品</view>
			</view>
			<view class="shu-center-style">
				<image class="image-little" src="/static/images/lottery/tab-phb.png" />
				<view class="tab-text">排行榜</view>
			</view>
			<view class="shu-center-style">
				<image class="image-little" src="/static/images/lottery/tab-wdjf.png" />
				<view class="tab-text">我的积分</view>
			</view>
		</view>


	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { myLotteryCode, historyWinners, invitedUserStatistic } from '@/api/lottery/lottery.js';

	const activityPrizeRecordList = ref([]);
	const lotteryCodeList = ref([]);
	const lotteryCodeCount = ref([]);
	const rate = ref('');
	const count = ref('');
	const point = ref('');

	const dealInit = () => {
		myLotteryCode().then(res => {
			console.log("res: " + JSON.stringify(res));
			lotteryCodeList.value = res.data.lotteryCodeList;
			lotteryCodeCount.value = res.data.lotteryCodeList.length;
			rate.value = res.data.rate;
		})
		historyWinners().then(res => {
			console.log("res: " + JSON.stringify(res));
			activityPrizeRecordList.value = res.data.activityPrizeRecordList;
		})
		invitedUserStatistic().then(res => {
			console.log("res: " + JSON.stringify(res));
			count.value = res.data.count;
			point.value = res.data.point;
		})
	}

	onShow(() => {

	})
	onLoad(() => {
		dealInit();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.view-lottery {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow-y: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.image-back {
			width: 48rpx;
			height: 48rpx;
			position: fixed;
			left: 16rpx;
			top: 118rpx;
		}

		.image-share {
			width: 48rpx;
			height: 48rpx;
			position: fixed;
			right: 22rpx;
			top: 118rpx;
		}

		.view-up {
			flex: 1;
			display: flex;
			width: 100vw;
			flex-direction: column;
			overflow-y: auto;

			.vew-up-up {
				width: 100vw;
				height: 1390rpx;
				background: url(/static/images/lottery/lottery_background.jpg);
				background-size: 100% 100%;
				background-repeat: no-repeat;
				display: flex;
				flex-direction: column;
				align-items: center;

				flex-grow: 0;
				flex-shrink: 0;

				.image-0-yuane {
					width: 472rpx;
					height: 99rpx;
					margin-top: 182rpx;
				}

				.image-10-jf {
					width: 630rpx;
					height: 64rpx;
					margin-top: 32rpx;
				}

				.view-gift {
					width: 690rpx;
					height: 685rpx;
					margin-top: 40rpx;
					background: url(/static/images/lottery/gift.png);
					background-size: 100% 100%;
					background-repeat: no-repeat;
				}

				.image-dwcdj {
					width: 500rpx;
				}
			}

			.view-up-xia {
				width: 100vw;
				background: #FCB48B;
				flex-grow: 0;
				flex-shrink: 0;
				display: flex;
				flex-direction: column;
				align-items: center;
				position: relative;

				.view-wdcjm {
					width: 718rpx;
					height: 342rpx;
					background: url(/static/images/lottery/wdcjm.png);
					background-size: 100% 100%;
					background-repeat: no-repeat;
					margin-top: -120rpx;
					// border: 1rpx solid;

					.text-wdcjm1 {
						font-weight: 600;
						font-size: 32rpx;
						color: #FFFFFF;
						line-height: 44rpx;
					}

					.text-wdcjm2 {
						font-weight: 600;
						font-size: 26rpx;
						color: #FFFFFF;
						line-height: 36rpx;
					}

					.image-ice {
						width: 48rpx;
						height: 46rpx;
					}

					.text-zjgl {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 40rpx;
					}

					.view-cjm-box {
						// width: 614rpx;
						height: 132rpx;
						margin: 28px auto 0;
						// border: 1rpx solid;
						display: grid;
						grid-template-columns: 1fr 1fr;
						grid-template-rows: 1fr 1fr;
						// gap: 10rpx;
						row-gap: 28rpx;

						.text-cjm-name {
							font-weight: 400;
							font-size: 26rpx;
							color: #ABABAB;
							line-height: 36rpx;
						}

						.text-cjm-value {
							width: 178rpx;
							height: 52rpx;
							background: url(/static/images/lottery/cjm.png);
							background-size: contain;
							display: flex;
							align-items: center;
							justify-content: center;
						}
					}

					.view-ckqb {
						width: 100%;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-top: 20rpx;

						.text-ckqb {
							font-weight: 400;
							font-size: 26rpx;
							color: #BD6D00;
							line-height: 26rpx;
						}

						.image-kz {
							width: 16rpx;
							height: 24rpx;
							margin-left: 6rpx;
						}
					}

				}

				.view-yqhy {
					width: 694rpx;
					height: 248rpx;
					background: linear-gradient(180deg, #FFFFFF 0%, #FFF4E5 100%);
					box-shadow: 0rpx 6rpx 12rpx 0rpx rgba(0, 0, 0, 0.07);
					border-radius: 20rpx;
					margin-top: -10rpx;
				}

				.view-lszj {
					width: 694rpx;
					height: 986rpx;
					margin-top: 15rpx;
					margin-bottom: 22rpx;
					background: linear-gradient(180deg, #FFF7EC 0%, #FFFFFF 100%);
					box-shadow: 0rpx 6rpx 12rpx 0rpx rgba(0, 0, 0, 0.07);
					border-radius: 20rpx;
				}

				.view-huan {
					width: 694rpx;
					padding: 0 36rpx;
					display: flex;
					justify-content: space-between;
					position: absolute;
					top: 180rpx;

					.image-left {
						width: 14rpx;
						height: 56rpx;
					}

					.image-right {
						width: 14rpx;
						height: 56rpx;
					}
				}

			}
		}

		.view-low {
			width: 100vw;
			padding: 12rpx 54rpx 64rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			align-items: flex-end;
			justify-content: space-between;

			.image-big {
				width: 72rpx;
				height: 72rpx;
			}

			.image-little {
				width: 48rpx;
				height: 48rpx;
			}

			.tab-text {
				font-weight: 400;
				font-size: 20rpx;
				color: #2C2E3A;
				line-height: 20rpx;
			}
		}


	}
</style>