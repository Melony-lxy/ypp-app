<!-- 编辑 -->
<template>
	<uni-popup ref="popup" class="edit-custom-popup" type="top" :animation="false">
		<custom-nav-bar>参数</custom-nav-bar>

		<view class="pop-body">
			<view class="section-box">
				<view class="fh-item">
					<view class="left">标签</view>
					<view class="right">{{ data.markInfo }}</view>
				</view>
				<view class="fh-item">
					<view class="left">单位</view>
					<view class="right" @tap="selectUnitDom.openPop({ tabCategoryType, unit: data.unit })">
						<text v-if="data.unit" style="color:#2C2E3A">{{ data.unit }}</text>
						<text v-else>请选择</text>
						<uni-icons type="right" size="14" color="#C2C2C2"></uni-icons>
					</view>
				</view>
				<view class="fh-item">
					<view class="left">数量</view>
					<view class="right">
						<input class="input normal" type="digit" placeholder="请输入数量" v-model="data.identifyQuantity" @input="handleQuantityInput">
					</view>
				</view>
				<view class="fh-item" v-if="showMinimum">
					<view class="left">最小确认数量</view>
					<view class="right">
						<input class="input normal" type="digit" placeholder="请输入最小确认数量" v-model="data.minimumConfirmationQuantity" @input="handleMinQuantityInput">
					</view>
				</view>
				<view class="fh-item">
					<view class="left">交易单价</view>
					<view class="right"><input class="input speInput" type="digit" placeholder="请输入交易单价" v-model.number="data.transactionUnitPrice"><text class="unit">¥</text></view>
				</view>
				<block v-if="data.identifyQuantity &&  data.transactionUnitPrice">
					<view class="fh-item">
						<view class="left">总价值</view>
						<view class="right" style="text-align: right;">
							<text style="font-size: 34rpx; color: #FF5500; font-weight: 600;">¥{{ (data.transactionUnitPrice*data.identifyQuantity).toFixed(2) }}</text>
						</view>
					</view>
					<!-- <view class="total-summary">
				¥{{ data.transactionUnitPrice }}/{{ data.unit }} x{{ data.identifyQuantity }}{{ data.unit }}
			</view> -->
				</block>
			</view>

			<view class="action-row">
				<button class="btn" @click="closePop($parent)">取消</button>
				<button class="btn btn-confirm" @click="submitHandle($parent)">确认</button>
			</view>
		</view>
	</uni-popup>
	<!-- 选择单位 -->

	<SelectUnit ref="selectUnitDom" @callBack="getUnit" />

</template>


<script setup>
	import { computed, ref, reactive } from "vue"
	import SelectUnit from '../components/SelectUnit.vue'
	const selectUnitDom = ref(null)
	const emits = defineEmits(['callBack'])
	const popup = ref(null)
	const uploadImg = ref(null)
	const data = ref(null)
	const tabCategoryType = ref('')

	defineProps({
		showMinimum: {
			type: Boolean,
			default: true
		}
	})

	const imageTotal = computed(() => {
		return uploadImg.value?._tempFiles.length || 0
	})
	const openPop = (v) => {
		tabCategoryType.value = v.tabCategoryType
		popup.value.open()
		data.value = v
	}

	const getUnit = (_v) => {
		data.value.unit = _v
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
		let params = Object.assign(data.value)
		delete params.markInfo
		emits('callBack', params)
		closePop()
	}

	const handleQuantityInput = (e) => {
		let value = e.detail.value
		value = value.replace(/[^\d]/g, '')
		data.value.identifyQuantity = value
		data.value.minimumConfirmationQuantity = value
	}
	const handleMinQuantityInput = (e) => {
		let value = e.detail.value
		value = value.replace(/[^\d]/g, '')
		data.value.minimumConfirmationQuantity = value
	}

	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.edit-custom-popup {
		.total-summary {
			height: 56rpx;
			line-height: 56rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			text-align: right;
			margin-bottom: 24rpx;
		}

		::v-deep .input-placeholder {
			color: #ABABAB;
			font-weight: normal;
			font-size: 26rpx;
			margin-top: 10rpx;
		}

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


		.view-rate {
			padding-bottom: 12rpx;

			::v-deep {
				.view-rate-little {
					display: block;
					background: #fff;
				}

				.view-rate-little {
					display: block;
					width: auto !important;

					.label-common {
						display: inline-block !important;
						margin-bottom: 8rpx;
						background: #F8F8F8;
					}
				}
			}
		}

		.pop-body {
			overflow-y: auto;
			padding: 0 28rpx 30rpx 28rpx;
			// max-height: 80vh;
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

			.spe-textare {
				::v-deep {
					.uni-easyinput__content {
						border: none !important;
					}

					.uni-easyinput__content-textarea {
						padding: 0 !important;
						font-size: 26rpx;
					}

					.uni-easyinput__placeholder-class {
						font-size: 26rpx;
						color: #C2C2C2;
						font-weight: 400;
					}
				}
			}

			.title-h2 {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				padding: 32rpx 0 12rpx;

				uni-text {
					font-weight: 400;
					font-size: 24rpx;
					color: #C2C2C2;
				}
			}

			.radio-box {
				.radio-cell {
					height: 50rpx;
					line-height: 50rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					display: inline-block;
					padding: 0 18rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3B;
					margin-right: 28rpx;

					.tip {
						font-weight: 400;
						font-size: 20rpx;
						color: #FF5500;
					}

					&.active {
						background: #FDF1DE;
						color: #B6803C;
					}
				}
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

					&.normal {
						font-weight: normal;
					}
				}

				.goods-state {
					height: 50rpx;
					background: #FFF0DC;
					border-radius: 12rpx;
					padding: 0 14rpx;
					color: #BF7D2B;
					font-size: 26rpx;
					margin-left: 12rpx;
				}

				&:last-child {
					border: none;
				}

				.left {
					color: #2C2E3A;

					.info {
						color: #ABABAB;
						font-size: 28rpx;
						font-weight: 400;
						margin-left: 6rpx;
					}
				}

				.right {
					text-align: right;
					color: #ABABAB;
					flex: 1;
					margin-left: 34rpx;
				}

				.select-btn {
					.uni-icons {
						display: inline-block;
						vertical-align: middle;
						margin: -5rpx 0 0 4rpx;
					}
				}
			}
		}

		::v-deep {
			.speInput .uni-input-input {
				color: #FF5500;
			}

			.normal .uni-input-input {
				color: #2C2E3A;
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

	.section-box {
		margin-bottom: 20rpx;
		padding: 2rpx 20rpx 40rpx;
		background: #fff;
		border-radius: 12rpx;

		::v-deep {
			.uni-forms-item__label uni-text {
				white-space: nowrap
			}

			.uni-forms-item {
				// border-bottom: 2rpx solid #F3F3F3;
				padding: 20rpx 0;
				margin: 0;

			}

			.is-input-border,
			.uni-select__input-box {
				// text-align: right;
			}

			.uni-textarea-textarea {
				font-size: 28rpx;
			}

			.uni-easyinput__placeholder-class {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
			}

		}
	}

	.subimt-btn {
		height: 90rpx;
		line-height: 90rpx;
		background: #ffc400;
		border-radius: 52rpx;
		text-align: center;
		font-weight: 600;
		font-size: 32rpx;
		color: #fff;
		margin: 0 28rpx;
		display: block;
		letter-spacing: 3rpx;
		margin-top: 50rpx;

		&:after {
			display: none;
		}

		&:active {
			opacity: 0.9;
		}
	}
</style>