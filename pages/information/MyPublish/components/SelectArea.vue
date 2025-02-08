<!--选择所在地 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
	<view class="pop-header">
		选择所在地
		<uni-icons type="closeempty" size="24" @tap="closePop" color="#999"></uni-icons>
	</view>
	<view class="title">
		<text @click="selectChange(0)">{{ provinceName || '省份'}}</text><image src="/static/images/head/yellow_kuozhan.png" mode="widthFix"></image><text @click="selectChange(1)">{{ cityName || '城市'}}</text>
	</view>
    <view class="pop-body">
		<uni-data-checkbox v-if="areaLevel === 0" class="redefine-checkbox" @change="provinceChange" :map="{text:'name',value:'val'}" v-model="provinceValue" :localdata="regionsList" />
		<uni-data-checkbox v-if="areaLevel === 1" class="redefine-checkbox" @change="cityChange" :map="{text:'name',value:'val'}" v-model="cityValue" :localdata="cityList" />
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref } from "vue"
import { regionsList } from '@/enum/regionsEnum.js'
import { deepCopy } from '@/utils/common.js'

const emits = defineEmits(['callBack'])
const popup = ref(null)
const provinceValue = ref('')
const provinceName = ref('')
const areaLevel = ref(0) //0: 省 1:市 2区
const cityList = ref([])
const cityValue = ref('')
const cityName = ref('')
const props = defineProps({
  value: {
    type: Array,
    default:function(){
	  return []	
	},
  }
})


const openPop = (v) => {
  popup.value.open()
  areaLevel.value = 0
  const [p, c] = props.value
  provinceValue.value = p
  cityValue.value = c
}

const closePop = () => {
  popup.value.close()
}
const provinceChange = (e)=> {
	const { name, val, items } = e.detail.data
	cityList.value = items
	provinceName.value = name
	areaLevel.value = 1
}
	
const cityChange = (e) => {
	const { name, val, items } = e.detail.data
	cityName.value = name
	emits('callBack', [provinceValue.value, cityValue.value], [provinceName.value, cityName.value])
	closePop()
}

const selectChange = (v) => {
  if(v === 1 && cityList.value.length == 0) return
  areaLevel.value = v
}
defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
  .title {
	  padding: 0 20rpx 12rpx;
	  font-weight: bold;
	  color: #FFC400;
	  image {
		  width: 42rpx;
		  vertical-align: middle;
		  margin: 0 12rpx;
	  }
  }
  .redefine-checkbox {
	  background: #fff;
	  border-radius: 12rpx;
	   ::v-deep {
		 .checklist-text { font-size: 28rpx !important;}
		 .is-checked {
			 .radio__inner  {
			 	background: url('/static/images/information/checked-w.png') no-repeat;
			 	background-size: 100% 100%;
			 	border: none;
			 	.radio__inner-icon {
			 		display: none;
			 	}
			 }
			 .checklist-text { color: #FFC400 !important;}
		 }
		 .checklist-group {
		 	display: block !important;
		 }
		 .checklist-box {
			 padding: 26rpx 0;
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
	  background: #fff !important;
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
	  height: 65vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  background: #fff;
	  border-radius: 0 0 20rpx 20rpx;
  }
}
</style>
