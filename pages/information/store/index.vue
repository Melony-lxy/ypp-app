<template>
  <view class="container">
	<view class="empty-cell"></view>
    <view class="store-section">
      <view class="header-info">
        <uni-icons @click="navigateBackHandle" type="back" size="30"></uni-icons>
        <view class="title">他的店铺</view>
        <view class="contact" @click="createChatEvent(otherUserId)">
          <image class="img" src="/static/images/information/contact-2.png"></image>
          私聊
        </view>
      </view>
      <view class="user-info">
        <view class="avatar-info">
		  <image class="avatar" :src="statisticsInfo.userAvatar"></image>
          <view>
            <view class="user-name">{{ statisticsInfo.nickName }}</view>
            <view>
			  <image class="icon-type" :src="(statisticsInfo.verificationType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
            </view>
          </view>
        </view>
        <view class="deal-info">
          <text class="label">交易金额</text><text class="value">{{ statisticsInfo.totalAmount > 10000 ? `${statisticsInfo.totalAmount/10000}万` : `${statisticsInfo.totalAmount}元` }}</text>
          <text class="label">交易次数</text><text class="value">{{ statisticsInfo.totalCount }}次</text>
        </view>
      </view>
      <view class="titleH3">售卖中</view>
    </view>

    <view class="view-body">
	 <imageList ref="imageListDom" @getData="getData"></imageList>
    </view>
  </view>
</template>
<script setup>
  import { onLoad, onReachBottom } from '@dcloudio/uni-app'
  import { ref, reactive, getCurrentInstance, nextTick } from 'vue'
  import { statisticsOrderCountAndAmount } from '@/api/order/order.js'
  import imageList from './components/imageList.vue'
  import { data } from './components/data.js'
  import { myPublishList } from '@/api/information/publish.js'
  import { createChatEvent } from '@/utils/common.js'
  
  const imageListDom = ref()
  const otherUserId = ref('')
  const statisticsInfo = ref({
  	verificationType: '',
  	nickName: ''
  })
  
  const navigateBackHandle = () => {
  	  uni.navigateBack({
  	  	delta: 1,
  	  	animationType: 'pop-out',
  	  	animationDuration: 200
  	  });
  }
  
  const getData = () => {
  	  nextTick(() => {
  		const _IMAGE_DOM = imageListDom.value
  		const params = {
		  userId: otherUserId.value,
  		  orderStatus: 0,
  		  pageNum: _IMAGE_DOM.state.pages.page -1,
  		  pageSize: 15
  		}
  		myPublishList(params).then((res) => {
  			const data = res.data
  			const { rows, totalPages } = data
  			const list = rows || []	
  			_IMAGE_DOM.state.totalList.push(...list)
  			_IMAGE_DOM.loadNextItem()
  			if(params.pageNum + 2 > totalPages) _IMAGE_DOM.noMoreData = true
  		})
  	  })
  }
  
  const statisticsOrderCountAndAmountHandle = async(userId) => {
  	const res = await statisticsOrderCountAndAmount({ userId })
  	if(res.code !== 200) return
  	statisticsInfo.value = res.data
  }
  
  onLoad((e) => {
	 const userId = e.userId
	 otherUserId.value = userId
	 statisticsOrderCountAndAmountHandle(userId)
  })
  
  // function getData() {
	 //  nextTick(() => {
		//  return new Promise((resolve) => {
		//    setTimeout(() => {
		//      imageListDom.value.state.totalList.push(...data)
		//      imageListDom.value.loadNextItem()
		//      resolve()
		//    }, 500)
		//  })
	 //  })
  // }
  
  
  // const getData = () => {
  // 	  nextTick(() => {
  // 		const _IMAGE_DOM = imageListDom.value
  // 		const params = {
  // 		  orderStatus: 0,
  // 		  pageNum: _IMAGE_DOM.state.pages.page -1,
  // 		  pageSize: 15
  // 		}
  // 		myPublishList(params).then((res) => {
  // 			const data = res.data
  // 			const { rows, totalPages } = data
  // 			const list = rows || []	
  // 			_IMAGE_DOM.state.totalList.push(...list)
  // 			_IMAGE_DOM.loadNextItem()
  // 			if(params.pageNum + 2 > totalPages) _IMAGE_DOM.noMoreData = true
  // 		})
  // 	  })
  // }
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
  min-height: 100vh;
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
