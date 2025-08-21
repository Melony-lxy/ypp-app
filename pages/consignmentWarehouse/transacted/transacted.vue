<template>
	<view class="view-buy-sell">
		<view class="view-header">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				最新成交
			</view>
			<view class="center-style view-price-box">
				{{tagName}}
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingBuySell" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-box" v-for="(item,index) in dataList">
				<view class="between-style">
					<view class="between-style">
						<text class="text-black">{{item.productName}}</text>
						<image class="image-dun" src="/static/images/information/bzj.png" mode="heightFix"></image>
						<image class="image-dun" src="/static/images/information/dbjy.png" mode="heightFix"></image>
						<text v-if="item.productCategoryType=='grailConsignPurchase'" class="purchase-icon">求</text>
						<text v-if="item.productCategoryType=='grailConsignSale'" class="sales-icon">售</text>
					</view>
					<!-- <image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image> -->
				</view>
				<view class="between-style" style="margin-top: 24rpx;">
					<text class="text-red">¥{{item.f0}}</text>
					<text class="text-grey">{{item.quantity}}{{item.unit}}</text>
				</view>
				<view class="between-style" style="margin-top: 16rpx;">
					<!-- <view class="center-style">
						<image :src="item?.avatar||'/static/images/profile.png'" class="image-avater"></image>
						<text class="text-grey">{{item?.userName||'匿名用户'}}</text>
					</view> -->
					<view class="view-shijian">{{item.t0}}</view>
				</view>
				
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getConsignCjRecords } from '@/api/publish/publish.js';

	const pagingBuySell = ref(null);
	const dataList = ref([]);
	const productCategoryType = ref('');
	const consignCategoryId = ref('');
	const tagName = ref('');
	const consecutiveType = ref(1);
	const grailPublishStatisticDTO = ref({});

	const price = ref('');
	const count = ref('');
	const countUnit = ref('');

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}
	const clickJumpDetail = (item) => {
		if (item.productCategoryType == 'grailConsignSale') {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${item.publishId}&orderCode=${item.orderCode}&orderType=9`
			})
		} else if (item.productCategoryType == 'grailConsignPurchase') {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${item.publishId}&orderCode=${item.orderCode}&orderType=18`
			})
		}
	}

	const queryList = (pageNo, pageSize) => {
		getConsignCjRecords({
			consignCategoryId: consignCategoryId.value,
			limit: 1000
		}).then(res => {
			pagingBuySell.value.completeByNoMore(res.data, true);
		}).catch(res => {
			pagingBuySell.value.complete(false);
		});

	}
	onLoad((options) => {
		consecutiveType.value = Number(options.consecutiveType || '');
		tagName.value = options.tagNameVo || '';
		consignCategoryId.value = options.consignCategoryId || '';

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

	.view-buy-sell {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;

		.view-header {
			width: 100vw;
			height: 254rpx;
			background: #FFFFFF;

			.view-title {
				height: 50rpx;
				margin-top: 118rpx;
				// border: 1rpx solid;

				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;

				image {
					width: 48rpx;
					height: 48rpx;
					margin: 0 16rpx;
				}
			}

			.view-price-box {
				height: 30rpx;
				margin-top: 42rpx;
				padding-left: 28rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-box {
				height: 198rpx;
				margin-top: 20rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 30rpx 20rpx;

				.text-black {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-red {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
				}
				
				.purchase-icon,
				.sales-icon {
					background: #43a3f3;
					color: #fff;
					font-size: 20rpx;
					display: inline-block;
					width: 42rpx;
					height: 30rpx;
					line-height: 30rpx;
					border-radius: 6rpx;
					text-align: center;
					vertical-align: middle;
					margin-left: 12rpx;
				}
				
				.sales-icon {
					background: #FF5500;
				}

				.image-extend {
					width: 12rpx;
					height: 20rpx;
				}

				.image-dun {
					width: 30rpx;
					height: 30rpx;
					margin: 0 0 0 12rpx;
				}

				.view-spxq {
					margin: 24rpx 0;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}

				.view-shijian {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					margin-top: 16rpx;
				}
				
				.image-avater{
					width: 36rpx;
					height: 36rpx;
					margin-right: 4rpx;
					border-radius: 100%;
				}
			}
		}
	}
</style>