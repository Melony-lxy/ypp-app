<!-- 确认退款信息 -->
<template>
  <view class="confirm-refund-information">
    <view class="section-box">
      <view class="info-row">商品名称：2024年贺岁纪念钞</view>

      <view class="selected-info">
        <view class="selected-title">选择冠号(共8张)</view>
        <view class="selected-main">
          J012345608、J012345608、J012345608
          J012345608、J012345608
        </view>
      </view>

      <view class="ver-mid item-row">
        <view>退款原因</view>
        <view>其他</view>
      </view>
      <view class="reason">与商家协商一致</view>
      <view>退款上传图片</view>
      <view class="image-list">
        <view class="image-cell" v-for="item in 5">
          <image src="/static/images/information/personal_selected.png"></image>
        </view>
      </view>
	  <!-- 仅退款可以修改金额 -->
	  <view class="ver-mid item-row" v-if="props._afterSalesType === 2">
		  <view class="label">退款金额</view>
		  <view class="value">
			   <input class="input" v-model="refundPrice" type="number" placeholder="请输入" />
			  <image class="edit" src="/static/images/order/edit-icon.png"></image>
		   </view>
	  </view>

	  <view class="ver-mid item-row">
		  <view class="label">退款总金额</view>
		  <view class="value">
			 <text class="refund-text">¥{{ refundPrice }}</text>
		   </view>
	  </view>	  
	  
    </view>
    <button class="subimt-btn">提交申请</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps(['_afterSalesType'])
const refundPrice = ref(290000.00)
</script>

<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.confirm-refund-information {
  padding-bottom: 40rpx;
  
  .image-list {
	  display: grid;
	  grid-template-columns: repeat(4, 1fr);
	  gap: 10rpx;
	  padding: 10rpx;
	  
	  .image-cell {
		image {
		  width: 134rpx;
		  height: 134rpx;
		  border-radius: 12rpx;  		
		}
	  }
  }
  
  .item-row {
	  margin-bottom: 10rpx;
	 .value {
		 font-weight: 600;
		 font-size: 34rpx;
		 color: #2C2E3A;
		 display: flex;
		 align-items: center;
		 
		 .edit {
			 width: 22rpx;
			 height: 24rpx;
			 display: inline-block;
			 vertical-align: middle;
			 margin-left: 12rpx;
		 }
		 .refund-text {
			 font-weight: 600;
			 font-size: 34rpx;
			 color: #FF5500;
		 }
		 .input { 
			 display: inline-block; 
			 min-width: 100rpx; 
			 text-align: right;
			 
			 ::v-deep {
				.uni-input-input {
					font-size: 34rpx;
					font-weight: 600;
				}			 
			 }

		}
	 } 
  }
  .section-box {
    background: #fff;
    border-radius: 12rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
	font-size: 28rpx;
	
	.info-row { 
		margin-bottom: 20rpx;
		font-size: 28rpx;
		color: #2C2E3A;
	}
  }
  
  .reason {
  	color: #ABABAB;
  	text-align: right;
	padding-left: 140rpx;
  }

  .subimt-btn {
    height: 90rpx;
    line-height: 90rpx;
    background: #ffc400;
    border-radius: 52rpx;
    text-align: center;
    font-weight: 600;
    font-size: 32rpx;
    color: #fff;
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;

    &:after {
      display: none;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
