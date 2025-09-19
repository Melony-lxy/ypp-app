<template>
	<view class="container-message">
		<view class="view-head">
			<image class="image-back" @click="backClick" src="/static/images/head/back_image.png"></image>
			<view class="view-title">系统消息</view>
		</view>
		<z-paging class="view-paging" ref="pagingNotice" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-notice" @click="clickJumpDetail(item)">
					<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png"></image>
					<view class="between-style">
						<view class="text-title">{{item.title}}</view>
						<view class="text-time">{{item.timeSpan}}</view>
					</view>
					<view class="text-context">{{item.context}}</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { computed, ref, reactive } from "vue";
	import { onHide, onShow, onLoad, onUnload } from '@dcloudio/uni-app';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { querySelfSystemMessage, queryOrderSystemMessageInfo } from '@/api/order/order.js';

	const pagingNotice = ref(null);
	const dataList = ref([]);

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	const clickJumpDetail = (item) => {
		queryOrderSystemMessageInfo({ systemMessageId: item.systemMessageId }).then(res => {
			if (res.code == 200) {
				const data = res.data;
				const { orderStatus, sellerUserId, orderCode, orderSource, isCreateHuiFuOrder } = data;
				let pageType = data.isBuyer ? 1 : 2;
				const paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}&pageType=${pageType}`

				if (['001', '002', '003', '004', '005', '006'].includes(orderSource)) {
					let url = `/pages/order/orderDetail/index?${paramsUrl}`
					if (orderStatus.toString().includes('990') || [8, 10].includes(orderStatus)) {
						// pageType: 1 我买到的  2:我卖出的
						url = `/pages/order/orderDetail/afterSalesDetail?${paramsUrl}`
					}
					//异常订单
					if ([5, 6, 7, 9].includes(orderStatus)) url = `/pages/order/abnormalOrder/index?${paramsUrl}`
					uni.navigateTo({ url })
				} else {
					let url = ''
					if (!orderStatus || orderStatus == 91 || orderStatus == 92) {
						url = `/pages/order/abnormalOrder/index?${paramsUrl}`
					} else {
						url = `/pages/consignmentWarehouse/orderDetail/orderDetail?${paramsUrl}`
					}

					uni.navigateTo({ url })
				}
			}

		})
	}


	const queryList = async (pageNo, pageSize) => {
		uni.showLoading({
			title: '加载中'
		})
		let params = {
			pageNum: pageNo,
			pageSize: pageSize,
		}
		const res = await querySelfSystemMessage(params)
		pagingNotice.value.completeByNoMore(res.data.rows || [], !res.data.hasNext);
		uni.hideLoading()
	}

	onLoad(() => {});
	onUnload(() => {});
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
		padding-top: 16rpx;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.container-message {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		overflow: hidden;

		.view-head {
			width: 100vw;
			height: 204rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.view-title {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				margin-top: 130rpx;
			}

			.image-back {
				position: absolute;
				left: 16rpx;
				top: 118rpx;
				width: 48rpx;
				height: 48rpx;
			}
		}



		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 16rpx;

			.view-notice {
				min-height: 144rpx;
				margin-bottom: 20rpx;
				padding: 32rpx 24rpx 32rpx 110rpx;
				display: flex;
				flex-direction: column;
				background: rgba(248, 248, 248, 0.82);
				border-radius: 26rpx;
				backdrop-filter: blur(20px);
				position: relative;

				.image-logo {
					position: absolute;
					left: 24rpx;
					width: 74rpx;
					height: 74rpx;
					border-radius: 20rpx;
				}

				.text-title {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-time {
					font-weight: 600;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-context {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					margin-top: 10rpx;
				}
			}
		}
	}
</style>