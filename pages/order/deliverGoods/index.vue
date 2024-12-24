<!-- 我要发货 -->
<template>
  <view class="container deliver-goods-page">
    <custom-nav-bar>我要发货</custom-nav-bar>

    <view class="view-body">
      <!-- card-section start -->
      <view class="card-section">
        <view class="pro-info">商品名称：2024年贺岁纪念钞</view>

        <view class="selected-info">
          <view class="selected-title">已选冠号(共8张)</view>
          <view class="selected-main">
            J012345608、J012345608、J012345608
            J012345608、J012345608、J012345608
          </view>
        </view>
      </view>
      <!-- card-section END -->
      <!-- card-section start -->
      <view class="card-section">
        <view class="addressee-panel">
          <text class="icon-left">收</text>
          <view class="addressee-info">
            <view class="title-h2">收件人信息</view>
            <view class="user-row">
				<text class="nick">用户昵称</text>
				<text class="tel">18320098989</text>
			</view>
            <view class="address-row">上海 上海市 黄浦区 五里桥街道 龙华东</view>
          </view>
        </view>

        <view class="logistics-info">
          <view class="title-h2">物流信息</view>
          <input class="input-field" v-model="logisticsValue" placeholder="请填写快递单号" />
          <view class="title-h2">上传照片 <text class="tip-upload">*最多上传4张图片</text></view>
		  <!-- 图片上传 -->
		  <custom-upload-image ref="uploadImg" :MAX_COUNT="4" />
        </view>
      </view>
      <!-- card-section END -->
    </view>
	
	<view class="fixed-bottom" @touchmove.prevent>
	  <view class="inner-section">
	    <button class="contact-btn" open-type="contact">
	      <image src="../../../static/images/order/contact.png"></image>联系
	    </button>
	    <view class="btn-group" @tap="submitHandle">
	      <button class="btn btn-confirm">确定</button>
	    </view>
	  </view>
	</view>
  </view>
</template>
<script setup>
import { ref, watchEffect } from 'vue'
const logisticsValue = ref('')

const submitHandle = () => {
	
}
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";

.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f8f8f8;
}

.deliver-goods-page {
  .view-body {
    flex: 1;
    padding: 20rpx 28rpx;
    overflow-y: scroll;
    // -webkit-overflow-scrolling: touch;
    background: #f8f8f8;
  }

  .card-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    position: relative;
    margin-bottom: 20rpx;

    .pro-info {
      font-size: 28rpx;
      margin-bottom: 20rpx;
    }

    .addressee-panel {
      display: flex;
      justify-content: space-between;
      position: relative;
      margin-bottom: 30rpx;

      &:after {
        content: "";
        position: absolute;
        left: 18rpx;
        width: 2rpx;
        top: 0;
        height: 100%;
        border-left: 1px dashed #ffc100;
      }

      .icon-left {
        width: 40rpx;
        height: 60rpx;
        background: url(../../../static/images/order/step_bg.png) no-repeat;
        background-size: 100% auto;
        text-align: center;
        color: #fff;
        font-size: 24rpx;
        padding-top: 6rpx;
        position: relative;
        z-index: 100;
      }

      .addressee-info {
        flex: 1;
        margin-left: 12rpx;

        .user-row {
          color: #2c2e3a;
          font-size: 28rpx;
          margin-bottom: 10rpx;

          .nick {
            font-weight: 600;
            margin-right: 20rpx;
          }

          .tel {
            color: #2c2e3a;
          }
        }

        .address-row {
          color: #656565;
        }
      }
    }

    .logistics-info {
      ::v-deep {
        .input-field {
          height: 66rpx;
          margin-bottom: 20rpx;
        }

        .uni-input-input {
          background: #f8f8f8;
          border-radius: 10rpx;
          padding: 0 12rpx;
          border: 1rpx solid #dfe0e3;
          width: calc(100% - 28rpx);

          &:focus {
            border: 1px solid #2979ff;
          }
        }
      }
    }

    .title-h2 {
      font-weight: 600;
      font-size: 28rpx;
      color: #2c2e3a;
      margin-bottom: 12rpx;
      line-height: 50rpx;

      .tip-upload {
        font-size: 24rpx;
        color: #ababab;
        font-weight: 400;
      }
    }
  }
}
</style>

