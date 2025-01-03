<template>
  <view class="container">
    <custom-nav-bar>消息</custom-nav-bar>

    <view class="view-body">
      <view class="message-item">
        <view class="avatar">
          <image class="img" src="/static/images/common/message-icon.png"></image>
        </view>
        <view class="info">
          <view class="title-name">系统通知</view>
          <view class="desc">点击查看通知消息</view>
        </view>
        <view class="date-time">15:34</view>
      </view>

      <view class="message-item" v-for="(item, i) in 6" :key="`avatar-${i}`">
        <view class="avatar">
		  <text class="mark">10</text>
          <image class="img" src="/static/images/profile.png"></image>
        </view>
        <view class="info">
          <view class="title-name">教父</view>
          <view class="desc">就是打开才能升级</view>
        </view>
        <view class="date-time">2023-02-15</view>
      </view>
	  
	  
	  <view class="message-item">
	    <view class="avatar">
	  		  <text class="mark">99+</text>
	      <image class="img" src="/static/images/profile.png"></image>
	    </view>
	    <view class="info">
	      <view class="title-name">教父</view>
	      <view class="desc">就是打开才能升级</view>
	    </view>
	    <view class="date-time">2023-02-15</view>
	  </view>

    </view>
  </view>
</template>

<script setup>
import { computed, ref, reactive } from "vue"
</script>

<style scoped lang="scss">
.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;
  background: #F8F8F8;
}

.view-body {
  flex: 1;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  padding: 28rpx 28rpx 40rpx;
  background: #fff;

  .message-item {
    margin-bottom: 46rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .avatar {
      width: 92rpx;
      height: 92rpx;
      margin-right: 20rpx;
      position: relative;

      .img {
        width: 92rpx;
        height: 92rpx;
        border-radius: 50%;
      }
	  
	  .mark {
		min-width: 30rpx;
		height: 30rpx;
		padding: 0 6rpx;
		line-height: 30rpx;
		background: #EB4F3A;
		border-radius: 30rpx;
		text-align: center;
		color: #fff;
		font-size: 18rpx;
		color: #FFFFFF;
		position: absolute;
		top: 0rpx;
		right: -5rpx;
		z-index: 10;
		box-sizing: border-box;
	  }
    }

    .info {
      flex: 1;

      .title-name {
        font-size: 32rpx;
        color: #2C2E3A;
      }

      .desc {
        font-size: 24rpx;
        color: #ABABAB;
      }
    }

    .date-time {
      font-size: 24rpx;
      color: #ABABAB;
    }
  }

}
</style>