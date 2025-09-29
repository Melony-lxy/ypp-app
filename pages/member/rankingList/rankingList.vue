<template>
	<view class="view-rank-page">
		<view class="view-header">
			<image class="image-back" @click="backClick" src="/static/images/head/back_white_image.png"></image>
			<view class="text-title">本场抽奖码排行榜</view>
		</view>
		<view class="view-body">
			<view class="view-tm">
				<view class="shu-center-style text-red">
					<view>我的</view>
					<view>排名</view>
				</view>
				<view class="shu-center-style">
					<view class="text-black">{{myRank}}</view>
					<view class="text-grey">我的排名</view>
				</view>
				<view class="shu-center-style">
					<view class="text-blod-red">{{myLotteryCodeCount}}张</view>
					<view class="text-grey">抽奖码数量</view>
				</view>
			</view>
			<view class="view-tmzt">
				<view class="center-style">
					<view>排名</view>
					<view style="margin-left: 32rpx;">用户昵称</view>
				</view>
				<view>抽奖码数量</view>
			</view>
			<view class="view-list">
				<view class="view-item" v-for="(item,index) in lotteryRankList">
					<view class="center-style">
						<image class="image-pai" v-if="index===0" src="/static/images/lottery/1-jinpai.png" mode="aspectFit" />
						<image class="image-pai" v-if="index===1" src="/static/images/lottery/2-yinpai.png" mode="aspectFit" />
						<image class="image-pai" v-if="index===2" src="/static/images/lottery/3-tongpai.png" mode="aspectFit" />
						<view class="text-mc-zi" v-if="index>2">{{index+1}}</view>
						<view class="text-yhm">{{item.userName}}</view>
					</view>
					<view class="view-gs">{{item.lotteryCodeCount}}张</view>
				</view>
			</view>
			<view class="text-j-10">仅展示前100名用户</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { rankingList } from '@/api/lottery/lottery.js';

	const myRank = ref('');
	const myLotteryCodeCount = ref('');
	const lotteryRankList = ref([]);
	
	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	onLoad((options) => {
		rankingList(options.activityId).then(res => {
			console.log("res: " + JSON.stringify(res));
			myRank.value = res.data.myRank;
			myLotteryCodeCount.value = res.data.myLotteryCodeCount;
			const _lotteryRankList = res.data.lotteryRankList || [];
			_lotteryRankList?.forEach(p => {
				if (p.userName) {
					const userName = p.userName;
					p.userName = userName.charAt(0) + '******' + userName.charAt(userName.length - 1);
				}
			})
			lotteryRankList.value = _lotteryRankList;
		})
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

	.view-rank-page {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow-y: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 100vw;
			height: 334rpx;
			background: url(/static/images/lottery/phb-head.png);
			background-size: contain;
			background-repeat: repeat-x;
			position: relative;
			display: flex;
			justify-content: center;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.text-title {
				font-weight: 500;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				margin-top: 126rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			background: #FFFFFF;
			border-radius: 32rpx 32rpx 0rpx 0rpx;
			margin-top: -38rpx;
			z-index: 10;
			display: flex;
			flex-direction: column;
			align-items: center;
			overflow-y: hidden;

			.view-tm {
				width: 718rpx;
				height: 152rpx;
				margin-top: 14rpx;
				padding: 0 62rpx;
				background: url(/static/images/lottery/phb-mc.png);
				background-size: contain;
				display: flex;
				align-items: center;
				justify-content: space-between;

				.text-red {
					font-weight: 400;
					font-size: 32rpx;
					color: #FF5500;
					line-height: 44rpx;
				}

				.text-black {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-blod-red {
					font-weight: 600;
					font-size: 30rpx;
					color: #FF5500;
					line-height: 30rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					margin-top: 12rpx;
				}
			}

			.view-tmzt {
				width: 100vw;
				height: 74rpx;
				margin-top: 10rpx;
				background: #F8F8F8;
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 28rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
			}

			.view-list {
				flex: 1;
				display: flex;
				flex-direction: column;
				overflow-y: auto;
				width: 100vw;


				.view-item {
					flex-grow: 0;
					flex-shrink: 0;
					display: flex;
					align-items: center;
					justify-content: space-between;
					height: 102rpx;
					margin: 0 28rpx;
					border-bottom: 1rpx solid #E8E8E8;

					.view-gs {
						width: 130rpx;
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						display: flex;
						justify-content: center;
					}

					.image-pai {
						width: 52rpx;
						height: 46rpx;
					}

					.text-mc-zi {
						width: 52rpx;
						height: 46rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 400;
						font-size: 30rpx;
						color: #ABABAB;
						line-height: 30rpx;
					}

					.text-yhm {
						font-weight: 400;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						margin-left: 32rpx;
					}
				}
			}

			.text-j-10 {
				width: 100vw;
				height: 142rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}

	}
</style>