<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image class="back-button" @click="clickBack" src="/static/images/head/back_image.png"></image>
				<text class="title-text">使用指引</text>
			</view>
		</view>
		<view class="view-zw"></view>
		<text class="text-czsy">操作使用</text>
		<view class="view-neck">
			<image class="operation-1-image" src="/static/images/warehouse/direct/operation_1.png"></image>
			<text class="operation-1-text">点击号码右下角展开按钮即可展示匹配该号码的标百数组</text>
			<image class="operation-1-gif" src="/static/images/warehouse/direct/open.gif"></image>
		</view>
		<view class="view-neck">
			<image class="operation-1-image" src="/static/images/warehouse/direct/operation_2.png"></image>
			<text class="operation-1-text">该区域手指左右滑动可查看标百数组中匹配该号码的所有龙钞号码</text>
			<image class="operation-1-gif" src="/static/images/warehouse/direct/slide.gif"></image>
		</view>
		<text class="text-czsy">颜色标识说明</text>
		<view class="view-foot">
			<image class="color-shuoming" src="/static/images/warehouse/direct/ysbssm.png"></image>
			<view class="view-1">
				<image class="color-black-image" src="/static/images/warehouse/direct/black_spot.png"></image>
				<text class="black-text">黑色标十数组里有缺失的号码，在黑色标识里的红色标识即为缺失号码。</text>
			</view>
			<view class="view-2">
				<image class="color-blue-image" src="/static/images/warehouse/direct/gold_spot.png"></image>
				<text class="gold-text">金色表示标十数组里没有缺失的号码。</text>
			</view>
			<view class="view-2">
				<image class="color-blue-image" src="/static/images/warehouse/direct/blue_spot.png">
				</image>
				<text class="blue-text">蓝色表示标十数组里全是缺失的号码。</text>
			</view>
			<view class="view-1">
				<image class="color-black-image" src="/static/images/warehouse/direct/red_spot.png"></image>
				<text class="black-text">红色圆点表示有匹配成功的冠号，可点击去去议价购买。</text>
			</view>
		</view>
	</view>
</template>
<script setup>
	import {
		ref
	} from 'vue';
	import {
		getLoongBanknoteEvaluateMenus
	} from '@/api/product/select.js';

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const onLoad = () => {


	};


	onLoad();
</script>
<style lang="scss" scoped>
	.container {
		width: 750rpx;
		// height: 100vh;
		display: flex;
		flex-direction: column;
		// overflow: hidden;
		overflow-y: scroll;
		background: #FFFFFF;

		.header {
			width: 750rpx;
			height: 434rpx;
			background-image: url('/static/images/warehouse/direct/head_tou_image.png');
			background-size: cover;
			background-position: center;
			position: fixed;
			z-index: 20;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 108rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					// width: 68rpx;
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
		.view-zw{
			margin-top: 434rpx;
		}
		.text-czsy {
			display: block;
			margin-left: 28rpx;
			margin-top: 28rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 28rpx;
			color: #656565;
			line-height: 28rpx;
			text-align: left;
			font-style: normal;
		}

		.view-neck {
			width: 694rpx;
			height: 830rpx;
			margin-top: 20rpx;
			margin-left: 28rpx;
			background: #F8F8F8;
			border-radius: 12rpx;

			.operation-1-image {
				display: block;
				width: 94rpx;
				height: 40rpx;
				margin-left: 20rpx;
				margin-top: 28rpx;
			}

			.operation-1-text {
				display: block;
				// border-style: dotted;
				margin-left: 20rpx;
				margin-right: 20rpx;
				margin: 5rpx 20rpx 5rpx;
				width: 654rpx;
				height: 80rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
			}

			.operation-1-gif {
				width: 700rpx;
				height: 638rpx;
				// margin-left: 22rpx;

			}
		}

		.view-foot {
			width: 694rpx;
			height: 580rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			margin-left: 28rpx;
			margin-bottom: 62rpx;
			margin-top: 20rpx;
			// border: 1rpx solid;

			.color-shuoming {
				width: 654rpx;
				height: 150rpx;
				margin-left: 20rpx;
				margin-top: 28rpx;
			}

			.view-1 {
				display: flex;
				// border-style: dotted;
				align-items: flex-start;

				.color-black-image {
					display: inline-block;
					width: 24rpx;
					height: 24rpx;
					margin-right: 16rpx;
					margin-left: 20rpx;
					margin-top: 36rpx;
				}

				.black-text {
					display: inline-block;
					margin-top: 26rpx;
					width: 616rpx;
					height: 84rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 42rpx;
					text-align: left;
					font-style: normal;
				}
			}

			.view-2 {
				margin-top: 30rpx;

				.color-blue-image {
					display: inline-block;
					width: 24rpx;
					height: 24rpx;
					margin-right: 16rpx;
					margin-left: 20rpx;
				}

				.blue-text {
					width: 476rpx;
					height: 42rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #1FADF3;
					line-height: 42rpx;
					text-align: left;
					font-style: normal;
				}

				.gold-text {
					width: 476rpx;
					height: 42rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #C8882F;
					line-height: 42rpx;
					text-align: left;
					font-style: normal;
				}
			}



		}



	}
</style>