<!-- 编辑 -->
<template>
	<uni-popup ref="popup" class="custom-popup" type="top" :animation="false">
		<custom-nav-bar>参数</custom-nav-bar>

		<view class="pop-body">
			<view class="section-box">
				<view class="fh-item">
					<view class="left">藏品数量</view>
					<view class="right">{{ data.productQuantity }}{{getUnitByNumType(data.consecutiveNumType)}}</view>
				</view>
				<!-- <view class="fh-item">
					<view class="left">最小确认数量</view>
					<view class="right">{{ data.minimumConfirmationQuantity }}{{getUnitByNumType(data.consecutiveNumType)}}</view>
				</view> -->
				<view class="fh-item">
					<view class="left">交易单价</view>
					<view class="right">
						<input class="input" type="number" v-model="data.transactionUnitPrice">
						<text class="unit">¥</text>
					</view>
				</view>
			</view>

			<view class="section-box" style="padding-bottom: 60rpx;">
				<view class="title-h2">添加号码详情</view>
				<view style="max-height: 400rpx; overflow-y:auto; white-space: pre-line;">{{ getPublishPackageItemDTOList(data.consecutiveNumType, data.headTailBookNoteNumDetailsList) }}</view>
			</view>

			<view class="action-row">
				<button class="btn" @click="closePop($parent)">取消</button>
				<button class="btn btn-confirm" @click="submitHandle($parent)">确认</button>
			</view>

		</view>
	</uni-popup>
</template>


<script setup>
	import { computed, ref, reactive } from "vue"
	import AppearanceSelect from '@/components/appearanceSelect/AppearanceSelect.vue'
	const emits = defineEmits(['callBack'])
	const popup = ref(null)
	const uploadImg = ref(null)
	const data = ref(null)
	import { getUnitByNumType, getPublishPackageItemDTOList } from '@/utils/common.js'

	const imageTotal = computed(() => {
		return uploadImg.value?._tempFiles.length || 0
	})
	const openPop = (v) => {
		popup.value.open()
		data.value = v
	}

	// const minimumConfirmationQuantity = computed(() => {
	// 	const bankNoteNumberDetails = data.value.bankNoteNumberDetails || []
	// 	return bankNoteNumberDetails.split(',').length
	// })

	const closePop = () => {
		popup.value.close()
	}

	const checkChange = (props, value) => {
		data.value[props] = value
	}
	const submitHandle = (parent) => {
		const { transactionUnitPrice } = data.value
		const params = {
			transactionUnitPrice,
		}

		emits('callBack', params)
		closePop()
	}
	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.custom-popup {

		.pop-body {
			overflow-y: auto;
			padding: 0 28rpx 30rpx 28rpx;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			background: #F8F8F8;
			border-radius: 0 0 20rpx 20rpx;

			.action-row {
				display: flex;
				padding: 24rpx 0;

				.btn {
					flex: 1;
					height: 84rpx;
					line-height: 84rpx;
					padding: 0;
					border-radius: 42rpx;
					border: 2rpx solid #FFC400;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFC400;
					background: #fff;
					margin: 0 16rpx;
					box-sizing: border-box;

					&:after {
						display: none;
					}

					&.btn-confirm {
						background: #FFC400;
						color: #fff;
					}
				}
			}

			.section-box {
				margin-bottom: 20rpx;
				padding: 2rpx 20rpx;
				background: #fff;
				border-radius: 12rpx;

				.title-h2 {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					padding: 32rpx 0 12rpx;
				}

				.fh-item {
					display: flex;
					justify-content: space-between;
					font-weight: 400;
					font-size: 28rpx;
					padding: 30rpx 0;
					border-bottom: 1rpx solid #F3F3F3;

					.unit {
						color: #FF5500;
						font-weight: 600;
						margin-left: 10rpx;
					}

					.input {
						display: inline-block;
						vertical-align: middle;
						margin-top: -10rpx;
						font-weight: 600;
					}

					&:last-child {
						border: none;
					}

					.left {
						color: #2C2E3A;
					}

					.right {
						text-align: right;
						color: #ABABAB;
						flex: 1;
					}

				}
			}

		}

		::v-deep {
			.uni-input-input {
				color: #FF5500;
			}

			.custom-nav-bar {
				background: #F8F8F8;
			}

			.uni-popup__wrapper {
				background: #fff !important;
				border-radius: 0rpx 0rpx 20rpx 20rpx;
			}

			.custom-nav-bar {
				border-bottom: none;
			}

		}
	}
</style>