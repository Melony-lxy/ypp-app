<!-- 售后中详情 我卖出的 卖家-->
<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>处理售后</custom-nav-bar>

    <!-- view-body -->
    <view class="view-body">
		afterSalesState {{ afterSalesState }}  _pageType: {{ _pageType }}
		<view>currentStep {{ currentStep }}</view>
      <view class="section-box bg">
        <view class="step-section" style="margin-right: -30rpx;">
          <view class="step-cell" v-for="(step, i) in _STEP_LIST" :key="`s-${i}`"
            :class="{current : currentStep === (i + 1), finished: (i + 1) < currentStep, spe: _pageType == 2 }">
            <text class="step-number">{{ i + 1 }}</text>
            <view class="step-info">{{ step }}</view>
          </view>
        </view>
		<!-- 卖家处理了售后-->
		<block v-if="afterSalesState === 30">
			<view class="title ver-mid">
				<view class="font30">买家举证信息</view>
				<view class="view-history">
					<navigator url="/pages/order/adduceEvidence/history">
					  历史举证<image class="arrow-icon" src="/static/images/order/arr-right.png"></image>
					</navigator>
				</view>
			</view>
		
			<view class="desc-orange">
			  买家举证描述
			</view>
			<view style="margin: 20rpx 0 10rpx; color: #ABABAB;">举证上传图片/视频</view>
			<view class="image-list" style="margin-bottom: 10rpx;">
			  <view class="image-cell" v-for="img in imageList">
				<image :data-src="img" :src="img" @tap="previewImage(img)"></image>
			  </view>
			</view>
		</block>
		<block v-if="afterSalesState === 32 || afterSalesState === 6">
		  <view class="title font30">买家仅退款原因</view>
		  <view class="mb10" style="font-size: 28rpx; font-weight: 600;">拒收</view>
		</block>
		<block v-if="afterSalesState === 33">
		  <view class="title font30">买家退货信息</view>
		  <view class="order-info-box">
			<view class="order-item">
			  <label>快递单号:</label>
			  <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
			</view>
			<view class="order-item">
			  <label>上传照片:</label>
			</view>
			<view class="image-list" style="margin-bottom: 10rpx;">
			  <view class="image-cell"> <image src="https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg"></image></view>
			 
			</view>
		   </view>
		</block>
		<!-- 等待卖家处理 待处理-->
		<block v-if="afterSalesState === 0 || afterSalesState === 30 || afterSalesState === 33">
			<view class="title font30">买家退货退款原因</view>
			<view style="margin-bottom: 8rpx;">其他</view>
			<view class="desc-orange">
			  看错信息，拍错订单了
			</view>
		</block>
		<block v-if="[0, 30, 32, 6, 33].includes(afterSalesState) ">
			<view style="margin: 20rpx 0 10rpx;">退款上传图片</view>
			<view class="image-list" style="margin-bottom: 10rpx;">
			  <view class="image-cell" v-for="img in imageList">
				<image :data-src="img" :src="img" @tap="previewImage(img)"></image>
			  </view>
			</view>
			<view class="ver-mid spe-row">
				<view class="label">退款金额</view>
				<view class="value">¥290000.00</view>
			</view>
		</block>
		<!-- 自定义值31 卖家退款成功 -->
		<block v-if="afterSalesState === 31">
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
		
		<block v-if="afterSalesState === 32 || afterSalesState === 6">
		  <view class="order-info-box">
			<view class="order-item">
			  <label>快递单号:</label>
			  <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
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
		  <block v-if="afterSalesState === 31">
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
		  </block>
          <view class="order-item">
            <label>订单编号:</label>
            <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
          </view>
          <view class="order-item">
            <label>申请时间:</label>
            <view class="value">2024-11-27 13:10:30</view>
          </view>
		  <block v-if="afterSalesState === 31">
			  <view class="order-item">
			    <label>完成时间:</label>
			    <view class="value">2024-11-27 13:10:30</view>
			  </view>
		  </block>
        </view>

      </view>
    </view>

    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section">
        <button class="contact-btn" open-type="contact">
          <image src="../../../static/images/order/contact.png"></image>
		  <text>{{ (afterSalesState === 31) ? '联系买家' : '联系'}}</text>
        </button>
		<!-- 等待卖家处理 -->
		<block v-if="afterSalesState === 0">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn">平台介入</button>
				<button class="btn">拒绝</button>
				<button class="btn btn-confirm" @click="openAgreeRefundPop">同意</button>
			  </view>
			</view>
		</block>
		<!-- 卖家处理了售后-->
		<block v-if="afterSalesState === 30">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn">平台介入</button>
				<button class="btn">去举证</button>
				<button class="btn btn-confirm">同意售后</button>
			  </view>
			</view>
		</block>
		<block v-if="afterSalesState === 6">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn">平台介入</button>
				<button class="btn">拒收</button>
				<button class="btn btn-confirm">确认收货同意退款</button>
			  </view>
			</view>
		</block>
		<block v-if="afterSalesState === 32">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn">平台介入</button>
				<button class="btn btn-confirm" @click="interceptEvent">拦截</button>
			  </view>
			</view>
		</block>
		<block v-if="afterSalesState === 33">
			<view class="right-info">
			  <view class="btn-group">
				<button class="btn">平台介入</button>
				<button class="btn">去举证</button>
				<button class="btn btn-confirm">确认收货同意退款</button>
			  </view>
			</view>
		</block>
      </view>
    </view>
	<!-- 平台介入 -->
	<PlatformIntervention ref="platformInterventionDom"></PlatformIntervention>
	<!-- 拦截-->
	<custom-confirm ref="interceptPopDom" title="拦截" @sumitEvent="interceptHandle">
	  <view style="margin-bottom: 15rpx;">请确保您的货品已收到或与对方协商一致，您确定要撤销本次操作吗？</view>
	  <view class="order-info-box">
	  	<view class="order-item" style="margin-bottom: 15rpx;">
	  		<label>快递单号:</label>
	  		 <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
	  	</view>
	   </view>
	</custom-confirm>
	<!-- 同意退货退款 -->
	<AgreeRefundPop ref="agreeRefundDom" />
  </view>
</template>
<script setup>
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { computed, ref } from 'vue'
import PlatformIntervention from '../components/PlatformIntervention.vue'
import AgreeRefundPop from '../components/AgreeRefundPop.vue'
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
const interceptPopDom = ref(null)
const agreeRefundDom = ref(null)
/**
 * _pageType
 * 1： 我买到页面跳转过来的
 * 2: 我卖出的
*/
const _pageType = ref(1) 
const afterSalesState = ref('')

const _STEP_LIST = computed(() => {
	const _step1 = ['商家处理', '寄回商品', '退款结束'] // 我买到的 买家
	const _step2 = ['买家申请售后','处理售后', '买家退货', '退款完毕'] //我卖出的 卖家
	return _pageType.value === 2 ? _step2  : _step1
})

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
  const { orderStatus = '', afterSalesType = '', pageType } = e
  const _orderState = orderStatus !== '' && orderStatus * 1
  const  _afterSalesState = afterSalesType !== '' && afterSalesType * 1
  orderState.value = _orderState
  afterSalesState.value = _afterSalesState
  _pageType.value = pageType*1 || 1
  
  if([32,6,31].includes(_afterSalesState)) {
	  _STEP_LIST.value[2] = '买家拦截'
  }
  
  //待处理
  if(_afterSalesState === 0) currentStep.value = 1
  //卖家处理了售后 自定义30
  if(_afterSalesState === 30) currentStep.value = 2
  //卖家退款成功 自定义31
  if(_afterSalesState === 31) currentStep.value = 4
  //买家仅退款 自定义32
  if(_afterSalesState === 32) currentStep.value = 1
  //拦截中
  if(_afterSalesState === 6) currentStep.value = 3
  //买家退货等待卖家收货 自定义33
  if(_afterSalesState === 33) currentStep.value = 3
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
//拦截
const interceptEvent = () => {
  interceptPopDom.value.open()
}
const interceptHandle = () => {
	alert()
	interceptPopDom.value.close()
}
//同意退货退款
const openAgreeRefundPop = () => {
	agreeRefundDom.value.openPop()
}
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
@import "./afterSalesDetail.scss";
.container {
	.spe-row {
		.label {
			font-weight: 600;
			font-size: 30rpx;
			color: #2C2E3A;
		}
		.value {
			font-weight: 600;
			font-size: 34rpx;
			color: #FF5500;	
		}
	}
	.contact-btn {
		width: auto !important;
	}
	.mb10 {
		margin-bottom: 10rpx;
	}
}

</style>
