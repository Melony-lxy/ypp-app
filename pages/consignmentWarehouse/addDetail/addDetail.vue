<template>
	<view class="page-add">
		<image @click="backClick" class="image-back" src="/static/images/head/product_back.png"></image>
		<image class="image-product-tou" :src="dataObj?.firstItemImageUrl" mode="aspectFit"></image>
		<view class="view-guige">
			<view class="between-style">
				<view class="text-name">{{dataObj?.productName}}</view>
				<view class="text-shijian">{{dataObj?.createTime}}</view>
			</view>
			<view class="text-grey">总数量: {{dataObj?.count}}</view>
			<image v-if="[50,51,52,53].includes(consignStatus)" class="image-left-tou" src="/static/images/consignmentWarehouse/nei-dai-fahuo.png" mode="heightFix"></image>
			<view class="text-grey">实际入库数量: {{dataObj?.passCount}}对</view>
			<view class="text-grey">退货商品数量: {{dataObj?.noPassCount}}对</view>
			<view class="text-yellow">*平台将在72小时内完成藏品的验货与入库</view>
			<view class=" text-dh">
				<image src="/static/images/consignmentWarehouse/phone.png" style="width: 24rpx; height: 24rpx; margin-right: 10rpx;"></image>
				公司电话:18320098989
			</view>
			<image v-if="[53,55,59].includes(consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-ruku.png" mode="heightFix"></image>
		</view>
		<view class="view-xq">
			<view class="text-bqxq">标签详情</view>
			<view>
				<view class="text-thsd">{{dataObj?.tagName}}</view>
			</view>
		</view>
		<view class="view-button">
			<label class="label-qx center-style">取消</label>
			<label class="label-qfh center-style">去发货</label>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { inDetail } from '@/api/publish/publish.js';
	const dataObj = ref(null);
	const consignStatus = ref(0);
	const imageMap = ref({
		50: '/static/images/consignmentWarehouse/wai-dai-fahuo.png',
		51: '/static/images/consignmentWarehouse/wai-fahuo-zhong.png',
		52: '/static/images/consignmentWarehouse/wai-dai-fahuo.png',
		53: '/static/images/consignmentWarehouse/wai-shenhe-jieshu.png',
	});
	const imageZhangMap = ref({
		55: '/static/images/consignmentWarehouse/yi-ruku.png',
		59: '/static/images/consignmentWarehouse/yi-quxiao.png',
	});
	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}
	onLoad((options) => {
		let aaaList = [{
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 50,
				"prompt": "nisi et"
			},
			{
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 51,
				"prompt": "nisi et"
			},
			{
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 52,
				"prompt": "nisi et"
			},
			{
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 53,
				"prompt": "nisi et"
			},
			{
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 55,
				"prompt": "nisi et"
			},
			{
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 59,
				"prompt": "nisi et"
			}
		]
		let publishId = options.publishId;
		inDetail({ publishId }).then(res => {
			res.data = {
				"publishId": "48",
				"firstItemImageUrl": "https://loremflickr.com/400/400?lock=5161574194497607",
				"productName": "龙/蛇贺岁纪念钞(8同号)",
				"tagName": "通货散对",
				"count": 87,
				"passCount": 87,
				"noPassCount": 82,
				"createTime": "2018-08-28 15:43:28",
				"consignStatus": 50,
				"prompt": "nisi et"
			};
			dataObj.value = res.data;
			consignStatus.value = res.data.consignStatus;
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

	.page-add {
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
		}

		.view-guige {
			display: flex;
			flex-direction: column;
			background: #FFFFFF;
			padding: 34rpx 28rpx 24rpx;
			position: relative;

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
			flex: 1;
			display: flex;
			flex-direction: column;
			flex-wrap: wrap;
			background: #FFFFFF;
			margin-top: 20rpx;
			padding: 24rpx 28rpx 0;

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

		.view-button {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			position: fixed;
			bottom: 0;
			display: flex;
			flex-direction: row-reverse;
			column-gap: 24rpx;
			padding: 34rpx 28rpx 0;

			.label-qx {
				width: 172rpx;
				height: 76rpx;
				border-radius: 46rpx;
				border: 2rpx solid #D8D8D8;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.label-qfh {
				width: 172rpx;
				height: 76rpx;
				background: #FFC400;
				border-radius: 38rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
			}
		}
	}
</style>