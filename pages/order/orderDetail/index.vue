<!-- 卖家已发货 -->
<template>
  <view class="container">
	<!-- custom-nav-bar -->
	<custom-nav-bar>
	  <view class="title">卖家已发货</view>
	  <view class="sub-title">还剩7天自动确认收货</view>
	</custom-nav-bar>
	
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
		<view class="control-box" :class="IS_SHOW_ALL ? 'all-info' : 'part-info'">
        <!-- 已选冠号列表 -->
		<SelectedCrownNumberList />
		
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
		<view class="toggle-btn" @click="toggleEvent" :class="IS_SHOW_ALL ? 'opened' : ''">
		<text>{{ IS_SHOW_ALL ? '收起' : '展开'}}</text>
		<image src="../../../static/images/order/arr-up.png"></image>
		</view>
        <!-- order-info-box END -->
      </view>
      <!-- 相关议价格记录  -->
      <RelatedBargainingRecords leftBargainingTile="我的议价" rightBargainingTile="买家议价" />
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
import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
import RelatedBargainingRecords from '../components/RelatedBargainingRecords.vue'
import { ref } from 'vue'
const IS_SHOW_ALL = ref(false)

const toggleEvent = ()=> {
  IS_SHOW_ALL.value = !IS_SHOW_ALL.value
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
  
  
  .sub-title {
    font-weight: 400;
    font-size: 24rpx;
    color: #656565;
    line-height: 24rpx;
    padding-top: 16rpx;
  }
}

.control-box {
  overflow: hidden;
  
  &.part-info {
	  height: 600rpx;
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

	.toggle-btn {
	  color: #ABABAB;
	  font-size: 26rpx;
	  font-weight: 500;
	  margin: 0 auto;
	  width: 140rpx;
	  text-align: center;
	  padding: 16rpx 0;
	  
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
