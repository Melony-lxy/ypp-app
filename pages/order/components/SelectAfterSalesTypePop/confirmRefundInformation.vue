<!-- 确认退款信息 -->
<template>
  <view class="confirm-refund-information">
    <view class="section-box">
      sdf
    </view>

    <button class="subimt-btn">样式信息</button>

  </view>
</template>

<script setup>


defineExpose({ })
</script>

<style scoped lang="scss">
.confirm-refund-information {
  .section-box {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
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
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
