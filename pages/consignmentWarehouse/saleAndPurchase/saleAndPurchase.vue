<template>
	<view class="view-second-trend">
		<view class="view-first-header ">
			<view class="view-title">{{productName}}</view>
			<view class="text-ysp" style="margin-top: 10rpx;">{{tagName}}</view>
			<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
		</view>
		<view class="view-body">
			<view class="view-nian-tou">
				<view class="between-style view-cs-qg">
					<view>求购</view>
					<view>出售</view>
				</view>
				<view class="center-style view-cs-qg-rate">
					<view style="color: #FF5500;">{{purchasePct}}</view>
					<view class="center-style" style="flex: 1; margin: 0 4rpx;">
						<view class="line-red" :style="{width: purchasePct}"></view>
						<view class="line-blue" :style="{width: sellPct}"></view>
					</view>
					<view style="color: #00B0F9;">{{sellPct}}</view>
				</view>
			</view>
			<view v-for="(item,index) in dataList">
				<view class="view-little-box center-style">
					<view class="view-red between-style" :style="{background: index===0?'#FFEFF0':'#FFF9F9', borderRadius: index === 0 ? '12rpx 0 0 0' : '0'}" @click="clickJumpBuySell(index,item.purchase,'grailConsignPurchase')">
						<view class="center-style" v-if="item.purchase">
							<text class="text-red">{{item.purchase?.price}}</text>
							<text class="text-grey">/{{item.purchase?.countUnit}}</text>
						</view>
						<text class="text-black">{{item.purchase?.count}}{{item.purchase?.countUnit}}</text>
					</view>
					<view class="view-blue between-style" :style="{background: index===0?'#E8F2F9':'#F6F8FC', borderRadius: index === 0 ? '0 12rpx 0 0' : '0'}" @click="clickJumpBuySell(index,item.sell,'grailConsignSale')">
						<view class=" center-style" v-if="item.sell">
							<text class="text-blue">{{item.sell?.price}}</text>
							<text class="text-grey">/{{item.sell?.countUnit}}</text>
						</view>
						<text class="text-black">{{item.sell?.count}}{{item.sell?.countUnit}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, onMounted } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { getConsignClosedDayDetail, getConsignCjRecords, queryUserFloatStock, consignContent } from '@/api/publish/publish.js';

	const productName = ref('');
	const tagName = ref('');
	const dataList = ref([]);
	const purchasePct = ref(null);
	const sellPct = ref(null);
	const consignCategoryId = ref('');
	const consecutiveType = ref('');

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}

	const clickJumpBuySell = (index, objVo, productCategoryType) => {
		if (index > 0) {
			return
		}
		if (objVo == null) return;
		let grailPublishStatisticDTO = encodeURIComponent(JSON.stringify(objVo))
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/buySells/buySells?consecutiveType=${consecutiveType.value}&grailPublishStatisticDTO=${grailPublishStatisticDTO}&tagNameVo=${tagName.value}&productCategoryType=${productCategoryType}&consignCategoryId=${consignCategoryId.value}`
		})
	}

	const queryList = () => {
		getConsignClosedDayDetail({
			consignCategoryId: consignCategoryId.value
		}).then(res => {
			if (res.code == 200) {
				let obj = res.data;
				tagName.value = obj.tagName || '';
				productName.value = obj.productName || '';
				purchasePct.value = obj.purchasePct;
				sellPct.value = obj.sellPct;
				consecutiveType.value = Number(obj.consecutiveType || '');
				const maxLength = Math.max(obj.purchaseList.length, obj.sellList.length);
				const mergedList = [];
				for (let i = 0; i < maxLength; i++) {
					const item = {
						index: i,
						purchase: obj.purchaseList[i] || null,
						sell: obj.sellList[i] || null,
						hasBoth: Boolean(obj.purchaseList[i] && obj.sellList[i])
					};
					mergedList.push(item);
				}
				dataList.value = mergedList;
			}
		}).catch(res => {});
	}


	onLoad((options) => {
		consignCategoryId.value = options.consignCategoryId || '';
		queryList();
	});
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.between-column-style {
		display: flex;
		flex-direction: column;
		align-items: space-between;
		justify-content: center;
	}

	.view-second-trend {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;

		.view-first-header {
			width: 100vw;
			display: flex;
			flex-direction: column;
			padding: 108rpx 28rpx 20rpx 76rpx;
			position: relative;

			image {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.view-title {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.text-ysp {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}
		}

		.view-body {
			width: 100vw;
			flex: 1;
			overflow-y: auto;
			position: relative;
			padding-bottom: 38rpx;

			.view-nian-tou {
				background: #FFFFFF;
				display: flex;
				flex-direction: column;
			}

			.view-cs-qg {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin: 48rpx 28rpx 0;
			}

			.view-cs-qg-rate {
				font-weight: 600;
				font-size: 24rpx;
				line-height: 24rpx;
				margin: 24rpx 28rpx 20rpx;

				.line-blue {
					height: 8rpx;
					background: #00B0F9;
					border-radius: 2rpx;
				}

				.line-red {
					height: 8rpx;
					background: #FF5500;
					border-radius: 2rpx;
					margin-left: 4rpx;
				}
			}

			.view-little-box {
				height: 70rpx;
				margin: 0 28rpx;
				overflow: hidden;

				.view-blue {
					width: 50%;
					height: 100%;

					padding: 0 16rpx;
				}

				.view-red {
					width: 50%;
					height: 100%;
					background: #FFEFF0;
					padding: 0 16rpx;

				}

				.text-red {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}

				.text-blue {
					font-weight: 600;
					font-size: 28rpx;
					color: #00B0F9;
					line-height: 28rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-black {
					font-weight: 500;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}
			}

			.view-black-title {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-left: 28rpx;
				margin-top: 28rpx;
			}

			.text-td {
				width: 90rpx;
				height: 40rpx;
				margin-left: 28rpx;
				margin-top: 24rpx;
				background: #FFFFFF;
				border-radius: 8rpx;
				border: 2rpx solid #FFC400;
				font-weight: 600;
				font-size: 24rpx;
				color: #FFC400;
				line-height: 24rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-jx {
				margin: 16rpx 28rpx 0;
				padding: 20rpx;
				background: linear-gradient(90deg, rgba(255, 248, 221, 0.39) 0%, rgba(255, 196, 0, 0.17) 48%, rgba(255, 247, 219, 0.26) 100%);
				border-radius: 12rpx;
				font-weight: 300;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 40rpx;
			}

			.view-td {
				margin: 12rpx 28rpx 0;
				font-weight: 300;
				font-size: 26rpx;
				color: #656565;
				line-height: 40rpx;
				white-space: pre-wrap;
			}
		}



	}
</style>