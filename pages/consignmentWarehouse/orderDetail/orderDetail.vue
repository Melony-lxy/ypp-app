<template>
	<view class="view-order-detail">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">订单详情</view>
		</view>
		<view class="view-body">
			<view class="view-tishi-box">
				<view class="text-tip-name">交易已关闭</view>
				<view class="text-tip-desc">由于买家超时未支付订单产生违约，补偿保证金¥3.5已转至您的账户。</view>
			</view>
			<view class="view-detail-box">
				<view class="center-style">
					<image style="width: 56rpx; height: 56rpx; border: 1rpx solid; margin-right: 8rpx;"></image>
					<view class="nickname-text">对方昵称</view>
				</view>
				<view class="center-style" style="margin-top: 20rpx;">
					<image class="image-ls"></image>
					<view style="display: flex; flex-direction: column; flex: 1;">
						<view class="between-style">
							<view class="center-style">
								<view class="product-name">龙/蛇全同号</view>
								<image style="width: 32rpx; height: 32rpx; margin-left: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
								<view class="mode-text">寄售模式</view>
							</view>
							<image style="width: 16rpx; height: 24rpx;margin-left: 6rpx;" src="/static/images/mine/extend-light-grey.png"></image>
						</view>
						<view class="between-style" style="margin-top: 20rpx;">
							<view class="tag-text">标签:通货散对</view>
							<view class="quantity-text">数量:10对</view>
						</view>
						<view class="between-style" style="margin-top: 28rpx;">
							<view class="price-text">¥1680</view>
						</view>
					</view>
				</view>
				<view class="text-gmghbq">商品详情</view>
				<view class="view-yellow-box">
					<view class="product-tag-content">通货标十对(非尾41)</view>
					<view class="purchase-quantity">求购数量:9对</view>
					<view class="center-style" style="margin-top: 24rpx;">
						<view class="price-label">单价:</view>
						<view class="price-value">¥390</view>
					</view>
				</view>

				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">订单编号:</view>
					<view class="center-style">
						<text class="text-grey-zhi">8123456783828474858 | </text>
						<text class="text-black-name" style="margin-left: 8rpx;">复制</text>
					</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">创建时间:</view>
					<view class="text-grey-zhi">2024-11-27&nbsp;12:10:37</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">购买数量:</view>
					<view class="text-black-zhi">9对</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">交易单价:</view>
					<view class="text-black-zhi">¥390</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">成交总价:</view>
					<view class="text-red-zhi">¥1680</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">保证金:</view>
					<view class="text-red-zhi">¥3.5</view>
				</view>
				<view class="text-grey-duan">*为保障交易的公平与效率，特制定以下保证金使用规则：</view>
				<view class="text-grey-duan">支付时限规定：若您未在规定时间内完成货款支付，系统将自动关闭订单，所缴纳的保证金将不予退还。</view>
				<view class="text-grey-duan">交易完成后退还：订单交易完成后，保证金将按原支付路径全额退还。</view>

			</view>
		</view>
		<view class="view-foot">
			<view class="center-style">
				<view class="shu-center-style" style="margin-right: 48rpx;">
					<image src="/static/images/order/contact.png"></image>
					联系
				</view>
				<view class="shu-center-style" style="margin-right: 48rpx;">
					<image src="/static/images/order/phone-gray.png"></image>
					电话
				</view>
				<view class="shu-center-style" style="margin-right: 48rpx;">
					<image src="/static/images/order/cancel.png"></image>
					取消
				</view>
			</view>

			<!-- <view class="center-style">
				<label class="label-white" style="margin-right: 24rpx;">取消订单</label>
				<label class="label-yellow">提醒付款</label>
			</view> -->


			<!-- <view class="center-style">
				<label class="label-yellow">查看仓库</label>
			</view> -->

			<view class="shu-center-style view-qzf">
				<view class="text-qzf">去支付</view>
				<view class="center-style">
					<view class="text-sy">剩余</view>
					<uni-countdown :show-day="false" :hour="12" :minute="12" :second="12"></uni-countdown>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>

</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-order-detail {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 226rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.image-head {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				top: 118rpx;
				left: 16rpx;
			}

			.text-th {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: auto;
			padding: 0 28rpx;

			.view-tishi-box {
				height: 204rpx;
				background: url('/static/images/consignmentWarehouse/order-detail-bottom.png'), linear-gradient(180deg, #FFFDF4 0%, #FFFFFF 100%);
				background-repeat: no-repeat;
				background-size: auto 100%;
				background-position: right;
				border-radius: 12rpx;
				margin-top: 20rpx;
				padding: 28rpx 24rpx 0;

				.text-tip-name {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.text-tip-desc {
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 40rpx;
					margin-top: 16rpx;
				}
			}

			.view-detail-box {
				margin-top: 20rpx;
				margin-bottom: 32rpx;
				padding: 28rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					border: 1rpx solid;
					margin-right: 16rpx;
				}

				.nickname-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
				}

				.contact-text {
					font-weight: 600;
					font-size: 26rpx;
					color: #FFC400;
					line-height: 26rpx;
				}

				.product-name {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.mode-text {
					font-weight: 500;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}

				.tag-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
				}

				.quantity-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.price-text {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.deposit-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.notice-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.text-gmghbq {
					font-weight: 600;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 28rpx;
				}

				.view-yellow-box {
					margin: 20rpx 0;
					padding: 24rpx 20rpx 36rpx;
					background: #FFF8EE;
					border-radius: 12rpx;

					.product-tag-content {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}


					.purchase-quantity {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
						margin-top: 20rpx;
					}

					.price-label {
						font-weight: 400;
						font-size: 24rpx;
						color: #656565;
						line-height: 24rpx;
					}

					.price-value {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}
				}

				.text-black-name {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-black-zhi {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-red-zhi {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}

				.text-grey-zhi {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.text-grey-duan {
					font-weight: 400;
					font-size: 24rpx;
					color: #C2C2C2;
					line-height: 38rpx;
				}
			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			padding: 26rpx 28rpx 56rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			justify-content: space-between;

			image {
				width: 44rpx;
				height: 44rpx;
				margin-bottom: 10rpx;
			}

			.label-yellow {
				padding: 24rpx 40rpx;
				background: #FFC400;
				border-radius: 46rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				display: inline-flex;
			}

			.label-white {
				padding: 24rpx 40rpx;
				border-radius: 46rpx;
				border: 2rpx solid #D8D8D8;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				display: inline-flex;
			}

			.view-qzf {
				width: 250rpx;
				height: 90rpx;
				background: #FFC400;
				border-radius: 46rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.text-qzf {
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					margin-bottom: 10rpx;
				}

				.text-sy {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
				}

				::v-deep {

					.uni-countdown__number,
					.uni-countdown__splitor {
						font-weight: 400 !important;
						font-size: 24rpx !important;
						color: #BF7D2B !important;
						line-height: 24rpx !important;
						font-family: PingFangSC, PingFang SC !important;
					}
				}
			}

		}
	}
</style>