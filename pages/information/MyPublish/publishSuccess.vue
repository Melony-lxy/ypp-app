<template>
  <view class="container">
   <view style="height: 220rpx;"></view>

    <view class="success-box">
      <view class="title">发布成功</view>
	  <navigator :url="jumpUrl"><button class="subimt-btn"> 查看{{ type == 1 ? '订单' : '发布' }}列表</button></navigator>
	  <navigator url="/pages/index" open-type="switchTab"><view class="back-btn">返回首页</view></navigator>
    </view>
  </view>
</template>
<script setup>
  import { ref } from 'vue'
  import { onLoad } from "@dcloudio/uni-app"
  const type = ref(0)
  const jumpUrl = ref('')
  const toHome = () => {
	 uni.navigateTo({
	 	url: '/pages/index'
	 }) 
  }
  
  onLoad((e) => {
	type.value = e.type || 0
	jumpUrl.value = (e.type == 1) ?  `/pages/order/mySold/index`
								  : `/pages/information/MyPublish/index?tabId=${e.tabId || 0}`
  })
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.container {
  background: linear-gradient(180deg, #ffeeae 0%, #f8f8f8 600rpx);
  height: 100vh;
  ::v-deep {
    .custom-nav-bar {
      background: none;
      border: none;
    }
  }
    .record-btn {
      color: #ffc400;
      display: inline-block;
      width: 100rpx;
      font-size: 34rpx;

      &.navigator-hover {
        background: none;
      }
    }

  .success-box {
	margin-top: 54rpx;
    padding: 270rpx 28rpx 100rpx;
	background: url('/static/images/information/withDrawSuccess.png') no-repeat center top;
	background-size: 486rpx 486rpx;
    .title {
      color: #ffc400;
      font-size: 40rpx;
      font-weight: 600;
      text-align: center;
	  margin-bottom: 70rpx;
    }
    .sub-info {
      padding: 28rpx 0;
      color: #666;
      font-size: 28rpx;
    }

    .subimt-btn {
      height: 104rpx;
      line-height: 104rpx;
      background: #ffc400;
      border-radius: 52rpx;
      text-align: center;
      font-weight: 600;
      font-size: 34rpx;
      color: #fff;
      display: block;
      letter-spacing: 3rpx;
      margin-top: 45rpx;
	  margin-bottom: 44rpx;

      &:after {
        display: none;
      }

      &:active {
        opacity: 0.9;
      }
    }
	.back-btn {
		font-weight: 600;
		font-size: 32rpx;
		color: #FFC400;
		text-align: center;
	}
  }
}
</style>
