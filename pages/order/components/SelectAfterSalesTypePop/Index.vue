<!-- 选择售后类型 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
    <view class="pop-header">
		<view class="icon-cell">
			<uni-icons v-if="showType === 2" @click="showType = 1" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="back" size="22"></uni-icons>
		</view>
		<view class="title">{{ title }}</view> 
		<view class="icon-cell">
			<uni-icons @click="closeHandle" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty" size="22"></uni-icons>
		</view>
	</view>
    
	<view class="pop-body">
	    <!-- 选择售后类型pop -->
	    <SelectAfterSalesType v-show="showType === 1" @nextCallback="nextStep" />
	    <confirmRefundInformation v-show="showType === 2" :_afterSalesType="_afterSalesType" />
	</view>
  </uni-popup>
</template>

<script setup>
import { computed, ref, nextTick } from "vue"
import SelectAfterSalesType from './SelectAfterSalesType.vue'
import confirmRefundInformation from './confirmRefundInformation.vue'
const emit = defineEmits(['closePop'])
const popup = ref(null)
const showType = ref(1) //2=>下一步: 确认退款信息
const _afterSalesType = ref(1)
const title = computed(() => {
	return showType.value === 1 ? '选择售后类型' : '确认退款信息'
})
const openPop = () => {
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}

const nextStep = (afterSalesType) => {
	_afterSalesType.value = afterSalesType
	showType.value = 2
}

const closeHandle = () => {
	closePop()
	setTimeout(() => {
	  emit('closePop', false)
	}, 500)
}
defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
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
	
	.close-btn {
		line-height: 50rpx;
	}
  }
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 30rpx 28rpx;
	  // max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  
	  .section-box {
		background: #fff;
		border-radius: 12rpx;
		padding: 20rpx;
		margin-bottom: 20rpx;
		
		::v-deep {
			.is-input-border {
				background: #F8F8F8;
				border-radius: 10rpx;
				border: 1rpx solid #DFE0E3;
			}
			.uni-textarea-textarea { font-size: 28rpx;}
			.uni-easyinput__placeholder-class {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
			}
			.checklist-group .checklist-box.is--default .radio__inner {
				border: none;
				width: 28rpx;
				height: 28rpx;
				border: 2rpx solid #ABABAB;
			}
			.checklist-group .checklist-box.is--default.is-checked {
				.radio__inner {
					background: #FFC400 url('../../../../static/images/order/checked.png') no-repeat center center;
					background-size: 100% auto;
					border: none;
				
					.radio__inner-icon { display: none;}
				}
				 .checklist-text { color: #2C2E3A;}
			}
			.checklist-group {
				display: block !important;
				
				.checklist-box {
				  padding:  10rpx 0;
				}
				.checklist-text {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;	
				}
			}
			.uni-forms-item__label {
				display: none;
			}
		}
		.header-title {
			font-weight: 600;
			font-size: 30rpx;
			color: #2C2E3A;
			margin-bottom: 20rpx;
			
			.tip {
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				margin-left: 10rpx;
			}
		}
		
		.type-list {
			.cell {
				width: 170rpx;
				text-align: center;
				margin-right: 80rpx;
				display: inline-block;
				
				.tip {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
				}
				.btn-cell {
				  font-size: 28rpx;
				  padding: 0;
				  width: 168rpx;
				  height: 56rpx;
				  line-height: 56rpx;
				  border-radius: 12rpx;
				  border: 2rpx solid #D8D8D8;
				  margin-bottom: 4rpx;
				  
				  &::after { display: none;}
				  
				  &.active {
					color: #fff;
					background: #FFC400;
					border: none;
				  }
				}
			}
		}
	  }
  }
  ::v-deep {
    .uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;
    }
  }

  .subimt-btn {
    height: 104rpx;
    line-height: 104rpx;
    background: #ffc400;
    border-radius: 52rpx;
    text-align: center;
    font-weight: 600;
    font-size: 34rpx;
    color: #fff;
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
