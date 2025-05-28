<template>
	<view class="view-sold">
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
		<z-paging class="view-paging" ref="pagingSold" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-record-box">
					<template v-if="tabIndex==2">
						<view class="view-jycg">交易成功</view>
						<view class="text-shijian">2025-11-27 12:10:10</view>
					</template>
					<view v-if="tabIndex==4" class="view-jycg">已关闭</view>
					<!-- //该订单未及时支付，系统已自动关闭该订单 -->
					<view v-if="tabIndex==3&&index%2==0" class="view-jycg">对方违约</view>
					<view v-if="tabIndex==3&&index%2==1" class="view-jycg">主动违约</view>
					<view class="center-style zou-tou" v-if="tabIndex==3">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/submitted.png"></image>
						<view v-if="index%2==0" class="text-ytj">对方违约</view>
						<view v-if="index%2==1" class="text-ytj">主动违约</view>
					</view>
					<view class="center-style zou-tou" v-if="tabIndex==1">
						<image style="width: 30rpx; height: 32rpx;" src="/static/images/order/waitPaying.png"></image>
						<view class="text-ytj">待支付</view>
					</view>
					<view class="between-style">
						<view class="center-style">
							<image style="width: 56rpx; height: 56rpx; border: 1rpx solid; margin-right: 8rpx;"></image>
							<view class="nickname-text">对方昵称</view>
						</view>
						<view class="center-style">
							<view class="contact-text">联系卖家</view>
							<image style="width: 16rpx; height: 24rpx;margin-left: 6rpx;" src="/static/images/discussPrice/yellow_kuozhan.png"></image>
						</view>
					</view>
					<view class="center-style" style="margin-top: 20rpx;">
						<image class="image-ls"></image>
						<view style="display: flex; flex-direction: column; flex: 1;">
							<view class="center-style">
								<view class="product-name">龙/蛇全同号</view>
								<image style="width: 32rpx; height: 32rpx; margin-left: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
								<view class="mode-text">寄售模式</view>
							</view>
							<view class="between-style" style="margin-top: 20rpx;">
								<view class="tag-text">标签:通货散对</view>
								<view class="quantity-text">数量:10对</view>
							</view>
							<view class="between-style" style="margin-top: 28rpx;" v-if="index%2==0">
								<view class="price-text">¥1680</view>
								<view class="deposit-text">保证金:¥3.5</view>
							</view>
						</view>
					</view>
					<view class="center-style" style=" margin-top: 16rpx;" v-if="tabIndex==1&index%2==0">
						<image style="width: 26rpx; height: 26rpx;" src="/static/images/discussPrice/clock.png"></image>
						<view class="notice-text">支付剩余时间:8:09:59</view>
					</view>
					<view class="center-style" style=" margin-top: 16rpx;" v-if="tabIndex==1&index%2==1">
						<image style="width: 26rpx; height: 26rpx;" src="/static/images/discussPrice/clock.png"></image>
						<view class="notice-text">支付剩余时间:0:09:59</view>
					</view>
					<view class="between-style" v-if="tabIndex==3&&index%2==0">
						<view class="center-style" style=" margin-top: 16rpx;">
							<image style="width: 26rpx; height: 26rpx;" src="/static/images/order/exclamation-point.png"></image>
							<view class="notice-text">对方取消订单，¥3.5保证金已赔付到您的账户</view>
						</view>
						<image style="width: 16rpx; height: 24rpx" src="/static/images/head/brown_kuozhan.png"></image>
					</view>
					<view class="between-style" v-if="tabIndex==3&&index%2==1">
						<view class="center-style" style=" margin-top: 16rpx;">
							<image style="width: 26rpx; height: 26rpx;" src="/static/images/order/exclamation-point.png"></image>
							<view class="notice-text">因您主动取消订单，¥3.5保证金已赔付给对方</view>
						</view>
						<image style="width: 16rpx; height: 24rpx" src="/static/images/head/brown_kuozhan.png"></image>
					</view>

					<view class="view-button-box" v-if="tabIndex==1">
						<label class="label-yellow">立即支付</label>
						<label class="label-white">取消订单</label>
					</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';

	const tabList = ref([{ name: '全部订单', code: 1, count: 0 },
		{ name: '待支付', code: 2, count: 0 },
		{ name: '交易成功', code: 3, count: 0 },
		// { name: '交易关闭', code: 4, count: 0 },
		{ name: '违约订单', code: 4, count: 0 },
		{ name: '关闭订单', code: 5, count: 0 },
	]);
	const tabIndex = ref(0);

	const pagingSold = ref(null);
	const dataList = ref([]);


	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const checkTab = (index) => {
		if (tabIndex.value === index) return
		tabIndex.value = index
	}
	const queryList = (pageNo, pageSize) => {
		const newItems = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
		pagingSold.value.completeByNoMore(newItems, false);
	}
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

	.view-sold {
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
				flex-grow: 0;
				flex-shrink: 0;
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

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-record-box {
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 72rpx 20rpx 28rpx;
				margin-top: 20rpx;
				position: relative;
				display: flex;
				flex-direction: column;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					border: 1rpx solid;
					margin-right: 16rpx;
				}



				.view-jycg {
					position: absolute;
					left: 20rpx;
					top: 28rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}

				.text-shijian {
					position: absolute;
					right: 20rpx;
					top: 32rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.zou-tou {
					position: absolute;
					left: 0;
					top: 0;
					padding: 12rpx 18rpx;
					background: #FFC400;
					border-radius: 12rpx 0rpx 12rpx 0rpx;

					.text-ytj {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						margin-left: 8rpx;
					}
				}

				.nickname-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
				}

				.contact-text {
					font-weight: 600;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 26rpx;
				}

				.product-name {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.mode-text {
					font-weight: 500;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}

				.tag-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
				}

				.quantity-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.price-text {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.deposit-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #FF5500;
					line-height: 26rpx;
				}

				.notice-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}


				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;
					margin-top: 10rpx;

					.label-yellow {
						padding: 14rpx 28rpx;
						background: #FFC400;
						border-radius: 28rpx;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: inline-flex;
					}

					.label-white {
						padding: 14rpx 28rpx;
						border-radius: 28rpx;
						border: 2rpx solid #D8D8D8;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						display: inline-flex;
					}
				}

			}
		}
	}
</style>