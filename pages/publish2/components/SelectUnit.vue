<!-- 选择单位 -->
<template>
	<uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
		<view class="pop-header">
			选择单位
			<uni-icons type="closeempty" size="24" @tap="closePop" color="#999"></uni-icons>
		</view>
		<view class="pop-body">
			<uni-data-checkbox class="redefine-checkbox" @change="checkboxChange" v-model="unit" :localdata="unitList" />
		</view>
	</uni-popup>
</template>


<script setup>
	import { computed, ref } from "vue"
	const emits = defineEmits(['callBack'])
	const popup = ref(null)
	const unit = ref('')
	const unitList = ref([])
	const UNIT_ARR = ref([])
	// const UNIT_ARR = ['张','组','刀','捆','版','本','套','枚','包','盒','箱','卷','件','条','封','个']
	// unitList.value = UNIT_ARR.map((text, i) => ({ text, value: text }))


	const openPop = (v) => {
		// console.log(v)
		let _unitList = []
		if (v.tabCategoryType === 'gold_coin') {
			_unitList = ['枚', '板', '套', '对']
		} else if (v.tabCategoryType === 'common_coin') {
			_unitList = ['枚', '对', '套', '卷', '盒', '件', '本(册)', '包']
		} else {
			_unitList = ['张', '组', '刀', '捆']
		}
		unitList.value = _unitList.map((text, i) => ({ text, value: text }))

		unit.value = v.unit
		popup.value.open()
	}

	const closePop = () => {
		popup.value.close()
	}
	const checkboxChange = (e) => {
		emits('callBack', e.detail.data.text)
		closePop()
	}

	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.custom-popup {
		.redefine-checkbox {
			background: #fff;
			border-radius: 12rpx;
			padding: 0 24rpx;

			::v-deep {
				.checklist-text {
					font-size: 28rpx !important;
					color: #333 !important;
				}

				.is-checked {
					.radio__inner {
						background: url('/static/images/information/checked-w.png') no-repeat;
						background-size: 100% 100%;
						border: none;

						.radio__inner-icon {
							display: none;
						}
					}

					.checklist-text {
						color: #FFC400 !important;
					}
				}

				.checklist-group {
					display: block !important;
				}

				.checklist-box {
					padding: 24rpx 0;
					margin: 0;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.radio__inner {
					order: 3;
				}
			}
		}

		::v-deep {
			.uni-popup__wrapper {
				background: #F8F8F8 !important;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
			}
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

			.uniui-closeempty {
				position: absolute;
				right: 24rpx;
				top: 0;
			}
		}

		.pop-body {
			overflow-y: auto;
			padding: 0 28rpx 30rpx 28rpx;
			max-height: 85vh;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			background: #F8F8F8;
			border-radius: 0 0 20rpx 20rpx;
		}
	}
</style>