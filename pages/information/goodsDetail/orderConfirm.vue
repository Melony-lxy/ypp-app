<template>
  <view class="container">
    <custom-nav-bar>确认购买</custom-nav-bar>

    <view class="view-body">
      <view class="card-section address-panel">
        <view class="address">上海市上海市黄浦区龙华东路金融A座28</view>
        <view class="user-info"><text class="nickName">用户昵称</text><text>18329902292</text></view>
      </view>

      <view class="card-section goods-panel">
        <view class="header-title">
          <image class="icon-type" src="/static/images/information/enterprise.png"></image>
          用户名称
        </view>
        <view class="goods-box">
          <view class="img-panel">
            <image class="img" src="/static/components/refresher_loading.gif"></image>
          </view>
          <view class="right-info">
            <view class="title">2024年贺岁纪念钞</view>
            <view class="sub-info">保证金:无</view>
            <view class="price"><text class="unit">¥</text><text class="value">1680</text></view>
          </view>
        </view>

        <view class="sub-desc">
          <view class="title">散钞带4</view>
          <view class="content">
            J041795612、J041795612、J041795612、J041795612、 J041795612、
          </view>
          <view class="title">标十无4</view>
          <view class="content">
            J041795612…J041795612
          </view>
        </view>
        <view class="post-info">
          <view class="label">邮费</view>
          <view class="value">包邮</view>
        </view>
      </view>

      <view class="card-section price-detail">
        <view class="item-row">
          <view class="label">藏品总价</view>
          <view class="value"><text class="unit">¥</text><text class="value">1680</text></view>
        </view>
        <view class="item-row">
          <view class="label">保证金</view>
          <view class="value orange"><text class="unit">¥</text><text class="value">84</text></view>
        </view>
        <view class="item-row">
          <view class="label">邮费</view>
          <view class="value orange"><text class="unit">¥</text><text class="value">0</text></view>
        </view>
        <view class="item-row">
          <view class="label">合计</view>
          <view class="value"><text class="unit">¥</text><text class="value">1680</text></view>
        </view>
        <view class="tip">
          *当前商品交易为保证金交易，将以部分货款<text class="orange">（共84元）</text>做为商品交易的保证金。
        </view>
      </view>

    </view>

    <view class="fixed-bottom">
      <button class="btn-submit">立即支付</button>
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
}

.card-section {
  background: #fff;
  box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
  border-radius: 12rpx;
  padding: 24rpx 20rpx;
  margin-bottom: 20rpx;

  .address {
    font-weight: 400;
    font-size: 28rpx;
    color: #2c2e3a;
    padding-left: 32rpx;
    background: url('/static/images/order/address.png') no-repeat left 6rpx;
    background-size: 26rpx 32rpx;
    margin-bottom: 16rpx;
    line-height: 44rpx;
  }

  .user-info {
    color: #ababab;
    font-size: 28rpx;

    .nickName {
      margin-right: 20rpx;
    }
  }
}

.address-panel {
  position: relative;
  padding-right: 50rpx;

  &:after {
    position: absolute;
    right: 20rpx;
    top: 50%;
    margin-top: -10rpx;
    content: '';
    width: 12rpx;
    height: 24rpx;
    background: url('/static/images/information/arrow-right.png') no-repeat;
    background-size: 12rpx 24rpx;
  }
}

.goods-panel {
  .header-title {
    font-weight: 400;
    font-size: 28rpx;
    color: #2C2E3A;
    margin-bottom: 30rpx;

    .icon-type {
      display: inline-block;
      width: 68rpx;
      height: 30rpx;
      vertical-align: middle;
      margin: -6rpx 6rpx 0 0;
    }
  }

  .goods-box {
    display: flex;

    .img-panel {
      width: 168rpx;
      height: 168rpx;
      border-radius: 12rpx;
      overflow: hidden;
      margin-right: 16rpx;

      image {
        width: 100%;
        height: 100%;
      }
    }

    .right-info {
      .title {
        font-weight: 600;
        font-size: 30rpx;
        color: #2C2E3A;
        margin-bottom: 10rpx;
      }

      .sub-info {
        font-size: 26rpx;
        color: #ABABAB;
        margin-bottom: 10rpx;
      }

      .price {
        font-weight: bold;

        .unit {
          font-size: 24rpx;
        }

        .value {
          font-size: 30rpx;
          font-weight: 600;
        }
      }
    }
  }
}

.sub-desc {
  color: #ABABAB;

  line-height: 36rpx;
  margin-bottom: 18rpx;

  .title {
    margin-bottom: 6rpx;
    font-size: 26rpx;
  }

  .content {
    margin-bottom: 10rpx;
    font-size: 24rpx;
  }
}

.post-info {
  display: flex;
  font-size: 26rpx;
  justify-content: space-between;

  .label {
    color: #ABABAB;
  }
}

.price-detail {
  .orange {
    color: #FF5500 !important;
    font-weight: bold;
  }

  .tip {
    font-size: 26rpx;
    color: #ABABAB;
  }

  .title {
    font-weight: 600;
    font-size: 28rpx;
    color: #2C2E3A;
    margin-bottom: 10rpx;
  }

  .item-row {
    display: flex;
    padding: 19rpx 0;
    justify-content: space-between;
    font-weight: 500;

    .label {
      font-size: 28rpx;
      color: #2C2E3A;
    }

    .value {
      .unit {
        font-size: 24rpx;
      }

      .value {
        font-size: 30rpx;
      }

    }
  }
}

.fixed-bottom {
  height: 172rpx;
  background: #fff;
  box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
  padding: 28rpx;

  .btn-submit {
    height: 90rpx;
    line-height: 90rpx;
    background: #FF5500;
    border-radius: 200rpx;
    font-weight: 600;
    font-size: 30rpx;
    color: #FFFFFF;
    margin-right: 28rpx;

    &:active {
      opacity: 0.9;
    }

    &:after {
      display: none;
    }
  }
}
</style>