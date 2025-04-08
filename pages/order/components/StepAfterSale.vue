<!-- 售后进度 -->
<template>
  <view class="section-box bg">
    <view class="step-section" style="margin-right: -30rpx;" v-if="orderStatus !== 99008">
      <view class="step-cell" v-for="(step, i) in _STEP_LIST" :key="`s-${i}`"
        :class="{ current: !!step.ifExec, finished: (i + 1) < currentStep, spe: pageType == 2 }">
        <text class="step-number">{{ step.index }}</text>
        <view class="step-info">{{ step.desc }}</view>
      </view>
    </view>
	<template v-if="orderStatus === 99008">
    <block v-if="!data.dealWithResult">
      <view class="title ver-mid">
        <view>平台介入中</view>
        <view class="view-history">
          <navigator :url="`/pages/order/adduceEvidence/history?platformAfterSalesCode=${data.platformAfterSalesCode}`">
            历史举证<image class="arrow-icon" src="/static/images/order/arr-right.png"></image>
          </navigator>
        </view>
      </view>
      <view class="desc" style="padding-top: 12rpx;">
        平台已介入，24小时后会给出结果，期间您可以继续上传举证
      </view>
    </block>
	
	<block v-else>
	  <view class="title ver-mid" style="margin-bottom: 40rpx;">
	    <view>平台介入已结束</view>
	    <view class="view-history">
	      <navigator :url="`/pages/order/adduceEvidence/history?platformAfterSalesCode=${data.platformAfterSalesCode}`">
	        历史举证<image class="arrow-icon" src="/static/images/order/arr-right.png"></image>
	      </navigator>
	    </view>
	  </view>
			<view class="paltform-tip">
			   <view class="info">您好，根据您提供的举证不足以确定商品的真实性，请您关闭申请</view> 
			</view>
	</block>
	</template>
    <!-- 买家 -->
    <block v-if="pageType === 1">
      <block v-if="orderStatus === 99001">
        <view class="title">等待卖家处理</view>
        <view class="desc">
          卖家正在为您处理，请您耐心等待
        </view>
      </block>
      <block v-if="orderStatus === 99002">
        <view class="title ver-mid">
          <view>
            <image class="info-icon" src="/static/images/order/info.png"></image>卖家已拒绝
          </view>
    <!--      <view class="view-history">
            <navigator url="/pages/order/adduceEvidence/history">
              历史举证<image class="arrow-icon" src="/static/images/order/arr-right.png"></image>
            </navigator>
          </view> -->
        </view>
        <view class="desc-orange">{{ data.reason }}</view>
		<view style="color: #ABABAB; padding: 22rpx 0 6rpx;" v-if="data.unAgreePictUrls.length">上传图片</view>
        <view class="image-list">
          <view class="image-cell" v-for="img in data.unAgreePictUrls">
            <image :data-src="img" mode="aspectFit" :src="img" @tap="previewImage(img, data.unAgreePictUrls)"></image>
          </view>
        </view>
      </block>
      <!-- 拦截中 -->
      <block v-if="orderStatus === 99003">
        <view class="title">卖家已同意，订单拦截中</view>
        <view class="desc">
          卖家拦截中，请您耐心等待
        </view>
      </block>
      <!-- 待退货 -->
      <block v-if="orderStatus === 99004">
        <view class="title">卖家已同意</view>
        <view class="desc">
		  请您在48小时内退回商品
          <!-- 请您在48小时内退回商品，超时订单将自动关闭 -->
        </view>
      </block>
	  <!-- 卖家待收货处理中 -->
	  <block v-if="orderStatus === 99005">
	    <view class="title">卖家待收货处理中</view>
	    <view class="desc">
	      商品已寄回，请您耐心等待卖家处理
	    </view>
	  </block>
	  <!-- 退货拒绝 -->
	  <block v-if="orderStatus === 99006">
	   <view class="title ver-mid">
	     <view>
	       <uni-icons style="vertical-align: middle; display: inline-block; margin: -8rpx 8rpx 0 0;" class="refuse-icon" type="clear" size="24" color="#FFC400"></uni-icons>卖家已拒绝此售后
	     </view>
	   </view>
	  <view style="margin-top: 12rpx;" class="desc-orange">{{ data.rejectAcceptReason }}</view>
	  <view style="color: #ABABAB; padding: 22rpx 0 6rpx;" v-if="data.rejectAcceptUrls.length">上传图片/视频：</view>
	  <view class="image-list">
	    <view class="image-cell" v-for="img in data.rejectAcceptUrls">
	      <image :data-src="img" :src="img" mode="aspectFit" @tap="previewImage(img, data.rejectAcceptUrls)">
	      </image>
	    </view>
	  </view>
	  </block>
	  <block v-if="orderStatus === 99010">
	    <view class="title ver-mid">
	      <view>
	        <image class="info-icon" src="/static/images/order/success.png"></image>退款成功 ¥{{ data.refundAmt }}
	      </view>
	    </view>
	    <view class="order-item">
	      <label>退款时间:</label>
	      <view class="value">{{ data.refundTime || finishTime }}</view>
	    </view>
	  </block>
    </block>
    <!-- 卖家 -->
    <block v-if="pageType == 2">
      <block v-if="orderStatus === 99002">
        <block v-if="data.reason">
          <view class="title font30"><uni-icons style="vertical-align: middle; display: inline-block; margin: -8rpx 8rpx 0 0;" class="refuse-icon" type="clear" size="24" color="#FFC400"></uni-icons>您已拒绝此售后</view>
          <view class="desc-orange">{{ data.reason }}</view>
		  <view style="color: #ABABAB; padding: 22rpx 0 6rpx;" v-if="data.unAgreePictUrls.length">上传图片</view>
          <view class="image-list">
            <view class="image-cell" v-for="img in data.unAgreePictUrls">
              <image :data-src="img" :src="img" mode="aspectFit" @tap="previewImage(img, data.unAgreePictUrls)"></image>
            </view>
          </view>
        </block>
      </block>

      <block v-if="orderStatus === 99005">
        <view class="title font30">买家退货信息</view>
        <view class="order-item">
          <label>快递单号:</label>
          <view class="value">{{ data.refundTrackingNumbers }} | <text class="color_deep"
              @click="copyClipboar(data.refundTrackingNumbers)">复制</text></view>
        </view>
        <view style="color: #ABABAB; padding: 22rpx 0 6rpx;">上传照片</view>
        <view class="image-list">
          <view class="image-cell" v-for="img in data.returnShipmentUrls">
            <image :data-src="img" :src="img" mode="aspectFit" @tap="previewImage(img, data.returnShipmentUrls)">
            </image>
          </view>
        </view>
      </block>
	  <!-- 退货拒绝 -->
	  <block v-if="orderStatus === 99006">
	   <view class="title ver-mid">
	     <view>
	       <uni-icons style="vertical-align: middle; display: inline-block; margin: -8rpx 8rpx 0 0;" class="refuse-icon" type="clear" size="24" color="#FFC400"></uni-icons>您已拒绝此售后
	     </view>
	   </view>
	  <view style="margin-top: 12rpx;" class="desc-orange">{{ data.rejectAcceptReason }}</view>
	  <view style="color: #ABABAB; padding: 22rpx 0 6rpx;" v-if="data.rejectAcceptUrls.length">举证上传图片/视频：</view>
	  <view class="image-list">
	    <view class="image-cell" v-for="img in data.rejectAcceptUrls">
	      <image :data-src="img" :src="img" mode="aspectFit" @tap="previewImage(img, data.rejectAcceptUrls)">
	      </image>
	    </view>
	  </view>
	  </block>
      <!-- 退款完毕 -->
      <block v-if="orderStatus === 99010">
        <view class="title ver-mid">
          <view>
            <image class="info-icon" src="/static/images/order/success.png"></image>退款成功 ¥{{ data.refundAmt }}
          </view>
        </view>
        <view class="order-item">
          <label>退款时间:</label>
          <view class="value">{{ data.refundTime || finishTime }}</view>
        </view>
      </block>
      <block v-if="orderStatus !== 99008">
        <view class="title font30">买家{{ data.afterSaleTypeId == 1 ? '退货退款' : '仅退款' }}原因
        </view>
        <view style="padding: 12rpx 0;">{{ data.afterSaleReasonDesc }}</view>
		<view v-if="reBackMapMReason" style="text-align: right; color: #BF7D2B; font-size: 26rpx;">
			{{ reBackMapMReason.msg1 }}
		</view>
        <view class="desc-orange" v-if="data.otherReasonDesc">{{ data.otherReasonDesc }}</view>
        <view style="color: #ABABAB; padding: 22rpx 0 6rpx;" v-if="data.submitAfterReasonPictUrls.length">退款上传图片</view>
        <view class="image-list">
          <view class="image-cell" v-for="img in data.submitAfterReasonPictUrls">
            <image :data-src="img" mode="aspectFit" :src="img" @tap="previewImage(img, data.submitAfterReasonPictUrls)">
            </image>
          </view>
        </view>
			<view class="order-item">
			    <label>退款金额:</label>
			    <view class="value price">¥{{ data.refundAmt }}</view>
			  </view>
			  <template v-if="reBackMapMReason">
				  <view class="order-item" v-if="reBackMapMReason.marginTitle">
					<label>{{ reBackMapMReason.marginTitle }}</label>
					<view class="value price">{{ reBackMapMReason.marginAmount }}</view>
				  </view>
				  <view style="text-align: right; color: #ABABAB; font-size: 26rpx;">{{ reBackMapMReason.msg2 || '' }}</view>
				  <view class="tradingMargin-tip" style="color:#ABABAB; font-size: 26rpx;"  v-if="data.afterSaleReasonId == 14 || data.afterSaleReasonId == 23">
					  *当前商品为保证金交易，其中部分货款<text style="color:#FF5500">（共{{ reBackMapMReason.marginAmount
					      }}元）</text>为商品交易的保证金，也将原路返还至您的账户。
				  </view>
			  </template>

<!--        <view class="ver-mid spe-row">
          <view class="label">退款金额</view>
          <view class="value">¥{{ data.refundAmt }}</view>
        </view> -->
      </block>
    </block>
  </view>
</template>

<script setup>
import { computed, ref, nextTick } from "vue"
const props = defineProps({
  data: {
    type: Object,
    default: function () {
      return {}
    }
  },
  pageType: {
    type: Number,
    default: 1
  },
  reBackMapMReason: {
	 type: Object,
	 default: function () {
	   return null
	 } 
  },
  finishTime: '',
  orderStatus: ''
})

const _STEP_LIST = computed(() => {
  const { processNodeInfoVO } = props.data
  return props.pageType == 1 ? processNodeInfoVO.buyerNodes : processNodeInfoVO.sellerNodes
})


const currentStep = computed(() => {
  const _c = _STEP_LIST.value.filter(item => item.ifExec)
  return _c ? [0]['index'] : ''
})

const copyClipboar = async (value) => {
  uni.setClipboardData({
    data: value,
    success: function () {
      // console.log('success')
    }
  })
}
//预览
const previewImage = (i, list) => {
  const currentImg = list[i]
  uni.previewImage({
    current: currentImg,
    urls: list
  })
}
</script>

<style scoped lang="scss">
.step-section {
  display: flex;
  .step-cell {
    flex: 1;
    position: relative;
    margin-bottom: 30rpx;

    &.finished {
      .step-number {
        background: url('/static/images/order/finished.png') no-repeat;
        background-size: 100% 100%;
        text-indent: -100rpx;
      }
    }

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

    &.spe {

      &:first-child {
        min-width: 208rpx;
      }

      .step-number {
        width: 24rpx;
        height: 24rpx;
        font-size: 20rpx;
        line-height: 27rpx;
        margin: -2rpx 4rpx 0 0;
        vertical-align: middle;
      }

      &:after {
        width: 22rpx;
        height: 14rpx;
        right: 5rpx;
      }

      .step-info {}
    }
  }
}

.refund-info {
  font-weight: 400;
  font-size: 28rpx;
  color: #ABABAB;
  text-align: right;
  margin: -6rpx 0 5rpx;
}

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

.desc-orange {
  color: #BF7D2B;
  margin-bottom: 10rpx;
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
    position: relative;
    z-index: 1;

    .view-history {
      font-weight: 600;
      font-size: 28rpx;
      color: #FFC400;
    }
  }

  .font30 {
    font-size: 30rpx;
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

.ver-mid {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.image-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10rpx;
  padding: 10rpx 0;

  .image-cell {
    image {
      width: 134rpx;
      height: 134rpx;
      border-radius: 12rpx;
      background: #FFF7DE;
    }
  }
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 13rpx 0;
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
.paltform-tip {
	background: linear-gradient(#e3b87d 0%, #ffe8c4 25rpx);
	font-weight: 600;
	font-size: 30rpx;
	color: #BF7D2B;
	position: relative;
	padding: 24rpx 24rpx 20rpx;
	margin: 0 -24rpx 20rpx;
		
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
</style>
