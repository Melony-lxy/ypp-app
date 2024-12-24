<!-- 订单详情中相关议价格记录 -->
<template>
  <view class="card-section bargaining-records">
    <view class="relate-title">相关议价记录</view>
    <view class="relate-main">
      <!-- 我的议价 start -->
      <view class="relate-colum mine">
        <view class="sub-title">{{ leftBargainingTile }}</view>
        <view class="item-row" v-for="(item, i) in 5" :key="`m-${i}`">
          <image class="number-icon" :src="`../../../static/images/discussPrice/number0${i + 1}.png`"></image>
          <view class="right-info">
            <view class="price">¥2888.<text class="number_split">00</text></view>
            <view class="date">2024-12-12 10:25</view>
          </view>
        </view>
      </view>
      <!-- 我的议价 END -->
      <!-- 买家议价 start -->
      <view class="relate-colum sellers">
        <view class="sub-title">{{ rightBargainingTile }}</view>
        <view class="item-row" v-for="(item, i) in 3" :key="`s-${i}`">
          <view class="right-info">
            <view class="price yellow">¥2888.<text class="number_split">00</text></view>
            <view class="date">2024-12-12 10:25</view>
          </view>
        </view>
      </view>
      <!-- 买家议价 END -->
    </view>
  </view>
</template>


<script setup>
import { ref, reactive } from "vue"
const props = defineProps({
  rightBargainingTile: {
    type: String,
    default: "买家议价",
  },
  leftBargainingTile: {
    type: String,
    default: "我的议价",
  }
})
</script>

<style scoped lang="scss">
//相关议价记录
.bargaining-records {
  padding-top: 40rpx;

  .relate-title {
    margin-left: -20rpx;
    font-weight: 400;
    font-size: 30rpx;
    color: #2C2E3A;
    line-height: 30rpx;
    padding: 10rpx 0 10rpx 20rpx;
    margin-bottom: 10rpx;
    background: url(../../../static/images/discussPrice/brush_icon.png) no-repeat 12rpx center;
    background-size: 94rpx auto;
  }

  .relate-main {
    background: #FFF8E3;
    border-radius: 12rpx;
    display: flex;

    .relate-colum {
      flex: 1;
      padding: 0 28rpx;

      // &:first-child .item-row {
      //   border: none !important;
      // }

      &.mine {
        background: #FFFDF7;
        box-shadow: 4rpx 0rpx 10rpx 0rpx #FFF1C8;
        border-radius: 12rpx;
        border: 2rpx solid #FFEAAA;
      }

      .sub-title {
        font-family: PingFangSC, PingFang SC;
        font-weight: 600;
        font-size: 28rpx;
        color: #2C2E3A;
        line-height: 28rpx;
        text-align: center;
        padding: 26rpx 0;
      }

      .item-row {
        height: 114rpx;
        display: flex;
        border-top: 1rpx dashed #D8D8D8;
        align-items: center;
        justify-content: space-between;


        .number-icon {
          width: 26rpx;
          height: 26rpx;
          margin-right: 20rpx;
        }

        .right-info {
          flex: 1;
          font-size: 26rpx;

          .price {
            font-weight: 600;
            color: #2C2E3A;

            &.yellow {
              color: #BF7D2B;
            }

            .number_split {
              font-size: 24rpx;
            }
          }

          .date {
            color: #ABABAB;
          }
        }
      }
    }
  }
}
</style>