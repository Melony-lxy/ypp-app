<!-- 纪念币装帧证书中装帧类型 -->
<template>
  <view class="evaluate-panel">
    <view class="radio-box">
      <view class="radio-cell" v-for="(item, i) in list" :class="(value_F === item.code) && 'active'"
        @click="setCurrent(item, 1), value_F = item.code" :key="`${item.code}-${i}`">
        {{ item.name }}
      </view>
    </view>

    <view class="radio-box second-level" v-if="secondList.length">
      <view class="radio-cell" v-for="(item, i) in secondList" :class="(value_S === item.id) && 'active'"
        @click="setCurrent(item, 2), value_S = item.id" :key="`${item.id}`">
        {{ item.name }}
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { getBanknoteRateList } from '@/api/product/select.js'
const list = ref([])
const secondList = ref([])
const value_F = ref('')
const value_S = ref('')
const emits = defineEmits(['callBack'])
const props = defineProps({
  id: ''
})

const packageTypeList = ref([
  { name: '无封装', value: 0 },
  { name: '封装', value: 1 },
  { name: '评级', value: 2 }
])

const WPJ = {
  name: '无评级',
  code: 'WPJ',
  list: [
    { name: '全品', id: '0', parentName: 'WPJ' },
    { name: '上品 ', id: '1', parentName: 'WPJ' },
    { name: '中品 ', id: '2', parentName: 'WPJ' },
    { name: '差品 ', id: '3', parentName: 'WPJ' },
    { name: '个别瑕疵 ', id: '4', parentName: 'WPJ' },
    { name: '部分瑕疵 ', id: '5', parentName: 'WPJ' },
  ]
}

const setCurrent = (item, type) => {
  if (type === 1) secondList.value = item.list
  if (type === 2) {
    emits('callBack', item)
  }
}
const getBanknoteRateListHandle = async () => {
  const res = await getBanknoteRateList()
  if (res.code !== 200) return
  const _dataList = [WPJ, ...res.data]
  list.value = _dataList
  if (props.id !== '') {
    value_S.value = props.id + ''
    _dataList.forEach(item => {
      const _list = item.list
      _list.forEach(_subItem => {
        if (_subItem.id === value_S.value) {
          secondList.value = _list
          value_F.value = item.code
		  emits('callBack', _subItem)
        }
      })
    })
  }
}
onMounted(() => {
  getBanknoteRateListHandle()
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
      height: 133rpx !important;
      border-radius: 12rpx;
      // background: #F8F8F8;
      padding: 42rpx 12rpx 0;
      position: relative;

      .radio-cell {
        background: #fff;

        &.active {
          background: #FDF1DE;
          color: #B6803C;
        }
      }
    }
  }
}
</style>