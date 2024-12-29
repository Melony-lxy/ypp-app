<template>
	<view>
		<uni-popup ref="popZhifu" type="bottom" @change="changePop">
			<view class="pop-zhifu-class">
				<view class="view-pop-head">
					<text class="text-tjshdz">支付</text>
					<image class="image-close" @click="clickClosePop" src="/static/images/head/close_grey.png"></image>
				</view>
				<text class="text-price2">¥288800.00</text>
				<view class="view-pay-hang">
					<text class="text-xzzffs">选择支付方式</text>
				</view>
				<view class="view-pay-hang" @click="clickSelectPayType(0)">
					<view class="view-pat-left">
						<image class="image-zhifu-biao" src="/static/images/pay/weixin_pay.png"></image>
						<text class="text-zhifu-zi">微信支付</text>
					</view>
					<image v-if="payType==0" class="image-select" src="/static/images/pay/dui_select.png"></image>
					<image v-else class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
				</view>
				<view class="view-pay-hang" @click="clickSelectPayType(1)">
					<view class="view-pat-left">
						<image class="image-zhifu-biao" src="/static/images/pay/ali_pay.png"></image>
						<text class="text-zhifu-zi">支付宝支付</text>
					</view>
					<image v-if="payType==1" class="image-select" src="/static/images/pay/dui_select.png"></image>
					<image v-else class="image-select" src="/static/images/pay/yuan_unselect.png"></image>
				</view>
				<label class="label-zhifu">立即支付</label>
			</view>
		</uni-popup>
	</view>

</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';
	const selectType = ref(0);
	const popZhifu = ref(null);
	const payType = ref(0);

	const props = defineProps({
		orderCode: {
			type: String,
			default: '',
		},
		price: {
			type: Number,
			default: 0,
		}
	});
	const emit = defineEmits(['close']);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelectPayType = (type) => {
		payType.value = type;
	};
	const clickSelect = (typeVo) => {
		selectType.value = typeVo;
	};
	const clickClosePop = () => {
		popZhifu.value.close();
	};

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	onMounted(() => {
		popZhifu.value.open();
	})
</script>

<style scoped lang="scss">
	.pop-zhifu-class {
		width: 750rpx;
		height: 894rpx;
		padding-top: 10rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		align-items: center;

		.view-pop-head {
			width: 750rpx;
			height: 82rpx;
			// border: 1rpx solid;
			display: flex;
			flex-direction: row;
			align-items: center;

			.text-tjshdz {
				font-weight: 600;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-left: 348rpx;
			}

			.image-close {
				width: 34rpx;
				height: 34rpx;
				margin-left: 250rpx;
			}
		}

		.text-price2 {
			display: block;
			font-weight: 600;
			font-size: 52rpx;
			color: #FF5500;
			line-height: 52rpx;
			margin-top: 50rpx;
		}

		.view-pay-hang {
			width: 694rpx;
			height: 40rpx;
			margin-top: 40rpx;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;

			.text-xzzffs {
				font-weight: 400;
				font-size: 28rpx;
				color: #757C8B;
				line-height: 28rpx;
			}

			.view-pat-left {
				display: flex;
				flex-direction: row;
				align-items: center;

				.image-zhifu-biao {
					width: 40rpx;
					height: 40rpx;

				}

				.text-zhifu-zi {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					margin-left: 16rpx;
				}
			}

			.image-select {
				width: 32rpx;
				height: 32rpx;
			}
		}

		.label-zhifu {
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
			position: absolute;
			bottom: 80rpx;
		}

	}
</style>