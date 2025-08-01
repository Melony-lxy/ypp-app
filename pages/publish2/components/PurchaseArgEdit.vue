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
						<input class="input-black" type="digit" placeholder="请输入数量" v-model="data.identifyQuantity" @input="handleQuantityInput">
						<text v-if="data.unit" style="color:#2C2E3A; margin-left: 5rpx;">{{data.unit}}</text>
					</view>
				</view>
				<view class="fh-item" v-if="showMinimum">
					<view class="left">最小确认数量</view>
					<view class="right">
						<input class="input-black" type="digit" placeholder="请输入最小确认数量" v-model="data.minimumConfirmationQuantity" @input="handleMinQuantityInput">
						<text v-if="data.unit" style="color:#2C2E3A;margin-left: 5rpx;">{{data.unit}}</text>
					</view>
				</view>
				<view class="fh-item">
					<view class="left">交易单价</view>
					<view class="right">
						<input class="input-red" type="digit" placeholder="请输入交易单价" v-model.number="data.transactionUnitPrice">
						<text class="unit">¥</text>
					</view>
				</view>
				<block v-if="data.identifyQuantity &&  data.transactionUnitPrice">
					<view class="fh-item">
						<view class="left">总价值</view>
						<view class="right">
							<text style="font-size: 34rpx; color: #FF5500; font-weight: 600;">¥{{ (data.transactionUnitPrice*data.identifyQuantity).toFixed(2) }}</text>
						</view>
					</view>
				</block>
			</view>
			<view class="action-row">
				<button class="btn" @click="closePop($parent)">取消</button>
				<button class="btn btn-confirm" @click="submitHandle($parent)">确认</button>
			</view>
		</view>
	</uni-popup>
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

	const props=defineProps({
		showMinimum: {
			type: Boolean,
			default: true
		},
		ifSell: {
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
		if (props.ifSell) {
			data.value.minimumConfirmationQuantity = value
		}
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

		::v-deep .input-placeholder {
			color: #ABABAB;
			font-weight: normal;
			font-size: 26rpx;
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


		.pop-body {
			overflow-y: auto;
			padding: 0 28rpx 30rpx 28rpx;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			background: #F8F8F8;
			border-radius: 0 0 20rpx 20rpx;

			.section-box {
				margin-bottom: 20rpx;
				padding: 2rpx 20rpx 40rpx;
				background: #fff;
				border-radius: 12rpx;

				.fh-item {
					display: flex;
					justify-content: space-between;
					align-items: center;
					font-weight: 400;
					font-size: 28rpx;
					padding: 30rpx 0;
					border-bottom: 1rpx solid #F3F3F3;

					.unit {
						color: #FF5500;
						font-weight: 600;
						margin-left: 10rpx;
					}

					.input-black {
						color: #2C2E3A;
						font-weight: 600;
					}

					.input-red {
						color: #FF5500;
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
						display: flex;
						align-items: center;
					}
				}


			}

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



		}

		::v-deep {

			.custom-nav-bar {
				background: #F8F8F8;
			}

			.custom-nav-bar {
				border-bottom: none;
			}

		}
	}
</style>