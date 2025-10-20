<template>
	<view class="page-ls8t">
		<view class="view-head">
			<view style="display: flex; align-items: center; justify-content: space-between;">
				<view style="display: flex; align-items: center;">
					<image @click="backClick" style="width: 48rpx; height: 48rpx; margin-left: 16rpx;" src="/static/images/head/back_image.png"></image>
					<view class="view-name">{{productName}}</view>
				</view>
				<!-- <view @click="clickTakeDelivery" style="display: flex; align-items: center; margin-right: 28rpx;">
					<image style="width: 34rpx; height: 34rpx; margin-right: 6rpx;" src="/static/images/consignmentWarehouse/tihuo.png"></image>
					<view class="view-tihuo">提货</view>
				</view> -->
			</view>
			<view style="display: flex; align-items: center; margin-top: 16rpx;">
				<image style="width: 30rpx; height: 20rpx; margin-left: 80rpx; margin-right: 2rpx;" src="/static/images/consignmentWarehouse/red-flag.png"></image>
				<view class="view-rmb">人民币CNY</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingTag" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<view class="view-tag-box" v-for="(item,index) in dataList">
				<view style="display: flex;align-items: center;">
					<text class="text-thsd">{{item.tagName}}</text>
					<image style="width: 18rpx; height: 24rpx; margin: 0 2rpx  0 12rpx;" :src="`/static/images/consignmentWarehouse/${item.f5>=0?'up':'down'}.png`"></image>
					<text :class="item.f5>=0?'text-red':'text-green'">{{item.f0}}({{item.f5>=0?'+':''}}{{item.f5}}%)</text>
				</view>
				<view style="display: flex; justify-content: space-between; margin-top: 28rpx;">
					<view style="display: flex; flex-direction: column;">
						<text class="text-grey">持仓｜市值</text>
						<text class="text-big-black" style="margin-top: 20rpx;">
							{{item.stock}}{{item.unit}}(冻结:{{item.freezeStock}})
						</text>
						<text class="text-little-black" style="margin-top: 16rpx;">{{item.totalAmount}}</text>
					</view>
					<view style="display: flex; flex-direction: column;">
						<text class="text-grey">当前价｜成本</text>
						<text class="text-big-black" style="margin-top: 20rpx;">{{item.currentPrice}}</text>
						<text class="text-little-grey" style="margin-top: 16rpx;">{{item.costPrice}}</text>
					</view>
					<view style="display: flex; flex-direction: column;">
						<text class="text-grey">未实现盈亏</text>
						<text :class="item.profitAndLossAmount>=0?'text-red':'text-green'" style="margin-top: 20rpx;">{{item.profitAndLossAmount>=0?'+':''}}{{item.profitAndLossAmount}}</text>
						<text :class="item.profitAndLossRate>=0?'text-little-red':'text-little-green'" style="margin-top: 20rpx;">{{item.profitAndLossRate>=0?'+':''}}{{item.profitAndLossRate}}%</text>
					</view>
				</view>
				<view class="view-label-zu" v-if="item.showHome">
					<label class="label-fbcs" @click="openSell(item)">卖出</label>
					<label class="label-th" @click="openPurchase(item)">买入</label>
				</view>
			</view>
		</z-paging>
		<publishPurchase v-if="ifPurchase" @close="clickPublishPurchaseClose" :productCategoryId="productCategoryId" :consignCategoryId="consignCategoryId" :tagName="tagName" :consecutiveType="consecutiveType" :unit="unit" />
		<publishSell v-if="ifSell" @close="clickPublishSellClose" :inventoryCount="inventoryCount" :productCategoryId="productCategoryId" :consignCategoryId="consignCategoryId" :tagName="tagName" :consecutiveType="consecutiveType" :unit="unit" />
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import { consignDetail } from '@/api/publish/publish.js';
	import publishSell from '@/components/publish/publishSell.vue';
	import publishPurchase from '@/components/publish/publishPurchase.vue';


	const pagingTag = ref(null);
	const dataList = ref([]);

	const ifPurchase = ref(false);
	const ifSell = ref(false);
	const inventoryCount = ref(0);
	const consecutiveType = ref(1);
	const productCategoryId = ref('');
	const consignCategoryId = ref('');
	const unit = ref('');
	const tagName = ref('');
	const productName = ref('');


	const openPurchase = (item) => {
		uni.navigateTo({
			url: `/pages/publish/consignment/purchaseConfirm?consignCategoryId=${item.consignCategoryId}&productName=${item.productName}&tagNameVo=${item.tagName}&consecutiveType=${item.consecutiveType}&productCategoryId=${item.productCategoryId}&unit=${item.unit}&closeDesc=${item.f2}&imageUrl=${item.imageUrl}&volumeLastest=${item.f0}`
		})
	}
	const openSell = (item) => {
		uni.navigateTo({
			url: `/pages/publish/consignment/saleConfirm?consignCategoryId=${item.consignCategoryId}&productName=${item.productName}&tagNameVo=${item.tagName}&consecutiveType=${item.consecutiveType}&productCategoryId=${item.productCategoryId}&unit=${item.unit}&closeDesc=${item.f2}&imageUrl=${item.imageUrl}&volumeLastest=${item.f0}`
		})
	}

	const clickPublishSellClose = () => {
		ifSell.value = false;
	}
	const clickPublishPurchaseClose = () => {
		ifPurchase.value = false;
	}



	const queryList = (pageNo, pageSize) => {
		consignDetail({ productName: productName.value }).then(res => {
			// console.log("res: " + JSON.stringify(res));
			pagingTag.value.completeByNoMore(res.data.consignStockDetailDTOList, true);
		}).catch(res => {
			pagingTag.value.complete(false);
		});
	}
	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	const clickTakeDelivery = () => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/takeDelivery/takeDelivery?productName=${productName.value}`
		})
	}

	onLoad((options) => {
		productName.value = options.productName;
	})
</script>

<style scoped lang="scss">
	.page-ls8t {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;
		overflow-y: hidden;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;
			padding-top: 118rpx;

			.view-name {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 16rpx;
			}

			.view-tihuo {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.view-rmb {
				font-weight: 500;
				font-size: 22rpx;
				color: #ABABAB;
				line-height: 22rpx;
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
		}

		.view-tag-box {
			background: #FFFFFF;
			box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
			border-radius: 12rpx;
			margin: 20rpx 28rpx 0;
			padding: 30rpx 20rpx;
			display: flex;
			flex-direction: column;
			position: relative;

			.text-thsd {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.text-grey {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}

			.text-little-grey {
				font-weight: 500;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}

			.text-big-black {
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.text-little-black {
				font-weight: 500;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
			}

			.text-green {
				font-weight: 500;
				font-size: 28rpx;
				color: #29C96E;
				line-height: 28rpx;
			}

			.text-little-green {
				font-weight: 500;
				font-size: 24rpx;
				color: #29C96E;
				line-height: 24rpx;
			}

			.text-red {
				font-weight: 500;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
			}

			.text-little-red {
				font-weight: 500;
				font-size: 24rpx;
				color: #FF5500;
				line-height: 24rpx;
			}




			.view-label-zu {
				display: flex;
				flex-direction: row-reverse;
				margin-top: 28rpx;
				padding-top: 24rpx;
				border-top: 2rpx solid #F3F3F3;
				column-gap: 24rpx;


				.label-th {
					// width: 112rpx;
					width: 168rpx;
					height: 56rpx;
					border-radius: 28rpx;
					border: 2rpx solid #D8D8D8;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					// margin-right: 20rpx;
				}

				.label-fbcs {
					width: 168rpx;
					height: 56rpx;
					background: #FFC400;
					border-radius: 28rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

		}
	}
</style>