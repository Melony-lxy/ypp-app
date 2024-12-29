<!-- 编辑 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="top" :animation="false">
	<custom-nav-bar>参数</custom-nav-bar>
	
    <view class="pop-body">
	   <view class="section-box">
		   <view class="fh-item">
		     <view class="left">标签 <text class="info">{{ data.bankNoteNumberTags }}</text></view>
		     <view class="right">
		       <view class="select-btn"><uni-icons color="#C2C2C2" custom-prefix="custom-icon" type="right"
		           size="18"></uni-icons></view>
		     </view>
		   </view>
	   </view>
      <view class="section-box">
		<view class="fh-item">
		  <view class="left">藏品数量</view>
		  <view class="right">{{ data.productQuantity }}</view>
		</view>
		<view class="fh-item">
		  <view class="left">最小确认数量</view>
		  <view class="right">{{ minimumConfirmationQuantity }}</view>
		</view>
		<view class="fh-item">
		  <view class="left">交易单价</view>
		  <view class="right"><input class="input" type="number" v-model="data.transactionUnitPrice"><text class="unit">¥</text></view>
		</view>
		<view class="fh-item" style="display: block;">
		  <view class="left">品相</view>
		  <view>
			<AppearanceSelect :appearanceName="data.productCondition" @updateAppearance="updateAppearanceId" />	
		  </view>
		</view>
				
		<view class="fh-item" style="border-bottom: none;">
		  <view class="left">鉴定机构</view>
		  <view class="right" style="text-align: left;"> 
<!-- 			  <view class="radio-box">
			    <view class="radio-cell" v-for="item in gradeLevelList" :class="(item.value === data.appraisalInstitution) && 'active'" @click="checkChange('appraisalInstitution', item.value)">{{ item.name }}</view>
			  </view> -->
		  </view>
		</view>
		<RateSelect 
		  :rateId="data.appraisalInstitutionId" 
		  :selectedLabelRateIndex="selectedLabelRateIndex" 
		  :selectedLabelRateIndex2="selectedLabelRateIndex2" 
		  @updateRate="updateRateId" />
      </view>
	  
	   <view class="section-box" style="padding-bottom: 24rpx;">
		   <view class="title-h2">添加号码详情</view>
		   <view>{{ joinBankNoteNumber(data.bankNoteNumberDetails) }}</view>
		   <!-- <uni-easyinput class="spe-textare" type="textarea" v-model="formData.numbersDesc"
		     placeholder="填写" /> -->
		   <!-- <view style="color: #C2C2C2; font-size: 24rpx;">添加主图({{imageTotal}}/1)</view> -->
		   <!-- <custom-upload-image ref="uploadImg" :MAX_COUNT="4" /> -->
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
import RateSelect from '@/components/rateSelect/RateSelect.vue'
import AppearanceSelect from '@/components/appearanceSelect/AppearanceSelect.vue'
const emits = defineEmits(['callBack'])
const popup = ref(null)
const uploadImg = ref(null)
const productConditionList = ref([{name: '全品', value: 0 }, {name: '上品 ', value: 1 }, {name: '中品 ', value: 2 }, {name: '差品 ', value: 3 }])
const gradeLevelList = ref([{name: '未评级', value: 1 }, {name: 'PMG评级', value: 2 }, {name: 'ACG评级', value: 3}])
const data = ref(null)
const selectedLabelRateIndex = ref(null)
const selectedLabelRateIndex2 = ref(null)
const apearanceName = ref('')
const map_productCondition = {
	0: '全品',
	1: '上品',
	2: '中品',
	3: '差品'
}

const imageTotal = computed(() => {
	return uploadImg.value?._tempFiles.length || 0
})
const openPop = (v) => {
  popup.value.open()
  data.value = v
}

const updateAppearanceId = (v)=> {
	data.value.productCondition = v
}

const minimumConfirmationQuantity = computed(() => {
	const bankNoteNumberDetails = data.value.bankNoteNumberDetails || []
	return bankNoteNumberDetails.split(',').length
})

const joinBankNoteNumber = (str) => {
  const toArr = str.split(',')
  return toArr.join('、') || ''
}

//鉴定机构
const updateRateId = (appraisalInstitutionId, index, index2) => {
	console.log(appraisalInstitutionId, index, index2)
	data.value.appraisalInstitutionId = appraisalInstitutionId
	// selectedLabelRateIndex.value = index;
	// selectedLabelRateIndex2.value = index2;
	// addForm.value.rateId = id;
}

const closePop = () => {
  popup.value.close()
}

const checkChange = (props, value) => {
  data.value[props] = value
}
const submitHandle = (parent) => {
	console.log(parent.isShowEdit)
	const { transactionUnitPrice, productCondition, appraisalInstitutionId } = data.value
	const params = {
		minimumConfirmationQuantity: minimumConfirmationQuantity.value,
		transactionUnitPrice,
		productCondition,
		appraisalInstitutionId
	}

	emits('callBack', params)
	closePop()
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
	
	.title { flex: 1; text-align: center;}
	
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
		.label-common{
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
	  max-height: 80vh;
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
		  
		  &:after { display: none;}
		  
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
		.unit { color: #FF5500; font-weight: 600; margin-left: 10rpx;}
	  	.input { display: inline-block; vertical-align: middle; margin-top: -10rpx; font-weight: 600;}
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
	.uni-input-input { color: #FF5500;}
	.custom-nav-bar {background: #F8F8F8;}
    .uni-popup__wrapper {
	  background: #fff !important;
	  border-radius: 0rpx 0rpx 20rpx 20rpx;
    }
	.custom-nav-bar { border-bottom: none;}
	
  }
}

.section-box {
    margin-bottom: 20rpx;
	padding: 2rpx 20rpx;
	background: #fff;
	border-radius: 12rpx;

    ::v-deep {
	  .uni-forms-item__label uni-text { white-space: nowrap}
	  .uni-forms-item {
		 // border-bottom: 2rpx solid #F3F3F3;
		 padding: 20rpx 0;
		 margin: 0;

	  }
      .is-input-border, .uni-select__input-box {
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
