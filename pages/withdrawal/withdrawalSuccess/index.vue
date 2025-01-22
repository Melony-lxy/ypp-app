<template>
  <view class="container">
    <custom-nav-bar>
		<text>提现</text>
        <!-- <template #right><navigator class="record-btn" url="/pages/withdrawal/record/index">记录</navigator></template> -->
    </custom-nav-bar>

    <view class="success-box">
      <view class="title">提现受理中</view>
      <view class="sub-info">您的提现处理将在1个工作日后给您反馈，届时请注意查看结果。</view>
	  <button class="subimt-btn" @click="navBack">好的</button>
	  <navigator url="/" open-type="switchTab"><view class="back-btn">返回首页</view></navigator>
    </view>
  </view>
</template>
<script setup>
const navBack = () => {
  uni.navigateBack({ delta: 1 })
}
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
