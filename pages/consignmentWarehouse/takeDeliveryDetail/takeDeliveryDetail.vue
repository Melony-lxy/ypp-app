<template>
	<view class="page-take">
		<image @click="backClick" class="image-back" src="/static/images/head/product_back.png"></image>
		<image class="image-product-tou" :src="dataObj?.firstItemImageUrl" mode="aspectFit"></image>
		<view class="view-guige">
			<view class="between-style">
				<view class="text-name">{{dataObj?.productName}}</view>
				<image class="image-left-tou" src="/static/images/consignmentWarehouse/nei-dai-fahuo.png" mode="heightFix"></image>
			</view>
			<view class="text-grey">提货数量: {{dataObj?.count}}对</view>
			<view class="text-shijian">{{dataObj?.createTime}}</view>
		</view>
		<view class="view-xq">
			<view class="text-bqxq">标签详情</view>
			<view>
				<view class="text-thsd">{{dataObj?.tagName}}</view>
			</view>
		</view>
		<view class="view-foot">
			<!-- <view class="view-brown">
				<text>预约提货时间</text>
				<text>2025-05-20 11:30~12:00</text>
			</view> -->
			<!-- <view class="view-brown">
				2025-05-25:24:00前发货，邮费需到付自理哦～
			</view> -->
			<!-- <view class="text-black">已到预约时间，提货后请点击完成按钮完成本次提货</view>
			<view class="text-grey">预约提货时间:2025-05-20 11:30~12:00</view>
			<label class="label-wcth">完成提货</label> -->
			<view class="view-yqs">
				<image style="width: 36rpx; height: 36rpx; margin-right: 8rpx;" src="/static/images/pay/dui_select.png"></image>
				已签收
			</view>
			<view class="view-brown" style="margin-top: 12rpx;">
				签收7日后未操作完成提货，系统将自动完成提货
			</view>
			<view class="text-grey">预约提货时间:2025-05-20 11:30~12:00</view>
			<view class="text-grey">预约提货时间:2025-05-20 11:30~12:00</view>
			<view class="view-button">
				<label class="label-qx center-style">取消</label>
				<label class="label-qfh center-style">去发货</label>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { outDetail } from '@/api/publish/publish.js';
	const pagingRecord = ref(null);
	const dataObj = ref(null);
	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}
	onLoad((options) => {
		let outList = [{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 1,
				"consignStatus": 60
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 2,
				"consignStatus": 61
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 1,
				"consignStatus": 62
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 2,
				"consignStatus": 63
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 1,
				"consignStatus": 65
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 2,
				"consignStatus": 66
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 1,
				"consignStatus": 67
			},
			{
				"publishId": "80",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=3794281124861143",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "标十对(非尾41)",
				"count": 40,
				"createTime": "2016-06-09 18:23:00",
				"pickupTime": "1988-01-22 16:22:22",
				"pickupDate": "2014-03-27 15:12:27",
				"pickupSpan": "https://loremflickr.com/400/400?lock=973228453939606",
				"pickupMethod": 2,
				"consignStatus": 61
			}
		];
		let publishId = options.publishId;
		outDetail({ publishId }).then(res => {
			dataObj.value = res.data;
			console.log("res: " + JSON.stringify(res));
		})
	})
</script>

<style scoped lang="scss">
	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.page-take {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;
		overflow-y: auto;

		.image-back {
			width: 56rpx;
			height: 56rpx;
			position: fixed;
			left: 28rpx;
			top: 108rpx;
			z-index: 10;
		}

		.image-product-tou {
			width: 100vw;
			height: 762rpx;
			background: #FFF8DE;
			// border: 1rpx solid;
			flex-grow: 0;
			flex-shrink: 0;
		}

		.view-guige {
			display: flex;
			flex-direction: column;
			background: #FFFFFF;
			padding: 34rpx 28rpx 24rpx;
			position: relative;
			flex-grow: 0;
			flex-shrink: 0;

			.image-zhang {
				height: 120rpx;
				position: absolute;
				right: 36rpx;
				top: 78rpx;
			}

			.image-left-tou {
				height: 48rpx;
				margin-top: 16rpx;
			}

			.text-name {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.text-shijian {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-top: 24rpx;
			}

			.text-grey {
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-top: 24rpx;
			}

			.text-yellow {
				font-weight: 400;
				font-size: 24rpx;
				color: #BF7D2B;
				line-height: 24rpx;
				margin-top: 18rpx;
			}

			.text-dh {
				display: flex;
				align-items: center;
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 16rpx;
			}
		}

		.view-xq {
			display: flex;
			flex-direction: column;
			flex-wrap: wrap;
			background: #FFFFFF;
			margin-top: 20rpx;
			padding: 24rpx 28rpx 0;
			height: 162rpx;
			flex-grow: 0;
			flex-shrink: 0;

			.text-bqxq {
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
			}

			.text-thsd {
				padding: 14rpx 28rpx;
				background: #FFF0DC;
				border-radius: 12rpx;
				display: inline-flex;
				align-items: center;
				justify-content: center;
				margin-top: 24rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #BF7D2B;
				line-height: 28rpx;
			}
		}

		.view-foot {
			background: #FFFFFF;
			margin-top: 20rpx;
			height: 456rpx;
			padding: 20rpx 28rpx 0;
			flex-grow: 0;
			flex-shrink: 0;

			.view-brown {
				background: #FFF0DC;
				border-radius: 12rpx;
				padding: 20rpx 0;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				font-weight: 500;
				font-size: 28rpx;
				color: #BF7D2B;
				line-height: 38rpx;
			}

			.text-black {
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.text-grey {
				font-weight: 500;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 20rpx;
			}

			.label-wcth {
				width: 694rpx;
				height: 104rpx;
				background: #FFC400;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 188rpx;
			}

			.view-yqs {
				display: flex;
				align-items: center;
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.view-button {
				background: #FFFFFF;
				bottom: 0;
				display: flex;
				column-gap: 24rpx;
				margin-top: 74rpx;

				.label-qx {
					width: 328rpx;
					height: 104rpx;
					border-radius: 52rpx;
					border: 2rpx solid #D8D8D8;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.label-qfh {
					width: 328rpx;
					height: 104rpx;
					background: #FFC400;
					border-radius: 52rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
				}
			}
		}
	}
</style>