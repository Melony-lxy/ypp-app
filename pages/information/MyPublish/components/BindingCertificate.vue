<!--选择装帧证书 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
	<view class="pop-header">
		请选择装帧证书
		<uni-icons type="closeempty" size="24" @tap="closePop" color="#999"></uni-icons>
	</view>
    <view class="pop-body">
	  <view class="section-panel">
		  <view class="coin-name">{{ formData.specificationsName }}</view>
	  </view>
	  <view class="section-panel">
		<view class="title-h3">装帧类型</view>
		<view :class="!formData.packageType && 'controlBox'"><CoinPackageType ref="CoinPackageTypeDom" v-model.sync="coinPackageParams"  @callBack="updatePackageType" /></view>
		<view class="title-h3" style="margin-bottom: 8rpx;">
			证书情况
			<view class="certificate-tab">
				<view
					class="radio-cell" 
					v-for="cf in sameCertificateList" :class="(formData.hasCertificate === cf.value) && 'active'" 
					@click="hasCertificateChange(cf)">{{ cf.name }}</view>
				
			</view>
		</view>
	    <template v-if="formData.hasCertificate" style="margin-top: 10rpx;">
			<view style="margin: 8rpx 0 28rpx;"><label class="check-box" :class="formData.sameCertificate && 'active'" @click="formData.sameCertificate = !formData.sameCertificate"><text class="check-icon"></text>套内各币同号</label></view>
			<!-- <input class="input" v-model="formData.certificateNo" placeholder="请输入证书编号"> -->
			<view v-for="(cf,_i) in addCertificateList" style="margin-bottom: 24rpx;">
				<uni-easyinput v-model="cf.name" class="input" :inputBorder="false" @clear="clearRow(_i)" clearable placeholder="请输入证书编号"></uni-easyinput>
			</view>

			<view class="addCertificateBtn" @click="newCertificate"><text class="icon">+</text>添加证书</view>
		</template>
	  </view>
	  <view style="margin: 8rpx 0 28rpx;"><label class="check-box" :class="formData.isMatchAll && 'active'" @click="formData.isMatchAll = !formData.isMatchAll"><text class="check-icon"></text>选项匹配到所有纪念币选择</label></view>
	  <button class="submit-btn" @click="submitArg">确定</button>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref } from "vue"
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { goldCoinPackageType } from '@/api/information/publish.js'

const emits = defineEmits(['callBack'])
const popup = ref(null)
const CoinPackageTypeDom = ref(null)
const props = defineProps({
  value: {
    type: Object,
    default:function(){
	  return {}	
	},
  }
})

const addCertificateList = ref([{ name: ''}])
const sameCertificateList = ref([
  { name: '有证书', value: true },
  { name: '无证书', value: false }
])

const formData = ref({
  packageType: '', // 封装类型：0=无封装；1=封装；2=评级
  packageCompanyId: '', // 封装公司Id
  packageCompany: '', //封装公司
  packageRatingCode: '', // 封装评级code
  packageRating: '', // 封装评级
  hasCertificate: false, //有无证书
  sameCertificate: false, //套内各币同号
  certificateNo: '', //证书编号
  isMatchAll: false //选项匹配到所有纪念币选择
})
const newCertificate = () => {
	addCertificateList.value.push({name: ''})
}
const coinPackageParams = computed(() => {
  const { packageType, packageCompanyId, packageCompany, packageRatingCode,  packageRating} = formData.value
  return {
	packageType,
	packageCompanyId,
	packageCompany,
	packageRatingCode,
	packageRating
  }
})
const hasCertificateChange = (_cf) => {
  console.log(_cf)
  formData.value.hasCertificate = _cf.value
  if(!_cf.value) {
	  formData.value.certificateNo = ''
	  addCertificateList.value = []
  }
}
const openPop = (v) => {
  formData.value = Object.assign(formData.value, v)
  if(formData.value.certificateNo) {
	  addCertificateList.value = formData.value.certificateNo.split('、').map(name => {
	  	return {name: name}  
	  })
  }
 
  formData.value.isMatchAll = false
  popup.value.open()
}
const clearRow = (i) => {
	addCertificateList.value.splice(i,1)
}
const updatePackageType = (objString) => {
  formData.value = Object.assign(formData.value, JSON.parse(objString))
}

const submitArg = () => {
	formData.value.certificateNo = addCertificateList.value.filter(item=>item.name).map(item=>item.name).join('、')
	emits('callBack', JSON.stringify(formData.value))
	popup.value.close()
}

const closePop = () => {
  popup.value.close()
}

	
defineExpose({ openPop })
</script>

<style scoped lang="scss">
.addCertificateBtn {
  background: #F8F8F8;
  border-radius: 12rpx;
  height: 82rpx;
  line-height: 82rpx;
  text-align: center;
  font-size: 26rpx;
  color: #ABABAB;
  
  .icon {
	font-size: 36rpx;
	margin-right: 6rpx;
  }
}
.custom-popup {
  ::v-deep {
	.uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;	
	}
  }
  .controlBox {
	  height:53rpx;
	  overflow: hidden;
	  margin-bottom: 16rpx;
  }
  .controlBox2 {
  	  height:53rpx;
  	  overflow: hidden;
	  display: inline-block;
	  vertical-align: middle;
  }
  .submit-btn {
    height: 90rpx;
    line-height: 90rpx;
    background: #ffc400;
    border-radius: 52rpx;
    text-align: center;
    font-weight: 600;
    font-size: 32rpx;
    color: #fff;
    display: block;
    letter-spacing: 3rpx;
    margin:50rpx 0 66rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
  .input {
	background-color: #F8F8F8;
	border-radius: 12rpx;
	height: 82rpx;
	padding: 6rpx 0;
	
	::v-deep {
	  .input-placeholder {
		font-weight: 400;
		font-size: 26rpx;
		color: #ABABAB;  
	  }
	}
  }
  .check-box {
	font-size: 24rpx;
  	.check-icon {
  	  width: 26rpx;
  	  height: 26rpx;
  	  border: 2rpx solid #2C2E3A;
  	  display: inline-block;
  	  border-radius: 50%;
  	  box-sizing: border-box;
  	  vertical-align: middle;
  	  margin: -2rpx 6rpx 0 0;
  	  position: relative;
  	}
  	&.active {
  		.check-icon {
  			background: url('/static/images/information/checked-w.png') no-repeat center center;
  			background-size: 26rpx 26rpx;
  			border: none;
  			border: 2rpx solid #FFC400;
  		}
  	 }
  }
  .section-panel {
	background: #fff;
	border-radius: 12rpx; 
	padding: 24rpx;
	margin-bottom: 20rpx;
	
	.coin-name {
	  font-size: 26rpx;
	  color: #ABABAB;	
	}
	
	.title-h3 {
		font-weight: 600;
		font-size: 28rpx;
		color: #2C2E3A;
		margin-bottom: 24rpx;
	}
  }
  .certificate-tab {
	  display: inline-block;
	  margin-left: 30rpx;
    // white-space: nowrap;
    // overflow-x: scroll !important;
    // overflow-y: hidden;
    // scroll-behavior: smooth;
    // height: 70rpx;
  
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
      margin-right: 24rpx;
      margin-bottom: 12rpx;
      position: relative;

  
      &.active {
        background: #FDF1DE;
        color: #B6803C;
  
  //       &:after {
  //         content: '';
  //         width: 0;
  //         height: 0;
  //         border-left: 18rpx solid transparent;
  //         border-right: 18rpx solid transparent;
  //         border-bottom: 16rpx solid #F8F8F8;
  //         display: inline-block;
  //         position: absolute;
  //         bottom: -20rpx;
  //         left: 50%;
  //         margin-left: -9rpx;
  //       }
      }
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
	  max-height: 1230rpx;
	  padding: 0 28rpx 80rpx 28rpx;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  // background: #F8F8F8;
	  border-radius: 0 0 20rpx 20rpx;
  }
}
</style>
