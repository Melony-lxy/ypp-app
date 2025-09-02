<!-- 编辑价格 -->
<template>
	<uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
		<view class="pop-header">
			<view></view>
			<view class="title">编辑价格</view>
			<view class="icon-cell">
				<uni-icons @click="closePop" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty" size="22"></uni-icons>
			</view>
		</view>

		<view class="pop-body">
			<view class="main-info">
				<view class="item-row">
					<view class="label">商品原价</view>
					<view class="right-value">¥{{ originalPrice }}</view>
				</view>
				<view class="item-row">
					<view class="label">商品修改后价格</view>
					<view class="right-value"><input v-model="price" type="number" placeholder="请输入" /></view>
				</view>
				<view class="tip">修改订单金额需{{props.ifGreater?'大于':'小于'}}原订单金额</view>
			</view>

			<view class="action-row"><button class="submitBtn" @click="editPriceHandle">确定修改</button></view>
		</view>
	</uni-popup>
</template>

<script setup>
	import { computed, ref, nextTick } from "vue"
	import { updateOrderSellerAmount, updateOrderBuyerAmount } from '@/api/order/order.js'
	const emits = defineEmits(['callBack'])
	const popup = ref(null)
	const originalPrice = ref('')
	const price = ref('')
	const _orderCode = ref('')

	const props = defineProps({
		ifGreater: {
			type: Boolean,
			default: false
		}
	});

	const openPop = ({ totalPrice, orderCode }) => {
		originalPrice.value = totalPrice
		_orderCode.value = orderCode
		price.value = ''
		popup.value.open()
	}

	const closePop = () => {
		popup.value.close()
	}

	const editPriceHandle = async () => {
		let errMsg = '请输入商品修改后的价格'
		if (!props.ifGreater) {
			const isBigOrigin = !!(price.value >= originalPrice.value)
			if (isBigOrigin) errMsg = '修改订单金额需小于原订单金额'
			if (!price.value || isBigOrigin) {
				return uni.showToast({ title: errMsg, duration: 2000, icon: "none" })
			}
		} else {
			const isLittlerigin = !!(price.value <= originalPrice.value)
			if (isLittlerigin) errMsg = '修改订单金额需大于原订单金额'
			if (!price.value || isLittlerigin) {
				return uni.showToast({ title: errMsg, duration: 2000, icon: "none" })
			}
		}

		const params = { orderCode: _orderCode.value, orderAmt: price.value }
		uni.showLoading({ title: '', mask: true })
		let res = null;
		if (props.ifGreater) {
			res = await updateOrderBuyerAmount(params)
		} else {
			res = await updateOrderSellerAmount(params)
		}

		uni.showToast({ title: '修改成功', duration: 2000, icon: "none" })
		emits('callBack')
		closePop()
	}

	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.custom-popup {
		.pop-header {
			height: 88rpx;
			line-height: 88rpx;
			position: relative;
			text-align: center;
			font-weight: 600;
			font-size: 32rpx;
			padding: 0 26rpx;
			color: #656565;
			display: flex;
			align-items: center;
			justify-content: space-between;

			.title {
				flex: 1;
				text-align: center;
			}

			.close-btn {
				line-height: 50rpx;
			}
		}

		.tip {
			font-size: 26rpx;
			text-align: right;
			color: #999;
			padding-top: 20rpx;
		}

		.pop-body {
			overflow-y: auto;
			padding: 0 28rpx 30rpx 28rpx;
			height: 1000rpx;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			padding-bottom: 290rpx;

			.main-info {
				margin-bottom: 500rpx;
			}

			.item-row {
				display: flex;
				align-items: center;
				justify-content: space-between;
				border-bottom: 2rpx solid #F8F8F8;
				padding: 30rpx 0;

				.label {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
				}

				.right-value {
					font-weight: 600;
					font-size: 34rpx;
					color: #ABABAB;

					::v-deep {
						.uni-input-input {
							text-align: right;
							color: #333;
						}

						.input-placeholder {
							text-align: right;
							font-weight: normal;
							color: #999;
							font-size: 30rpx;
						}
					}
				}
			}
		}

		::v-deep {
			.uni-popup__wrapper {
				background: #fff !important;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
			}

			uni-button:after {
				display: none;
			}

			.submitBtn {
				height: 90rpx;
				line-height: 90rpx;
				background: #FFC400;
				border-radius: 42rpx;
				color: #fff;
				font-size: 32rpx;
				font-weight: bold;
			}
		}
	}
</style>