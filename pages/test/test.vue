<template>
	<view class="container">
		<button @click="clickShare">分享</button>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app"
	import { uploadToCloud } from '@/utils/uploadHelper';

	const clickShare = async () => {
		uni.share({
			provider: "weixin",
			scene: "WXSceneSession",
			type: 0,
			href: "https://yipinhui.shop/",
			title: "2025年国家宝藏(统一气象)",
			summary: "国家宝藏15克金币NGC首日69级，实物如图，盒证全！",
			imageUrl: "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/08/05/b7f8a4cb-4ccf-4c36-adc2-4e54301903cc.png?imageSlim",
			success: function(res) {
				console.log("success:" + JSON.stringify(res));
			},
			fail: function(err) {
				console.log("fail:" + JSON.stringify(err));
			}
		});


		const aaa = {
			"code": 200,
			"msg": "操作成功",
			"data": {
				"recordOutList": [{
						"publishId": 1048,
						"recordOutItemList": [{
								"consignCategoryId": 4,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/catalog/goldCoin/2025%E5%9B%BD%E5%AE%B6%E5%AE%9D%E8%97%8F/%E9%93%B6%E5%B8%81%E5%A5%97%E5%B8%81%2815%E5%85%8B%E9%93%B6%2A3%29.png",
								"productName": "国家宝藏（统一气象）",
								"tagName": "封装版（证书带4、无4、无34）",
								"consecutiveType": 1,
								"unit": "套",
								"appraisalFee": 15.00,
								"technicalServiceFee": 30.00,
								"consignCount": 1
							},
							{
								"consignCategoryId": 5,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/catalog/goldCoin/2025%E5%9B%BD%E5%AE%B6%E5%AE%9D%E8%97%8F/%E9%93%B6%E5%B8%81%E5%A5%97%E5%B8%81%2815%E5%85%8B%E9%93%B6%2A3%29.png",
								"productName": "国家宝藏（统一气象）",
								"tagName": "封装版（证书无47）",
								"consecutiveType": 1,
								"unit": "套",
								"appraisalFee": 16.50,
								"technicalServiceFee": 33.00,
								"consignCount": 1
							}
						],
						"createTime": "2025-08-21 15:59:59",
						"orderStatus": 1,
						"consignStatus": 70,
						"whOrderCodes": "WH2508211559586102",
						"totalFee": 94.50,
						"pickupMethod": 1,
						"pickupTime": "2025-05-20 11:30~12:00",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},
					{
						"publishId": 991,
						"recordOutItemList": [{
								"consignCategoryId": 6,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/07/08/4699169a-cf32-4a25-a5ab-2c9a416adae7.jpg",
								"productName": "国家宝藏（统一气象）",
								"tagName": "封装版（证书无347及以上）",
								"consecutiveType": 1,
								"unit": "套",
								"appraisalFee": 17.50,
								"technicalServiceFee": 35.00,
								"consignCount": 1,
								"approveQualifiedCount": 1,
								"approveNoQualifiedCount": 0
							},
							{
								"consignCategoryId": 7,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/07/08/4699169a-cf32-4a25-a5ab-2c9a416adae7.jpg",
								"productName": "国家宝藏（统一气象）",
								"tagName": "非封装版（证书带4、无4、无34）",
								"consecutiveType": 1,
								"unit": "套",
								"appraisalFee": 12.50,
								"technicalServiceFee": 25.00,
								"consignCount": 1,
								"approveQualifiedCount": 1,
								"approveNoQualifiedCount": 0
							}
						],
						"createTime": "2025-08-07 10:18:33",
						"orderStatus": 1,
						"consignStatus": 71,
						"whOrderCodes": "WH2508071018321483",
						"totalFee": 90.00,
						"pickupMethod": 1,
						"trackingNumbers": "682067924860924862",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},
					{
						"publishId": 990,
						"recordOutItemList": [{
								"consignCategoryId": 4,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/07/08/4699169a-cf32-4a25-a5ab-2c9a416adae7.jpg",
								"productName": "国家宝藏（统一气象）",
								"tagName": "封装版（证书带4、无4、无34）",
								"consecutiveType": 1,
								"unit": "套",
								"appraisalFee": 15.00,
								"technicalServiceFee": 30.00,
								"consignCount": 1
							},
							{
								"consignCategoryId": 5,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2025/07/08/4699169a-cf32-4a25-a5ab-2c9a416adae7.jpg",
								"productName": "国家宝藏（统一气象）",
								"tagName": "封装版（证书无47）",
								"consecutiveType": 1,
								"unit": "套",
								"appraisalFee": 16.50,
								"technicalServiceFee": 33.00,
								"consignCount": 1
							}
						],
						"createTime": "2025-08-07 10:15:59",
						"orderStatus": 1,
						"consignStatus": 69,
						"whOrderCodes": "WH2508071015583510",
						"totalFee": 94.50,
						"pickupMethod": 1,
						"trackingNumbers": "88693486868640894",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},


					{
						"publishId": 764,
						"recordOutItemList": [{
								"consignCategoryId": 1,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货散对",
								"consecutiveType": 1,
								"unit": "对",
								"appraisalFee": 0.02,
								"technicalServiceFee": 0.02,
								"consignCount": 1,
								"approveQualifiedCount": 0,
								"approveNoQualifiedCount": 1
							},
							{
								"consignCategoryId": 2,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货标十对",
								"consecutiveType": 2,
								"unit": "对",
								"appraisalFee": 0.20,
								"technicalServiceFee": 0.20,
								"consignCount": 10,
								"approveQualifiedCount": 0,
								"approveNoQualifiedCount": 10
							}
						],
						"createTime": "2025-06-13 11:03:19",
						"orderStatus": 1,
						"consignStatus": 80,
						"whOrderCodes": "WH2506131103186389",
						"totalFee": 0.44,
						"pickupMethod": 2,
						"deadlineForMailing": "2025-05-25 24:00",
						"trackingNumbers": "798938693",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},
					{
						"publishId": 757,
						"recordOutItemList": [{
								"consignCategoryId": 1,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货散对",
								"consecutiveType": 1,
								"unit": "对",
								"appraisalFee": 0.04,
								"technicalServiceFee": 0.04,
								"consignCount": 2,
								"approveQualifiedCount": 2,
								"approveNoQualifiedCount": 0
							},
							{
								"consignCategoryId": 2,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货标十对",
								"consecutiveType": 2,
								"unit": "对",
								"appraisalFee": 2.00,
								"technicalServiceFee": 2.00,
								"consignCount": 100,
								"approveQualifiedCount": 100,
								"approveNoQualifiedCount": 0
							}
						],
						"createTime": "2025-06-12 16:11:42",
						"orderStatus": 1,
						"consignStatus": 81,
						"whOrderCodes": "WH2506121611418628",
						"totalFee": 4.08,
						"pickupMethod": 2,
						"trackingNumbers": "test",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},
					{
						"publishId": 754,
						"recordOutItemList": [{
								"consignCategoryId": 1,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货散对",
								"consecutiveType": 1,
								"unit": "对",
								"appraisalFee": 2.32,
								"technicalServiceFee": 2.32,
								"consignCount": 116,
								"approveQualifiedCount": 116,
								"approveNoQualifiedCount": 0
							},
							{
								"consignCategoryId": 2,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货标十对",
								"consecutiveType": 2,
								"unit": "对",
								"appraisalFee": 20.00,
								"technicalServiceFee": 20.00,
								"consignCount": 1000,
								"approveQualifiedCount": 1000,
								"approveNoQualifiedCount": 0
							}
						],
						"createTime": "2025-06-12 14:16:49",
						"orderStatus": 1,
						"consignStatus": 88,
						"whOrderCodes": "WH2506121416482016",
						"totalFee": 44.64,
						"pickupMethod": 2,
						"trackingNumbers": "SF0282831574164",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},
					{
						"publishId": 751,
						"recordOutItemList": [{
								"consignCategoryId": 1,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货散对",
								"consecutiveType": 1,
								"unit": "对",
								"appraisalFee": 0.02,
								"technicalServiceFee": 0.02,
								"consignCount": 1
							},
							{
								"consignCategoryId": 2,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货标十对",
								"consecutiveType": 2,
								"unit": "对",
								"appraisalFee": 0.40,
								"technicalServiceFee": 0.40,
								"consignCount": 20
							}
						],
						"createTime": "2025-06-11 15:05:23",
						"orderStatus": 1,
						"consignStatus": 89,
						"whOrderCodes": "WH2506111505236762",
						"totalFee": 0.84,
						"pickupMethod": 2,
						"trackingNumbers": "SF0282831574164",
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					},
					{
						"publishId": 750,
						"recordOutItemList": [{
								"consignCategoryId": 1,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货散对",
								"consecutiveType": 1,
								"unit": "对",
								"appraisalFee": 0.02,
								"technicalServiceFee": 0.02,
								"consignCount": 1
							},
							{
								"consignCategoryId": 2,
								"firstItemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/common/loongSnake.jpg",
								"productName": "龙/蛇全同号",
								"tagName": "通货标十对",
								"consecutiveType": 2,
								"unit": "对",
								"appraisalFee": 0.20,
								"technicalServiceFee": 0.20,
								"consignCount": 10
							}
						],
						"createTime": "2025-06-11 13:58:54",
						"orderStatus": 1,
						"consignStatus": 90,
						"whOrderCodes": "WH2506111358545882",
						"totalFee": 0.44,
						"pickupMethod": 2,
						"toAddress": "上海市黄浦区龙华东路818号海外滩金融A座1607室 汪雨（收）",
						"phone": "15900988808"
					}
				]
			},
			"success": true
		}



	}
</script>
<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;
		align-items: center;
		justify-content: center;
	}
</style>