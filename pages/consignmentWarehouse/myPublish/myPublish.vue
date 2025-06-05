<template>
	<view class="view-bought">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">我的发布</view>
		</view>
		<view class="view-tab">
			<view class="view-tab-ge" v-for="(item,index) in tabList" @click="checkTab(index)">
				<view :class="tabIndex===index?'text-ge':'text-ge-no'">{{item.name}}</view>
				<view :class="tabIndex===index?'view-yellow':'view-yellow-no'"></view>
			</view>
		</view>
		<view class="view-secod-tab">
			<view v-for="(item,index) in tabSecondList" @click="checkSecondTab(index)">
				<view :class="tabSecondIndex===index?'text-brown-box':'text-grey-box'">{{item.name}}</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingPublish" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-record-box" v-if="tabIndex===0">
					<view style="display: flex;">
						<image class="image-ls"></image>
						<view style="display: flex; flex-direction: column; flex: 1;">
							<view class="view-black">龙蛇全同号</view>
							<view class="view-grey">通货标十对(非尾41)</view>
							<view class="between-style">
								<view class="view-little-grey">单价:¥1444</view>
								<view class="view-little-grey">数量:2张</view>
							</view>
							<view class="text-price-red">¥2888.00</view>
						</view>
					</view>
					<view class="view-button-box">
						<label class="label-yellow">撤单</label>
					</view>
				</view>
				<view class="view-record-box" v-if="tabIndex===1">
					<view style="display: flex;">
						<image class="image-ls"></image>
						<view style="display: flex; flex-direction: column;flex: 1;">
							<view class="view-black">龙蛇全同号</view>
							<view class="view-grey">通货标十对(非尾41)</view>
							<view class="between-style">
								<view class="view-little-grey">单价:¥1444</view>
								<view class="view-little-grey">数量:2张</view>
							</view>
							<view class="between-style">
								<view class="text-price-red">¥2888.00</view>
								<view class="text-bzj">保证金:¥288.8</view>
							</view>
						</view>
					</view>
					<view style="display: flex; align-items: center; margin-top: 30rpx;">
						<image style="width: 26rpx; height: 26rpx;" src="/static/images/discussPrice/clock.png"></image>
						<view class="text-24-hour">平台将在72小时内完成藏品的验货与入库流程</view>
					</view>
					<view class="view-button-box">
						<label class="label-yellow">去支付</label>
						<label class="label-white">撤单</label>
					</view>
				</view>
				<view class="view-record-box" v-if="tabIndex===2">
					<view style="display: flex;">
						<image class="image-ls"></image>
						<view style="display: flex; flex-direction: column;flex: 1;">
							<view class="center-style">
								<view class="view-black">龙蛇全同号</view>
								<image v-if="index%2===0" style="width: 40rpx; height: 30rpx;" src="/static/images/consignmentWarehouse/purchase-tou.png"></image>
								<image v-if="index%2===1" style="width: 40rpx; height: 30rpx;" src="/static/images/consignmentWarehouse/sale-tou.png"></image>
							</view>
							<view class="view-grey">通货标十对(非尾41)</view>
							<view class="between-style">
								<view class="view-little-grey">单价:¥1444</view>
								<view class="view-little-grey">数量:2张</view>
							</view>
							<view class="text-price-black">¥2888.00</view>
						</view>
					</view>
					<view class="view-button-box">
						<label class="label-yellow">重新发布</label>
					</view>
				</view>
			</view>
		</z-paging>


		<self-confirm ref="customConfirm">
			由于大盘交易的特殊性，取消订单需要<text style="color:#FF5500">缴纳违约金¥3.5(商品金额*保证金比例)</text>，确定要取消该订单吗？
		</self-confirm>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getOffShelfList, myPublishList, purchaseOrderPage, republish, offShelf, publishOrderMe, deleteShelf, getPurchaseOrderList, grailPage, purchaseOrderList, getOffShelfGrailPage, salesGrailPage } from '@/api/publish/publish.js'

	const customConfirm = ref(null);

	const tabList = ref([{ name: '在售', code: 1, count: 0 }, { name: '求购', code: 2, count: 0 }, { name: '已撤单', code: 3, count: 0 }]);
	const tabSecondList = ref([{ name: '全部', code: 1, count: 0 }, { name: '已发布', code: 2, count: 0 }, { name: '待支付', code: 3, count: 0 }]);
	const tabIndex = ref(0);
	const tabSecondIndex = ref(0);

	const pagingPublish = ref(null);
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
	const checkSecondTab = (index) => {
		if (tabSecondIndex.value === index) return
		tabSecondIndex.value = index
	}
	const queryList = (pageNo, pageSize) => {
		// const newItems = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
		// pagingPublish.value.completeByNoMore(newItems, false);
		
		//  const _map = {
		// 0: publishOrderMe, //在售
		// 2: purchaseOrderPage, //求购
		// 1: getOffShelfList //下架
		//  }
		
		let params = {
			pageNum: pageNo,
			pageSize: pageSize
		}
		
		let _ajaxUrl = ''
		if (current.value == 0) {
			if (currentPurchaseMenu.value == 0) { //普通在售
				params.orderStatus = 0
				_ajaxUrl = publishOrderMe
			} else { //大盘在售
				params.publishOrderStatus = thirdPurchaseValue.value
				params.userId = userId.value
				_ajaxUrl = salesGrailPage
			}
		} else if (current.value == 2) { //求购
			if (currentPurchaseMenu.value == 0) {
				_ajaxUrl = purchaseOrderPage
			} else {
				params.publishOrderStatus = thirdPurchaseValue.value
				params.userId = userId.value
				_ajaxUrl = grailPage
			}
		} else if (current.value == 1) { //下架
			if (currentPurchaseMenu.value == 0) {
				params.userId = userId.value
				_ajaxUrl = getOffShelfList
			} else {
				params.orderType = thirdPurchaseValue.value
				params.userId = userId.value
				_ajaxUrl = getOffShelfGrailPage
			}
		}
		// console.log(params)
		// if(current.value == 0) params.orderStatus = 0
		// if(current.value == 1) params.userId = userId.value
		// const ajaxUrl = _map[current.value]
		if (!_ajaxUrl) return
		uni.showLoading({ title: '' })
		const res = await _ajaxUrl(params)
		pagingPublish.value.complete(res.data.rows || [])
		uni.hideLoading()
	}
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		// justify-content: center;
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

		.view-tab {
			display: flex;
			width: 100vw;
			height: 50rpx;
			background: #FFFFFF;
			justify-content: space-around;
			padding: 0 28rpx;
			// border: 1rpx solid;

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

		.view-secod-tab {
			display: flex;
			width: 100vw;
			height: 84rpx;
			background: #FFFFFF;
			padding: 26rpx 28rpx 8rpx;

			.text-brown-box {
				padding: 12rpx 28rpx;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				background: #FFF0DC;
				border-radius: 8rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #BF7D2B;
				line-height: 26rpx;
				margin-right: 32rpx;
			}

			.text-grey-box {
				padding: 12rpx 28rpx;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				background: #F8F8F8;
				border-radius: 8rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				margin-right: 32rpx;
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
				padding: 28rpx 20rpx;
				margin-top: 20rpx;
				position: relative;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					border: 1rpx solid;
					margin-right: 16rpx;
				}

				.view-black {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 18rpx;
				}

				.view-little-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 16rpx;
				}

				.text-24-hour {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
				}


				.text-price-red {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
					margin-top: 12rpx;
				}

				.text-price-black {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-top: 12rpx;
				}

				.text-bzj {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
					margin-top: 12rpx;
				}

				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;
					margin-top: 12rpx;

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