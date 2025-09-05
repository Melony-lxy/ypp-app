<template>
	<view class="view-success">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">{{titleName}}</view>
		</view>

		<view class="success-box">
			<view class="text-yellow-title">{{titleName}}</view>
			<template v-if="jumpType===1">
				<view class="text-little-yellow">您的支付已完成</view>
				<view class="text-little-yellow">请尽快按照地址邮寄您的藏品</view>
			</template>
			<template v-if="jumpType===3||jumpType===4">
				<view class="text-little-yellow">您的藏品已成功发布至链上商城</view>
			</template>
		</view>


		<!-- <label v-if="jumpType===0" class="label-yellow">查看预约记录</label> -->
		<label v-if="jumpType===1" class="label-yellow" @click="jumpWantFahuo()">去发货</label>
		<label v-if="jumpType===2" class="label-yellow" @click="jumpRecord(0)">查看发货记录</label>
		<label v-if="jumpType===3||jumpType===4" class="label-yellow" @click="jumpMyPublish">查看我的发布</label>
		<label v-if="jumpType===5||jumpType===6" class="label-yellow" @click="jumpMyPublish2">查看订单列表</label>
		<label v-if="jumpType===7" class="label-yellow" @click="jumpRecord(1)">查看预约记录</label>

		<view class="view-ckjl" v-if="jumpType===1" @click="jumpRecord">
			查看记录列表
			<image class="image-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
		</view>
		<view class="view-ckjl" @click="jumpIndex">
			返回首页
			<image class="image-extend" src="/static/images/mine/extend-dark-yellow.png"></image>
		</view>
		<template v-if="jumpType===1">
			<view class="view-grey" style="margin-top: 24rpx;">*自签收之时起，平台将在72小时内完成藏品的验货与入库流程。</view>
			<view class="view-grey">*入库完成后，我们将通过App内通知及短信的方式第一时间告知用户，请您留意相关信息提醒。</view>
		</template>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";

	const titleName = ref('支付成功');
	const jumpType = ref(1);
	const objStr = ref('');

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const jumpRecord = (xuanType) => {
		uni.redirectTo({
			url: `/pages/consignmentWarehouse/record/record?xuanType=${xuanType}`
		})
	}
	const jumpMyPublish = () => {
		if (jumpType.value == 3) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/myPublish/myPublish?tabId=0'
			})
		} else if (jumpType.value == 4) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/myPublish/myPublish?tabId=2'
			})
		}

	}
	const jumpMyPublish2 = () => {
		if (jumpType.value == 5) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/mySold/mySold'
			})
		} else if (jumpType.value == 6) {
			uni.navigateTo({
				url: '/pages/consignmentWarehouse/myBought/myBought'
			})
		}

	}
	const jumpIndex = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	}

	const jumpWantFahuo = () => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/wantDeliverGoods/wantDeliverGoods?objStr=${objStr.value}`
		})
	}

	onLoad((options) => {
		jumpType.value = options.jumpType * 1 || 0;
		objStr.value = options.objStr || '';
		if (jumpType.value === 0) {
			titleName.value = '提交成功';
		} else if (jumpType.value === 1) {
			titleName.value = '支付成功';
		} else if (jumpType.value === 2) {
			titleName.value = '发货成功';
		} else if (jumpType.value === 3) {
			titleName.value = '发布成功';
		} else if (jumpType.value === 4) {
			titleName.value = '支付成功';
		} else if (jumpType.value === 5) {
			titleName.value = '提交成功';
		} else if (jumpType.value === 6) {
			titleName.value = '支付成功';
		} else if (jumpType.value === 7) {
			titleName.value = '提交成功';
		}
	})
</script>

<style scoped lang="scss">
	.view-success {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		align-items: center;

		.view-head {
			width: 100vw;
			height: 226rpx;
			display: flex;
			justify-content: center;
			position: relative;
			border-bottom: 2rpx solid #F3F3F3;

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

		.success-box {
			width: 486rpx;
			height: 486rpx;
			background: url('/static/images/information/withDrawSuccess.png');
			background-size: 486rpx 486rpx;
			background-position: center;
			background-repeat: no-repeat;
			// border: 1rpx solid;
			margin-top: 54rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.text-yellow-title {
				font-weight: 600;
				font-size: 40rpx;
				color: #FFC400;
				line-height: 56rpx;
				margin-top: 254rpx;
			}

			.text-little-yellow {
				font-weight: 400;
				font-size: 28rpx;
				color: #BF7D2B;
				line-height: 46rpx;
				margin-top: 12rpx;
			}
		}

		.label-yellow {
			width: 694rpx;
			height: 104rpx;
			background: #FFC400;
			border-radius: 52rpx;
			font-weight: 600;
			font-size: 34rpx;
			color: #FFFFFF;
			line-height: 34rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		.view-ckjl {
			font-weight: 600;
			font-size: 32rpx;
			color: #FFC400;
			line-height: 32rpx;
			display: flex;
			align-items: center;
			margin-top: 44rpx;

			.image-extend {
				width: 16rpx;
				height: 24rpx;
				margin-left: 4rpx;
			}
		}

		.view-grey {
			font-weight: 400;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 42rpx;
			margin: 0 28rpx;
		}

	}
</style>