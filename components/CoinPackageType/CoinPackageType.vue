<!-- 纪念币装帧证书中装帧类型 -->
<template>
  <view class="evaluate-panel">
    <view class="radio-box">
      <view class="radio-cell" v-for="(item, i) in packageTypeList" :class="(formData.packageType === item.value) && 'active'"
        @click="setFirstCurrent(item, i)" :key="`${item.value}-${i}`">
        {{ item.name }}
      </view>
    </view>

   <view class="radio-box second-level" v-if="SecondPackageList && SecondPackageList.length">
      <view class="radio-cell" v-for="(item, i) in SecondPackageList" :class="(formData.packageCompanyId === item.id) && 'active'"
        @click="setSecondCurrent(item, i)" :key="`${item.id}`">
        {{ item.name }}
      </view>
	  
	  <view class="radio-box third-level" v-if="packageRatingList && packageRatingList.length">
	    <view class="radio-cell" v-for="rating in packageRatingList" :class="(formData.packageRatingCode === rating.code) && 'active'"
	      @click="setThirdItem(rating)" :key="`${rating.code}`">{{ rating.name }}</view>
	  </view>
    </view>
  </view>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { goldCoinPackageType } from '@/api/information/publish.js'
const emits = defineEmits(['callBack'])
const props = defineProps(['modelValue'])

const formData = ref({
	packageType: '',
	packageCompanyId: '', // 封装公司Id
	packageCompany: '', //封装公司
	packageRatingCode: '', // 封装评级code
	packageRating: '', // 封装评级
})
const packageTypeList = ref([
  { name: '无封装', value: 0, list: null },
  { name: '封装', value: 1, list: null },
  { name: '评级', value: 2, list: null }
])

const SecondPackageList = ref(null) //第二级
const packageRatingList = ref(null) //第三级

const goldCoinPackageTypeHandle = async() => {
	const res = await goldCoinPackageType()
	const dataList = res.data
	packageTypeList.value[1].list = dataList
	packageTypeList.value[2].list = dataList
  
  if(props.modelValue.packageType) {
    SecondPackageList.value = dataList

    if(props.modelValue.packageType == 2) { //3级
      packageRatingList.value = dataList.filter(item => item.id === props.modelValue.packageCompanyId)[0].list1 || []
    }
  }
}

const setFirstCurrent = (item, i) => {
  const { name, value, list } = item
  formData.value.packageType = value
  packageRatingList.value = null
  SecondPackageList.value = list
  formData.value.packageCompanyId = ''
  formData.value.packageCompany = ''
  formData.value.packageRatingCode = ''
  formData.value.packageRating = ''
  if(formData.value.packageType === 2) {
	formData.value.packageCompanyId = list[0].id
	formData.value.packageCompany = list[0].name
  	packageRatingList.value = list[0].list1
  } else {
  	packageRatingList.value = null  
  }
  emits('callBack', JSON.stringify(formData.value))
}

const setSecondCurrent = (item, i) => {
  const { name, id, list1 } = item
  formData.value.packageCompanyId = id
  formData.value.packageCompany = name
  if(formData.value.packageType === 2) {
  	 packageRatingList.value = list1
  } else {
  	packageRatingList.value = null  
  }
  emits('callBack', JSON.stringify(formData.value))
}

const setThirdItem = (item) => {
  const { name, code } = item
  formData.value.packageRatingCode = code
  formData.value.packageRating = name
  emits('callBack', JSON.stringify(formData.value))
}

onLoad(() => {
  formData.value = props.modelValue
  goldCoinPackageTypeHandle()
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
	  margin-bottom: 30rpx;

      .radio-cell {
        background: #fff;

        &.active {
          background: #FDF1DE;
          color: #B6803C;
        }
      }
    }

    &.third-level {
      margin: 18rpx 0 2rpx;
    }
  }
}
</style>