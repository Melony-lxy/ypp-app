<template>
	<view class="page-add">

		<view class="view-body">
			<image @click="backClick" class="image-back" src="/static/images/head/product_back.png"></image>
			<image class="image-product-tou" :src="dataObj?.firstItemImageUrl" mode="aspectFit"></image>
			<view class="view-guige">
				<view class="between-style">
					<view class="text-name">{{dataObj?.productName}}</view>
					<image v-if="[50,51,52,53].includes(consignStatus)" class="image-left-tou" src="/static/images/consignmentWarehouse/nei-dai-fahuo.png" mode="heightFix"></image>
				</view>
				<view class="text-shijian">创建时间：{{dataObj?.createTime}}</view>
				<view class="text-shijian">发货时间：{{dataObj?.createTime}}</view>
				<view class="text-yellow">*平台将在72小时内完成藏品的验货与入库</view>
				<view class=" text-dh">
					<image src="/static/images/consignmentWarehouse/phone.png" style="width: 24rpx; height: 24rpx; margin-right: 10rpx;"></image>
					公司电话:18320098989
				</view>
				<image v-if="[53,55,59].includes(consignStatus)" class="image-zhang" src="/static/images/consignmentWarehouse/yi-ruku.png" mode="heightFix"></image>
				<view class="view-sh-tm">
					<image class="image-jdtp" src="/static/images/consignmentWarehouse/detail-tou.png"></image>
					审核结束，鉴定结果如下：
				</view>
				<view class="view-th">
					<view class="text-brown">您好，根据鉴定通货散对标签有两对不符合标准，无法寄售入库，现已退回。</view>
					<view class="text-grey-hen" style="margin-top: 8rpx;">退回费用明细</view>
					<view class="view-tab-box">
						<view class="view-tab-ge">
							<view class="text-grey">标签</view>
							<view class="text-black" style="margin:30rpx 0;">通货散对</view>
						</view>
						<view class="view-tab-ge">
							<view class="text-grey">数量(对)</view>
							<view class="text-black" style="margin:30rpx 0;">2</view>
						</view>
						<view class="view-tab-ge">
							<view class="text-grey">鉴定费用</view>
							<view class="text-black" style="margin:30rpx 0;">¥20</view>
						</view>
						<view class="view-tab-ge">
							<view class="text-grey">技术服务费</view>
							<view class="text-black" style="margin:30rpx 0;">¥20</view>
						</view>
						<view class="view-tab-ge">
							<view class="text-grey">入库数量(对)</view>
							<view class="text-black" style="margin:30rpx 0;">2</view>
						</view>
						<view class="view-tab-ge">
							<view class="text-grey">退货数量(对)</view>
							<view class="text-black" style="margin:30rpx 0;">2</view>
						</view>
					</view>
					<view class="center-style" style="justify-content: flex-end;">
						<view class="text-grey">合计</view>
						<view class="text-black">¥20</view>
					</view>
					<view class="text-brown">*合计费用¥10已原路返回至您的账户。</view>
				</view>

				<view class="text-grey-hen" style="margin-top: 24rpx;">入库费用明细</view>
				<view class="view-tab-box" style="background: #F8F8F8; margin-top: 16rpx;">
					<view class="view-tab-ge">
						<view class="text-grey">标签</view>
						<view class="text-black" style="margin:30rpx 0;">通货散对</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">数量(对)</view>
						<view class="text-black" style="margin:30rpx 0;">2</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">鉴定费用</view>
						<view class="text-black" style="margin:30rpx 0;">¥20</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">技术服务费</view>
						<view class="text-black" style="margin:30rpx 0;">¥20</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">入库数量(对)</view>
						<view class="text-black" style="margin:30rpx 0;">2</view>
					</view>
					<view class="view-tab-ge">
						<view class="text-grey">退货数量(对)</view>
						<view class="text-black" style="margin:30rpx 0;">2</view>
					</view>
				</view>
				<view class="center-style" style="justify-content: flex-end; background: #F8F8F8; padding: 0 20rpx 24rpx  0;">
					<view class="text-grey">合计</view>
					<view class="text-black">¥20</view>
				</view>

				<view class="text-grey-hen" style="margin-top: 24rpx;">退货物流</view>
				<view class="view-grey-box">
					<view class="between-style">
						<view>退回时间:</view>
						<view class="text-black">2025-05-22 12:20:20</view>
					</view>
					<view class="between-style" style="margin-top: 34rpx;">
						<view>快递单号：</view>
						<view class="center-style">
							<view>8123456783828474858&nbsp;|&nbsp;</view>
							<view class="text-black">复制</view>
						</view>
					</view>
				</view>
				<view class="text-grey-hen" style="margin-top: 24rpx;">入库单据</view>
				<view class="center-style" style="overflow-x: auto; margin-top: 20rpx;">
					<image style="width: 120rpx; height: 120rpx; border: 1rpx solid;"></image>
				</view>
			</view>
		</view>
		<view class="view-button">
			<label class="label-qx">取消</label>
			<label class="label-qfh">去发货</label>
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
		// justify-content: center;
	}

	.page-add {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;
		overflow-y: hidden;

		.view-body {
			// height: 100vh;
			width: 100vw;
			flex: 1;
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
				border: 1rpx solid;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.view-guige {
				display: flex;
				flex-direction: column;
				background: #FFFFFF;
				padding: 34rpx 28rpx 24rpx;
				position: relative;
				// overflow-y: auto;

				.image-zhang {
					height: 120rpx;
					position: absolute;
					right: 36rpx;
					top: 78rpx;
				}

				.image-left-tou {
					height: 48rpx;
				}

				.text-name {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-shijian {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 20rpx;
				}

				.text-grey-hen {
					font-weight: 500;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-black {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-yellow {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 18rpx;
				}

				.text-brown {
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 40rpx;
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

				.view-sh-tm {
					width: 694rpx;
					height: 72rpx;
					margin-top: 24rpx;
					background: linear-gradient(180deg, #FFF4D0 0%, #FFF9E4 100%);
					border-radius: 8rpx;
					display: flex;
					align-items: center;

					font-weight: 600;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;

					.image-jdtp {
						width: 44rpx;
						height: 32rpx;
						margin-left: 16rpx;
						margin-right: 10rpx;
					}
				}

				.view-th {
					// height: 580rpx;
					background: linear-gradient(180deg, #FFE9C7 0%, #FFF6E7 100%);
					box-shadow: inset 0 4px 12px 0 #BF7D2B33;
					padding: 18rpx 24rpx 40rpx;
				}

				.view-tab-box {
					display: flex;
					align-items: center;
					overflow-x: auto;
					padding: 24rpx 20rpx;
					column-gap: 50rpx;
					border-radius: 12rpx;
					// border: 1rpx solid;

					.view-tab-ge {
						// margin-right: 30rpx;
						display: flex;
						flex-direction: column;
						align-items: center;
						// flex-wrap: nowrap;
						white-space: nowrap;
					}
				}

				.view-grey-box {
					margin-top: 16rpx;
					padding: 28rpx 16rpx 30rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;

					.text-black {
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}

					.text-yellow {
						font-weight: 400;
						font-size: 24rpx;
						color: #BF7D2B;
						line-height: 24rpx;
					}

					.text-red {
						font-weight: 400;
						font-size: 24rpx;
						color: #FF5500;
						line-height: 24rpx;
					}
				}
			}
		}

		.view-button {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			// position: fixed;
			// bottom: 0;
			display: flex;
			flex-direction: row-reverse;
			column-gap: 24rpx;
			padding: 34rpx 28rpx 0;
			border-top: 2rpx solid #F8F8F8;

			.label-qx {
				width: 172rpx;
				height: 76rpx;
				border-radius: 46rpx;
				border: 2rpx solid #D8D8D8;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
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
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
	}
</style>