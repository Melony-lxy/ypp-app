<template>
  <view class="bank-notes-box">
    <view class="top-info">
      <view class="title-h3">
        <text class="big">散钞带4</text>
        <image class="icon" src="/static/images/information/money-icon.png"></image>
        <text class="relate-price">参考单价:56.00</text>
      </view>
      <view class="count-info">数量:9</view>
      <view class="mark-row">
        <view class="left"><text class="mark">全品</text><text class="mark">无评级</text></view>
        <view class="right">单价: <text class="price">¥2380.00</text></view>
      </view>
    </view>
    <view class="nums-box">
      J041795612、J04179561J041795612、J04179561J041795612、J04179561J041795612、J04179561J041795612、J04179561
    </view>
  </view>
</template>
<script setup>
import { ref } from 'vue'
defineProps({
  item: {
    type: Object,
    default: () => ({})
  }
})

</script>
<style lang="scss" scoped>
.bank-notes-box {
  background: #FFF8EF;
  border-radius: 8rpx;
  margin-bottom: 20rpx;
  padding: 0 0 4rpx;

  .nums-box {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin: 4rpx 4rpx 0;
  }

  .top-info {
    padding: 24rpx;

    .title-h3 {
      margin-bottom: 18rpx;

      .big {
        font-weight: 600;
        font-size: 30rpx;
        color: #2C2E3A;
      }

      .icon {
        width: 34rpx;
        height: 30rpx;
        display: inline-block;
        vertical-align: middle;
        margin: -8rpx 6rpx 0 20rpx
      }

      .relate-price {
        font-size: 24rpx;
        color: #ABABAB;
      }
    }

    .count-info {
      font-weight: 400;
      font-size: 28rpx;
      color: #656565;
      margin-bottom: 12rpx;
    }

    .mark-row {
      display: flex;
      justify-content: space-between;

      .left {
        .mark {
          height: 50rpx;
          line-height: 50rpx;
          background: #FDF1DE;
          border-radius: 12rpx;
          padding: 0 14rpx;
          font-weight: 600;
          font-size: 26rpx;
          color: #BF7D2B;
          display: inline-block;
          margin-right: 20rpx;
        }
      }

      .right {
        color: #656565;

        .price {
          font-weight: 600;
          font-size: 28rpx;
          color: #FF5500;
        }
      }
    }
  }
}
</style>