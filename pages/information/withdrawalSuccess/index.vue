<template>
  <view class="container">
    <custom-nav-bar>
      <view class="spe-navi ver-mid">
        <text class="title">提现</text>
        <navigator class="record-btn" url="/pages/information/withdrawaRecord/index">记录</navigator>
      </view>
    </custom-nav-bar>

    <view class="success-box">
      <view class="title">恭喜您提现成功</view>
      <view class="sub-info">您的余额️将在1个工作日后转入您的银行卡，届时请注意查收。</view>
	  <navigator url="/pages/information/withdrawal/index"><button class="subimt-btn">好的</button></navigator>
	  <navigator url="/" open-type="switchTab"><view class="back-btn">返回首页</view></navigator>
    </view>
  </view>
</template>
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

  .spe-navi {
    width: 100%;

    .title {
      flex: 1;
    }

    .record-btn {
      position: absolute;
      right: 28rpx;
      color: #ffc400;
      display: inline-block;
      width: 100rpx;
      font-size: 34rpx;

      &.navigator-hover {
        background: none;
      }
    }
  }

  .success-box {
    padding: 70rpx 28rpx;
    .title {
      color: #ffc400;
      font-size: 40rpx;
      font-weight: 600;
      text-align: center;
      margin-bottom: 20rpx;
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
