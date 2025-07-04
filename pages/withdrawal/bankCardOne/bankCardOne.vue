<template>
	<view class="view-bankcard-one">
		<view class="view-head">
			<image class="image-back" @click="clickBack" src="/static/images/head/back_image.png"></image>
			<view class="view-txyhk">提现银行卡</view>
			<view class="view-jcbd" @click="clickUnbind">解除绑定</view>
		</view>
		<view class="view-ka" :style="{background: bankVo?.backgroundColor}">
			<label class="label-mrtxk" v-if="isSettleDefault">默认提现卡</label>
			<view class="view-yhbz">
				<image class="image-yhb" :src="bankVo?.backgroundImageUrl"></image>
				<view>{{bankVo.bankName}}</view>
			</view>
			<view class="view-cxk">储蓄卡</view>
			<view class="view-kh" v-if="!ifSHowWan">•••• •••• •••• {{bankVo?.cardNo.slice(-4)}}</view>
			<view class="view-kh" v-if="ifSHowWan">{{ bankVo?.cardNo ? bankVo.cardNo.replace(/(.{4})/g, '$1 ') : '' }}</view>
			<image :src="bankVo?.backgroundImageUrl" class="image-bank-biao" mode="heightFix"></image>
		</view>
		<view class="view-mr" v-if="!isSettleDefault" @click="clickSetDefault">
			<image class="image-dui" src="/static/images/pay/yuan_unselect.png"></image>
			<view class="view-sztxk">设置为默认提现卡</view>
		</view>
		<view class="view-ckkh" @click="clickOpenKh">查看完整卡号</view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow, onLoad } from "@dcloudio/uni-app";
	import { changeDefaultBankCard, unlinkBankCard } from '@/api/pay/pay.js';

	const bankVo = ref(null);
	const ifSHowWan = ref(false);
	const isSettleDefault = ref(false);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	};

	const clickSetDefault = () => {
		changeDefaultBankCard({ cardNo: bankVo.value.cardNo }).then(res => {
			if (res.code == 200) {
				isSettleDefault.value = true;
			}
		})
	};
	const clickUnbind = () => {
		if (isSettleDefault.value) {
			uni.showToast({ icon: 'none', title: '默认卡不能解绑' });
			return;
		}
		unlinkBankCard({ cardNo: bankVo.value.cardNo }).then(res => {
			if (res.code == 200) {
				clickBack();
			}
		})
	};
	const clickOpenKh = () => {
		ifSHowWan.value = true;
	};
	onLoad((options) => {
		bankVo.value = JSON.parse(decodeURIComponent(options.bankStr));
		isSettleDefault.value = bankVo.value.isSettleDefault == 'Y' ? true : false;
		console.log("bankVo.value: " + JSON.stringify(bankVo.value));
	});
</script>

<style scoped lang="scss">
	.view-bankcard-one {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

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

			.view-jcbd {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				position: absolute;
				right: 28rpx;
				top: 130rpx;
			}
		}

		.view-ka {
			height: 306rpx;
			background: #E45256;
			border-radius: 12rpx;
			margin: 20rpx 28rpx;
			display: flex;
			flex-direction: column;
			position: relative;

			.label-mrtxk {
				width: 162rpx;
				height: 54rpx;
				background: rgba(255, 255, 255, 0.3);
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
					// border: 1rpx solid;
					border-radius: 100%;
					background: #FFFFFF;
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

		.view-mr {
			display: flex;
			align-items: center;
			padding-left: 28rpx;

			.view-sztxk {
				font-weight: 400;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.image-dui {
				width: 30rpx;
				height: 30rpx;
				margin-right: 6rpx;
			}
		}

		.view-ckkh {
			width: 310rpx;
			height: 78rpx;
			background: #FFC400;
			border-radius: 44rpx;
			font-weight: 500;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			margin: 28rpx auto;
		}
	}
</style>