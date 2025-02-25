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
		<view class="select-aftersales" v-if="showType === 1">
		  <view class="section-box">
		    <view class="header-title">请选择售后类型</view>
		    <view class="type-list">
		      <view class="cell" v-for="(item, index) in typeList" :key="`t-${index}`"  @tap="setType(item.value)">
		        <button class="btn-cell" :class="item.value === formData.type && 'active'">{{ item.name }}</button>
		        <text class="tip">{{ item.des }}</text>
		      </view>
		    </view>
		  </view>
		
		  <view class="section-box" style="height: 832rpx;">
		    <view class="header-title">请选择退货原因</view>
		    <uni-forms :modelValue="formData" ref="formDom" :rules="rules">
		
		      <uni-forms-item label="" name="reason" required>
		        <uni-data-checkbox class="radio-define" v-model="formData.reason" @change="reaonChange" :localdata="(formData.type === 1 ) ? reBackReasonList : reBackReason2List" />
		      </uni-forms-item>
		
		   <!--   <block v-if="formData.reason === 14">
		        <uni-forms-item name="otherReasonDesc" label="" required>
		          <uni-easyinput type="textarea" v-model="formData.otherReasonDesc" placeholder="请输入您的退货原因" />
		        </uni-forms-item>
		      </block> -->
		      <view class="header-title">上传照片<text class="tip">*最多上传4张图片(选填)</text></view>
			  
		      <custom-upload-image ref="uploadImg" :MAX_COUNT="4" @callBack="getUploadImg" />
		    </uni-forms>
		  </view>
		
		  <button class="subimt-btn" @tap="nextStepEvent">下一步</button>
		</view>
		<view class="confirm-refund-information" v-if="showType === 2">
		  <view class="section-box">
			<block v-if="data.orderSource === '001'">
				<view class="info-row">商品名称：{{ data.productName }}</view>
				<SelectedCrownNumberList :data="data.crownNumbers" />
			</block>
		   <!-- 发布订单-->
		  <block v-if="data.orderSource === '002' || data.orderSource === '003'">
			 <view class="publish-pro-info" @click="goToPublishDetail">
				<view class="img-box">
				  <image class="img" :src="imageList[0]" mode="aspectFit"></image>
				</view>
				<view class="right-info">
				  <view class="title flex-item">{{ data.productName }}<uni-icons type="right" size="16" color="#ABABAB" /></view>
				  <view class="desc line2">{{ data.descriptionDetails }}</view>
				</view>
			  </view>
			  <view v-if="data.crownNumbers && data.crownNumbers.length" v-for="(item, i) in data.crownNumbers" :key="`list-${i}`">
				<BankNotes :data="item" />
			  </view>
		   </block>
			
		    <view class="ver-mid item-row">
		      <view>退款原因</view>
		      <view>{{ reasonTxt }}</view>
		    </view>
		    <!-- <view class="reason" v-if="formData.reason === 14">{{ formData.otherReasonDesc }}</view> -->
		    <view v-if="formData.submitAfterReasonPictUrls.length">退款上传图片</view>
			<custom-upload-image ref="uploadImg" style="margin-bottom: 12rpx;" :isNeedEdit="false" :uploadUrl="formData.submitAfterReasonPictUrls.join(',')" />
			  <!-- 仅退款可以修改金额 -->
			  <view class="ver-mid item-row" v-if="formData.type === 2">
				  <view class="label">退款金额</view>
				  <view class="value">
					   <input class="input" v-model="refundPrice" placeholder="请输入" />
					  <image class="edit" src="/static/images/order/edit-icon.png"></image>
				   </view>
			  </view>
		
			  <view class="ver-mid item-row">
				  <view class="label">退款总金额</view>
				  <view class="value">
					 <text class="refund-text">¥{{ refundPrice }}</text>
				   </view>
			  </view>	  
			  
		  </view>
		  <button class="subimt-btn" @click="submitApplyHandle">提交申请</button>
		</view>
	</view>
  </uni-popup>
</template>

<script setup>
import { computed, ref,reactive, nextTick } from "vue"
import { submitAfterSales, updateAfterSales } from '@/api/order/order.js'
import SelectedCrownNumberList from '../SelectedCrownNumberList.vue'
import BankNotes from "@/pages/information/goodsDetail/components/BankNotes.vue"
import { deepCopy } from "@/utils/common"
const emit = defineEmits(['closePop', 'callBack'])
const popup = ref(null)
const showType = ref(1) //2=>下一步: 确认退款信息
const _afterSalesType = ref(1)
const refundPrice = ref('')
const reasonTxt = ref('')
const data = ref(null)
const isUpdate = ref(false)
const afterSaleCode = ref('')
const typeList = ref([
  { value: 1, name: '退货退款', des: '已收到物品'},
  { value: 2, name: '仅退款', des: '未收到物品' }
])
//退货退款
const reBackReasonList = ref([
  { text: '与描述不符', value: 11 },
  { text: '物品损坏', value: 12 },
  { text: '不想要了', value: 13 },
  { text: '与商家协商一致', value: 14 }
])
//仅退款
const reBackReason2List = ref([
  { text: '未发货', value: 21 },
  { text: '未收到货', value: 22 },
  { text: '与商家协商一致', value: 23 }
])
const title = computed(() => {
  return showType.value === 1 ? '选择售后类型' : '确认退款信息'
})

const imageList = computed(() => {
	const { itemImageUrl, pictureDetails } = data.value
	const _itemImageUrl = itemImageUrl ? itemImageUrl.split(',') : []
	const _pictureDetails =  pictureDetails ? pictureDetails.split(',') : []
	return [..._itemImageUrl, ..._pictureDetails]
})
const openPop = (v, _isUpdate) => {
  data.value = deepCopy(v)
  isUpdate.value = _isUpdate
  if(_isUpdate) {
	formData.type = 2
	typeList.value = [{ value: 2, name: '仅退款', des: '未收到物品' }]
	const { afterSaleDetailVO = {}, afterSaleInfoVO ={} } = v
	afterSaleCode.value = afterSaleInfoVO.afterSaleCode || afterSaleDetailVO.afterSaleCode
  }
  if(v.trackingNumber) {
	reBackReason2List.value = [
		{ text: '未收到货', value: 22 },
		{ text: '与商家协商一致', value: 23 }
	]  
  } else {
	 reBackReason2List.value = [
		 { text: '未发货', value: 21 },
		 { text: '与商家协商一致', value: 23 }
	 ]
  }
  refundPrice.value = v.totalPrice
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}

const closeHandle = () => {
	closePop()
	setTimeout(() => {
	  emit('closePop', false)
	}, 500)
}
const formDom = ref(null)


const formData = reactive({
  type: 1,
  reason: '',
  // otherReasonDesc: '',
  submitAfterReasonPictUrls: []
})

const goToPublishDetail = () => {
	const { publishId, buyerUserId, sellerUserId, orderStatus } = data.value
	const url = `/pages/information/goodsDetail/index?id=${publishId}&finished=2&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=${orderStatus}`
	uni.navigateTo({ url })
}

//校验
const rules = ref({
  reason: {
    rules: [
      {
        required: true,
        errorMessage: '请选择退货原因',
      }
    ]
  },
  // otherReasonDesc: {
  //   rules: [
  //     {
  //       required: true,
  //       errorMessage: '请输入您的退货原因',
  //     }
  //   ]
  // }
})

const getUploadImg = (v) => {
  formData.submitAfterReasonPictUrls = v
}
const reaonChange = (v) => {
  reasonTxt.value = v.detail.data.text
}
const setType = (v) => {
  formData.reason = ''
  formData.type = v
}

const nextStepEvent = () => {
	formDom.value.validate().then(res => {
		showType.value = 2
	})
}

const submitApplyHandle = async() => {
	const { orderCode } = data.value
	const { type, reason, submitAfterReasonPictUrls } = formData
	let params = {
	  orderCode,
	  afterSaleTypeId: type,
	  afterSaleReasonId: reason,
	  // otherReasonDesc,
	  submitAfterReasonPictUrls: deepCopy(submitAfterReasonPictUrls),
	  refundAmt: refundPrice.value
	}
	if(isUpdate.value) { params.afterSaleCode = afterSaleCode.value || '' }
	const res = isUpdate.value ? await updateAfterSales(params) :  await submitAfterSales(params)
	if(res.code !== 200) return
	emit('callBack')
	closeHandle()
}

defineExpose({ openPop })
</script>

<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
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
.select-aftersales {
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

      .uni-textarea-textarea {
        font-size: 28rpx;
      }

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

          .radio__inner-icon {
            display: none;
          }
        }

        .checklist-text {
          color: #2C2E3A;
        }
      }

      .checklist-group {
        display: block !important;

        .checklist-box {
          padding: 10rpx 0;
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

          &::after {
            display: none;
          }

          &.active {
            color: #fff;
            background: #FFC400;
            border: none;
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
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}

.confirm-refund-information {
  padding-bottom: 40rpx;
  
  .item-row {
	  padding: 12rpx 0;
	 .value {
		 font-weight: 600;
		 font-size: 34rpx;
		 color: #2C2E3A;
		 display: flex;
		 align-items: center;
		 
		 .edit {
			 width: 22rpx;
			 height: 24rpx;
			 display: inline-block;
			 vertical-align: middle;
			 margin-left: 12rpx;
		 }
		 .refund-text {
			 font-weight: 600;
			 font-size: 34rpx;
			 color: #FF5500;
		 }
		 .input { 
			 display: inline-block; 
			 min-width: 100rpx; 
			 text-align: right;
			 
			 ::v-deep {
				.uni-input-input {
					font-size: 34rpx;
					font-weight: 600;
				}			 
			 }

		}
	 } 
  }
  .section-box {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
	font-size: 28rpx;
	min-height: 1052rpx;
	max-height: 96vh;
	overflow-y: auto;
	
	.info-row { 
		margin-bottom: 20rpx;
		font-size: 28rpx;
		color: #2C2E3A;
	}
  }
  
  .reason {
  	color: #ABABAB;
  	text-align: right;
	padding-left: 140rpx;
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
