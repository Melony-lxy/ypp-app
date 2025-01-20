<template>
  <view class="container">
	<!-- custom-nav-bar -->
	<custom-nav-bar>违约惩罚规则</custom-nav-bar>
	
	<view class="view-body">
		<view class="rules-info">
			<view class="title">
				为维护平台交易秩序，我们对违约行为设置了以下惩罚措施：
				违约次数与惩罚措施
			</view>
			1.近期违约 1 次：仅警告，不限制交易功能。
			2.近期违约 2 次：禁止交易功能 7 天。
			3.近期违约 3 次：禁止交易功能 30 天。
			4.近期违约 4 次：禁止交易功能 90 天。
			5.近期违约 5 次：禁止交易功能 180 天。
			6.近期违约 6 次及以上：禁止交易功能 360 天。
			<view class="title">违约次数的调整机制</view>
			•若用户在 三个月内无任何新增违约记录，系统将自动将“近期违约次数”减少 1 次。
			•注意：禁止交易功能期间不计入三个月无违约的统计时间。
			<view class="title">温馨提示</view>
			请尽量避免违约行为，确保良好的交易记录。如有疑问，请及时联系平台客服。感谢您的理解与支持！
		</view>
		<view class="phone-row"><image src="/static/images/order/phone2.png"></image>客服电话：400-6080-660</view>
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
  background: #fff;
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
   -webkit-overflow-scrolling: touch;

 .rules-info {
	 color: #2C2E3A;
	 font-size: 28rpx;
	 line-height: 48rpx;
	 margin-bottom: 24rpx;
	 .title {
		 font-weight: 600;
		 font-size: 30rpx;
		 padding: 14rpx 0 12rpx;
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
}
</style>
