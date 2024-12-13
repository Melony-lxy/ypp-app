<!-- 卖家已发货 -->
<template>
  <view class="container">
    <!-- navi-header -->
    <view class="navi-header">
      <image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>

      <view class="header-info">
        <view class="title">卖家已发货</view>
        <view class="sub-title">还剩7天自动确认收货</view>
      </view>
    </view>
    <!-- view-body -->
    <view class="view-body">
      <view class="card-section">
        <view class="address">上海市上海市黄浦区龙华东路金融A座289</view>
        <view class="user-info"><text class="nickName">用户昵称</text><text>18329902292</text></view>
      </view>
	  
      <view class="card-section calendar-bind">
        <view class="avatar-info">
          <image class="avatar" src="../../../static/images/profile.png"></image>
          <view class="user-name">对方用户昵称</view>
        </view>
        <view class="pro-info">商品名称：2024年贺岁纪念钞</view>
		<view v-show="IS_SHOW">
        <!-- select-gh-box start -->
        <view class="select-gh-box">
          <view class="select-header"><text>已选冠号</text><text>参考价格</text></view>
          <view class="select-wrap">
            <view class="item-row" v-for="(item, i) in 10" :key="`m-${i}`">
              <view class="info-row">
                <text class="number">J012345608</text>
                <text class="price">¥1990.00</text>
              </view>
              <view class="mark-row">
                <text class="mark">全品</text><text class="mark">PMG68</text>
              </view>
            </view>
          </view>
        </view>
        <!-- select-gh-box END -->
        <!-- order-info-box start -->
        <view class="order-info-box">
          <view class="order-item">
            <label>参考总价:</label>
            <view class="value price">¥1990.<text>00</text></view>
          </view>
          <view class="order-item">
            <label>成交总价:</label>
            <view class="value price">¥1990.<text>00</text></view>
          </view>
          <view class="order-item">
            <label>订单编号:</label>
            <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
          </view>
          <view class="order-item">
            <label>创建时间:</label>
            <view class="value">2024-11-27 13:10:30</view>
          </view>
          <view class="order-item">
            <label>付款时间:</label>
            <view class="value">2024-11-27 13:10:30</view>
          </view>

          <view class="order-item">
            <label>快递单号:</label>
            <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
          </view>
          <view class="order-item">
            <label>上传照片:</label>
          </view>
          <view>
            <!-- <image class="upload-img" src="../../../static/components/no_more.png"></image> -->
          </view>
		  </view>
        </view>
		<view class="toggle-btn" @click="toggleEvent" :class="IS_SHOW ? 'opened' : ''">
		<text>{{ IS_SHOW ? '收起' : '展开'}}</text>
		<image src="../../../static/images/order/arr-up.png"></image>
		</view>
        <!-- order-info-box END -->
      </view>
      <!-- bargaining-records start -->
      <view class="card-section bargaining-records">
        <view class="relate-title">相关议价记录</view>
        <view class="relate-main">
          <!-- 我的议价 start -->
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
          <!-- 我的议价 END -->
          <!-- 买家议价 start -->
          <view class="relate-colum sellers">
            <view class="sub-title">买家议价</view>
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
      <!-- bargaining-records END -->
    </view>

    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section">
        <button class="contact-btn" open-type="contact" @click="contactUs">
          <image src="../../../static/images/order/contact.png"></image>联系
        </button>
        <view class="btn-group">
          <button class="btn">延长收货</button>
          <button class="btn">申请售后</button>
          <button class="btn btn-confirm">确认收货</button>
        </view>

      </view>
    </view>
  </view>
</template>
<script setup>
import { ref } from 'vue'
const IS_SHOW = ref(true)
const clickBack = () => {
  uni.navigateBack({ delta: 1 });
};

const toggleEvent = ()=> {
  IS_SHOW.value = !IS_SHOW.value
}
const contactUs = (e) => {
	console.log(e)
}
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";

.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;
  background: #F8F8F8;
}

.fixed-bottom {
  height: 172rpx;
  background: #fff;
  border-top: 1rpx solid #EBEBEB;

  .inner-section {
    height: 110rpx;
    padding: 34rpx 12rpx 0;
    display: flex;
    justify-content: space-between;

    .contact-btn {
      width: 80rpx;
      height: 100rpx;
      padding: 4rpx 0 0;
      font-size: 22rpx;
      color: #656565;
      background: none;
      border: none;
      margin: 0;
	  line-height: 30rpx;

      &:after {
        display: none;
      }

      image {
        width: 44rpx;
        height: 44rpx;
        display: block;
        margin: 0 auto;

      }
    }

    .btn {
      height: 76rpx;
      line-height: 76rpx;
      border-radius: 38rpx;
      border: 2rpx solid #D8D8D8;
      padding: 0 28rpx;
      box-shadow: none;
      outline: none;
      color: #2C2E39;
      font-size: 28rpx;
      display: inline-block;
      margin-left: 24rpx;

      &:after {
        display: none;
      }

      &.btn-confirm {
        background: #FFC400;
        color: #fff;
        border: none
      }
    }
  }
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
   -webkit-overflow-scrolling: touch;

  .card-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 24rpx 20rpx;
    margin-bottom: 20rpx;

    .address {
      font-weight: 400;
      font-size: 28rpx;
      color: #2c2e3a;
      padding-left: 32rpx;
      background: url(../../../static/images/order/address.png) no-repeat left 6rpx;
      background-size: 26rpx 32rpx;
      margin-bottom: 16rpx;
      line-height: 44rpx;
    }

    .user-info {
      color: #ababab;
      font-size: 28rpx;
      padding-left: 32rpx;

      .nickName {
        margin-right: 20rpx;
      }
    }

    .pro-info {
      font-size: 28rpx;
      margin-bottom: 20rpx;
    }

    .select-gh-box {
      .select-header {
        display: flex;
        justify-content: space-between;
        font-size: 26rpx;
        color: #ababab;
        margin-bottom: 12rpx;
      }

      .select-wrap {
        background: #fffdf7;
        border-radius: 12rpx;
        padding: 0 20rpx;
        margin-bottom: 12rpx;

        .item-row {
          padding: 24rpx 0;
          border-bottom: 1rpx solid #d8d8d8;

          &:last-child {
            border: none;
          }

          .info-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 28rpx;
            line-height: 28rpx;
            color: #2c2e3a;
            margin-bottom: 12rpx;

            .number {
              font-weight: 600;
            }

            .price {
              font-weight: 400;
            }
          }

          .mark {
            background: #fdf1de;
            border-radius: 16rpx;
            display: inline-block;
            color: #bf7d2b;
            font-size: 22rpx;
            padding: 4rpx 14rpx;
            margin-right: 10rpx;
          }
        }
      }
    }
	.toggle-btn {
	  color: #ABABAB;
	  font-size: 26rpx;
	  font-weight: 500;
	  margin: 0 auto;
	  width: 140rpx;
	  text-align: center;
	  height: 40rpx;
	  
	  image { 
		width: 24rpx;
		height: 16rpx;
		margin: 0 0 0 10rpx;
		transition: all 0.2s ease-in-out;
		transform: rotate(-180deg);
	  }
	  
	  &.opened {
		image {
			transform: rotate(-360deg);
		}  
	  }
	}
    .order-info-box {
      .order-item {
        display: flex;
        justify-content: space-between;
        padding: 12rpx 0;
        font-size: 28rpx;

        label {
          color: #2C2E3A;
        }

        .value {
          color: #ABABAB;
          flex: 1;
          text-align: right;
        }

        .price {
          font-weight: 600;
          font-size: 28rpx;
          color: #2C2E3A;
        }

        .color_deep {
          color: #2C2E3A !important;
        }

      }

      .upload-img {
        width: 150rpx;
        height: 150rpx;
      }
    }
  }
}
</style>
