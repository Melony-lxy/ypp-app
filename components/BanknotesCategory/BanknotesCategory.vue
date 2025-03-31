<!-- 分类 -->
<template>
  <view class="evaluate-panel">
    <view class="radio-box">
      <view class="radio-cell" v-for="(item, i) in list" :class="(value_F === item.id) && 'active'"
        @click="setCurrent(item, 1), value_F = item.id" :key="`${item.id}-${i}`">
        {{ item.name }}
      </view>
    </view>

    <template v-if="value_F === 'dc2456b4c0c246eeadfa8161e394f96a'">
      <view class="radio-box second-level" style="padding: 20rpx">
		<view class="coin-tit" style="margin-bottom: 16rpx;">
			<view>贵金属纪念币选择</view>
			<view v-if="coinList && coinList.length" class="link" @click="selectSouvenir($parent)">更换商品<uni-icons color="#BF7D00" type="right" size="14" /></view>
		</view>
        <template v-if="!coinList || !coinList.length">
          <view class="btn-add" @click="selectSouvenir($parent)">添加商品 <uni-icons color="#BF7D00" type="right"
              size="14"></uni-icons></view>
        </template>
        <template v-else>
          <view class="coin-item" v-for="(_item, _i) in coinList" :key="`pro-${_i}`" @click="setCurrent(_item, i)">
            <view class="img-box">
              <image :src="_item.imageUrl"></image>
            </view>
			<view class="coin-right">
				<view class="coin-name">{{ _item.specificationsName }}</view>
				<view v-if="!_item.packageType &&  _item.packageType !== 0" class="select-link" @click="openBindingCertificatePop(_item, _i)">请选择装帧证书<uni-icons color="#BF7D00" type="right" size="14" /></view>
				<view class="arg" v-else @click="openBindingCertificatePop(_item, _i)">
					<view class="col col-1">
						<view class="label">装帧类型</view>
						<view class="value">{{ MAP_TYPE[_item.packageType]}}</view>
					</view>
					<view class="col col-2" v-if="_item.packageType">
						<view class="label">评级级别</view>
						<view class="value">{{ _item.packageType == 1 ? _item.packageCompany :  _item.packageRating }}</view>
					</view>
					<view class="col col-3">
						<view class="label">证书编号</view>
						<view class="value">{{ _item.certificateNo ? _item.certificateNo : '无证书编号' }}</view>
					</view>
					<view style="margin-top: -5rpx;">
						<uni-icons color="#ABABAB" type="right" size="13" />
					</view>
				</view>
			</view>
          </view>
        </template>

      </view>
    </template>
    <template v-else>
      <view class="radio-box second-level" v-if="secondList.length">
        <view class="radio-cell" v-for="(item, i) in secondList" :class="(value_S === item.id) && 'active'"
          @click="setCurrent(item, 2), value_S = item.id" :key="`${item.id}`">
          {{ item.name }}
        </view>
        <view class="radio-box third-level" v-if="thirdList.length">
          <view class="radio-cell" v-for="coin in thirdList" :class="(selectedId === coin.id) && 'active'"
            @click="setPaperItem(coin)" :key="`${coin.id}`">{{ coin.name }}</view>
        </view>
      </view>
    </template>
	
	<!-- 选择纪念币 -->
    <souvenir-coin v-if="souvenirCoinVisible" ref="souvenirCoinDom" @updateTopNavi="emits('changeNavi', true)" @callBack="updateCoinList" />
	<!-- 选择装帧证书 -->
	<BindingCertificate ref="BindingCertificateDom" @callBack="updateCoinArgList" />
  </view>
</template>

<script setup>
import { ref, watch, onMounted, nextTick, watchEffect } from 'vue'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { getMoneyItemList } from '@/api/product/select.js'
import BindingCertificate from '../souvenir-coin/BindingCertificate.vue'
const props = defineProps({
/**
 * otherArg: Object
 * isEdit： 是否编辑状态 编辑状态纸币和金币只显示一个不能编辑
 * orderType: 1纸币  4金币
 * productCategoryId 
 * 
*/
  otherArg: {
	type: Object,
	default: function() {
	  return null
	}
  },
  publishGoldCoinObj: {
	type: Object,
	default: function() {
	  return null
	}
  }
})
const list = ref([])
const BindingCertificateDom = ref(null)
const secondList = ref([])
const thirdList = ref([])
const value_F = ref('')
const value_S = ref('')
const selectedId = ref('')
const selectedName = ref('')
const emits = defineEmits(['callBack', 'tabChange', 'paperCallBack', 'updateCoinArgList', 'changeNavi'])
const coinList = ref([])

const _SELECT_INDEX = ref(0) //当前选中的index

const MAP_TYPE= ref({
  0: '无封装',
  1: '封装',
  2: '评级'
})

const COIN_OBJ = {
  name: '贵金属纪念币',
  id: 'dc2456b4c0c246eeadfa8161e394f96a',
  type: 'gold_coin'
}

const _params = ref({ specItemList: null })
const souvenirCoinVisible = ref(false)
const souvenirCoinDom = ref(null)
const selectSouvenir = (parent) => {
  emits('changeNavi', false)
  souvenirCoinVisible.value = true
  nextTick(() => {
    souvenirCoinDom.value.openPop()
  })
}

watchEffect(() => {
  const { isEdit } = props.otherArg
  if(isEdit && props.publishGoldCoinObj) { // 金币
	coinList.value = props.publishGoldCoinObj.specItemList
	const _productCategoryId = props.otherArg.productCategoryId
	if(_productCategoryId) { value_F.value = _productCategoryId}
  }
})

const openBindingCertificatePop = (_item, _i) => {
	_SELECT_INDEX.value = _i
	BindingCertificateDom.value.openPop({..._item})
}

const updateCoinList = (obj) => {
  emits('changeNavi', true)
  const { specItemList, year, categoryId, category } = obj
  coinList.value = specItemList
  _params.value = {...obj, name: `${year}年${category}`, id: 'dc2456b4c0c246eeadfa8161e394f96a', type: 'gold_coin' }
  emits('callBack', _params.value)
}

//选择装帧类型
const updateCoinArgList = (arg) => {
  const _ARG = JSON.parse(arg)
  const { isMatchAll } = _ARG
  console.log(_ARG)
  if(isMatchAll) { // 匹配所有
    
    coinList.value.forEach((item) => {
	  const _imageUrl = item.imageUrl
	  const _specificationsName = item.specificationsName
      item = Object.assign(item, _ARG, { imageUrl: _imageUrl, specificationsName: _specificationsName})
    })
  } else {
    const _item = coinList.value[_SELECT_INDEX.value]
    coinList.value[_SELECT_INDEX.value] = Object.assign(_item, _ARG)
  }
  // const MAP_COIN_LIST = coinList.value.map(row => {
	 //  delete row.selected
	 //  delete row.isMatchAll
	 //  return row
  // })
  _params.value.specItemList = coinList.value
  emits('updateCoinArgList', coinList.value)
}

const setPaperItem = (item) => {
  selectedId.value = item.id
  selectedName.value = item.name
  emits('paperCallBack', item)
}

const setCurrent = (item, type) => {
  if (type === 1) {
	  secondList.value = item.childList
	  value_S.value = ''
	  selectedId.value = ''
	  selectedName.value = ''
	  emits('tabChange', item.type)
  }
  if (type === 2) thirdList.value = item.childList
}
const getMoneyItemListHandle = async () => {
  const res = await getMoneyItemList()
  if (res.code !== 200) return
  const _data = res.data
  const _dataList = [..._data, COIN_OBJ]
  // console.log(props.otherArg)
  const { isEdit, orderType } = props.otherArg
  if(isEdit) {
	list.value =  (orderType == 1) ? _data : [COIN_OBJ]
	const _f0 = _data[0]
	const _productCategoryId = props.otherArg.productCategoryId
	if(orderType == 1) { //纸币
		secondList.value = _f0.childList
		thirdList.value = _f0.childList[0].childList
		value_F.value =  _f0.id
		value_S.value = _f0.childList[0].id
		selectedId.value = _productCategoryId
	}
  } else {
	list.value = _dataList 
  }
  
}
onLoad(() => {
  getMoneyItemListHandle()
})
</script>

<style scoped lang="scss">
.evaluate-panel {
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

  .radio-box {
    white-space: nowrap;
    overflow-x: scroll !important;
    overflow-y: hidden;
    scroll-behavior: smooth;
    height: 70rpx;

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
      margin-right: 20rpx;
      margin-bottom: 12rpx;
      position: relative;

      .tip {
        font-weight: 400;
        font-size: 20rpx;
        color: #FF5500;
      }

      &.active {
        background: #FDF1DE;
        color: #B6803C;

        &:after {
          content: '';
          width: 0;
          height: 0;
          border-left: 18rpx solid transparent;
          border-right: 18rpx solid transparent;
          border-bottom: 16rpx solid #F8F8F8;
          display: inline-block;
          position: absolute;
          bottom: -20rpx;
          left: 50%;
          margin-left: -9rpx;
        }
      }
    }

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

    &.second-level {
      background: #F8F8F8;
      height: auto !important;
      border-radius: 12rpx;
      // background: #F8F8F8;
      padding: 34rpx 12rpx 16rpx;
      position: relative;

      .radio-cell {
        background: #fff;

        &.active {
          background: #FDF1DE;
          color: #B6803C;
        }
      }
    }

    &.third-level {
      margin: 8rpx 0;
    }
  }
}
</style>