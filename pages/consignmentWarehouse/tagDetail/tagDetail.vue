<template>
	<view class="page-ls8t">
		<view class="view-head">
			<view style="display: flex; align-items: center;">
				<image style="width: 48rpx; height: 48rpx; margin-left: 16rpx;" src="/static/images/head/back_image.png"></image>
				<view class="view-name">龙/蛇贺岁纪念钞(8同号)</view>
			</view>
			<view style="display: flex; align-items: center; margin-top: 16rpx;">
				<image style="width: 30rpx; height: 20rpx; margin-left: 80rpx; margin-right: 2rpx;" src="/static/images/consignmentWarehouse/red-flag.png"></image>
				<view class="view-rmb">人民币CNY</view>
			</view>
		</view>
		<view class="view-tag-box">
			<view style="display: flex;align-items: center;">
				<text class="text-thsd">通货散对</text>
				<image style="width: 18rpx; height: 24rpx;" src="/static/images/consignmentWarehouse/up.png"></image>
				<text class="text-red">450.00(+12.20%)</text>
			</view>
			<view style="display: flex; justify-content: space-between; margin-top: 28rpx;">
				<view style="display: flex; flex-direction: column;">
					<text class="text-grey">持仓｜市值</text>
					<text class="text-big-black" style="margin-top: 20rpx;">9800对(冻结:4)</text>
					<text class="text-little-black" style="margin-top: 16rpx;">12345.00</text>
				</view>
				<view style="display: flex; flex-direction: column;">
					<text class="text-grey">当前价｜成本</text>
					<text class="text-big-black" style="margin-top: 20rpx;">450.00</text>
					<text class="text-little-grey" style="margin-top: 16rpx;">400.00</text>
				</view>
				<view style="display: flex; flex-direction: column;">
					<text class="text-grey">未实现盈亏</text>
					<text class="text-green" style="margin-top: 20rpx;">-12345.00</text>
					<text class="text-little-green" style="margin-top: 16rpx;">-12.00%</text>
				</view>
			</view>
			<view class="view-label-zu">
				<label class="label-fbcs">卖出</label>
				<label class="label-fbcs">买入</label>
				<label class="label-th">提货</label>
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
			flex-direction: column;
			padding-top: 118rpx;

			.view-name {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 16rpx;
			}

			.view-rmb {
				font-weight: 500;
				font-size: 22rpx;
				color: #ABABAB;
				line-height: 22rpx;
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

			.text-thsd {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.text-grey {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}

			.text-little-grey {
				font-weight: 500;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}

			.text-big-black {
				font-weight: 500;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.text-little-black {
				font-weight: 500;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
			}

			.text-green {
				font-weight: 500;
				font-size: 28rpx;
				color: #29C96E;
				line-height: 28rpx;
			}

			.text-little-green {
				font-weight: 500;
				font-size: 24rpx;
				color: #29C96E;
				line-height: 24rpx;
			}

			.text-red {
				font-weight: 500;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
			}

			.text-little-red {
				font-weight: 500;
				font-size: 24rpx;
				color: #FF5500;
				line-height: 24rpx;
			}




			.view-label-zu {
				display: flex;
				flex-direction: row-reverse;
				margin-top: 28rpx;
				padding-top: 24rpx;
				border-top: 2rpx solid #F3F3F3;
				column-gap: 24rpx;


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
					// margin-right: 20rpx;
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