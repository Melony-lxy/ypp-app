<template>
	<view class="view-deliver">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">发货详情</view>
		</view>
		<view class="view-body">
			<view class="sh-box center-style">
				<image style="width: 38rpx; height: 167rpx; margin-right: 6rpx;" src="/static/images/order/shou-line.png"></image>
				<view style="flex: 1;">
					<view class="between-style">
						<view class="sh-title">收件人信息</view>
						<view class="sh-copy">复制</view>
					</view>
					<view class="sh-contact">汪先生 15900988808</view>
					<view class="sh-address">上海&nbsp;上海市&nbsp;黄浦区&nbsp;龙华东路818号海外滩金融A座1607室易品品信息科技有限公司</view>
				</view>
			</view>
			<view class="product-title">寄存商品信息</view>
			<view class="product-box" v-for="i in 2">
				<view class="center-style">
					<image style="width: 160rpx; height: 160rpx; margin-right: 16rpx; border: 1rpx solid;"></image>
					<view style="flex: 1;">
						<view class="product-name">龙/蛇贺岁纪念钞(8同号)</view>
						<view class="product-desc">数量:3对 标签:通货散对</view>
						<view class="product-price">单价:¥400</view>
					</view>
				</view>
				<view class="between-style" style="margin-top: 26rpx;">
					<view class="center-style">
						<view class="fee-label">鉴定费用</view>
						<view class="fee-formula">400*3*1%</view>
					</view>
					<view class="fee-amount">¥12</view>
				</view>
				<view class="between-style" style="margin-top: 26rpx;">
					<view class="center-style">
						<view class="fee-label">技术服务费</view>
						<view class="fee-formula">400*3*1%</view>
					</view>
					<view class="fee-amount">¥12</view>
				</view>
			</view>
			<view class="price-box">
				<view class="title-first-name">价格明细</view>
				<view class="between-style" style="margin-top: 28rpx;">
					<view class="center-style">
						<view class="text-black-name">鉴定费用</view>
						<view class="text-fenshu">2份</view>
					</view>
					<view class="text-black-shu">¥390</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="center-style">
						<view class="text-black-name">技术服务费</view>
						<view class="text-fenshu">2份</view>
					</view>
					<view class="text-black-shu">2对</view>
				</view>
				<view class="text-gz">
					*不合格藏品已缴纳的技术服务费将原路退回支付账户，鉴定费用不予退回。
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">合计</view>
					<view class="text-red-shu">¥1680</view>
				</view>
			</view>
			<view class="center-style" style="margin:32rpx 28rpx 20rpx;">
				<image class="image-duihao" :src="1===1?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
				<view class="gou-grey">支付即同意</view>
				<view class="gou-yellow">《寄售仓库规则》</view>
			</view>
		</view>
		<view class="view-foot">
			<label class="label-zf">立即支付¥104</label>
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

	.view-deliver {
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
			overflow-y: auto;
			display: flex;
			flex-direction: column;

			.sh-box {
				margin: 20rpx 28rpx 0;
				padding: 28rpx 20rpx 32rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.sh-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.sh-copy {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
				}

				.sh-contact {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-top: 24rpx;
				}

				.sh-address {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					height: 80rpx;
					margin-top: 10rpx;
				}
			}

			.product-title {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin: 28rpx 28rpx 0;
			}

			.product-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.product-name {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.product-desc {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 24rpx;
				}

				.product-price {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
					margin-top: 24rpx;
				}

				.fee-label {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.fee-formula {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 12rpx;
				}

				.fee-amount {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}
			}

			.price-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.title-first-name {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-black-name {
					font-weight: 500;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-fenshu {
					font-weight: 500;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 8rpx;
				}

				.text-black-shu {
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.text-red-shu {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
				}

				.text-gz {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 36rpx;
					margin-top: 16rpx;
				}
			}

			.image-duihao {
				width: 28rpx;
				height: 28rpx;
				margin-right: 10rpx;
			}

			.gou-yellow {
				font-weight: 400;
				font-size: 26rpx;
				color: #FFC400;
				line-height: 36rpx;
			}

			.gou-grey {
				font-weight: 400;
				font-size: 26rpx;
				color: #C2C2C2;
				line-height: 36rpx;
			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.label-zf {
				margin: 24rpx auto 0;
				width: 694rpx;
				height: 90rpx;
				background: #FF5500;
				border-radius: 52rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
			}
		}
	}
</style>