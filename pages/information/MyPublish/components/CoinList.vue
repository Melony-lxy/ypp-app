<!-- 纪念币列表及选择 -->
<template>
  <view class="select-coin-panel">
    <view class="coin-tit" style="margin-bottom: 16rpx;">
      <view>贵金属纪念币选择</view>
      <view v-if="(isCanEdit && coinList && coinList.length) && isCanChangePro" class="link" @click="selectSouvenir">更换商品<uni-icons color="#BF7D00" type="right" size="14" /></view>
    </view>
    <template v-if="!coinList || !coinList.length">
      <view class="btn-add" @click="selectSouvenir">添加商品 <uni-icons color="#BF7D00" type="right" size="14" /></view>
    </template>
    <template v-else>
      <view class="coin-item" v-for="(_item, _i) in coinList" :key="`pro-${_i}`">
        <view class="img-box">
          <image :src="_item.imageUrl" mode="aspectFit"></image>
        </view>
        <view class="coin-right">
          <view class="coin-name">{{ _item.specificationsName }}</view>
		  <template v-if="!_item.packageType && _item.packageType !== 0">
			  <view v-if="isCanEdit" class="select-link"
				@click="openBindingCertificatePop(_item, _i)">
				请选择装帧证书<uni-icons color="#BF7D00" type="right" size="14" />
			  </view>
		  </template>
          <view class="arg" v-else @click="openBindingCertificatePop(_item, _i)">
            <view class="col col-1">
              <view class="label">装帧类型</view>
              <view class="value">{{ MAP_TYPE[_item.packageType] }}</view>
            </view>
            <view class="col col-2" v-if="_item.packageType">
              <view class="label">评级级别</view>
              <view class="value">{{ _item.packageType == 1 ? _item.packageCompany : _item.packageRating }}</view>
            </view>
            <view class="col col-3">
              <view class="label">证书编号</view>
              <view class="value">
				  <view class="wrap-text">{{ _item.certificateNo ? _item.certificateNo : '无证书编号' }}</view>
			  </view>
            </view>
            <view style="margin-top: -5rpx;">
              <uni-icons color="#ABABAB" type="right" size="13" />
            </view>
          </view>
        </view>
      </view>
    </template>
  </view>
  <!-- 选择装帧证书 -->
  <BindingCertificate ref="BindingCertificateDom" @callBack="updateCoinArgList" />
</template>


<script setup>
import { computed, ref, reactive } from "vue"
import BindingCertificate from './BindingCertificate.vue'
import emitter from '@/utils/emitter'
const emits = defineEmits(['updateParentCoinList'])
/****** 选择纪念币 ******/
const BindingCertificateDom = ref(null)
const coinList = ref([])
const _SELECT_INDEX = ref(0) //当前选中的index
const selectSouvenir = () => {
  uni.navigateTo({
    url: '/pages/information/MyPublish/souvenirCoin'
  })
}
const props = defineProps({
  isCanEdit: {
    type: Boolean,
    default: true
  },
  isCanChangePro: {
	type: Boolean,
	default: true  
  }
})
//isCanEdit

const MAP_TYPE= ref({
  0: '无封装',
  1: '封装',
  2: '评级'
})
const openBindingCertificatePop = (_item, _i) => {
  _SELECT_INDEX.value = _i
  BindingCertificateDom.value.openPop({ ..._item })
}

// 像 detail.vue、souvenirCoin.vue传递
emitter.on('getCoinInfo', (obj) => {
	// console.log('obj111'+JSON.stringify(obj))
  const { specItemList }= obj
  coinList.value = specItemList
})

//选择装帧类型
const updateCoinArgList = (arg) => {
  const _ARG = JSON.parse(arg)
  const { isMatchAll } = _ARG
  if (isMatchAll) { // 匹配所有
    coinList.value.forEach((item) => {
      const _imageUrl = item.imageUrl
      const _specificationsName = item.specificationsName
      item = Object.assign(item, _ARG, { imageUrl: _imageUrl, specificationsName: _specificationsName })
    })
  } else {
    const _item = coinList.value[_SELECT_INDEX.value]
    coinList.value[_SELECT_INDEX.value] = Object.assign(_item, _ARG)
  }
  
  emits('updateParentCoinList', coinList.value)
}

const setCoinList = (list) => {
	coinList.value = list
}

defineExpose({ setCoinList })
</script>

<style scoped lang="scss">
.select-coin-panel {
	background: #F8F8F8;
	border-radius: 12rpx;
	padding: 34rpx 12rpx 16rpx;
  .btn-add {
    height: 88rpx;
    line-height: 88rpx;
    background: #fff;
    border-radius: 12rpx;
    font-weight: 400;
    font-size: 28rpx;
    color: #BF7D00;
    text-align: center;
    margin: 14rpx 0 8rpx;

    &:active {
      background: #fafafa;
    }
  }
  .wrap-text {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 1;
	-webkit-box-orient: vertical;
  }
  .coin-tit {
  	 display: flex;
  	 justify-content: space-between;
  	 align-items: center;
  	 .link {
  		font-weight: 600;
  		font-size: 26rpx;
  		color: #BF7D00; 
  	 }
  }
  .coin-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16rpx 10rpx;
    border-radius: 12rpx;
    background: #fff;
    margin-bottom: 20rpx;
  
  
    .img-box {
      width: 124rpx;
      height: 124rpx;
      border-radius: 12rpx;
      margin-right: 16rpx;
  
      image {
        margin: 0 auto;
        max-height: 100%;
        max-width: 100%;
      }
    }
  	
  	.coin-right {
  		flex: 1;
  		
  		.arg {
  		  display: flex;
  		  
  		  .col {
  			font-size: 22rpx;
  			margin-right: 20rpx;
  			
  			.label { color: #ABABAB; }
  			.value { color: #2C2E3A; }
  		  }
  		  .col-3 { flex: 1;}
  		}
  	}
    .coin-name {
      font-weight: 400;
      font-size: 26rpx;
      color: #2C2E3A;
      line-height: 38rpx;
      margin-bottom: 8rpx;
    }
  	.select-link {
  		font-size: 24rpx;
  		color: #BF7D00;
  		padding: 5rpx 0;
  		
  		.uniui-right {
  		  vertical-align: middle;
  		  margin-top: -5rpx;
  		}
  	}
  }
}
</style>
