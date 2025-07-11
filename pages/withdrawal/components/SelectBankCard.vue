<!-- 平台介入 -->
<template>
	<uni-popup ref="popup" type="bottom" :safeArea="false">
		<view class="tixian-popup">
			<view class="pop-header">
				<view class="head-title">选择提现到账账户</view>
				<image class="image-close" src="/static/images/head/close_grey.png" @click="closePop"></image>
			</view>

			<view class="pop-body">
				<view class="between-style view-ka-box" v-for="(bank, i) in bankCardList" @click="setBankId(bank)" :key="`b-${i}`">
					<view class="center-style">
						<image class="bank-logo" :src="bank.backgroundImageUrl"></image>
						<text class="bank-name">{{ bank.bankName }}({{bank.cardNo.slice(-4)}}) </text>
					</view>
					<image class="image-dui" v-if="bank.cardNo==selectNo" src="/static/images/information/checkbox.png"></image>
				</view>

				<view class="between-style view-ka-box" style="border-bottom: none; margin-bottom: 100rpx;" @click="clickBdyhk">
					<view class="center-style">
						<image class="image-add" src="/static/images/information/add-icon.png"></image>
						<text>添加银行卡</text>
					</view>
					<image class="image-kuo" src="/static/images/mine/extend-light-grey.png"></image>
				</view>
			</view>
		</view>
	</uni-popup>
</template>

<script setup>
	import { computed, ref } from "vue";
	import { onShow, onLoad } from "@dcloudio/uni-app";
	import { querySelfBankCard } from '@/api/pay/pay.js';
	import store from '@/store';
	const businessType = computed(() => store.state.user.businessType);
	const emits = defineEmits(['callBack']);

	const selectNo = ref('');
	const bankCardList = ref([]);
	const currentBankId = ref('123')
	const popup = ref(null);
	const openPop = (data) => {
		popup.value.open()
	}

	const closePop = () => {
		popup.value.close()
	}

	const setBankId = (bank) => {
		selectNo.value = bank.cardNo;
		emits('callBack', bank)
		closePop()
	}

	const clickBdyhk = () => {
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

	const findBankCardList = (ifSend) => {
		querySelfBankCard({}).then(res => {
			res.data.forEach(p => {
				if (p.isSettleDefault == 'Y') {
					selectNo.value = p.cardNo;
					if (ifSend) {
						emits('callBack', p)
					}
				}
			});
			bankCardList.value = [...res.data];
		})
	};

	onLoad(() => {
		findBankCardList(true);
	});
	onShow(() => {
		findBankCardList(false);
	});

	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.tixian-popup {
		width: 750rpx;
		max-height: 80vh;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;

		.pop-header {
			position: relative;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-top: 32rpx;
			margin-bottom: 4rpx;
			height: 34rpx;

			.head-title {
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

		.pop-body {
			overflow-y: auto;

			.between-style {
				display: flex;
				align-items: center;
				justify-content: space-between;
			}

			.center-style {
				display: flex;
				align-items: center;
			}

			.bank-logo {
				width: 40rpx;
				height: 40rpx;
				background: #FFFFFF;
				margin-right: 8rpx;
				// border: 1rpx solid;
			}

			.view-ka-box {
				padding: 40rpx 28rpx;
				border-bottom: 2rpx solid #F3F3F3;
			}

			.image-dui {
				width: 30rpx;
				height: 30rpx;
			}

			.image-add {
				width: 30rpx;
				height: 30rpx;
				margin-right: 8rpx;
			}

			.image-kuo {
				width: 16rpx;
				height: 24rpx;
			}
		}


	}
</style>