<template>
	<view class="view-bankcard-one">
		<view class="view-head">
			<image class="image-back" src="/static/images/head/back_image.png"></image>
			<view class="view-txyhk">提现银行卡</view>
			<view class="view-jcbd">解除绑定</view>
		</view>
		<view class="view-ka">
			<label class="label-mrtxk">默认提现卡</label>
			<view class="view-yhbz">
				<image class="image-yhb"></image>
				<view>招商银行</view>
			</view>
			<view class="view-cxk">储蓄卡</view>
			<view class="view-kh">•••• •••• •••• •••• 6788</view>
		</view>
		<view class="view-mr">
			<image class="image-dui" src="/static/images/pay/dui_select.png"></image>
			<image class="image-dui" src="/static/images/pay/yuan_unselect.png"></image>
			<view class="view-sztxk">设置为默认提现卡</view>
		</view>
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

		.view-ka {
			height: 306rpx;
			background: #E45256;
			border-radius: 12rpx;
			margin: 20rpx 28rpx;
			display: flex;
			flex-direction: column;
			position: relative;

			.label-mrtxk {
				width: 162rpx;
				height: 54rpx;
				background: rgba(255, 255, 255, 0.3);
				border-radius: 0rpx 12rpx 0rpx 12rpx;
				font-weight: 600;
				font-size: 26rpx;
				color: #FFFFFF;
				line-height: 26rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				position: absolute;
				right: 0;
				top: 0;
			}

			.view-yhbz {
				font-weight: 500;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				display: flex;
				align-items: center;
				margin-left: 30rpx;
				margin-top: 36rpx;

				.image-yhb {
					width: 64rpx;
					height: 64rpx;
					margin-right: 16rpx;
					border: 1rpx solid;
				}
			}

			.view-cxk {
				font-weight: 500;
				font-size: 26rpx;
				color: #FFFFFF;
				line-height: 26rpx;
				margin-left: 110rpx;
				margin-top: 4rpx;
				opacity: 0.5;
			}

			.view-kh {
				margin-left: 110rpx;
				margin-top: 20rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				display: flex;
				align-items: center;
			}
		}

		.view-mr {
			display: flex;
			align-items: center;
			padding-left: 28rpx;

			.view-sztxk {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.image-dui {
				width: 30rpx;
				height: 30rpx;
				margin-right: 6rpx;
			}
		}

		.view-ckkh {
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