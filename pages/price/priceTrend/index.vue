<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">价格走势</text>
			</view>
		</view>
		<view class="middle">
			<text class="text-name">龙钞：散钞·一条蛇(乱龙号)·无1345</text>
			<view class="view-price-little">
				<text class="text-price1">¥50.21</text>
				<image class="image-trend" src="/static/images/price/priceTrend/up.png"></image>
				<text class="text-trend">+1.00</text>
			</view>
			<text class="text-time">2024-08-15 11:30</text>
		</view>
		<view class="leg">
			<text class="text-title">价格走势图(元)</text>
			<view class="container-eCharts">
				<!-- <web-view :src="h5Url"></web-view> -->
			</view>
		</view>
		<view class="foot1">
			<image class="image-horn" src="/static/images/price/priceTrend/remind.png"></image>
			<text class="text-remind">提示</text>
			<text class="text-intro">价格信息仅作为参考，交易时请按实际情况评</text>
		</view>
	</view>
</template>
<script setup>
	import {
		onMounted,
		ref
	} from 'vue';
	import {
		getLoongBanknoteEvaluateMenus,
		getLoongBanknoteEvaluates
	} from '@/api/product/select.js';

	const h5Url = '/static/html/NumberPriceTrend.html'; // 替换为你要引用的 H5 页面 URL

	const onload = () => {
		getLoongBanknoteEvaluates().then(res => {
			// console.log(res)
		})
	}
	onload();
</script>
<style lang="scss" scoped>
	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #F5C142;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 244rpx;
				}
			}
		}

		.middle {
			width: 694rpx;
			height: 198rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin: 20rpx 28rpx;

			.text-name {
				display: block;
				width: 526rpx;
				height: 32rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				text-align: left;
				font-style: normal;
				margin-left: 20rpx;
				margin-top: 26rpx;
			}

			.view-price-little {
				margin-top: 20rpx;
				margin-bottom: 12rpx;

				// border-style: dotted;
				.text-price1 {
					width: 130rpx;
					height: 52rpx;
					font-family: DINAlternate, DINAlternate;
					font-weight: bold;
					font-size: 36rpx;
					color: #E74932;
					line-height: 52rpx;
					text-align: left;
					font-style: normal;
					margin-left: 20rpx;
				}

				.image-trend {
					width: 18rpx;
					height: 28rpx;
					margin-left: 4rpx;
					margin-right: 8rpx;
				}

				.text-trend {
					width: 76rpx;
					height: 30rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 30rpx;
					color: #E74932;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;

				}
			}

			.text-time {
				width: 202rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				text-align: center;
				font-style: normal;
				margin-left: 20rpx;
			}


		}

		.leg {
			width: 694rpx;
			height: 790rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin-left: 28rpx;

			.text-title {
				display: block;
				width: 210rpx;
				height: 30rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				text-align: left;
				font-style: normal;
				margin-left: 20rpx;
				margin-top: 38rpx;
			}

			.container-eCharts {
				// display: flex;
				//   justify-content: center;
				//   align-items: center;
				height: 600rpx;
				width: 750rpx;
			}






		}

		.foot1 {
			width: 694rpx;
			height: 80rpx;
			background: #FEFBEB;
			border-radius: 12rpx;
			margin: 24rpx 28rpx 200rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			.image-horn {
				width: 24rpx;
				height: 24rpx;
			}

			.text-remind {
				width: 48rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				color: #B6802B;
				line-height: 24rpx;
				text-align: left;
				font-style: normal;
				margin-left: 8rpx;
				margin-right: 12rpx;
			}

			.text-intro {
				width: 504rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #B6802B;
				line-height: 24rpx;
				text-align: left;
				font-style: normal;
			}
		}
	}
</style>