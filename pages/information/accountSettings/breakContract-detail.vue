<template>
  <view class="container">
	<!-- custom-nav-bar -->
	<custom-nav-bar>违约详情</custom-nav-bar>
	
	<view class="view-body">
		<view class="section-box bg">
			<view class="title">违约</view>
			<view class="desc">
				此订单已被标记为违约，系统将对此订单记录一次违约行为。如有疑问，请致电客服，我们将为您提供帮助。感谢您的理解与支持！
			</view>
			<view class="phone-row"><image src="/static/images/order/phone2.png"></image>客服电话：400-6080-660</view>
		</view>
		
		<view class="section-box">
			<view class="title">违约订单</view>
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
				<view class="value price">其他</view>
			  </view>
			  <view class="refund-info">看错信息，拍错订单了</view>
			  <view class="order-item">
			    <label>退款金额:</label>
			    <view class="value price">¥1990.<text>00</text></view>
			  </view>
			  <view class="order-item">
			    <label>订单编号:</label>
			    <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
			  </view>
			  <view class="order-item">
			    <label>完成时间:</label>
			    <view class="value">2024-11-27 13:10:30</view>
			  </view>
			</view>
			
		</view>
	</view>
  </view>
</template>

<script >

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
   
   .section-box {
	   padding: 24rpx;
	   background: #fff;
	   border-radius: 12rpx;
	   margin-bottom: 20rpx;
	   
	   .refund-info {
	     font-weight: 400;
	     font-size: 28rpx;
	     color: #ABABAB;
	     text-align: right;
	     margin: -6rpx 0 5rpx;
	   }
	   
	   &.bg {
		   position: relative;
		  background: linear-gradient(#FFFDF5 0%, #fff 100%);
		  
		  &:after {
			  content: '';
			  width: 178rpx;
			  height: 178rpx;
			  display: block;
			  background: url('/static/images/order/clock_bg.png') no-repeat right top;
			  background-size: 182rpx 182rpx;
			  position: absolute;
			  right: 0;
			  top: 0;
		  }
	   }
	   .phone-row {
		   font-weight: 500;
		   font-size: 28rpx;
		   color: #BF7D2B;
		   image {
			   width: 28rpx;
			   height: 28rpx;
			   vertical-align: middle;
			   margin: -4rpx 10rpx 0 0 ;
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
	   }
	   .desc {
		 font-weight: 400;
		 font-size: 28rpx;
		 color: #2C2E3A;
		 margin-bottom: 20rpx;
	   }
	   .tel {
		   font-weight: 500;
		   font-size: 28rpx;
		   color: #BF7D2B;
	   }
   }
}
</style>
