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
		  <uni-forms-item label="收货人姓名" name="receiverName" required>
			<uni-easyinput v-model="formData.receiverName" :inputBorder="false" placeholder="请输入真实姓名" />
		  </uni-forms-item>
		  <uni-forms-item label="手机号" name="tel" required>
		  	 <uni-easyinput v-model="formData.tel" placeholder="请输入手机号" :inputBorder="false" />
		  </uni-forms-item>
		  
		  <uni-forms-item label="所在地区" name="city" required>
		  	 <uni-data-select v-model="formData.city" :localdata="cityList" @change="cityChange" :inputBorder="false"></uni-data-select>
		  </uni-forms-item>
		  
		  
          <uni-forms-item label="详细地址" name="address" required>
            <uni-easyinput type="textarea" autoHeight v-model="formData.address" :inputBorder="false" placeholder="请输入详细地址" />
          </uni-forms-item>

        </uni-forms>
      </view>
      <button class="subimt-btn" @tap="submitHandle">确定发送</button>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref, reactive } from "vue"
const popup = ref(null)
const formDom = ref(null)
const cityList = ref([
	{ value: 0, text: "上海" },
	{ value: 1, text: "北京" },
	{ value: 2, text: "深圳" }
])
const formData = reactive({
  receiverName: '',
  tel: '',
  city: '',
  address: ''
})

//校验
const rules = ref({
  receiverName: {
    rules: [
      {
        required: true,
        errorMessage: '请输入',
      }
    ]
  },
  tel: {
    rules: [
      {
        required: true,
        errorMessage: '请输入',
      }
    ]
  },
  city: {
    rules: [
      {
        required: true,
        errorMessage: '请选择',
      }
    ]
  },
  address: {
    rules: [
      {
        required: true,
        errorMessage: '请输入您的退货原因',
      }
    ]
  },
})

const cityChange = (e) => {
  // console.log(e)
}
const submitHandle = () => {
  formDom.value.validate().then(res => {
    // console.log(res)
  })
}

const openPop = () => {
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
