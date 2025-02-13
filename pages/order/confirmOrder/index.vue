<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">确认订单</text>
		</view>
		<view class="view-body">
			<view class="view-dizhi-box" v-if="ifHaveAddress" @click="openAddressPop">
				<view class="view-little-dizhi">
					<view class="view-dizhi">
						<image class="image-dizhi" src="/static/images/order/address.png"></image>
						{{addressName}}
					</view>
					<view class="view-ope">
						<text class="text-nicheng">{{receiverName}}</text>
						<text class="text-nicheng">{{receiverPhone}}</text>
					</view>
				</view>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>

			<view class="view-dizhi-box-wei" v-if="!ifHaveAddress" @click="openAddressPop">
				<image class="image-dizhi" src="/static/images/order/address.png"></image>
				<view class="view-dizhi">
					选择收货地址
				</view>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
			<view class="view-spxx">
				<text class="text-mc">商品名称：{{productName}}</text>
				<text class="text-gh">冠号</text>
				<view class="view-num-list">
					<text class="text-number">{{crownNumbers}}</text>
				</view>
				<view class="view-mc">
					<view class="view-hei">货品金额</view>
					<view class="view-hong">¥{{amount}}</view>
				</view>
				<view class="view-mc">
					<view class="view-hei">邮费</view>
					<view class="view-hei">到付</view>
				</view>
				<view class="view-mc">
					<view class="view-hei">合计</view>
					<view class="view-hong">¥{{total}}</view>
				</view>
			</view>
		</view>
		<view class="foot-button">
			<label class="label-zhifu" @click="openPayPop">立即支付</label>
		</view>
		<PayPop v-if="payHave" @close="closePayPop" :orderCode="orderCode" :price="total" />
		<AddressPop v-if="addressHave" :addressId="addressId" @close="closeAddressPop" @updateAddress="updateAddress" />
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { buyer2Pay, addressList } from '/api/trade/trade.js';
	import { saveBargainOrder } from '/api/order/order.js';
	import PayPop from '@/components/payPop/PayPop.vue';
	import AddressPop from '@/components/addressPop/AddressPop.vue';
	const payHave = ref(false);
	const addressHave = ref(false);
	const bargainId = ref('');
	const orderCode = ref('');

	const ifHaveAddress = ref(false);
	const addressName = ref('');
	const receiverName = ref('');
	const receiverPhone = ref('');
	const addressId = ref('');


	const productName = ref('');
	const crownNumbers = ref('');
	const amount = ref('');
	const total = ref('');
	// const payTotal = ref('');
	// const userAddressList = ref([]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const updateAddress = (obj) => {
		// console.log(JSON.stringify(obj))
		ifHaveAddress.value = true;
		addressId.value = obj.id + '';
		receiverName.value = obj.receiverName;
		receiverPhone.value = obj.receiverPhone;
		addressName.value = obj.province + obj.city + obj.district + obj.detailAddress;
	};
	const openPayPop = () => {
		saveBargainOrder({
			"bargainId": bargainId.value,
			// "bargainId": 10,
			"userAddressId": addressId.value
		}).then(res => {
			// console.log(JSON.stringify(res))
			orderCode.value = res.data.orderCode;
			// payTotal.value=res.data.amount;
			payHave.value = true;
		})
		// payHave.value = true;
	};
	const closePayPop = () => {
		payHave.value = false;
	};
	const openAddressPop = () => {
		addressHave.value = true;
	};
	const closeAddressPop = () => {
		addressHave.value = false;
	};
	onLoad((options) => {
		if (options.bargainId) {
			// console.log(options.bargainId)
			bargainId.value = options.bargainId;
			buyer2Pay(bargainId.value).then(res => {
				// console.log(JSON.stringify(res))
				let buyVo = res.data;
				productName.value = buyVo.productName;
				crownNumbers.value = buyVo.crownNumbers;
				amount.value = buyVo.amount || 0.1;
				total.value = buyVo.total || 0.1;
			})
		}
		addressList().then(res => {
			// console.log(JSON.stringify(res))
			let objList = res.data;
			objList.forEach(obj => {
				if (obj.isDefault) {
					ifHaveAddress.value = true;
					addressId.value = obj.id + '';
					receiverName.value = obj.receiverName;
					receiverPhone.value = obj.receiverPhone;
					addressName.value = obj.province + obj.city + obj.district + obj.detailAddress;
				}
			})

		})
	})
</script>

<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 750rpx;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 4rpx solid #F3F3F3;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-left: 244rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 28rpx;
			overflow-y: auto;
			background: #F8F8F8;

			.view-dizhi-box {
				width: 694rpx;
				margin-top: 32rpx;
				padding: 20rpx;
				border-radius: 12rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;
				align-items: center;

				.view-little-dizhi {
					// border: 1rpx solid;
					width: 600rpx;

					.view-moren {
						width: 96rpx;
						height: 48rpx;
						background: #FFC400;
						border-radius: 12rpx 0rpx 12rpx 0rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 600;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						position: absolute;
						left: 0rpx;
						top: 0rpx;
					}



					.view-dizhi {
						font-weight: 600;
						width: 600rpx;
						// border: 1rpx solid;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
						display: flex;
						align-items: flex-start;
						flex-direction: row;
						position: relative;

						.image-dizhi {
							flex: 0 0 30rpx;
							height: 32rpx;
							padding-right: 6rpx;
							vertical-align: top;
						}
					}

					.view-ope {
						display: flex;
						align-items: center;
						margin-top: 22rpx;
						position: relative;

						.text-nicheng {
							font-weight: 400;
							font-size: 28rpx;
							color: #ABABAB;
							line-height: 28rpx;
							margin-right: 20rpx;
						}
					}
				}

				.image-enter {
					width: 16rpx;
					height: 24rpx;
					margin-left: 20rpx;
				}

			}

			.view-dizhi-box-wei {
				width: 694rpx;
				height: 112rpx;
				margin-top: 32rpx;
				// margin-left: 30rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				.image-dizhi {
					width: 26rpx;
					height: 32rpx;
					margin-left: 20rpx;
				}

				.view-dizhi {
					font-weight: 600;
					font-size: 32rpx;
					color: #FFC400;
					line-height: 32rpx;
					display: flex;
					flex-direction: row;
					margin-left: 8rpx;


				}

				.image-enter {
					width: 16rpx;
					height: 24rpx;
					margin-left: 400rpx;
				}
			}

			.view-spxx {
				width: 694rpx;
				// height: 456rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
				border-radius: 12rpx;
				margin-top: 20rpx;
				padding: 28rpx 20rpx;

				.text-mc {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-gh {
					display: block;
					margin-top: 16rpx;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 36rpx;
				}

				.view-num-list {
					width: 654rpx;
					margin-top: 10rpx;
					display: flex;
					flex-wrap: wrap;

					.text-number {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 36rpx;
						// margin-left: 10rpx;
						margin-right: 15rpx;
					}
				}

				.view-mc {
					width: 654rpx;
					height: 35rpx;
					margin-top: 30rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;

					.view-hei {
						font-weight: 400;
						font-size: 28rpx;
						color: #111118;
						line-height: 28rpx;
					}

					.view-hong {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 34rpx;
					}
				}

			}


		}

		.foot-button {
			width: 750rpx;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.label-zhifu {
				width: 694rpx;
				height: 90rpx;
				margin-left: 28rpx;
				margin-top: 24rpx;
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
</style>