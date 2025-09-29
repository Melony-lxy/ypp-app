<template>
	<view class="page-merge-pay">
		<uni-popup ref="mergePayRef" type="bottom" :safe-area="false" @change="changePop" :is-mask-click="false">
			<view class="view-pay-box">
				<view class="view-header">
					<view class="view-yysj">继续支付</view>
					<image class="image-close" @click="mergePayRef.close()" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="body-box">
					<view class="view-white-box" v-if="props.orderPrice>0">
						<view class="center-style">
							<image class="image-dui" src="/static/images/pay/dui_select.png"></image>
							<view class="text-dd-name">订单金额:</view>
							<view class="text-dd-zhi">¥{{props.orderPrice}}</view>
						</view>
						<view v-for="(item,index) in props.orderCodeAndAmountVOList||[]" :key="index">
							<view class="center-style" style="margin-top: 32rpx;">
								<image class="image-avatar" :src="item.sellerUserAvatar"></image>
								<view class="text-nickname">{{item.sellerUserNickName}}</view>
							</view>
							<view class="center-style" style="margin-top: 12rpx;">
								<image :src="item.itemImageUrl" class="image-sptu"></image>
								<view style="width: 100%;">
									<view class="between-style">
										<view class="text-productnamre">{{item.productName}}</view>
										<view class="text-amount">¥{{item.amount}}</view>
									</view>
									<view class="between-style" style="margin-top: 20rpx;">
										<view class="text-quantity">数量:{{item.quantity}}{{item.orderUnit}}</view>
										<view class="text-marginamount" v-if="item.marginAmount">保证金:¥{{item.marginAmount}}</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="view-white-box" v-if="props.publishPrice>0">
						<view class="text-gl">关联发布求购保证金需一起支付</view>
						<view class="center-style">
							<image class="image-dui" src="/static/images/pay/dui_select.png"></image>
							<view class="text-dd-name">发布金额:</view>
							<view class="text-dd-zhi">¥{{props.publishPrice}}</view>
						</view>
						<view class="center-style" style="margin-top: 28rpx;">
							<image :src="props.publishOrderVO?.firstItemImageUrl" class="image-sptu-pub"></image>
							<view style="width: 100%;">
								<view class="text-pb-name">{{props.publishOrderVO?.productName}}</view>
								<view class="text-pb-tag">{{props.publishOrderVO?.tagName}}</view>
								<view class="between-style" style="margin-top: 16rpx;">
									<view class="text-quantity">单价:¥{{props.publishOrderVO?.transactionUnitPrice}}</view>
									<view class="text-quantity">数量:{{props.publishOrderVO?.identifyQuantity}}{{props.publishOrderVO?.unit}}</view>
								</view>
								<view class="between-style" style="margin-top: 16rpx;">
									<view class="text-amount">¥{{props.publishOrderVO?.totalPrice}}</view>
									<view class="text-marginamount" v-if="props.publishOrderVO?.marginAmount">保证金:¥{{props.publishOrderVO?.marginAmount}}</view>
								</view>
							</view>
						</view>
					</view>
				</view>

				<view class="view-button">
					<label class="label-button" @click="clickPay">立即支付¥{{props.orderPrice+props.publishPrice}}</label>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted } from "vue";
	import { onLoad } from "@dcloudio/uni-app";

	const props = defineProps({
		publishPrice: {
			type: Number,
			default: '',
		},
		orderPrice: {
			type: Number,
			default: '',
		},
		orderCodeAndAmountVOList: {
			type: Array,
			default: () => []
		},
		publishOrderVO: {
			type: Object,
			default: null
		}
	});
	const emit = defineEmits(['mergeCallBack', 'close']);

	const mergePayRef = ref(null);

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	};

	const clickPay = () => {
		emit('mergeCallBack');
	}

	onMounted(() => {
		mergePayRef.value.open();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}


	.page-merge-pay {
		font-family: PingFangSC, PingFang SC;

		.view-pay-box {
			width: 100vw;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			overflow-y: hidden;

			.view-header {
				width: 100vw;
				height: 90rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 36rpx;
				position: relative;

				.view-yysj {
					font-weight: 600;
					font-size: 32rpx;
					color: #656565;
					line-height: 32rpx;
				}

				.image-close {
					width: 34rpx;
					height: 34rpx;
					position: absolute;
					right: 26rpx;
				}
			}

			.body-box {
				max-height: 50vh;
				overflow-y: auto;
			}

			.view-white-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 20rpx;
				background: #FFFFFF;
				box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 59, 0.04);
				border-radius: 12rpx;

				.image-dui {
					width: 36rpx;
					height: 36rpx;
					margin-right: 12rpx;
				}

				.text-dd-name {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-dd-zhi {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
				}

				.text-gl {
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-bottom: 28rpx;
				}

				.image-avatar {
					width: 40rpx;
					height: 40rpx;
					border-radius: 100%;
					margin-right: 4rpx;
				}

				.text-nickname {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
				}

				.image-sptu {
					width: 82rpx;
					height: 82rpx;
					border-radius: 12rpx;
					margin-right: 12rpx;
				}

				.text-productnamre {
					font-weight: 500;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-amount {
					font-weight: 600;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}

				.text-quantity {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-marginamount {
					font-weight: 400;
					font-size: 24rpx;
					color: #FF5500;
					line-height: 24rpx;
				}

				.image-sptu-pub {
					width: 156rpx;
					height: 156rpx;
					border-radius: 12rpx;
					margin-right: 16rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-pb-name {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-pb-tag {
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					margin-top: 16rpx;
				}
			}

			.view-button {
				width: 100vw;
				height: 210rpx;
				background: #FFFFFF;
				box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
				display: flex;
				justify-content: center;
				padding-top: 42rpx;
				margin-top: 40rpx;

				.label-button {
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
				}
			}
		}
	}
</style>