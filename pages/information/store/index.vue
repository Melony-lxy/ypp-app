<template>
  <view class="container">
    <view class="view-body">
		<z-paging ref="paging" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
		  <template #refresher="{ refresherStatus }">
		    <customRefresher :status="refresherStatus" />
		  </template>
		  <template #loadingMoreNoMore>
		    <customNomore />
		  </template>
		  <view class="empty-cell"></view>
		  <view class="store-section">
		    <view class="header-info">
		      <view style="width: 140rpx;"><uni-icons @click="navigateBackHandle" type="back" size="30"></uni-icons></view>
		      <view class="title">{{ vuex_user_Id == otherUserId ? '我的店铺' : '他的店铺' }}</view>
			  
			  <view style="width: 140rpx; text-align: right;">
				  <view class="contact" v-if="!chatId" @click="createChatEvent(otherUserId)">
				    <image class="img" src="/static/images/information/contact-2.png"></image>
				    私聊
				  </view>
			  </view>
	
		    </view>
		    <view class="user-info">
		      <view class="avatar-info">
		  	  <image class="avatar" :src="statisticsInfo.userAvatar || '/static/images/profile.png'"></image>
		        <view>
		          <view class="user-name">{{ statisticsInfo.nickName }}</view>
		          <view>
		  		  <image class="icon-type" :src="(statisticsInfo.verificationType == 0) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
		          </view>
		        </view>
		      </view>
		      <view class="deal-info">
		        <text class="label">交易金额</text><text class="value">{{ statisticsInfo.totalAmount > 10000 ? `${statisticsInfo.totalAmount/10000}万` : `${(statisticsInfo.totalAmount*1).toFixed(2)}元` }}</text>
		        <text class="label">交易次数</text><text class="value">{{ statisticsInfo.totalCount }}次</text>
		      </view>
		    </view>
		    <view class="titleH3">
				<view class="menu" v-for="(menu, i) in tabMenu" @click="tabChange(i)" :class="{ active: (currentTabIndex === i) }" :key="`menu-${i}`">{{ menu }}</view>
			</view>
		  </view>
		  <imageList v-if="currentTabIndex === 0" :dataList="dataList" :currentPageNo="currentPageNo" />
		  <imageList
		  	:dataList="dataList" 
		  	:currentPageNo="currentPageNo" 
		  	:type="2"
		  	v-if="currentTabIndex === 1" />
		  <!-- <imageList v-if="currentTabIndex === 1" :type="2" :dataList="dataList" :currentPageNo="currentPageNo" /> -->
		</z-paging>
	 
    </view>
  </view>
</template>
<script setup>
  import { onLoad } from '@dcloudio/uni-app'
  import { ref, reactive, getCurrentInstance, nextTick } from 'vue'
  import { statisticsOrderCountAndAmount } from '@/api/order/order.js'
  import imageList from './components/imageList.vue'
  import { data } from './components/data.js'
  import { myPublishList, getUserIdByChatId, getPurchaseOrderList } from '@/api/information/publish.js'
  import { createChatEvent } from '@/utils/common.js'
  import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
  import customNomore from '@/components/custom-nomore/custom-nomore.vue'
  
  const vuex_user_Id = ref('')
  const otherUserId = ref('')
  const tabMenu = ['售卖中', '求购中']
  const currentTabIndex = ref(0)
  
  const chatId = ref('')
  const statisticsInfo = ref({
  	verificationType: '',
  	nickName: ''
  })
  const paging = ref(null)
  const dataList = ref([])
  const currentPageNo = ref(0)
  
  
  const tabChange = (i) => {
  	currentTabIndex.value = i
  	paging.value.reload()
  }
  
  const queryList = async (pageNo, pageSize) => {
	currentPageNo.value = pageNo
	let params = {
	  pageNum: pageNo,
	  pageSize,
	  userId: otherUserId.value
	}
	if(!otherUserId.value) return
	if(currentTabIndex === 0) params.orderStatus = 0
	const  _ajaxMap = {
		0: myPublishList,
		1: getPurchaseOrderList,
	}
	const _ajaxUrl = _ajaxMap[currentTabIndex.value]
  	const res =  await _ajaxUrl(params).catch(res => { paging.value.complete(false) })
  	if(res.code !== 200) return	
  	const data = res.data
  	const list = data.rows || []	
  	paging.value.complete(list)
  }
  
  const navigateBackHandle = () => {
  	  uni.navigateBack({
  	  	delta: 1,
  	  	animationType: 'pop-out',
  	  	animationDuration: 200
  	  })
  }
  
  const statisticsOrderCountAndAmountHandle = async(userId) => {
	let params = { userId }
  	const res = await statisticsOrderCountAndAmount(params)
  	if(res.code !== 200) return
  	statisticsInfo.value = res.data
  }
  
  onLoad(async(e) => {
	 const userId = e.userId || ''
	 const _chatId = e.chatId || ''
	 otherUserId.value = userId
	 chatId.value = _chatId
	 if(otherUserId.value) {
	   statisticsOrderCountAndAmountHandle(otherUserId.value) 
	 }
	 
	 
	 if(!e.userId && e.chatId) {
	   dataList.value = []
	   const res = await getUserIdByChatId({ chatId: e.chatId })
	   console.log(res)
	   otherUserId.value = res.data
	   paging.value.reload()
	   statisticsOrderCountAndAmountHandle(otherUserId.value)
	 }
	 
	 vuex_user_Id.value = uni.getStorageSync('storage_data').vuex_user_Id
  })
</script>
<style scoped lang="scss">
.container {
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;
  background: #F8F8F8;
  min-height: 100vh;
}
.menu {
  flex: 1;
  font-weight: 600;
  font-size: 30rpx;
  line-height: 76rpx;
  height: 100%;
  display: inline-block;
  color: #ABABAB;
  padding: 0 40rpx;
  position: relative;
  text-align: center;

  &.active {
    font-weight: 600;
    font-size: 32rpx;
    color: #2C2E3A;

    &:after {
      content: '';
      width: 68rpx;
      height: 8rpx;
      background: linear-gradient(270deg, #FFFFFF 0%, #FFC400 100%);
      border-radius: 4rpx;
      position: absolute;
      bottom: 0;
      left: 50%;
      margin-left: -34rpx;
    }
  }
}
.view-body {
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  height: 100vh;
  // height:calc(100vh - 450rpx);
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
	display: flex;
	
	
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
	  display: inline-block;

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
