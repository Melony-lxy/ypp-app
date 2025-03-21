<!-- 平台介入 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
    <view class="pop-header">
      <view></view>
      <view class="title">{{ refuseDesc }}</view>
      <view class="icon-cell">
        <uni-icons @click="closePop" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty"
          size="22"></uni-icons>
      </view>
    </view>

    <view class="pop-body">
      <view class="section-box">
        <uni-forms :modelValue="formData" ref="formDom" :rules="rules">
		  <block v-if="(afterSaleDetailVO.afterSaleReasonId === 21) || (afterSaleDetailVO.afterSaleTypeId === 21)">
			  <view class="header-title">物流信息</view>
			  <uni-forms-item name="rejectTrackingNumbers" label="" required>
				  <uni-easyinput v-model="formData.rejectTrackingNumbers" placeholder="请填写快递单号" />
			  </uni-forms-item>
		  </block>
		  <view class="header-title">添加{{ refuseDesc }}原因</view>
          <uni-forms-item name="reasonDesc" label="" required>
            <uni-easyinput type="textarea" v-model="formData.reasonDesc" :placeholder="`请输入${refuseDesc}的原因吧`" />
          </uni-forms-item>

          <view class="header-title">上传照片<text class="tip">*最多上传4张图片</text></view>
          <!-- 图片上传 -->
          <custom-upload-image ref="uploadImg" :MAX_COUNT="4" @callBack="getUploadImg" />
        </uni-forms>
      </view>
      <button class="subimt-btn" @tap="submitHandle">确定发送</button>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref, reactive } from "vue"
import { confirmAfterSales, confirmReturnItem } from '/api/order/order.js'
const emit = defineEmits(['closePop', 'callBack'])
const afterSaleDetailVO = ref(null)
const afterSaleCode = ref('')
const popup = ref(null)
const formDom = ref(null)
const refuseType = ref(1)
const refuseDesc = ref('拒绝')
const formData = ref({
  rejectTrackingNumbers: '', //仅退款里面的未发货并且没有物流单号才显示
  reasonDesc: '',
  unAgreePictUrls: []
})

//校验
const rules = ref({
  rejectTrackingNumbers: {
    rules: [
      {
        required: true,
        errorMessage: '请填写快递单号',
      }
    ]
  },	
  reasonDesc: {
    rules: [
      {
        required: true,
        errorMessage: '请输入您的退货原因',
      }
    ]
  }
})

const getUploadImg = (v) => {
	formData.value.unAgreePictUrls = v
}

const submitHandle = () => {
  formDom.value.validate().then(res => {
    confirmAfterSalesHandle()
  })
}

const confirmAfterSalesHandle = async() => {
  const { reasonDesc, unAgreePictUrls, rejectTrackingNumbers } = formData.value
  const params = {
	  isAgree: 0, //0表示拒绝 1表示同意
	  reason: reasonDesc,
	  unAgreePictUrls,
	  afterSaleCode: afterSaleCode.value,
	  rejectTrackingNumbers,
	  refundUserName: "",
	  refundUserAddress: "",
	  refundUserCity: "",
	  refundUserPhone: ""
  }
  
  const params1 = {
	  afterSaleCode: afterSaleCode.value,
	  isAccept: 0, //是否接受 0表示拒绝 1表示同意
	  rejectAcceptReason: reasonDesc,
	  rejectAcceptUrls: unAgreePictUrls
	}
  uni.showLoading({ title: '', mask: true })
  const res = (refuseType.value === 1) ? await confirmAfterSales(params)
									   : await confirmReturnItem(params1)
  if(res.code !== 200) return
  uni.hideLoading()
  emit('callBack')
  closePop()
}

const openPop = (_afterSaleDetailVO, _refuseType) => {
  refuseType.value = _refuseType
  afterSaleDetailVO.value = _afterSaleDetailVO
  afterSaleCode.value = _afterSaleDetailVO.afterSaleCode
  refuseDesc.value = (_refuseType === 2) ? '拒收' : '拒绝'
  
  formData.value.reasonDesc = ''
  formData.value.unAgreePictUrls = []
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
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
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 30rpx 28rpx;
	  max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  padding-bottom: 290rpx;
  }
  
  ::v-deep {
    .uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;
    }
  }
}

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
