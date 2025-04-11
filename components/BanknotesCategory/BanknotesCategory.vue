<!-- 分类 -->
<template>
  <view class="evaluate-panel">
    <view class="radio-box">
      <view class="radio-cell" v-for="(item, i) in list" :class="(value_F === item.id) && 'active'"
        @click="setCurrent(item, 1), value_F = item.id" :key="`${item.id}-${i}`">
        {{ item.name }}
      </view>
    </view>

    <template v-if="value_F !== 'dc2456b4c0c246eeadfa8161e394f96a'">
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
  </view>
</template>

<script setup>
import { ref, watch, onMounted, nextTick, watchEffect } from 'vue'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { getMoneyItemList } from '@/api/product/select.js'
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
  disabled: false
})
const list = ref([])
const secondList = ref([])
const thirdList = ref([])
const value_F = ref('')
const value_S = ref('')
const selectedId = ref('')
const selectedName = ref('')
const emits = defineEmits(['tabChange', 'paperCallBack'])

const COIN_OBJ = {
  name: '贵金属纪念币',
  id: 'dc2456b4c0c246eeadfa8161e394f96a',
  type: 'gold_coin'
}


// watchEffect(() => {
//   const { isEdit } = props.otherArg
//   if(isEdit && props.publishGoldCoinObj) { // 金币
// 	const _productCategoryId = props.otherArg.productCategoryId
// 	if(_productCategoryId) { value_F.value = _productCategoryId}
//   }
// })

const setPaperItem = (item) => {
  if(props.disabled) return
  selectedId.value = item.id
  selectedName.value = item.name
  emits('paperCallBack', item)
}

const setCurrent = (item, type) => {
  if(props.disabled) return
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
  const { isEdit, orderType } = props.otherArg
  const isGoldCoin = (props.otherArg.productCategoryId === 'dc2456b4c0c246eeadfa8161e394f96a') || (orderType == 4)
  if(isEdit) {
	list.value =  isGoldCoin ? [COIN_OBJ] : _data
	const _f0 = _data[0]
	const _productCategoryId = props.otherArg.productCategoryId
	if(!isGoldCoin) { //纸币
		secondList.value = _f0.childList
		thirdList.value = _f0.childList[0].childList
		value_F.value =  _f0.id
		value_S.value = _f0.childList[0].id
		selectedId.value = _productCategoryId
	} else {
		value_F.value = 'dc2456b4c0c246eeadfa8161e394f96a'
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