<template>
	<view>
		<uni-popup ref="popAddress" type="bottom" @change="changePop" :safe-area="false">
			<view class="pop-zhifu-class">
				<view class="view-pop-head">
					<text class="text-tjshdz">选择地址</text>
					<image class="image-close" @click="clickClosePop" src="/static/images/head/close_grey.png"></image>
				</view>
				<label class="class-add-address" @click="clickAddressList">新增地址</label>
				<view class="view-body">
					<view class="view-dizhi-box" :class="[item.isDefault ? 'view-dizhi-box-yellow' : 'view-dizhi-box-white',selectId == item.id ? 'view-dizhi-box-select' : '']" @click="clickSelect(item)" v-for="(item,index) in addresssList" :key="index">
						<view class="view-moren" v-if="item.isDefault">默认</view>
						<view class="view-zhanwei" v-if="item.isDefault"></view>
						<view class="view-dizhi">
							<image class="image-dizhi" src="/static/images/order/address.png"></image>
							{{item.province}}{{item.city}}{{item.district}}{{item.detailAddress}}
						</view>
						<view class="view-ope">
							<text class="text-nicheng">{{item.receiverName}} {{item.receiverPhone}}</text>
							<image class="image-edit" @click.stop="clickAddressList" src="/static/images/head/brown_edit.png"></image>
							<text class="text-bianji" @click.stop="clickAddressList">编辑</text>
							<image class="image-shanchu" @click.stop="clickAddressList" src="/static/images/head/brown_delete.png"></image>
							<text class="text-shanchu" @click.stop="clickAddressList">删除</text>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>

</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { addressList } from '/api/trade/trade.js';
	const props = defineProps({
		addressId: {
			type: String,
			default: '',
		}
	});
	const popAddress = ref(null);
	const selectId = ref('');

	const addresssList = ref([]);

	const emit = defineEmits(['close', 'updateAddress']);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSelect = (item) => {
		// console.log(JSON.stringify(item))
		selectId.value = item.id;
		emit('updateAddress', item);
		emit('close');
	};

	const clickClosePop = () => {
		popAddress.value.close();
	};

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}
	const clickAddressList = () => {
		uni.navigateTo({
			url: '/pages/order/shippingAddress/index'
		})
	};

	onShow(() => {
		// console.log('onShow')
		addressList().then(res => {
			// console.log(JSON.stringify(res))
			addresssList.value = res.data;
		})
	})

	onMounted(() => {
		popAddress.value.open();
		if (props.addressId) {
			selectId.value = props.addressId;
		}
		addressList().then(res => {
			// console.log(JSON.stringify(res))
			addresssList.value = res.data;
		})
	})
</script>

<style scoped lang="scss">
	.pop-zhifu-class {
		width: 750rpx;
		height: 1000rpx;
		padding-top: 10rpx;
		background: #F8F8F8;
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
				margin-left: 320rpx;
			}

			.image-close {
				width: 34rpx;
				height: 34rpx;
				margin-left: 250rpx;
			}
		}

		.class-add-address {
			width: 694rpx;
			height: 90rpx;
			// margin-left: 10rpx;
			margin-top: 24rpx;
			// background: #FF5500;
			border-radius: 52rpx;
			border: 1rpx solid #FFC400;

			font-weight: 600;
			font-size: 30rpx;
			color: #FFC400;
			line-height: 30rpx;

			display: flex;
			align-items: center;
			justify-content: center;
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			overflow-y: scroll;
			// background: #F8F8F8;
			// border: 1rpx solid #FFC400;

			.view-dizhi-box-yellow {
				background: #FFFDF7;
			}

			.view-dizhi-box-white {
				background: #FFFFFF;
			}

			.view-dizhi-box-select {
				border: 1rpx solid #2C2E3B;
			}

			.view-dizhi-box {
				width: 694rpx;
				// height: 196rpx;
				margin-top: 32rpx;
				padding: 20rpx;
				border-radius: 12rpx;
				position: relative;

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
					// margin-bottom: 10rpx;
					position: absolute;
					left: 0rpx;
					top: 0rpx;
				}

				.view-zhanwei {
					height: 40rpx;
				}

				.view-dizhi {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					display: flex;
					align-items: flex-start;
					flex-direction: row;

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
					// padding-left: 20rpx;
					// padding-right: 20rpx;
					position: relative;

					.text-nicheng {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.image-edit {
						width: 28rpx;
						height: 28rpx;
						position: absolute;
						right: 180rpx;
					}

					.text-bianji {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						position: absolute;
						right: 120rpx;
					}

					.image-shanchu {
						width: 22rpx;
						height: 30rpx;
						position: absolute;
						right: 60rpx;
					}

					.text-shanchu {
						font-weight: 400;
						font-size: 26rpx;
						color: #BF7D2B;
						line-height: 26rpx;
						position: absolute;
						right: 0rpx;
					}
				}

			}

		}

	}
</style>