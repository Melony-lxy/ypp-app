<!-- 平台介入中 详情-->
<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>售后详情</custom-nav-bar>

    <!-- view-body -->
    <view class="view-body">
      _pageType: {{ _pageType }}  orderState: {{ orderState }}
      <view class="section-box bg" style="margin-bottom: 0;">
        <view class="title ver-mid">
          <view>平台介入中</view>
          <view class="view-history">
            <navigator url="/pages/order/adduceEvidence/history">
              历史举证<image class="arrow-icon" src="/static/images/order/arr-right.png"></image>
            </navigator>
          </view>
        </view>
        <!-- <view class="desc">平台已介入，24小时后会给出结果</view> -->
		<view class="desc">已出结果</view>
      </view>
	  <view class="paltform-tip">
		<view class="info">您好，根据您提供的举证不足以确定商品的真实性，请您关闭申请</view> 
	  </view>

      <view class="section-box">
        <view class="info-row">商品名称：2024年贺岁纪念钞</view>

        <view class="selected-info">
          <view class="selected-title">选择冠号(共8张)</view>
          <view class="selected-main">
            J012345608、J012345608、J012345608
            J012345608、J012345608
          </view>
        </view>

        <view class="order-info-box">
          <view class="order-item">
            <label>退款原因:</label>
            <view class="value black">其他</view>
          </view>
          <view class="refund-info">看错信息，拍错订单了</view>
          <view class="order-item">
            <label>退款金额:</label>
            <view class="value price font-big">¥1990.00</view>
          </view>

          <view class="order-item">
            <label>订单编号:</label>
            <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
          </view>
          <view class="order-item">
            <label>申请时间:</label>
            <view class="value">2024-11-27 13:10:30</view>
          </view>

          <view class="order-item">
            <label>处理时间:</label>
            <view class="value">2024-11-27 13:10:30</view>
          </view>
        </view>

      </view>
    </view>

    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section">
        <button class="contact-btn" open-type="contact">
          <image src="../../../static/images/order/contact.png"></image>
          <text>联系</text>
        </button>
        <view class="right-info">
          <view class="btn-group">
            <button class="btn btn-confirm">关闭申请</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script setup>
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { computed, ref } from 'vue'

/**
 * 售后中 对应的状态
 * const MAP_AFTER_SALES = {
  0: "待处理",
  1: "卖家已拒绝您的申请",
  2: "举证中",
  3: "卖家提供了新的举证",
  4: "商家已同意您的售后申请",
  5: "商家已拒收了您发的商品",
  6: "拦截中",
  //我买到的
  7: "买家提供了新的举证", 
  8: "待收货",
}
**/
const orderState = ref('')
const _pageType = ref(1) // 1我买到页面跳转过来的 2: 我卖出的

onLoad((e) => {
  const { orderStatus = '', pageType } = e
  const _orderState = orderStatus !== '' && orderStatus * 1
  orderState.value = _orderState
  _pageType.value = pageType * 1 || 1
})
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
@import "./afterSalesDetail.scss";
.container {
	.paltform-tip {
		background: linear-gradient(#e3b87d 0%, #ffe8c4 25rpx);
		font-weight: 600;
		font-size: 30rpx;
		color: #BF7D2B;
		position: relative;
		padding: 24rpx 24rpx 20rpx;
		margin-bottom: 40rpx;
		
		&:after {
		  position: absolute;
		  bottom: -16rpx;
		  left: 0;
		  content: '';
		  width: 100%;
		  height:16rpx;
		  background: url('/static/images/order/dot-bg.png') no-repeat left bottom;
		  background-size: 100% 100%;
		}
		
		.info {
			padding-left: 56rpx;
			background: url('/static/images/order/edit-1.png') no-repeat left 7rpx;
			background-size: 44rpx 32rpx;
		}
	}
}
</style>
