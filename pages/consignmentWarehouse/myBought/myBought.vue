<template>
	<view class="view-bought">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我买到的</view>
		</view>
		<view class="view-tab">
			<view class="view-tab-ge" v-for="(item,index) in tabList" @click="checkTab(index)">
				<view :class="tabIndex===index?'text-ge':'text-ge-no'">{{item.name}}</view>
				<view :class="tabIndex===index?'view-yellow':'view-yellow-no'"></view>
			</view>
		</view>

		<self-confirm ref="customConfirm">
			由于大盘交易的特殊性，取消订单需要<text style="color:#FF5500">缴纳违约金¥3.5(商品金额*保证金比例)</text>，确定要取消该订单吗？
		</self-confirm>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	const customConfirm = ref(null)

	const tabList = ref([{ name: '全部订单', code: 1, count: 0 }, { name: '待支付', code: 2, count: 0 }, { name: '交易成功', code: 3, count: 0 }, { name: '交易关闭', code: 4, count: 0 }]);
	const tabIndex = ref(0);

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const checkTab = (index) => {
		if (tabIndex.value === index) return
		tabIndex.value = index
	}
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 16rpx;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.view-bought {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 226rpx;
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

		.view-tab {
			display: flex;
			width: 100vw;
			height: 80rpx;
			background: #FFFFFF;
			border-top: 2rpx solid #F8F8F8;
			overflow-x: auto;
			padding: 24rpx 28rpx 0;
			column-gap: 44rpx;

			.view-tab-ge {
				// border: 1rpx solid;
				display: flex;
				flex-direction: column;
				align-items: center;
			}

			.text-ge {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.text-ge-no {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.view-yellow {
				width: 52rpx;
				height: 8rpx;
				background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
				border-radius: 4rpx;
				margin-top: 6rpx;
			}

			.view-yellow-no {
				width: 52rpx;
				height: 8rpx;
				border-radius: 4rpx;
				margin-top: 6rpx;
			}
		}
	}
</style>