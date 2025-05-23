<template>
	<view class="view-buy-sell">
		<view class="view-header">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				最新成交
			</view>
			<view class="center-style view-price-box">
				{{tagName}}/{{spec}}
			</view>
		</view>

		<z-paging class="view-paging" ref="pagingBuySell" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-box" v-for="(item,index) in dataList" @click="clickJumpDetail(item.publishId)">
				<view class="between-style">
					<view class="between-style">
						<text class="text-black">{{item.productName}}</text>
						<image class="image-dun" src="/static/images/information/bzj.png" mode="heightFix"></image>
						<image class="image-dun" src="/static/images/information/dbjy.png" mode="heightFix"></image>
					</view>
					<image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image>
				</view>
				<view class="between-style" style="margin-top: 24rpx;">
					<text class="text-red">¥{{item.f0}}</text>
					<text class="text-grey">{{item.quantity}}张</text>
				</view>
				<view class="view-shijian">{{item.t0}}</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getCjRecords } from '@/api/publish/publish.js';

	const pagingBuySell = ref(null);
	const dataList = ref([]);
	const spec = ref('');
	const productCategoryType = ref('');
	const tagName = ref('');
	const banknoteType = ref(0);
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
	const clickJumpDetail = (publishId) => {
		if (productCategoryType.value === 'grail_purchase') {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderType=16`
			})
		} else if (productCategoryType.value === 'grail_sell') {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${publishId}`
			})
		}
	}

	const queryList = (pageNo, pageSize) => {
		getCjRecords({
			type: banknoteType.value,
			consecutiveType: consecutiveType.value,
			spec: spec.value,
			tagName: tagName.value
		}).then(res => {
			console.log("res: " + JSON.stringify(res));
			// res.data = [{
			// 		"orderId": 10001,
			// 		"publishId": 20001,
			// 		"orderCode": "ORD20240601001",
			// 		"productName": "2024龙年纪念钞",
			// 		"quantity": 2,
			// 		"f0": 98.5,
			// 		"t0": "2024-06-01 10:15:23"
			// 	},
			// 	{
			// 		"orderId": 10002,
			// 		"publishId": 20002,
			// 		"orderCode": "ORD20240601002",
			// 		"productName": "2025蛇年纪念钞",
			// 		"quantity": 1,
			// 		"f0": 105.0,
			// 		"t0": "2024-06-01 11:20:45"
			// 	},
			// 	{
			// 		"orderId": 10003,
			// 		"publishId": 20003,
			// 		"orderCode": "ORD20240601003",
			// 		"productName": "龙凤呈祥纪念币",
			// 		"quantity": 5,
			// 		"f0": 88.0,
			// 		"t0": "2024-06-01 12:30:10"
			// 	},
			// 	{
			// 		"orderId": 10004,
			// 		"publishId": 20004,
			// 		"orderCode": "ORD20240601004",
			// 		"productName": "生肖鼠纪念钞",
			// 		"quantity": 3,
			// 		"f0": 92.5,
			// 		"t0": "2024-06-01 13:45:00"
			// 	},
			// 	{
			// 		"orderId": 10005,
			// 		"publishId": 20005,
			// 		"orderCode": "ORD20240601005",
			// 		"productName": "奥运纪念钞",
			// 		"quantity": 1,
			// 		"f0": 120.0,
			// 		"t0": "2024-06-01 14:10:35"
			// 	},
			// 	{
			// 		"orderId": 10006,
			// 		"publishId": 20006,
			// 		"orderCode": "ORD20240601006",
			// 		"productName": "建国70周年纪念币",
			// 		"quantity": 4,
			// 		"f0": 76.8,
			// 		"t0": "2024-06-01 15:22:18"
			// 	},
			// 	{
			// 		"orderId": 10007,
			// 		"publishId": 20007,
			// 		"orderCode": "ORD20240601007",
			// 		"productName": "航天纪念钞",
			// 		"quantity": 2,
			// 		"f0": 110.0,
			// 		"t0": "2024-06-01 16:05:50"
			// 	},
			// 	{
			// 		"orderId": 10008,
			// 		"publishId": 20008,
			// 		"orderCode": "ORD20240601008",
			// 		"productName": "熊猫金币",
			// 		"quantity": 1,
			// 		"f0": 150.0,
			// 		"t0": "2024-06-01 17:30:00"
			// 	},
			// 	{
			// 		"orderId": 10009,
			// 		"publishId": 20009,
			// 		"orderCode": "ORD20240601009",
			// 		"productName": "生肖牛纪念钞",
			// 		"quantity": 3,
			// 		"f0": 99.9,
			// 		"t0": "2024-06-01 18:12:34"
			// 	},
			// 	{
			// 		"orderId": 10010,
			// 		"publishId": 20010,
			// 		"orderCode": "ORD20240601010",
			// 		"productName": "建党百年纪念币",
			// 		"quantity": 2,
			// 		"f0": 85.0,
			// 		"t0": "2024-06-01 19:00:00"
			// 	}
			// ];
			
			
			pagingBuySell.value.completeByNoMore(res.data, true);
		}).catch(res => {
			pagingBuySell.value.complete(false);
		});

	}
	onLoad((options) => {
		spec.value = options.spec || '';
		banknoteType.value = options.banknoteType || '';
		consecutiveType.value = Number(options.consecutiveType || '');
		tagName.value = options.tagName || '';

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
			}
		}
	}
</style>