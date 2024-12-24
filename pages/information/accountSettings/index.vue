<template>
  <view class="container">
	<custom-nav-bar>账户设置</custom-nav-bar>
	<view class="view-body smooth-scrolling">
		<view class="section-box">
			<navigator url="/pages/information/accountSettings/breakContractList">
				<view class="cell">
					<text class="label">违约记录</text>
					<view class="value">1次</view>
				</view>
			</navigator>
			<view class="cell">
				<text class="label">实名认证</text>
			</view>
			<view class="cell">
				<text class="label">绑定银行卡</text>
			</view>
		</view>
		
		<view class="section-box">
			<view class="cell">
				<text class="label">退出登录</text>
			</view>
		</view>
		<view class="section-box">
			<view class="cell">
				<text class="label">注销账号</text>
			</view>
		</view>
	</view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
	
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: PingFangSC, PingFang SC;
  background: #f8f8f8;
}
.view-body {
  flex: 1;
  padding: 24rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  
  .section-box {
	 background: #fff;
	 border-radius: 12rpx;
	 margin-bottom: 24rpx;
	 padding-right: 24rpx;
	 
	 .cell {
		padding: 32rpx 24rpx 32rpx 0;
		background: url('/static/images/information/arrow-right.png') no-repeat right center;
		background-size: 16rpx 28rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		position: relative;
		
		&:active {
			opacity: 0.75;
			// background-color: #fafafa;
		}
		
		&:after {
			content: '';
			height: 2rpx;
			border-bottom: 2rpx solid #F3F3F3;
			// width: 100%;
			left: 24rpx;
			right: 0rpx;
			position: absolute;
			bottom: 0;
		}
		
		&:last-child {
			&:after { display: none;}
		}
		
		.label { 
			flex: 1;
			font-size: 30rpx;
			color: #2C2E3A;
			padding-left: 24rpx;
			
		}
		
		.value {
			font-size: 28rpx;
			color: #ABABAB;
		}
	 }
  }
}
</style>

