<template>
	<view class="view-sale">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">确认出售</view>
		</view>
		<view class="view-body">
			<view class="view-product-box">
				<view class="center-style">
					<image style="width: 56rpx; height: 56rpx; border: 1rpx solid; margin-right: 8rpx;"></image>
					<view class="nickname-text">对方昵称</view>
					<image class="bussiness-iamge" :src="1===1 ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
				</view>
				<view class="center-style" style="margin-top: 20rpx;">
					<image class="image-ls"></image>
					<view style="display: flex; flex-direction: column; flex: 1;">
						<view class="center-style">
							<view class="product-name">龙/蛇全同号</view>
							<image style="width: 32rpx; height: 32rpx; margin-left: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
							<view class="mode-text">寄售模式</view>
						</view>
						<view class="center-style" style="margin-top: 20rpx;">
							<view class="quantity-text">总数量:9对</view>
							<view class="quantity-text" style="margin-left: 24rpx;">单价:¥390</view>
						</view>
						<view class="between-style" style="margin-top: 28rpx;">
							<view class="price-text">¥1680</view>
						</view>
					</view>
				</view>
				<view class="quantity-text" style="margin-top: 24rpx;">标签：通货标十对(非尾41)</view>
				<view class="between-style">
					<view class="view-bq">求购数量</view>
					<view class="view-shu-add">
						<image src="/static/images/consignmentWarehouse/subtract.png" @click="clickSubtract"></image>
						<view>{{quantity}}</view>
						<image src="/static/images/consignmentWarehouse/add.png" @click="clickAdd"></image>
					</view>
				</view>
				<view class="view-wdkcmx">我的库存明细</view>
				<view class="view-bq-box">
					<view class="between-style text-bq-mz">
						<view>标签</view>
						<view>数量(对)</view>
					</view>
					<view class="between-style tex-bq-zhi">
						<view>通货标十对(非尾41)</view>
						<view>10对</view>
					</view>
					<view class="between-style text-bq-mz">
						<view>其他库存</view>
					</view>
					<view class="between-style text-bq-zhi-pt">
						<view>通货散对</view>
						<view>100对</view>
					</view>
				</view>
			</view>
			<view class="view-price-box">
				<view class="title-first-name">价格明细</view>
				<view class="between-style" style="margin-top: 28rpx;">
					<view class="text-black-name">藏品单价</view>
					<view class="text-black-shu">¥390</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">购买数量</view>
					<view class="text-black-shu">2对</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="text-black-name">藏品总价</view>
					<view class="text-red-shu">¥1680</view>
				</view>
				<view class="between-style" style="margin-top: 36rpx;">
					<view class="center-style">
						<view class="text-black-name">保证金</view>
						<view class="text-grey-yajin">10%</view>
					</view>
					<view class="text-black-shu">¥16.8</view>
				</view>
				<view class="text-gz">
					*为保障交易双方的合法权益，平台对订单取消及保证金的使用作如下规定：为保障交易双方的合法权益，平台对订单取消及保证金的使用作如下规定：
				</view>
				<view class="text-gz">
					1. 买家取消订单：若订单因买方原因被取消，平台将依据规则将买家所缴纳的保证金作为补偿支付给您。
				</view>
				<view class="text-gz">
					2. 卖家取消订单：如您在订单提交后因个人原因需取消订单，可支付相应违约金进行取消。
				</view>
			</view>
		</view>
		<view class="view-foot">
			<label class="label-btn">提交订单</label>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";

	const quantity = ref(0);

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const clickAdd = () => {
		quantity.value++;
	};
	const clickSubtract = () => {
		quantity.value--;
	};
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

	.view-sale {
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

			.view-product-box {
				padding: 24rpx 20rpx;
				margin: 18rpx 28rpx 0;
				display: flex;
				flex-direction: column;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					border: 1rpx solid;
					margin-right: 16rpx;
				}

				.bussiness-iamge {
					width: 64rpx;
					height: 28rpx;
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

				.view-qgsl {
					font-weight: 500;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.view-shu-add {
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 214rpx;
					height: 60rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 0 8rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

					image {
						width: 40rpx;
						height: 40rpx;
					}
				}

				.view-wdkcmx {
					font-weight: 500;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					margin-top: 24rpx;
				}

				.view-bq-box {
					margin-top: 16rpx;
					padding: 28rpx 32rpx;
					background: #F8F8F8;
					border-radius: 12rpx;

					.tex-bq-zhi {
						background: #FFF9EF;
						border-radius: 12rpx;
						padding: 32rpx 16rpx;
						margin: 12rpx 0 16rpx;
						font-weight: 500;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
					}

					.text-bq-mz {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
					}

					.text-bq-zhi-pt {
						font-weight: 500;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
						margin: 16rpx;
					}
				}

			}

			.view-price-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 28rpx;
				background: #FFFFFF;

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
				}

				.text-grey-yajin {
					font-weight: 500;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 12rpx;
				}
			}
		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;

			.label-btn {
				width: 694rpx;
				height: 90rpx;
				background: #FF5500;
				border-radius: 52rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 24rpx auto 0;
			}
		}
	}
</style>