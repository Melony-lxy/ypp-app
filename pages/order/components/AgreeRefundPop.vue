<!-- 同意退货退款 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
    <view class="pop-header">
      <view></view>
      <view class="title">同意退货退款</view>
      <view class="icon-cell">
        <uni-icons @click="closePop" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty"
          size="22"></uni-icons>
      </view>
    </view>

    <view class="pop-body">
      <view class="section-box">
        <view class="header-title">买家退货，请填写您的收货地址</view>
        <uni-forms :modelValue="formData" ref="formDom" :rules="rules" label-width="180rpx">
		  <uni-forms-item label="收货人姓名" name="refundUserName" required>
			<uni-easyinput v-model="formData.refundUserName" :inputBorder="false" placeholder="请输入真实姓名" />
		  </uni-forms-item>
		  <uni-forms-item label="手机号" name="refundUserPhone" required>
		  	 <uni-easyinput v-model="formData.refundUserPhone" type="number" placeholder="请输入手机号" :inputBorder="false" />
		  </uni-forms-item>
		  
		  <uni-forms-item label="所在地区" name="refundUserCity" required>
			  <view style="text-align: right; margin-top: 18rpx;font-size: 30rpx;" @click="areaSelectPop=true">
			     <text v-if="formData.refundUserCity">{{ formData.refundUserCity }}</text>
				 <text v-else style="color: #ABABAB;">选择地区</text>
			  </view>
		  	 <uni-easyinput style="width: 1rpx; height: 1rpx; opacity: 0;" v-model="formData.refundUserCity" :inputBorder="false" />
		  </uni-forms-item>
		  
          <uni-forms-item label="详细地址" name="refundUserAddress" required>
            <uni-easyinput type="textarea" autoHeight v-model="formData.refundUserAddress" :inputBorder="false" placeholder="请输入详细地址" />
          </uni-forms-item>

        </uni-forms>
      </view>
      <button class="subimt-btn" @tap="submitHandle">确定发送</button>
    </view>
	<AreaSelect
	  v-if="areaSelectPop" 
	  @close="areaSelectPop=false" 
	  @optionSelected="handleOptionSelected" />
  </uni-popup>

</template>


<script setup>
import { computed, ref, reactive, nextTick } from "vue"
import { confirmAfterSales } from '/api/order/order.js'
import AreaSelect from '@/components/areaSelect/AreaSelect.vue'
const popup = ref(null)
const formDom = ref(null)
const areaSelectPop = ref(false)
const emits = defineEmits(['callBack', 'closePop'])
const afterSaleCode = ref('')
const cityList = ref([
	{ value: 0, text: "上海" },
	{ value: 1, text: "北京" },
	{ value: 2, text: "深圳" }
])
const formData = ref({
  refundUserName: '',
  refundUserPhone: '',
  refundUserCity: '',
  refundUserAddress: ''
})

//校验
const rules = ref({
  refundUserName: {
    rules: [
      {
        required: true,
        errorMessage: '请输入',
      }
    ]
  },
  refundUserPhone: {
    rules: [
      {
        required: true,
        errorMessage: '请输入',
      }
    ]
  },
  refundUserCity: {
    rules: [
      {
        required: true,
        errorMessage: '请选择',
      }
    ]
  },
  refundUserAddress: {
    rules: [
      {
        required: true,
        errorMessage: '请输入',
      }
    ]
  },
})

const submitHandle = () => {
  formDom.value.validate().then(res => {
    confirmAfterSalesHandle()
  })
}

const openPop = (_afterSaleCode) => {
  afterSaleCode.value = _afterSaleCode
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
  setTimeout(() => {
	emits('closePop')
  }, 600)
}

const handleOptionSelected = (arg) => {
  formData.value.refundUserCity = arg.areaAll.split(',').join('')
}

const confirmAfterSalesHandle = async() => {
  const { refundUserName, refundUserPhone, refundUserCity, refundUserAddress } = formData.value
  const params = {
	  isAgree: 1, //0表示拒绝 1表示同意
	  afterSaleCode: afterSaleCode.value, 
	  refundUserName,
	  refundUserAddress: `${refundUserCity}${refundUserAddress}`,
	  refundUserCity,
	  refundUserPhone
	}
  uni.showLoading({ title: '', mask: true })
  const res = await confirmAfterSales(params)
   uni.hideLoading()
  if(res.code !== 200) return
  popup.value.close()
  emits('callBack')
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
	background: #F8F8F8;
	margin-bottom: 24rpx;
	border-radius: 20rpx 20rpx 0 0;
	
	.title { flex: 1; text-align: center;}
	
	.close-btn {
		line-height: 50rpx;
	}
  }
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 0 28rpx;
	  height: 1000rpx;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
  }
  
  ::v-deep {
    .uni-popup__wrapper {
	  background: #fff !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;
    }
  }
}

.section-box {
    margin-bottom: 20rpx;

    ::v-deep {
	  .uni-textarea-textarea { text-align: right;}
	  .uni-forms-item__label {
		font-weight: 400;
		font-size: 30rpx;
		color: #2C2E3A;  
	  }
	  .is-required { color: #FF5500; margin-right: 6rpx;}
	  .uni-forms-item__error {
		  text-align: right;
		  position:static;
	  }
	  .uni-forms-item__label uni-text { white-space: nowrap}
	  .uni-forms-item {
		 border-bottom: 2rpx solid #F3F3F3;
		 padding: 20rpx 0;
		 margin: 0;

	  }
	  .uni-input-input, .uni-select__input-box  {
        text-align: right;
		font-weight: 400;
		font-size: 30rpx;
		color: #2C2E3A;
      }

      .uni-textarea-textarea {
        font-size: 28rpx;
      }
	  .uni-select { border: none;}
      .uni-easyinput__placeholder-class, .uni-select__input-placeholder {
		text-align: right;
        font-weight: 400;
        font-size: 28rpx;
        color: #ABABAB;
      }

    }

    .header-title {
      font-weight: 600;
      font-size: 30rpx;
      color: #656565;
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
	margin-top: 100rpx;
  
    &:after {
      display: none;
    }
  
    &:active {
      opacity: 0.9;
    }
  }
</style>
