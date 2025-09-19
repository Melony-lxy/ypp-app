<template>
	<view class="page-my-award">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我的奖品</view>
		</view>
		<view class="view-body">
			<view class=" view-item">
				<view class="text-name">商品名称</view>
				<view class="text-value">{{awardObj?.awardName}}</view>
			</view>

			<view class=" view-item">
				<view class="text-name">中奖时间</view>
				<view class="text-value">{{awardObj?.lotteryTime}}</view>
			</view>
			<view class=" view-item">
				<view class="text-name">兑奖时间</view>
				<view class="text-value">{{awardObj?.claimEndTime}}</view>
			</view>
			<view class=" view-item">
				<view class="text-name">兑换积分</view>
				<view class="text-value">{{awardObj?.point}}</view>
			</view>
			<view class=" view-item">
				<view class="text-name">邮寄地址</view>
				<view class="text-value">{{awardObj?.userAddress}}</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { awardDetail } from '@/api/lottery/lottery.js';
	import { diffTime } from '@/utils/common.js';

	const awardObj = ref([]);

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	onLoad((options) => {
		awardDetail(options.activityPrizeRecordId).then(res => {
			console.log("res: " + JSON.stringify(res));
			awardObj.value = res.data;
		})
	})
</script>

<style scoped lang="scss">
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
			align-items: center;
			overflow-y: auto;
			background: #FFFFFF;
			box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
			border-radius: 12rpx;
			margin: 20rpx 28rpx 82rpx;
			padding: 0 20rpx;

			.view-item {
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: space-between;
				width: 100%;
				min-height: 116rpx;
				border-bottom: 2rpx solid #F5F5F5;

				.text-name {
					font-weight: 500;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 40rpx;
				}

				.text-value {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 44rpx;
				}
			}
		}
	}
</style>