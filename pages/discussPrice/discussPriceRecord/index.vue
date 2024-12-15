<template>
  <view class="container">
	<custom-nav-bar>议价记录</custom-nav-bar>
	
    <view class="view-body">
      <scroll-view>
        <!-- top-detail  start-->
        <view class="discussprice-section top-detail calendar-bind">
          <view class="avatar-info">
            <image class="avatar" src="../../../static/images/profile.png"></image>
            <view class="user-name">对方用户昵称</view>
          </view>
          <view class="info-row">商品名称：2024年贺岁纪念钞</view>
          <view class="info-row gray-color">创建时间：2024-11-18 12:10</view>

          <view class="selected-info">
            <view class="selected-title">已选冠号(共8张)</view>
            <view class="selected-main">
              J012345608、J012345608、J012345608
              J012345608、J012345608、J012345608
              J012345608、J012345608J012345608、J012345608、J012345608
              J012345608、J012345608、J012345608
              J012345608、J012345608、J012345608
              J012345608、J012345608J012345608、J012345608、J012345608
              J012345608、J012345608、J012345608
              J012345608、J012345608、J012345608
              J012345608、J012345608J012345608、J012345608、J012345608
            </view>
            <view class="total-price">
              <text class="t1">参考总价:</text> <text class="t2">¥290000.</text><text class="t3">00</text>
            </view>
          </view>
        </view>
        <!-- top-detail  start-->
        <!-- bargaining-records start -->
        <view class="discussprice-section bargaining-records">
          <view class="relate-title">相关议价记录</view>
          <view class="relate-main">
            <view class="relate-colum mine">
              <view class="sub-title">我的议价</view>
              <view class="item-row" v-for="(item, i) in 5" :key="`m-${i}`">
                <image class="number-icon" :src="`../../../static/images/discussPrice/number0${i + 1}.png`"></image>
                <view class="right-info">
                  <view class="price">¥2888.<text class="number_split">00</text></view>
                  <view class="date">2024-12-12 10:25</view>
                </view>
              </view>
            </view>

            <view class="relate-colum sellers">
              <view class="sub-title">卖家议价</view>
              <view class="item-row" v-for="(item, i) in 3" :key="`s-${i}`">
                <view class="right-info">
                  <view class="price yellow">¥2888.<text class="number_split">00</text></view>
                  <view class="date">2024-12-12 10:25</view>
                </view>
              </view>
            </view>
			
          </view>
        </view>
        <!-- bargaining-records end -->

      </scroll-view>

    </view>
    <!-- view-body END-->
  </view>
</template>

<script setup>
import { ref } from 'vue';
const selectType = ref(0)
const clickBack = () => {
  uni.navigateBack({
    delta: 1
  });
};
const clickSelect = (typeVo) => {
  selectType.value = typeVo;
};
const clickJumpName = () => {
  if (selectType.value == 1) {
    uni.navigateTo({
      url: '/pages/information/personalNmaeAuth/index'
    });
  } else if (selectType.value == 2) {
    uni.navigateTo({
      url: '/pages/information/enterpriseNmaeAuth/index'
    });
  } else {
    uni.showToast({
      title: '请先选择实名认证的类型',
      icon: 'none'
    });
  }
};
</script>

<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.container {
  width: 750rpx;
  height: 100vh;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;

  .view-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 20rpx 28rpx;
    background: #F8F8F8;
    overflow-y: scroll;
    -webkit-overflow-scrolling: touch;


    .discussprice-section {
      padding: 20rpx;
      background: #fff;
      box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
      border-radius: 12rpx;
      margin-bottom: 16rpx;
    }

    .top-detail {
      padding-bottom: 50rpx;
      position: relative;

      .avatar-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24rpx;

        .avatar {
          width: 56rpx;
          height: 56rpx;
          border-radius: 56rpx;
          display: block;
          margin-right: 10rpx;
        }

        .user-name {
          flex: 1;
          color: #656565;
          font-size: 28rpx;
          font-weight: 400;
        }
      }

      .info-row {
        line-height: 28rpx;
        margin-bottom: 20rpx;
        color: #2C2E3A;
        font-size: 28rpx;

        &.gray-color {
          color: #ABABAB;
          margin-bottom: 26rpx;
        }
      } 
    }
  }
}
</style>