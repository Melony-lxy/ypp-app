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
                  v-for="(item, i) in _VARIETY_LIST_"  @click="varietyChange(item)" :key="`var-${i}`">{{ item.name }}</view>
              </view>
            </view>
          </uni-collapse-item>
		  <uni-collapse-item titleBorder="none">
		    <template v-slot:title>
		      <view class="header-title">
		        <view class="title">规格</view>
		        <view class="sub-desc">
		          <text v-if="varietyName" class="select-v">{{ varietyName }}</text>
		          <text v-else>请选规格</text>
		        </view>
		      </view>
		    </template>
		    <view class="content">
			   <view class="specification-box">
				  <view class="left-menu">
					 <view v-for="(spe, i) in specificationList" :key="`spe0-${i}`" class="menu" :class="(currentMenuIndex === i) && 'active'" @click="setSpecification(spe)">{{ spe.name }}</view>
				  </view>
				  <view class="spe-con" ref="scrollBody">
					<scroll-view style="height: 600px;" scroll-y="true" @scroll="handleScroll">
						<view class="specification-row" v-for="(spe, i) in specificationList" ref="boxItem" :key="`spe1-${i}`">
						  	<view class="h-title">{{ spe.name }}</view>
						  	<view v-for="_item in spe.chilren" class="coin-item">
						  		<view class="img-box"><image :src="_item.img"></image></view>
						  		<view class="coin-name">{{ _item.name }}</view>
						  	</view>
						</view>
					</scroll-view>
			<!-- 		<view class="specification-row" v-for="(spe, i) in specificationList" :key="`spe1-${i}`">
						<view class="h-title">{{ spe.name }}</view>
						<view v-for="_item in spe.chilren" class="coin-item">
						  <view class="img-box"><image :src="_item.img"></image></view>
						  <view class="coin-name">{{ _item.name }}</view>
						</view>
					</view> -->
				  </view>
			   </view>
		    </view>
		  </uni-collapse-item>
        </uni-collapse>
      </uni-section>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref, reactive, getCurrentInstance } from "vue"
import { onLoad, onUnload } from "@dcloudio/uni-app"
const emits = defineEmits(['callBack'])
const popup = ref(null)
const data = ref(null)
const boxItem = ref(null)
const _YEAR_LIST = ref([])
const selectSpeValue = ref([])
const { proxy } = getCurrentInstance()
const _VARIETY_LIST_ = ref([
  { id: 1, name: '空间站建成' },
  { id: 2, name: '北师大建校120周年' },
  { id: 3, name: '2022钱币博览会' },
  { id: 4, name: '捣练图' }
])
const specificationList = ref([
  {
	id: 1,
	name: '单币',
	chilren: [
	    {
		 
		  name: '北京师范大学建校120周年金银纪念币30克圆形银质纪念币',
		  img: '/static/images/information/jnb.png',
		  id: 'A001'
	    },
		{
		  name: '北京师范大学建校120周年金银纪念币30克圆形银质纪念币',
		  img: '/static/images/information/jnb.png',
		  id: 'A002'
		},
		// {
		 
		//   name: '北京师范大学建校120周年金银纪念币30克圆形银质纪念币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'A003'
		// },
		// {
		//   name: '北京师范大学建校120周年金银纪念币30克圆形银质纪念币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'A004'
		// },
		// {
		 
		//   name: '北京师范大学建校120周年金银纪念币30克圆形银质纪念币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'A005'
		// },
		// {
		//   name: '北京师范大学建校120周年金银纪念币30克圆形银质纪念币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'A006'
		// },
	]
  },
  {
  	id: 2,
  	name: '套币',
  	chilren: [
  	    {
  		  name: '我是套币',
  		  img: '/static/images/information/jnb.png',
		  id: 'B001'
  	    },
  		{
  		  name: '我是套币120',
  		  img: '/static/images/information/jnb.png',
		  id: 'B002'
  		},
		// {
		//   name: '我是套币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'B003'
		// },
		// {
		//   name: '我是套币120',
		//   img: '/static/images/information/jnb.png',
		//   id: 'B004'
		// },
		// {
		//   name: '我是套币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'B005'
		// },
		// {
		//   name: '我是套币120',
		//   img: '/static/images/information/jnb.png',
		//   id: 'B006'
		// },
		// {
		//   name: '我是套币',
		//   img: '/static/images/information/jnb.png',
		//   id: 'B007'
		// },
		// {
		//   name: '我是套币120',
		//   img: '/static/images/information/jnb.png',
		//   id: 'B008'
		// },
  	]
  },
  {
  	id: 3,
  	name: '套币333',
  	chilren: [
  	    {
  		  name: '其他',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B001'
  	    },
  		{
  		  name: '其他120',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B002'
  		},
  		{
  		  name: '其他',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B003'
  		},
  		{
  		  name: '其他120',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B004'
  		},
  		{
  		  name: '其他',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B005'
  		},
  		{
  		  name: '其他120',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B006'
  		},
  		{
  		  name: '其他',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B007'
  		},
  		{
  		  name: '其他120',
  		  img: '/static/images/information/jnb.png',
  		  id: 'B008'
  		},
  	]
  },
])
const collapse = ref(null)
const yearValue = ref('')
const varietyValue = ref('')
const varietyName = ref('')
const accordionVal = ref('0')
const specificationVal = ref('')
const specificationName = ref('')
const currentObj = ref(null)
const currentMenuIndex = ref(0)

function $(selecter, proxy) {
    return new Promise((resolve) => {
      uni
        .createSelectorQuery()
        .in(proxy)
        .selectAll(selecter)
        .boundingClientRect()
        .exec((res) => {
          resolve(res[0])
        })
    })
}
  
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

const setSpecification = (obj) => {
	// currentObj.value = obj
}

function debounce(func, wait) {
    let timeout
    return function() {
        const context = this
        const args = arguments
        clearTimeout(timeout)
        timeout = setTimeout(function(){
            func.apply(context, args)
        }, wait)
    }
}

const handleScroll = debounce((e) => {
	const _scrollTop = e.detail.scrollTop
	let h = 0
    $('.specification-row', proxy).then((columItems) => {
		if(_scrollTop === 0) {
			currentMenuIndex.value = 0
			return
		}
        columItems.forEach((item, index) => {
		   h += item.height
		   item.offTop = h
		   // console.log(item)
		   // console.log(_scrollTop, item.offTop, index)
		   if(_scrollTop > item.offTop - item.height) {
			  currentMenuIndex.value = index
		   }
        })
    })
}, 50)

const accordionChange = (v) => {}
const openPop = (v) => {
  popup.value.open()
  data.value = v
}
const yearChange = (_v) => {
	yearValue.value = _v
	accordionVal.value = '1'
	collapse.value.childrens[0].isOpen = false
}

const varietyChange = (item) => {
	varietyValue.value = item.id
	varietyName.value = item.name
	accordionVal.value = '2'
	collapse.value.childrens[0].isOpen = false
	collapse.value.childrens[1].isOpen = false
}
const closePop = () => {
  popup.value.close()
}

onLoad(() => {
  currentObj.value = specificationList.value[0]
  _YEAR_LIST.value = getYear()
})
defineExpose({ openPop })
</script>

<style scoped lang="scss">
.souvenir-coin-popup {
  .specification-box {
	border-top: 2rpx solid #F8F8F8;
	height: 1130rpx;
	display: flex;
	.left-menu {
		background: #F8F8F8;
		width: 148rpx;
		height: 100%;
		
		.menu {
		  padding: 36rpx 0 36rpx 32rpx;
		  width: 100%;
		  display: block;
		  font-weight: 600;
		  font-size: 28rpx;
		  color: #ABABAB;
		  position: relative;
		  
		  &.active {
			color: #FFC400;
			background: #fff;
			border-radius: 0;
		  }
		}
	}
	.spe-con {
		flex: 1;
		padding: 20rpx 0;
		background: #fff;
		height: 100%;
		overflow-y: auto;
		.specification-row {
			margin-bottom: 24rpx;
		}
		.h-title {
			font-weight: 400;
			font-size: 26rpx;
			color: #ABABAB;
			margin: 0 28rpx 16rpx;
		}
		.coin-item {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 28rpx;
			border-bottom: 2rpx solid #F8F8F8;
			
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
			.coin-name {
				flex: 1;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 38rpx;
			}
		}
	}
  }
  ::v-deep {
	.uni-section-header { display: none; }
	.uni-collapse-item__wrap-content.uni-collapse-item--border { border: none;}
    .uni-collapse-item__title-arrow {
      margin-top: -8rpx;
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
	margin: 0 28rpx 16rpx;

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
	margin: 0 0 0 28rpx;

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
	margin: 0 28rpx;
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
    padding: 20rpx 0 30rpx;
    height: calc(100vh - 200rpx);
    overflow-y: auto;
    background: #fff;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }
}
</style>
