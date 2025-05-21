<template>
	<view class="page-ls8t">
		<view class="view-head">
			<image style="width: 48rpx; height: 48rpx; margin-left: 16rpx;" src="/static/images/head/back_image.png"></image>
			<view class="view-name">龙/蛇贺岁纪念钞(8同号)</view>
		</view>
		<view class="view-tag-box">
			<view class="text-black">标签-通货散对</view>
			<view class="text-grey">单价:¥400 数量:20对备份</view>
			<view class="text-red">总价值:¥<text style="font-size: 34rpx;">8000</text></view>
			<view class="view-label-zu">
				<label class="label-th">提货</label>
				<label class="label-fbcs">发布出售</label>
			</view>
		</view>
		<view class="view-tag-box">
			<view class="text-black">标签-标十对(非尾41)</view>
			<view class="text-grey">单价:¥400 数量:20对备份</view>
			<view class="text-red">总价值:¥<text style="font-size: 34rpx;">8000</text></view>
			<view class="view-label-zu">
				<label class="label-th">提货</label>
				<label class="label-fbcs">发布出售</label>
			</view>
		</view>
	</view>
</template>

<script setup>

</script>

<style scoped lang="scss">
	.page-ls8t {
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
			align-items: center;
			padding-top: 80rpx;

			.view-name {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 16rpx;
			}
		}

		.view-tag-box {
			background: #FFFFFF;
			box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
			border-radius: 12rpx;
			margin: 20rpx 28rpx 0;
			padding: 30rpx 20rpx;
			display: flex;
			flex-direction: column;
			position: relative;

			.text-black {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.text-grey {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				margin-top: 24rpx;
			}

			.text-red {
				font-weight: 600;
				font-size: 24rpx;
				color: #FF5500;
				line-height: 34rpx;
				margin-top: 24rpx;
			}

			.view-label-zu {
				position: absolute;
				right: 20rpx;
				bottom: 30rpx;
				display: flex;


				.label-th {
					width: 112rpx;
					height: 56rpx;
					border-radius: 28rpx;
					border: 2rpx solid #D8D8D8;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-right: 20rpx;
				}

				.label-fbcs {
					width: 168rpx;
					height: 56rpx;
					background: #FFC400;
					border-radius: 28rpx;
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
	}
</style>