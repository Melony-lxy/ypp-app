<template>
	<view class="view-bankcard-many">
		<view class="view-head">
			<image class="image-back" @click="clickBack" src="/static/images/head/back_image.png"></image>
			<view class="view-txyhk">提现银行卡</view>
		</view>
		<view class="view-body">
			<view class="view-ka" v-for="(item,index) in bankCardList" :style="{background: item.backgroundColor}" @click="clickJumpDetail(item)">
				<label class="label-mrtxk" v-if="item.isSettleDefault==='Y'">默认提现卡</label>
				<view class="view-yhbz">
					<image class="image-yhb" :src="item.backgroundImageUrl"></image>
					<view>{{item.bankName}}</view>
				</view>
				<view class="view-cxk">储蓄卡</view>
				<view class="view-kh">•••• •••• •••• {{item.cardNo.slice(-4)}}</view>
				<image :src="item.backgroundImageUrl" class="image-bank-biao" mode="heightFix"></image>
			</view>
			<view class="view-tjyhk" @click="clickJumpBand">
				<image class="image-add" src="/static/images/withdrawal/add-banknote.png"></image>
				添加银行卡
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow, onLoad } from "@dcloudio/uni-app";
	import store from '@/store';
	import { querySelfBankCard } from '@/api/pay/pay.js';
	const businessType = computed(() => store.state.user.businessType);
	const bankCardList = ref([]);
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const clickJumpBand = () => {
		console.log("businessType.value: " + JSON.stringify(businessType.value));
		if (!businessType.value || businessType.value == 0) {
			uni.navigateTo({
				url: '/pages/information/personalBankCard/index'
			})
		} else if (businessType.value == 1) {
			uni.navigateTo({
				url: '/pages/information/enterpriseBankCard/index'
			})
		}
	};
	const clickJumpDetail = (item) => {
		console.log("item: " + JSON.stringify(item));
		let bankStr = encodeURIComponent(JSON.stringify(item))
		uni.navigateTo({
			url: `/pages/withdrawal/bankCardOne/bankCardOne?bankStr=${bankStr}`
		})
	};
	const findBankCardList = () => {
		querySelfBankCard({}).then(res => {
			bankCardList.value = res.data;
		})
	};
	onShow(() => {
		findBankCardList();
	});
	onLoad(() => {
		findBankCardList();
	});
</script>

<style scoped lang="scss">
	.view-bankcard-many {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			position: relative;

			.image-back {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
				top: 118rpx;
			}

			.view-txyhk {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			background: #F8F8F8;
			display: flex;
			flex-direction: column;
			overflow-y: scroll;

			.view-ka {
				height: 220rpx;
				background: green;
				border-radius: 12rpx;
				margin: 20rpx 28rpx;
				display: flex;
				flex-direction: column;
				position: relative;
				flex-grow: 0;
				flex-shrink: 0;
				overflow: hidden;

				.label-mrtxk {
					width: 162rpx;
					height: 54rpx;
					background: rgba(255, 196, 0);
					border-radius: 0rpx 12rpx 0rpx 12rpx;
					font-weight: 600;
					font-size: 26rpx;
					color: #FFFFFF;
					line-height: 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					position: absolute;
					right: 0;
					top: 0;
					z-index: 10;
				}

				.view-yhbz {
					font-weight: 500;
					font-size: 32rpx;
					color: #FFFFFF;
					line-height: 32rpx;
					display: flex;
					align-items: center;
					margin-left: 30rpx;
					margin-top: 36rpx;

					.image-yhb {
						width: 64rpx;
						height: 64rpx;
						margin-right: 16rpx;
						background: #FFFFFF;
						border-radius: 40rpx;
					}
				}

				.view-cxk {
					font-weight: 500;
					font-size: 26rpx;
					color: #FFFFFF;
					line-height: 26rpx;
					margin-left: 110rpx;
					margin-top: 4rpx;
					opacity: 0.5;
				}

				.view-kh {
					margin-left: 110rpx;
					margin-top: 20rpx;
					font-weight: 500;
					font-size: 34rpx;
					color: #FFFFFF;
					line-height: 34rpx;
					display: flex;
					align-items: center;
				}

				.image-bank-biao {
					position: absolute;
					height: 140%;
					opacity: 0.1;
					right: 20rpx;
					z-index: 1;
					top: -20%;
					filter: brightness(0) invert(1);
				}
			}

			.view-tjyhk {
				margin: 0 28rpx 60rpx;
				height: 136rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 12rpx 0rpx rgba(44, 46, 58, 0.06);
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-grow: 0;
				flex-shrink: 0;

				.image-add {
					width: 32rpx;
					height: 32rpx;
					margin-right: 12rpx;
				}
			}
		}
	}
</style>