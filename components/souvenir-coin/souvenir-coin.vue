<!-- 纪念币 -->
<template>
  <uni-popup ref="popup" class="souvenir-coin-popup" type="top">
    <custom-nav-bar :isShowBack="false">
      <template #left>
        <view class="back-navi" @click="closePop">
          <image class="back-button" src="/static/images/head/back_image.png"></image>
        </view>
      </template>
      <text>纪念币选择</text>
      <template #right>
        <view @click="closePop">确定</view>
      </template>
    </custom-nav-bar>

    <view class="pop-body">
		{{ accordionVal }}
      <uni-section>
        <uni-collapse ref="collapse" accordion v-model="accordionVal" @change="accordionChange" title-border="none" :border="false">
          <uni-collapse-item titleBorder="none">
            <template v-slot:title>
              <view class="header-title">
                <view class="title">年份</view>
                <view class="sub-desc">
                  <text v-if="yearValue" class="select-v">{{ yearValue }}</text>
                  <text v-else>请选择年份</text>
                </view>
              </view>
            </template>
            <view class="content">
              <view class="years-list">
                <view v-for="_year in _YEAR_LIST" :class="(yearValue === _year) && 'active'" @click="yearChange(_year)"
                  class="year-cell" :key="`y-${_year}`">{{ _year }}</view>
              </view>
            </view>
          </uni-collapse-item>
          <uni-collapse-item titleBorder="none">
            <template v-slot:title>
              <view class="header-title">
                <view class="title">品种</view>
                <view class="sub-desc">
                  <text v-if="varietyName" class="select-v">{{ varietyName }}</text>
                  <text v-else>请选择品种</text>
                </view>
              </view>
            </template>
            <view class="content">
              <view class="variety-list">
                <view class="variety-cell" :class="(varietyValue === item.id) && 'active'"
                  v-for="(item, i) in _VARIETY_LIST_" @click="varietyValue = item.id, varietyName = item.name"
                  :key="`var-${i}`">{{ item.name }}</view>
              </view>
            </view>
          </uni-collapse-item>
        </uni-collapse>
      </uni-section>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref, reactive } from "vue"
import { onLoad, onUnload } from "@dcloudio/uni-app"
const emits = defineEmits(['callBack'])
const popup = ref(null)
const data = ref(null)
const _YEAR_LIST = ref([])
const _VARIETY_LIST_ = ref([
  { id: 1, name: '空间站建成' },
  { id: 2, name: '北师大建校120周年' },
  { id: 3, name: '2022钱币博览会' },
  { id: 4, name: '捣练图' }
])
const collapse = ref(null)
const yearValue = ref('')
const varietyValue = ref('')
const varietyName = ref('')
const accordionVal = ref('1')

const getYear = () => {
  let arr = []
  for (let i = 1979; i < 2025; i++) {
    arr.push(i)
  }
  return arr
}

const imageTotal = computed(() => {
  return uploadImg.value?._tempFiles.length || 0
})

const accordionChange = (v) => {
  console.log(v)
}
const openPop = (v) => {
  popup.value.open()
  data.value = v
}
const yearChange = (_v) => {
	yearValue.value = _v
	accordionVal.value = '1'
	console.log(collapse.value)
	//collapse.value.resize()
}
const closePop = () => {
  popup.value.close()
}

onLoad(() => {
  _YEAR_LIST.value = getYear()
})
defineExpose({ openPop })
</script>

<style scoped lang="scss">
.souvenir-coin-popup {

  ::v-deep {
	.uni-section-header { display: none; }
	.uni-collapse-item__wrap-content.uni-collapse-item--border { border: none;}
    .uni-collapse-item__title-arrow {
      margin-top: -10rpx;
    }
	.uni-collapse-item__title-arrow-active {
	  margin-top: -13rpx;
	}
  }

  .header-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12rpx 0;
    margin-bottom: 16rpx;

    .title {
      font-weight: 600;
      font-size: 28rpx;
      color: #2C2E3A;
    }

    .sub-desc {
      font-weight: 400;
      font-size: 26rpx;
      color: #ABABAB;

      .select-v {
        font-size: 26rpx;
        color: #2C2E3A;
      }

      .arr-img {
        display: inline-block;
        width: 30rpx;
        height: 16rpx;
        padding-left: 6rpx;
      }
    }
  }

  .years-list {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: #fff;
    margin-right: -30rpx;

    .year-cell {
      width: 148rpx;
      margin: 0 0 30rpx 0;
      height: 60rpx;
      line-height: 60rpx;
      text-align: center;
      background: #F8F8F8;
      border-radius: 12rpx;
      display: inline-block;
      font-weight: 400;
      font-size: 28rpx;
      color: #2C2E3A;

      &.active {
        background: #FFF0DC;
        color: #BF7D00;
      }
    }
  }

  .variety-list {
    .variety-cell {
      height: 88rpx;
      padding: 0 20rpx;
      line-height: 88rpx;
      background: #F8F8F8;
      border-radius: 12rpx;
      font-weight: 400;
      font-size: 28rpx;
      color: #2C2E3A;
      margin-bottom: 24rpx;

      &.active {
        background: #FFF0DC;
        color: #BF7D00;
      }
    }
  }

  .back-button {
    width: 48rpx;
    height: 48rpx;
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
    display: flex;
    align-items: center;
    justify-content: space-between;

    .title {
      flex: 1;
      text-align: center;
    }

    .close-btn {
      line-height: 50rpx;
    }
  }

  .pop-body {
    overflow-y: auto;
    overflow-x: hidden;
    padding: 20rpx 28rpx 30rpx 28rpx;
    height: calc(100vh - 200rpx);
    overflow-y: auto;
    background: #fff;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }
}
</style>
