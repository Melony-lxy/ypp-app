<template>
	<view class="view-bankcard-many">
		<view class="view-head">
			<image class="image-back" src="/static/images/head/back_image.png"></image>
			<view class="view-txyhk">提现银行卡</view>
		</view>
	</view>
</template>

<script setup>

</script>

<style scoped lang="scss">
	.view-bankcard-many {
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
		}
	}
</style>