<template>
	<view class="view-bankcard-one">
		<view class="view-head">
			<image class="image-back" src="/static/images/head/back_image.png"></image>
			<view class="view-txyhk">提现银行卡</view>
			<view class="view-jcbd">解除绑定</view>
		</view>
		<view class="view-ka"></view>
		<view class="view-mr"></view>
		<view class="view-ckkh">查看完整卡号</view>
	</view>
</template>

<script setup>

</script>

<style scoped lang="scss">
	.view-bankcard-one {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.view-txyhk {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

			.view-jcbd {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				position: absolute;
				right: 28rpx;
				top: 130rpx;
			}
		}
		.view-ka{
			// width: 694rpx;
			height: 306rpx;
			background: #E45256;
			border-radius: 12rpx;
			margin: 20rpx 28rpx;
		}
		.view-mr{}
		.view-ckkh{
			width: 310rpx;
			height: 78rpx;
			background: #FFC400;
			border-radius: 44rpx;
			font-weight: 500;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			
			margin: 28rpx auto;
		}
	}
</style>