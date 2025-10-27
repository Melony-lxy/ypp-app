<template>
	<view class="view-lottery">
		<image class="image-back" @click="backClick" src="/static/images/lottery/back.png" />
		<image class="image-share" @click="shareRef.open()" src="/static/images/lottery/share.png" />
		<view class="view-hsy" @click="goIndexPage">
			<image class="image-sy" src="/static/images/tabbar/home.png"></image>
			<view class="text-hsy">去首页</view>
		</view>
		<view class="view-up">
			<view class="vew-up-up">
				<image class="image-0-yuane" src="/static/images/lottery/0-yuan-cdj.png" />
				<image class="image-10-jf" src="/static/images/lottery/10-jf-ndj.png" />
				<view class="view-hdgz" @click="clickJumphdgz">活动规则</view>
				<view class="scroll-dm">
					<view class="view-dm-box danmu-scroll">
						<view class="view-ge-box " v-for="(item,index) in last10WagerList" :key="index">
							<image :src="item.userInfo?.avatar" class="image-tx"></image>
							<view class="text-trjf">{{item.userInfo?.userName}}投入{{item.point||0}}积分</view>
						</view>
					</view>
				</view>
				<view class="view-gift">
					<view class="view-djs center-style">
						<view class="text-djs-tip">参与截止倒计时&nbsp;</view>
						<uni-countdown :day="countdownVo?.d" :hour="countdownVo?.h" :minute="countdownVo?.m" :second="countdownVo?.s"></uni-countdown>
					</view>
					<!-- <view class="view-djs center-style" v-else>
						<view class="text-djs-tip">本期抽奖已结束</view>
					</view> -->
					<template v-if="ifCurrent">
						<image class="image-award" :src="currentActivity?.awardImage" mode="aspectFit" />
						<view class="text-award-name">{{currentActivity?.awardName}}</view>
						<view class="view-scj">市场价: ¥{{currentActivity?.marketPrice}}</view>
						<view class="view-jdt-big">
							<view class="view-jdt-little" :style="{width: currentActivity?.percent}"></view>
						</view>
						<view class="view-bqjd">
							本期进度{{currentActivity?.currentCount}}/{{currentActivity?.targetCount}}
						</view>
					</template>
					<template v-else>
						<!-- <image class="image-award expired" :src="nextActivity?.awardImage" mode="aspectFit" />
						<view class="text-award-name expired">{{nextActivity?.awardName}}</view>
						<view class="view-xccj">
							<text>下次抽奖时间</text>
							<text>{{nextActivity?.beginTime}}</text>
						</view> -->
						<image class="image-award" :src="nextActivity?.awardImage" mode="aspectFit" />
						<view class="text-award-name">{{nextActivity?.awardName}}</view>
						<view class="view-scj">市场价: ¥{{nextActivity?.marketPrice}}</view>
						<view class="view-jdt-big">
							<view class="view-jdt-little" :style="{width: nextActivity?.percent}"></view>
						</view>
						<view class="view-bqjd">
							本期进度{{nextActivity?.currentCount}}/{{nextActivity?.targetCount}}
						</view>
					</template>
				</view>
				<image class="image-dwcdj" src="/static/images/lottery/click-me.gif" mode="widthFix" @click="clickChou" />
				<!-- <image v-else class="image-zdcdj" src="/static/images/lottery/zdcdj.png" mode="widthFix" /> -->
			</view>
			<view class="view-up-xia">
				<view class="view-wdcjm">
					<view class="between-style" style="padding: 20rpx 50rpx 0 56rpx;">
						<view class="center-style">
							<view class="text-wdcjm1">我的抽奖码</view>
							<view class="text-wdcjm2">(共{{lotteryCodeCount}}张)</view>
						</view>
						<view class="center-style">
							<image class="image-ice" src="/static/images/lottery/ice.png" />
							<view class="text-zjgl">中奖概率:{{rate}}</view>
						</view>
					</view>
					<view class="view-cjm-box">
						<view v-for="(item,index) in lotteryCodeList">
							<view class="center-style" v-if="index<4" style="display: flex; align-items: center; justify-content: center;">
								<view class="text-cjm-name">抽奖码:</view>
								<view class="text-cjm-value">{{item}}</view>
							</view>
						</view>
					</view>
					<view class="view-ckqb" @click="cjmRef.open()">
						<view class="text-ckqb">查看全部</view>
						<image class="image-kz" src="/static/images/head/brown_kuozhan.png" />
					</view>
				</view>
				<view class="view-yqhy">
					<image class="image-yqhydjf" src="/static/images/lottery/yqhydjf.png" />
					<view class="view-jfrs">已有<text>{{count}}</text>人免费获得了<text>{{point}}</text>积分</view>
					<view class="label-ljyq" @click="shareRef.open()">立即邀请</view>
				</view>
				<view class="view-lszj">
					<view class="center-style" style="margin-top: 24rpx; margin-bottom: 32rpx;">
						<image class="image-juxing" src="/static/images/lottery/juxing-zi.png" />
						<view class="text-lszj-title">历史中奖</view>
					</view>
					<view v-for="(item,index) in activityPrizeRecordList" :key="index">
						<view v-if="(index<6)||(ifShowMore&&index>=6)">
							<view class="view-xu-line" v-if="index>0"></view>
							<view class="between-style" style="padding: 0 16rpx;">
								<view class="center-style">
									<image class="image-avatar" :src="item.avatar" />
									<view class="text-username">{{item.userName}}</view>
								</view>
								<view class="view-zjm">{{item.lotteryCode}}</view>
							</view>
							<view class="text-zjsm">{{item.lotteryTime}} 抽中{{item.awardName}}</view>
						</view>
					</view>
					<view class="center-style" style="justify-content: center; margin: 30rpx 0;" @click="ifShowMore=!ifShowMore" v-if="activityPrizeRecordList&&activityPrizeRecordList.length>6">
						<view class="text-jzs">仅展示最近30条中奖记录</view>
						<image class="image-expand-down" :style="ifShowMore?'transform: rotate(180deg)':''" src="/static/images/lottery/expand-down.png" />
					</view>
				</view>
				<view class="view-huan">
					<image class="image-left" src="/static/images/lottery/left-huan.png" />
					<image class="image-right" src="/static/images/lottery/right-huan.png" />
				</view>
			</view>
		</view>
		<view class="view-low">
			<view class="shu-center-style" @click="clickChou">
				<image class="image-big" src="/static/images/lottery/tab-dwcdj.png" />
				<view class="tab-text">点我抽大奖</view>
			</view>
			<view class="shu-center-style" @click="clickAwards">
				<image class="image-little" src="/static/images/lottery/tab-wdjp.png" />
				<view class="tab-text">我的奖品</view>
			</view>
			<view class="shu-center-style" @click="clickRanks">
				<image class="image-little" src="/static/images/lottery/tab-phb.png" />
				<view class="tab-text">排行榜</view>
			</view>
			<view class="shu-center-style" @click="clickPoints">
				<image class="image-little" src="/static/images/lottery/tab-wdjf.png" />
				<view class="tab-text">我的积分</view>
			</view>
		</view>
		<uni-popup type="bottom" :safe-area="false" ref="cjmRef">
			<view class="view-cjm-pop">
				<view class="popup-header">
					<text class="text-title">抽奖码</text>
					<image @click="cjmRef.close()" class="image-cha" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="text-cjmgs">全部抽奖码(共{{lotteryCodeCount}}张)</view>
				<view class="view-cjm-box">
					<view v-for="(item,index) in lotteryCodeList">
						<view class="center-style" style="display: flex; align-items: center; justify-content: center;">
							<view class="text-cjm-name">抽奖码：</view>
							<view class="text-cjm-value">{{item}}</view>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
		<uni-popup type="center" ref="sendCodeRef">
			<view class="view-pop-sendcode">
				<image class="image-close" src="/static/images/lottery/white-close.png" @click="sendCodeRef.close(),dealInit()" />
				<image class="image-sncdj" src="/static/images/lottery/sncjm.png" />
				<label class="label-lqck" @click="sendCodeRef.close(),dealInit()">领取查看</label>
			</view>
		</uni-popup>
		<uni-popup type="center" ref="winPrizeRef" @change="changeMethod">
			<view class="view-pop-win">
				<view class="view-content-win">
					<image class="image-close" src="/static/images/lottery/white-close.png" @click="winPrizeRef.close()" />
					<view class="text-hdck">可至活动页-我的奖品查看</view>
					<image class="image-win" :src="currentActivity?.awardImage" mode="aspectFit"></image>
					<view class="text-award-win">{{currentActivity?.awardName}}</view>
				</view>
				<label class="label-lqck" @click="winPrizeRef.close(),clickAwards()">领取查看</label>
			</view>
		</uni-popup>
		<uni-popup type="center" ref="noPointRef">
			<view class="view-pop-nopoint">
				<image class="image-close" src="/static/images/lottery/white-close.png" @click="noPointRef.close()" />
				<view class="view-nr-no">
					<view class="text-1">没有足够的积分抽奖哦～</view>
					<label class="label-qzjf" @click="clickZjf">去赚积分</label>
				</view>
			</view>
		</uni-popup>
		<uni-popup type="center" ref="manyPointRef">
			<view class="view-pop-manypoint">
				<image class="image-close" src="/static/images/lottery/white-close.png" @click="manyPointRef.close()" />
				<view class="view-nr">
					<view class="text-1">每投{{wager}}积分 得1张抽奖码</view>
					<view class="text-2">最多投入100000积分</view>
					<view class="view-shu-add">
						<image :src="`/static/images/consignmentWarehouse/subtract${Number(betPoints)===0?'-none':''}.png`" @click="clickSubtract(item)"></image>
						<view>{{betPoints}}</view>
						<image :src="`/static/images/consignmentWarehouse/add${Number(betPoints)>=Number(totalPoint)?'-none':''}.png`" @click="clickAdd(item)"></image>
					</view>
					<view class="text-3">您当前剩余{{totalPoint}}积分 <text @click="clickAllIn">全部投入</text></view>
					<label class="label-ljtz" :style="{opacity: (Number(betPoints) === 0) ? 0.5 : 1}" @click="clickBet">立即投注</label>
					<view class="center-style" style="margin-top: 32rpx;" @click="clickZjf">
						<view class="text-zjf">赚积分</view>
						<image class="image-zjf" src="/static/images/head/brown_kuozhan.png" />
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
		<operatePoints v-if="ifInvitePoint" @close="ifInvitePoint=false" />
	</view>
</template>

<script setup>
	import { ref, onMounted, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { myLotteryCode, historyWinners, invitedUserStatistic, activityPage, activityBet, sendLotteryCode, taskToInvite, toWager, last10Wagers, myCheckIn } from '@/api/lottery/lottery.js';
	import { diffTime } from '@/utils/common.js';
	import operatePoints from '@/components/operatePoints/operatePoints.vue';
	import store from '@/store';

	const userId = computed(() => store.state.user.userId);
	const inviterCode2 = computed(() => store.state.user.inviterCode2);

	const activityPrizeRecordList = ref([]);
	const ifShowMore = ref(false);
	const lotteryCodeList = ref([]);
	const lotteryCodeCount = ref([]);
	const rate = ref('');
	const count = ref('');
	const point = ref('');
	const ifCurrent = ref(true);
	const nowTimestamp = ref(null);
	const currentActivity = ref(null);
	const nextActivity = ref(null);
	const countdownVo = ref(null);
	const totalPoint = ref(0);
	const wager = ref(1);
	const ifSendLotteryCode = ref(false);
	const betPoints = ref(0);
	const happy = ref(false);
	const activityId = ref('');

	const cjmRef = ref(null);
	const sendCodeRef = ref(null);
	const noPointRef = ref(null);
	const manyPointRef = ref(null);
	const ifInvitePoint = ref(false);
	const winPrizeRef = ref(null);

	const source = ref('');

	const last10WagerList = ref([]);

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	const clickAdd = () => {
		if (Number(betPoints.value) >= 100000) {
			return
		}
		if (Number(betPoints.value) >= Number(totalPoint.value)) {
			return
		}
		if (Number(betPoints.value) + Number(wager.value) > Number(totalPoint.value)) {
			return
		}
		betPoints.value += wager.value;
	};
	const clickSubtract = () => {
		if (Number(betPoints.value) <= 0) {
			return
		} else {
			betPoints.value -= wager.value;
		}
	};
	const clickAllIn = () => {
		if (Number(wager.value) > Number(totalPoint.value)) {
			return
		}
		let yuShu = totalPoint.value % wager.value
		if (yuShu > 0) {
			betPoints.value = totalPoint.value - yuShu
		} else {
			betPoints.value = totalPoint.value
		}
	};

	const dealInit = () => {
		historyWinners().then(res => {
			const _activityPrizeRecordList = res.data.activityPrizeRecordList || []
			_activityPrizeRecordList?.forEach(p => {
				if (p.userName) {
					const userName = p.userName;
					p.userName = userName.charAt(0) + '******' + userName.charAt(userName.length - 1);
				}
			})
			activityPrizeRecordList.value = _activityPrizeRecordList;
		});

		taskToInvite().then(res => {
			source.value = res.data?.source;
		});


		activityPage().then(res => {
			const data = res.data;
			currentActivity.value = data.currentActivity;
			nextActivity.value = data.nextActivity;
			nowTimestamp.value = data.timestamp;

			ifCurrent.value = !currentActivity.value.open;

			if (ifCurrent.value) {
				activityId.value = currentActivity.value.id;
				currentActivity.value.percent = (currentActivity.value.currentCount / currentActivity.value.targetCount) * 100 + '%';
				countdownVo.value = diffTime(nowTimestamp.value * 1000, currentActivity.value.endTimestamp * 1000);
			} else {
				activityId.value = nextActivity.value.id;
				nextActivity.value.percent = (nextActivity.value.currentCount / nextActivity.value.targetCount) * 100 + '%';
				countdownVo.value = diffTime(nowTimestamp.value * 1000, nextActivity.value.endTimestamp * 1000);
			}

			const activityPrizeRecord = data.activityPrizeRecord || null;
			happy.value = activityPrizeRecord?.userId == userId.value;
			let tishiFlag = uni.getStorageSync('open_zhongjaing_tishi' + '_' + currentActivity.value.id);
			if (happy.value && !tishiFlag) {
				winPrizeRef.value.open();
			}

			sendLotteryCode({ activityId: activityId.value }).then(res => {
				ifSendLotteryCode.value = res.data;
				if (ifSendLotteryCode.value) {
					sendCodeRef.value.open();
				}
			});
			myLotteryCode({ activityId: activityId.value }).then(res => {
				lotteryCodeList.value = res.data.lotteryCodeList;
				lotteryCodeCount.value = res.data.lotteryCodeList.length;
				rate.value = res.data.rate;
			});
			invitedUserStatistic(activityId.value).then(res => {
				count.value = res.data.count;
				point.value = res.data.point;
			});
			toWager({ activityId: activityId.value }).then(res => {
				totalPoint.value = res.data.totalPoint;
				wager.value = res.data.wager;
			});
			last10Wagers(activityId.value).then(res => {
				const data = res.data || [];
				data?.forEach(p => {
					if (p.userInfo?.userName) {
						const userName = p.userInfo.userName;
						p.userInfo.userName = userName.charAt(0) + '******' + userName.charAt(userName.length - 1);
					}
				})
				last10WagerList.value = data;
			})
		});
	};
	const changeMethod = (e) => {
		if (!e.show) {
			uni.setStorageSync('open_zhongjaing_tishi' + '_' + currentActivity.value.id, 1)
		}
	}
	const clickChou = () => {
		if (Number(totalPoint.value) > 0) {
			manyPointRef.value.open();
		} else {
			noPointRef.value.open();
		}
	};
	const clickJumphdgz = () => {
		uni.navigateTo({
			url: '/pages/member/activityRules/activityRules'
		});
	}
	const clickZjf = () => {
		noPointRef.value.close();
		ifInvitePoint.value = true;
	};
	const clickPoints = () => {
		uni.navigateTo({
			url: '/pages/member/points/points'
		});
	};
	const clickRanks = () => {
		uni.navigateTo({
			url: `/pages/member/rankingList/rankingList?activityId=${activityId.value}`
		});
	};
	const clickAwards = () => {
		uni.navigateTo({
			url: '/pages/member/myAward/myAward'
		});
	};
	const goIndexPage = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	};

	const shareRef = ref(null);
	const shareWechat = (shareType) => {
		let url = `https://www.yipinpin.com/#/pages/lottery/lottery?inviteCode=${inviterCode2.value}&source=${source.value}`;
		uni.share({
			provider: "weixin",
			scene: shareType,
			type: 0,
			href: url,
			title: '抽奖活动',
			summary: ifCurrent.value ? currentActivity.value.awardName : nextActivity.value.awardName,
			imageUrl: (ifCurrent.value ? currentActivity.value.awardImage : nextActivity.value.awardImage) + '?imageMogr2/thumbnail/200x',
			success: function(res) {
				console.log("success:" + JSON.stringify(res));
			},
			fail: function(err) {
				console.log("fail:" + JSON.stringify(err));
			}
		});
	}

	const clickBet = async () => {
		try {
			if (Number(betPoints.value) === 0) return
			uni.showLoading({});
			manyPointRef.value.close();
			const res = await activityBet({ activityId: activityId.value, point: betPoints.value });
			if (res.code == 200) {
				betPoints.value = 0;
				dealInit();
			}
		} catch (error) {
			console.error('操作失败:', error);
		} finally {
			uni.hideLoading();
		}
	};
	onShow(() => {
		dealInit();
	});
	onMounted(() => {
		// dealInit();
		// sendCodeRef.value.open();
	});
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
		overflow-y: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.image-back {
			width: 48rpx;
			height: 48rpx;
			position: fixed;
			left: 16rpx;
			top: 118rpx;
			z-index: 100;
		}

		.image-share {
			width: 48rpx;
			height: 48rpx;
			position: fixed;
			right: 22rpx;
			top: 118rpx;
			z-index: 100;
		}

		.view-hsy {
			display: flex;
			flex-direction: column;
			align-items: center;
			position: fixed;
			right: 80rpx;
			top: 118rpx;
			z-index: 999;

			.image-sy {
				width: 40rpx;
				height: 40rpx;
			}

			.text-hsy {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 22rpx;
				// color: #ABABAB;
				line-height: 22rpx;
			}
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
				position: relative;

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

				.scroll-dm {
					position: absolute;
					left: calc((100vw - 690rpx)/2);
					top: 416rpx;
					overflow: hidden;
					width: 690rpx;
					height: 50rpx;

					.view-dm-box {
						height: 50rpx;
						display: flex;
						align-items: center;
						white-space: nowrap;

						&.danmu-scroll {
							animation: scroll-left 20s linear infinite;
						}

						.view-ge-box {
							display: flex;
							align-items: center;
							height: 42rpx;
							background: rgba(44, 46, 58, 0.4);
							border-radius: 22rpx;
							margin-right: 34rpx;
							flex-shrink: 0;

							.image-tx {
								width: 42rpx;
								height: 42rpx;
								border-radius: 100%;
								margin-right: 10rpx;
							}

							.text-trjf {
								font-weight: 400;
								font-size: 24rpx;
								color: #FFFFFF;
								line-height: 34rpx;
								white-space: nowrap;
								margin-right: 12rpx;
							}
						}
					}
				}

				@keyframes scroll-left {
					0% {
						transform: translateX(100%);
					}

					100% {
						transform: translateX(-100%);
					}
				}


				.view-hdgz {
					width: 124rpx;
					height: 51rpx;
					background: #FFF7D4;
					box-shadow: 2rpx 2rpx 20rpx 0rpx #E4A749;
					border-radius: 200rpx 0rpx 0rpx 200rpx;
					font-weight: 500;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					position: absolute;
					right: 0;
					top: 208rpx;
				}

				.view-gift {
					width: 690rpx;
					height: 685rpx;
					margin-top: 40rpx;
					background: url(/static/images/lottery/gift.png);
					background-size: 100% 100%;
					background-repeat: no-repeat;
					display: flex;
					flex-direction: column;
					align-items: center;

					.view-djs {
						width: 450rpx;
						height: 52rpx;
						margin-top: 108rpx;
						display: flex;
						justify-content: center;

						.text-djs-tip {
							font-weight: 600;
							font-size: 24rpx;
							color: #B52F14;
							line-height: 34rpx;
						}

						::v-deep {
							.uni-countdown__number {
								background: rgba(44, 46, 58, 0.5) !important;
								border-radius: 4rpx;
							}

							.uni-countdown__splitor {
								color: #B52F14 !important;
							}

							.uni-countdown__number {
								font-weight: 600 !important;
								color: #FFFFFF !important;
							}
						}
					}

					.image-award {
						width: 344rpx;
						height: 196rpx;
						margin-top: 56rpx;

						&.expired {
							opacity: 0.3;
						}
					}

					.text-award-name {
						font-weight: 600;
						font-size: 24rpx;
						color: #951F07;
						line-height: 34rpx;
						margin-top: 14rpx;

						&.expired {
							opacity: 0.3;
						}
					}

					.view-xccj {
						width: 416rpx;
						height: 96rpx;
						margin-top: 16rpx;
						background: rgba(255, 255, 255, 0.8);
						border-radius: 12rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: center;
						color: #B52F14;

						text:first-child {
							font-weight: 400;
							font-size: 24rpx;
						}

						text:last-child {
							font-weight: 600;
							font-size: 28rpx;
						}
					}

					.view-scj {
						width: 226rpx;
						height: 40rpx;
						margin-top: 12rpx;
						background: rgba(255, 255, 255, 0.8);
						border-radius: 12rpx;
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}

					.view-jdt-big {
						width: 450rpx;
						height: 8rpx;
						background: #DEBEFF;
						border-radius: 4rpx;
						margin-top: 26rpx;

						.view-jdt-little {
							height: 8rpx;
							background: linear-gradient(90deg, #9043EF 0%, #F74C2E 100%);
							border-radius: 4rpx;
						}
					}

					.view-bqjd {
						width: 450rpx;
						margin-top: 6rpx;
						font-weight: 600;
						font-size: 22rpx;
						color: #951F07;
						line-height: 32rpx;
					}
				}

				.image-dwcdj {
					width: 500rpx;
				}

				.image-zdcdj {
					width: 460rpx;
					margin-top: 14rpx;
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
						height: 132rpx;
						margin: 40rpx auto 0;
						width: 700rpx;
						display: grid;
						grid-template-columns: 1fr 1fr;
						grid-template-rows: 1fr 1fr;
						row-gap: 28rpx;

						.text-cjm-name {
							font-weight: 400;
							font-size: 26rpx;
							color: #ABABAB;
							line-height: 36rpx;
						}

						.text-cjm-value {
							width: 218rpx;
							height: 52rpx;
							background: url(/static/images/lottery/cjm.png);
							background-size: contain;
							display: flex;
							align-items: center;
							justify-content: center;
							font-weight: 400;
							font-size: 26rpx;
							color: #2C2E3A;
						}
					}

					.view-ckqb {
						width: 100%;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-top: 30rpx;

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
					display: flex;
					flex-direction: column;
					align-items: center;

					.image-yqhydjf {
						width: 534rpx;
						height: 50rpx;
						margin-top: 22rpx;
					}

					.view-jfrs {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						margin-top: 12rpx;

						text {
							color: #FF5500;
						}
					}

					.label-ljyq {
						width: 326rpx;
						height: 70rpx;
						margin-top: 26rpx;
						background: url(/static/images/lottery/ljyq_btn.png);
						background-size: contain;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 500;
						font-size: 30rpx;
						color: #FFFFFF;
						line-height: 42rpx;
					}
				}

				.view-lszj {
					width: 694rpx;
					margin-top: 15rpx;
					margin-bottom: 22rpx;
					padding-bottom: 28rpx;
					background: linear-gradient(180deg, #FFF7EC 0%, #FFFFFF 100%);
					box-shadow: 0rpx 6rpx 12rpx 0rpx rgba(0, 0, 0, 0.07);
					border-radius: 20rpx;

					.image-juxing {
						width: 8rpx;
						height: 40rpx;
						margin-right: 8rpx;
					}

					.text-lszj-title {
						font-weight: 500;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 44rpx;
					}

					.image-avatar {
						width: 56rpx;
						height: 56rpx;
						border-radius: 100%;
						margin-right: 16rpx;
					}

					.text-username {
						font-weight: 500;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.view-zjm {
						width: 196rpx;
						height: 54rpx;
						background: url(/static/images/lottery/zjm.png);
						background-size: contain;
						font-weight: 600;
						font-size: 20rpx;
						color: #FF5500;
						line-height: 28rpx;
						display: flex;
						align-items: center;
						padding-left: 20rpx;
					}

					.view-xu-line {
						width: 2rpx;
						height: 40rpx;
						border: 2rpx dashed #DDDDDD;
						margin-left: 44rpx;
						margin-top: 6rpx;
					}

					.text-zjsm {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 24rpx;
						margin-top: 8rpx;
					}

					.text-jzs {
						font-weight: 400;
						font-size: 26rpx;
						color: #BD6D00;
						line-height: 26rpx;
					}

					.image-expand-down {
						width: 24rpx;
						height: 16rpx;
						margin-left: 2rpx;
					}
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

		.view-cjm-pop {
			width: 100vw;
			background: #FFFFFF;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;
			padding-bottom: 80rpx;

			.popup-header {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 34rpx;
				margin-bottom: 34rpx;
				position: relative;


				.text-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.image-cha {
					width: 28rpx;
					height: 28rpx;
					position: absolute;
					right: 32rpx;
				}
			}

			.text-cjmgs {
				font-weight: 600;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-left: 28rpx;
			}

			.view-cjm-box {
				max-height: 60vh;
				overflow-y: auto;
				margin: 28rpx;
				display: flex;
				flex-wrap: wrap;
				justify-content: space-between;
				row-gap: 28rpx;

				.text-cjm-name {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 36rpx;
				}

				.text-cjm-value {
					width: 218rpx;
					height: 52rpx;
					background: url(/static/images/lottery/cjm.png);
					background-size: contain;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
				}
			}
		}


		.view-pop-sendcode {
			display: flex;
			flex-direction: column;
			position: relative;

			.image-close {
				width: 44rpx;
				height: 44rpx;
				position: absolute;
				right: 0;
				z-index: 10;
			}

			.image-sncdj {
				width: 522rpx;
				height: 606rpx;
			}

			.label-lqck {
				width: 442rpx;
				height: 94rpx;
				background: linear-gradient(180deg, #FFFDED 0%, #FFCA10 53%, #FFC400 100%);
				border-radius: 48rpx;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 0 auto;
			}
		}

		.view-pop-manypoint {
			display: flex;
			flex-direction: column;
			align-items: end;

			.image-close {
				width: 44rpx;
				height: 44rpx;
				margin-bottom: 28rpx;
			}

			.view-nr {
				width: 654rpx;
				height: 618rpx;
				background: url(/static/images/lottery/tz-di.png);
				background-size: contain;
				display: flex;
				align-items: center;
				flex-direction: column;

				.text-1 {
					font-weight: 600;
					font-size: 40rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					margin-top: 62rpx;
				}

				.text-2 {
					font-weight: 400;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
					margin-top: 22rpx;
					margin-bottom: 40rpx;
				}

				.text-3 {
					width: 508rpx;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-top: 36rpx;

					text {
						font-weight: 600;
						color: #FF5500;
					}
				}

				.view-shu-add {
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 508rpx;
					height: 96rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 0 16rpx;
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;

					image {
						width: 64rpx;
						height: 64rpx;
					}
				}

				.label-ljtz {
					width: 456rpx;
					height: 98rpx;
					background: url(/static/images/lottery/ljyq_btn.png);
					background-size: contain;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-top: 56rpx;
					font-weight: 600;
					font-size: 32rpx;
					color: #FFFFFF;
					line-height: 32rpx;
				}

				.text-zjf {
					font-weight: 600;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.image-zjf {
					width: 16rpx;
					height: 24rpx;
				}
			}
		}


		.view-pop-nopoint {
			display: flex;
			flex-direction: column;
			align-items: end;

			.image-close {
				width: 44rpx;
				height: 44rpx;
				margin-bottom: 28rpx;
			}

			.view-nr-no {
				width: 654rpx;
				height: 538rpx;
				background: url(/static/images/lottery/jfbz-di.png);
				background-size: contain;
				display: flex;
				align-items: center;
				flex-direction: column;

				.text-1 {
					font-weight: 400;
					font-size: 36rpx;
					color: #4A4A4A;
					line-height: 54rpx;
					margin-top: 302rpx;
				}

				.label-qzjf {
					width: 456rpx;
					height: 98rpx;
					background: url(/static/images/lottery/ljyq_btn.png);
					background-size: contain;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-top: 40rpx;
					font-weight: 600;
					font-size: 32rpx;
					color: #FFFFFF;
					line-height: 32rpx;
				}
			}
		}

		.view-pop-win {
			display: flex;
			flex-direction: column;

			.view-content-win {
				display: flex;
				flex-direction: column;
				width: 712rpx;
				height: 778rpx;
				background: url(/static/images/lottery/zhongjaing-di.png);
				background-size: contain;

				.image-close {
					width: 44rpx;
					height: 44rpx;
					margin-left: 582rpx;
					margin-top: 52rpx;
				}

				.text-hdck {
					width: 384rpx;
					height: 52rpx;
					background: #FFE4E2;
					border-radius: 38rpx;
					font-weight: 600;
					font-size: 26rpx;
					color: #FF5500;
					line-height: 36rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					margin: 290rpx auto 0;
				}

				.image-win {
					width: 240rpx;
					height: 138rpx;
					margin: 24rpx auto 0;
				}

				.text-award-win {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin: 24rpx auto 0;
				}
			}

			.label-lqck {
				width: 456rpx;
				height: 98rpx;
				background: url(/static/images/lottery/zhongjaing-btn.png);
				background-size: contain;
				margin: 40rpx auto 0;
				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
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
				// align-items: center;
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
	}
</style>