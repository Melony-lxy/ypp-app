<!-- 售后详情 -->
<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>售后详情</custom-nav-bar>

    <!-- view-body -->
    <view class="view-body">
		afterSalesState {{ afterSalesState }}
		<view>currentStep {{ currentStep }}</view>
      <view class="section-box bg">
        <view class="step-section">
          <view class="step-cell" v-for="(step, i) in _STEP_LIST" :key="`s-${i}`"
            :class="currentStep === (i + 1) && 'current'">
            <text class="step-number">{{ i + 1 }}</text>
            <view class="step-info">{{ step }}</view>
          </view>
        </view>
		<!-- 等待卖家处理 -->
		<block v-if="afterSalesState === 0">
			<view class="title">等待卖家处理</view>
			<view class="desc">
			  卖家将在48小时内为您处理，请您耐心等待
			</view>
		</block>
		<!-- 撤销退款关闭 -->
		<block v-if="afterSalesState === 20">
			<view class="title">因您撤销，退款已关闭</view>
			<view class="desc">
			  交易正常进行，若您问题未解决，可在有效期内再次申请售后
			</view>
		</block>
		<!-- 商家已同意您的售后申请 -->
		<block v-if="afterSalesState === 4">
			<view class="title">卖家已同意</view>
			<view class="desc">
			  请您在48小时内退回商品，超时订单将自动
			</view>
		</block>
		
		<!-- 商家已拒收了您发的商品 -->
		<block v-if="afterSalesState === 5">
			<view class="title ver-mid">
				<view><image class="info-icon" src="/static/images/order/info.png"></image>卖家已拒绝</view>
				<view class="view-history">
					<navigator url="/pages/order/adduceEvidence/history">
					  历史举证1<image class="arrow-icon" src="/static/images/order/arr-right.png"></image>
					</navigator>
				</view>
			</view>
			<view class="desc" style="color: #BF7D2B; font-size: 28rpx; margin-bottom: 30rpx;">
			  我是卖家拒绝理由
			</view>
			<view style="color: #ABABAB;">举证上传图片/视频</view>
			<view class="image-list">
			  <view class="image-cell" v-for="img in imageList">
				<image :data-src="img" :src="img" @tap="previewImage(img)"></image>
			  </view>
			</view>
		</block>
		<!-- 自定义值21 退款成功 退款结束 -->
		<block v-if="afterSalesState === 21">
			<view class="title ver-mid">
				<view><image class="info-icon" src="/static/images/order/success.png"></image>退款成功 ¥290000.00</view>
			</view>
			<view class="order-info-box">
			  <view class="order-item">
			    <label>退款路径:</label>
			    <view class="value">支付宝</view>
			  </view>
			  <view class="order-item">
			    <label>退款时间:</label>
			    <view class="value">2024-11-26 12:10:50</view>
			  </view>
			</view>
		</block>
		
		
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
          <view>退款上传图片</view>
          <view class="image-list">
            <view class="image-cell" v-for="img in imageList">
			  <image :data-src="img" :src="img" @tap="previewImage(img)"></image>
            </view>
          </view>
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
		  <!-- 撤销退款关闭 -->
		  <view class="order-item" v-if="afterSalesState === 20">
		    <label>撤销时间:</label>
		    <view class="value">2024-11-27 13:10:30</view>
		  </view>
		  <!-- 商家已同意您的售后申请、商家已拒收了您发的商品 -->
		  <view class="order-item" v-if="afterSalesState === 4 || afterSalesState === 5">
		    <label>处理时间:</label>
		    <view class="value">2024-11-27 13:10:30</view>
		  </view>
		  <!-- 自定义值21 退款成功 退款结束 -->
		  <view class="order-item" v-if="afterSalesState === 21">
		    <label>完成时间:</label>
		    <view class="value">2024-11-27 13:10:30</view>
		  </view>
        </view>

      </view>
    </view>

    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section">
        <button class="contact-btn" open-type="contact">
          <image src="../../../static/images/order/contact.png"></image>
		  <text>{{ (afterSalesState === 21) ? '联系卖家' : '联系'}}</text>
        </button>
		<!-- 等待卖家处理 -->
		<block v-if="afterSalesState === 0">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn btn-confirm" @click="revokeApply">撤销申请</button>
			  </view>
			</view>
		</block>
		<!-- 撤销退款关闭 -->
		<block v-if="afterSalesState === 20">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn">申请售后</button>
				<button class="btn btn-confirm">确认收货</button>
			  </view>
			</view>
		</block>
		<!-- 去发货 -->
		<block v-if="afterSalesState === 4">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn btn-confirm">去发货</button>
			  </view>
			</view>
		</block>
		<!--商家已拒收了您发的商品 -->
		<block v-if="afterSalesState === 5">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn" @click="openPlatformInterventionPop">平台介入</button>
				<button class="btn" @click="goAdduceEvidence">去举证</button>
				<button class="btn btn-confirm">撤销申请</button>
			  </view>
			</view>
		</block>
      </view>
    </view>
	<!-- 平台介入 -->
	<PlatformIntervention ref="platformInterventionDom"></PlatformIntervention>
  </view>
</template>
<script setup>
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { computed, ref } from 'vue'
import PlatformIntervention from '../components/PlatformIntervention.vue'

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

const currentStep = ref()
const orderState = ref('')
//我买到的 买家
const _STEP_LIST = ref(['商家处理', '寄回商品', '退款结束'])
const afterSalesState = ref('')

const imageList = ref(['https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg','https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg'])
const previewImage = (url) => {
  uni.previewImage({
    current: url,
    urls: imageList.value
  })
}
//撤销申请
const revokeApply= () => {
  uni.navigateTo({ url: '/pages/order/orderDetail/afterSalesDetail?afterSalesType=20' })
}

onLoad((e) => {
  const { orderStatus = '', afterSalesType = '' } = e
  const _orderState = orderStatus !== '' && orderStatus * 1
  const  _afterSalesState = afterSalesType !== '' && afterSalesType * 1
  orderState.value = _orderState
  afterSalesState.value = _afterSalesState
  
  //待处理
  if(_afterSalesState === 0) currentStep.value = 1
  //自定义值20 撤销退款关闭、自定义值21 退款成功 退款结束
  if(_afterSalesState === 20 || _afterSalesState === 21) currentStep.value = 3 
  //商家已同意您的售后申请 =>去退货、商家已拒收了您发的商品
  if(_afterSalesState === 4 || _afterSalesState === 5) currentStep.value = 2
})

//平台介入
const platformInterventionDom = ref(null)
const openPlatformInterventionPop = () => {
	platformInterventionDom.value.openPop()
}
//举证
const goAdduceEvidence = () => {
  uni.navigateTo({
    url: '/pages/order/adduceEvidence/index'
  })	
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

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  
  .info-icon {
	width: 34rpx;
	height: 34rpx;
	display: inline-block;
	vertical-align: middle;
	margin: -10rpx 10rpx 0 0;
  }
  .arrow-icon {
	  width: 16rpx;
	  height: 24rpx;
	  display: inline-block;
	  vertical-align: middle;
	  margin: -4rpx 0 0 10rpx;
  }
  .order-item {
    .black {
      color: #2C2E3A;
    }

    .font-big {
      font-size: 34rpx;
    }
  }

  .refund-info {
    font-weight: 400;
    font-size: 28rpx;
    color: #ABABAB;
    text-align: right;
    margin: -6rpx 0 5rpx;
  }

  .section-box {
    padding: 24rpx;
    background: #fff;
    border-radius: 12rpx;
    margin-bottom: 20rpx;


    &.bg {
      position: relative;
      background: linear-gradient(#FFFDF5 0%, #fff 100%);

      &:after {
        content: '';
        width: 178rpx;
        height: 178rpx;
        display: block;
        background: url('/static/images/order/clock_bg.png') no-repeat right top;
        background-size: 178rpx 178rpx;
        position: absolute;
        right: 0;
        top: 0;
      }
    }

    .info-row {
      font-weight: 400;
      font-size: 28rpx;
      color: #2C2E3A;
      margin-bottom: 16rpx;
    }

    .title {
      font-weight: 600;
      font-size: 34rpx;
      color: #2C2E3A;
      margin-bottom: 4rpx;
      margin-bottom: 14rpx;
	  position: relative;
	  z-index: 100;
	  .view-history {
		 font-weight: 600;
		 font-size: 28rpx;
		 color: #FFC400; 
	  }
    }

    .desc {
      font-size: 24rpx;
      color: #ABABAB;
    }

    .tel {
      font-weight: 500;
      font-size: 28rpx;
      color: #BF7D2B;
    }
  }

  .step-section {
    display: flex;

    .step-cell {
      flex: 1;
      position: relative;
      margin-bottom: 30rpx;

      &:after {
        content: '';
        width: 30rpx;
        height: 16rpx;
        display: inline-block;
        background: url('/static/images/order/step-arrow.png') no-repeat;
        background-size: 100% 100%;
        position: absolute;
        right: 20rpx;
        top: 15rpx;
      }

      &:last-child:after {
        display: none;
      }

      .step-number {
        width: 38rpx;
        height: 38rpx;
        line-height: 40rpx;
        background: #ABABAB;
        border-radius: 50%;
        text-align: center;
        font-weight: 600;
        font-size: 26rpx;
        color: #FFFFFF;
        text-align: center;
        display: inline-block;
        margin-right: 12rpx;
        box-sizing: border-box;
      }

      &.current {
        .step-number {
          background: #FFC400;
        }

        .step-info {
          color: #2C2E3A;
        }
      }

      .step-info {
        font-weight: 600;
        font-size: 24rpx;
        color: #ABABAB;
        display: inline-block;
      }
    }
  }
}
</style>
