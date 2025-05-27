<template>
	<view class="view-sale">
		<view class="view-head">
			<image @click="backClick" class="image-head" src="/static/images/head/back_image.png"></image>
			<view class="text-th">确认购买</view>
		</view>
		<view class="view-body">
			<view class="view-dizhi-box" @click="openAddressPop">
				<template v-if="ifHaveAddress">
					<view>
						<view class="text-dizhi">
							<image class="image-dizhi" src="/static/images/order/address.png"></image>
							{{addressName}}
						</view>
						<view class="text-phone">
							{{receiverName}} {{receiverPhone}}
						</view>
					</view>
				</template>
				<template v-else>
					<view class="text-dizhi">
						<image class="image-dizhi" src="/static/images/order/address.png"></image>
						选择收货地址
					</view>
				</template>
				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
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
					<view class="view-qgsl">求购数量</view>
					<view class="view-shu-add">
						<image src="/static/images/consignmentWarehouse/subtract.png" @click="clickSubtract"></image>
						<view>{{quantity}}</view>
						<image src="/static/images/consignmentWarehouse/add.png" @click="clickAdd"></image>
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
			</view>
			<view class="center-style" style="margin-left: 28rpx; margin-top: 32rpx;">
				<image class="image-duihao" :src="1===1?'/static/images/login/xieyi_.png' : '/static/images/login/xieyi_unselect.png'" mode="widthFix"></image>
				<view class="gou-grey">支付即同意</view>
				<view class="gou-yellow">《寄售仓库规则》</view>
			</view>
		</view>
		<view class="view-foot">
			<label class="label-btn">立即支付¥1680</label>
		</view>
		<AddressPop v-if="addressHave" :addressId="addressId" @close="closeAddressPop" @updateAddress="updateAddress" />
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import AddressPop from '@/components/addressPop/AddressPop.vue';
	const addressHave = ref(false);
	const ifHaveAddress = ref(false);
	const addressName = ref('');
	const receiverName = ref('');
	const receiverPhone = ref('');
	const addressId = ref('');
	const quantity = ref(0);

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const openAddressPop = () => {
		addressHave.value = true;
	};
	const closeAddressPop = () => {
		addressHave.value = false;
	};
	const updateAddress = (obj) => {
		// console.log(JSON.stringify(obj))
		ifHaveAddress.value = true;
		addressId.value = obj.id + '';
		receiverName.value = obj.receiverName;
		receiverPhone.value = obj.receiverPhone;
		addressName.value = obj.province + obj.city + obj.district + obj.detailAddress;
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

			.view-dizhi-box {
				margin: 20rpx 28rpx 0;
				padding: 30rpx 28rpx;
				border-radius: 12rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: space-between;


				.text-dizhi {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-phone {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 22rpx;
				}

				.image-enter {
					width: 16rpx;
					height: 24rpx;
				}

				.image-dizhi {
					width: 26rpx;
					height: 30rpx;
				}

			}


			.view-product-box {
				padding: 24rpx 20rpx 52rpx;
				margin: 18rpx 28rpx 0;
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

			}

			.view-price-box {
				min-height: 458rpx;
				margin: 20rpx 28rpx 0;
				padding: 30rpx 28rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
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