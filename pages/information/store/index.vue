<template>
  <view class="container">
	<view class="empty-cell"></view>
    <view class="store-section">
      <view class="header-info">
        <uni-icons @click="navigateBackHandle" type="back" size="30"></uni-icons>
        <view class="title">他的店铺</view>
        <view class="contact">
          <image class="img" src="/static/images/information/contact-2.png"></image>
          私聊
        </view>
      </view>
      <view class="user-info">
        <view class="avatar-info">
          <image class="avatar" src="/static/images/profile.png"></image>
          <view>
            <view class="user-name">用户名称</view>
            <view>
              <image class="icon-type" src="/static/images/information/personal.png"></image>
              <image class="icon-type" src="/static/images/information/enterprise.png"></image>
            </view>
          </view>
        </view>
        <view class="deal-info">
          <text class="label">交易金额</text><text class="value">15.6万</text>
          <text class="label">交易次数</text><text class="value">168次</text>
        </view>
      </view>
      <view class="titleH3">售卖中</view>
    </view>

    <view class="view-body">
     
	 <view class="image-container">
	   <view v-for="colNum in state.columnNum" :key="colNum" class="columnItem">
	     <child-item
	       v-for="(item, i) in state.columnData[colNum]"
	       :key="i"
	       :item="item"
	       @load="imageLoad"
	     />
	   </view>
	 </view>
	 <view class="loading">加载中…</view>
	 
	 
    </view>
  </view>
</template>
<script setup>
  import { onLoad, onReachBottom } from '@dcloudio/uni-app'
  import { data } from './data.js'
  import { reactive, getCurrentInstance } from 'vue'
  import childItem from './child-item.vue'
  const { proxy } = getCurrentInstance()
  const state = reactive({
    columnNum: 2,
    minHeightColNum: 1,
    columnData: {},
    totalList: [],
    pages: {
      page: 1,
      pageSize: 10
    }
  })
  onLoad(() => {
    setDefaultData()
    getData()
  })
  
  const navigateBackHandle = () => {
	  uni.navigateBack({
	  	delta: 1,
	  	animationType: 'pop-out',
	  	animationDuration: 200
	  });
  }

  // 模拟获取数据
  function getData() {
    if (state.pages.page == 1) setDefaultData()
    return new Promise((resolve) => {
      setTimeout(() => {
        state.totalList.push(...data)
        loadNextItem()
        resolve()
      }, 500)
    })
  }

  /** @加载更多 **/
  onReachBottom(() => {
    state.pages.page++
    getData()
  })

  /** @图片加载成功 **/
  function imageLoad() {
    getMinHeightColumnNum().then(() => loadNextItem())
  }

  /** @加载下一个元素 **/
  function loadNextItem() {
    const totalLength = Object.values(state.columnData).flat().length
    if (totalLength == state.totalList.length) return
    state.columnData[state.minHeightColNum].push(state.totalList[totalLength])
  }

  /** @获取最小列数 **/
  async function getMinHeightColumnNum() {
    let minHeight = Infinity // 初始化为无限大
    return new Promise((resolve) => {
      $('.columnItem', proxy).then((columItems) => {
        columItems.forEach((item, index) => {
          if (item.height < minHeight) {
            minHeight = item.height
            state.minHeightColNum = index + 1
          }
        })
        resolve()
      })
    })
  }

  /** @设置默认数据 **/
  function setDefaultData() {
    state.totalList = []
    Array(state.columnNum)
      .fill(null)
      .map((item, i) => {
        state.columnData[i + 1] = []
      })
  }

  /** @封装[jvideo](https://v.ixigua.com/iNQLjWJS/)查询DOM **/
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
</script>
<style scoped lang="scss">
.container {
  // width: 750rpx;
  // height: 100vh;
  // display: flex;
  // flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;
  background: #F8F8F8;
}

.view-body {
  flex: 1;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 60rpx;
}


.user-info {
  padding: 20rpx 28rpx 30rpx;
  height: 172rpx;
  margin-bottom: 16rpx;
  background: linear-gradient(to right, #FEF7DC, transparent);
  overflow: hidden;

  .avatar-info {
    display: flex;
    margin-bottom: 10rpx;
    height: 88rpx;

    .avatar {
      width: 88rpx;
      height: 88rpx;
      border-radius: 50%;
      margin-right: 12rpx;
    }

    .user-name {
      font-weight: 500;
      font-size: 28rpx;
      color: #2C2E3A;
      margin-bottom: 12rpx;
    }

    .icon-type {
      width: 72rpx;
      height: 34rpx;
      margin-right: 6rpx;
    }
  }

  .deal-info {
    .label {
      color: #656565;
      font-size: 24rpx;
      margin-right: 6rpx;
    }

    .value {
      font-weight: 600;
      font-size: 28rpx;
      color: #FF5500;
      margin-right: 40rpx;
    }
  }
}
 
.store-section {
  background: #fff url('/static/images/information/store-bg.png') no-repeat left top;
  background-size: 100% 100%;
  padding-top: 118rpx;
  height: 448rpx;
  position: fixed;
  width: 100%;
  left: 0;
  top: 0;
  z-index: 100;
  
  .titleH3 {
    font-weight: 600;
    font-size: 30rpx;
    color: #2C2E3A;
    background: linear-gradient(180deg, #FFFFFF 0%, #F8F8F8 100%);
    border-radius: 12rpx 12rpx 0rpx 0rpx;
    height: 78rpx;
    line-height: 78rpx;
    padding-left: 28rpx;
  }

  .header-info {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28rpx;
    height: 48rpx;
    margin-bottom: 30rpx;

    .title {
      font-weight: 500;
      font-size: 34rpx;
      color: #2C2E3A;
    }

    .contact {
      font-weight: 600;
      font-size: 24rpx;
      color: #fff;
      height: 48rpx;
      line-height: 48rpx;
      background: #BF7D2B;
      border-radius: 24rpx;
      padding: 0 20rpx;

      image {
        width: 24rpx;
        height: 24rpx;
        display: inline-block;
        vertical-align: middle;
        margin-top: -6rpx;

      }

    }
  }
}

  .image-container {
    display: flex;
    padding: 20rpx;
    .columnItem {
      width: calc(100% / v-bind('state.columnNum'));
      height: fit-content;
      & + .columnItem {
        margin-left: 20rpx;
      }
    }
  }
  .loading {
    padding: 20rpx;
    text-align: center;
    font-size: 28rpx;
    color: #aaa;
  }
  .empty-cell {
	height: 448rpx;  
  }
</style>
