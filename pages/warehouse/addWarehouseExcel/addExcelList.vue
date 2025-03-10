<template>
	<view class="container-excel">

		<view class="view-head">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_white_image.png"></image>
			<view class="text-1">批量导入配号数据</view>
		</view>

		<view class="view-lie-real">
			<view class="view-bg" style="background: #F8F8F8;position: sticky;top:0;font-weight: 400;font-size: 24rpx;color: #ABABAB;line-height: 24rpx;">
				<view class="view-flex">行号</view>
				<view class="view-flex">龙钞/蛇钞</view>
				<view class="view-flex">起始号</view>
				<view class="view-flex">数量</view>
				<view class="view-flex">购买价格(可不填)</view>
			</view>
			<view class="view-bg" :style="{ background: index % 2 === 0 ? '#FFFFFF' : '#FFFBE9' }" v-for="(item, index) in 50" :key="index">
				<view class="view-flex">{{ index + 1 }}</view>
				<view class="view-flex">龙钞</view>
				<view class="view-flex">J000000001</view>
				<view class="view-flex">1</view>
				<view class="view-flex">130</view>
			</view>
		</view>
		<view class="view-bottom">
			<label class="button-white">清除内容</label>
			<label class="button-yellow">上传</label>
		</view>
	</view>
</template>
<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	onLoad(() => {

	})
</script>
<style lang="scss" scoped>
	.container-excel {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		overflow-y: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 750rpx;
			height: 374rpx;
			background-image: url('/static/images/warehouse/addWarehouseExcel/wancheng_background.png');
			background-size: cover;
			background-position: center;
			flex-grow: 0;
			flex-shrink: 0;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.text-1 {
				font-weight: 500;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				position: absolute;
				left: 92rpx;
				top: 126rpx;
			}

			.text-2 {
				font-family: AlibabaPuHuiTi_2_95_ExtraBold;
				font-size: 40rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				position: absolute;
				left: 28rpx;
				top: 214rpx;
			}

			.text-3 {
				font-weight: 400;
				font-size: 24rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				position: absolute;
				left: 28rpx;
				top: 268rpx;
			}
		}


		.view-lie-real {
			width: 750rpx;
			margin-top: -166rpx;
			flex: 1;
			display: flex;
			flex-direction: column;
			border-radius: 12rpx 12rpx 0 0;
			overflow-x: hidden;
			background: #FFFFFF;
			position: relative;

			.view-bg {
				width: 750rpx;
				height: 92rpx;
				border-bottom: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				flex-shrink: 0;
				flex-grow: 0;
			}

			.view-flex {
				display: flex;
				justify-content: center;
				align-items: center;

				&:nth-child(1) {
					width: 80rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(2) {
					width: 132rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(3) {
					width: 198rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(4) {
					width: 108rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(5) {
					width: 224rpx;
				}
			}
		}

		.view-bottom {
			width: 750rpx;
			height: 176rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			padding: 36rpx 28rpx 0;

			.button-white {
				width: 316rpx;
				height: 90rpx;
				border-radius: 46rpx;
				border: 2rpx solid #D8D8D8;
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				display: inline-flex;
				justify-content: center;
				align-items: center;
			}

			.button-yellow {
				width: 316rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 46rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: inline-flex;
				justify-content: center;
				align-items: center;
				margin-left: 62rpx;
			}
		}

	}
</style>