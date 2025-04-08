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
      <view class="card-section address-panel" v-if="addressInfo" @click="openAddressPop">
		  <view class="address">{{ addressInfo.province}} {{ addressInfo.city}} {{ addressInfo.district}}</view>
		  <view class="user-info"><text class="nickName">{{ addressInfo.receiverName }}</text><text>{{ addressInfo.receiverPhone }}</text></view>	
      </view>
	  
	  <view class="card-section address-panel" v-else>
		  <view @click="openAddressPop"class="new-address">
		  	<uni-icons custom-prefix="custom-icon" type="plusempty" size="20"></uni-icons>
		  	添加收货地址
		  </view>
	  </view>
	  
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
  <AddressPop v-if="showAddress" @close="closeAddressPop" @updateAddress="updateAddress" />
</template>


<script setup>
import { computed, ref, reactive, nextTick, watchEffect } from "vue"
import { confirmAfterSales } from '/api/order/order.js'
import { addressList } from '/api/trade/trade.js'
import AreaSelect from '@/components/areaSelect/AreaSelect.vue'
import AddressPop from '@/components/addressPop/AddressPop.vue'
const popup = ref(null)
const formDom = ref(null)
const areaSelectPop = ref(false)
const emits = defineEmits(['callBack', 'closePop'])
const afterSaleCode = ref('')
const showAddress = ref(false)
const addressInfo = ref(null)
const addressId = ref('')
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

const openAddressPop = () => {
	showAddress.value = true
}
const closeAddressPop = () => {
	showAddress.value = false
}
const updateAddress = (obj) => {
	addressInfo.value = obj
}

const submitHandle = () => {
  formDom.value.validate().then(res => {
    confirmAfterSalesHandle()
  })
}

const openPop = (_afterSaleCode) => {
  afterSaleCode.value = _afterSaleCode
  getAddressListHandle()
  popup.value.open()
}
const getAddressListHandle = async() => {
  const res = await addressList()
  const data = res.data || []
  if(data.length) {
	const defaultAddress = data.filter(item => item.isDefault)
	addressInfo.value = (defaultAddress.length) ? defaultAddress[0] : data[0]
  }
}

watchEffect(() => {
  if(!addressInfo.value) return
  const { province, city, district, detailAddress, receiverName, receiverPhone } = addressInfo.value
  formData.value.refundUserName = receiverName
  formData.value.refundUserPhone = receiverPhone
  formData.value.refundUserCity = `${province}${city}${district}`
  formData.value.refundUserAddress = detailAddress
})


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
	.new-address {
		  text-align: center;
		  .plusempty {
			  vertical-align: middle;
			  display: inline-block;
			  margin-top: -10rpx;
		  }
	}
	.card-section {
	  background: #fff;
	  // box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
	  border-radius: 12rpx;
	  padding: 24rpx 20rpx;
	  margin-bottom: 40rpx;
	  border: 2rpx solid #f1f1f1;
	  
	
	  .address {
	    font-weight: 400;
	    font-size: 28rpx;
	    color: #2c2e3a;
	    padding-left: 32rpx;
	    background: url('/static/images/order/address.png') no-repeat left 6rpx;
	    background-size: 26rpx 32rpx;
	    margin-bottom: 16rpx;
	    line-height: 44rpx;
	  }
	
	  .user-info {
	    color: #ababab;
	    font-size: 28rpx;
	
	    .nickName {
	      margin-right: 20rpx;
	    }
	  }
	}
	.address-panel {
	  position: relative;
	  padding-right: 50rpx;
	
	  &:after {
	    position: absolute;
	    right: 20rpx;
	    top: 50%;
	    margin-top: -10rpx;
	    content: '';
	    width: 12rpx;
	    height: 24rpx;
	    background: url('/static/images/information/arrow-right.png') no-repeat;
	    background-size: 12rpx 24rpx;
	  }
	}
	
	.goods-panel {
	  .header-title {
	    font-weight: 400;
	    font-size: 28rpx;
	    color: #2C2E3A;
	    margin-bottom: 30rpx;
	
	    .icon-type {
	      display: inline-block;
	      width: 68rpx;
	      height: 30rpx;
	      vertical-align: middle;
	      margin: -6rpx 6rpx 0 0;
	    }
	  }
	
	  .goods-box {
	    display: flex;
		margin-bottom: 20rpx;
	
	    .img-panel {
	      width: 168rpx;
	      height: 168rpx;
	      border-radius: 12rpx;
	      overflow: hidden;
	      margin-right: 16rpx;
		  text-align: center;
		  background: #FFF7DE;
	
	      image {
	        width: 100%;
	        height: 100%;
			margin: 0 auto;
	      }
	    }
	
	    .right-info {
	      .title {
	        font-weight: 600;
	        font-size: 30rpx;
	        color: #2C2E3A;
	        margin-bottom: 10rpx;
	      }
	
	      .sub-info {
	        font-size: 26rpx;
	        color: #ABABAB;
	        margin-bottom: 10rpx;
	      }
	
	      .price {
	        font-weight: bold;
	
	        .unit {
	          font-size: 24rpx;
	        }
	
	        .value {
	          font-size: 30rpx;
	          font-weight: 600;
	        }
	      }
	    }
	  }
	}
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
	  padding: 20rpx 28rpx 80rpx 28rpx;
	  // height: 1000rpx;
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
