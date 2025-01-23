<!-- 平台介入 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
    <view class="pop-header">
		<view></view>
		<view class="title">提现账户</view>
		<view class="icon-cell">
			<uni-icons @click="closePop" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty" size="22"></uni-icons>
		</view>
	</view>
    
	<view class="pop-body">
	  <view class="card-item">
	  	 <!-- <text class="bank-name">{{ cardData.cardName }}</text> -->
		 <text class="bank-name">123</text>
		 <text class="edit">更改银行卡 <uni-icons custom-prefix="custom-icon" type="right" color="#00B0F9" size="18"></uni-icons></text>
	  </view>
	  
<!-- 	  <view class="card-item" v-for="(bank, i) in dataList" @click="setBankId(bank)" :class="(bank.id === currentBankId) && 'current'" :key="`b-${i}`">
		<image class="bank-logo" src="/static/images/information/zs-logo.png"></image>
		<text class="bank-name">{{ bank.name }}</text>
	  </view> -->
	  
<!-- 	  <view class="add-card">
		<view>
			<image class="add-icon" src="/static/images/information/add-icon.png"></image>
			<text>添加银行卡</text>
		</view>
		<uni-icons custom-prefix="custom-icon" type="right" color="#C2C2C2" size="18"></uni-icons>
	  </view> -->
	</view>
  </uni-popup>
</template>

<script setup>
import { computed, ref, nextTick } from "vue"
const cardData = ref(null)
const emits = defineEmits(['callBack'])
const dataList = ref([
	{ name: '中国招商银行(6688)', id: '123' },
	{ name: '上海银行(3223)', id: '233'},
])
const currentBankId = ref('123')
const popup = ref(null)
const openPop = (data) => {
  cardData.value = data
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}

const setBankId = (bank) => {
	currentBankId.value = bank.id
	emits('callBack', bank)
	closePop()
}

defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
  .pop-header {
	height: 88rpx;
	line-height: 88rpx;
	position: relative;
	text-align: center;
	font-weight: 600;
	font-size: 32rpx;
	padding: 0 26rpx;
	color: #656565;
	display: flex;
	align-items: center;
	justify-content: space-between;
	
	.title { flex: 1; text-align: center;}
	
	.close-btn {
		line-height: 50rpx;
	}
  }
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 30rpx 28rpx;
	  max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  padding-bottom: 290rpx;
  }
  
  .add-card {
	  display: flex;
	  vertical-align: middle;
	  justify-content: space-between;
	  padding: 30rpx 0;
	  font-weight: 400;
	  font-size: 30rpx;
	  color: #2C2E3A;
	  
	  &:active { background: #fafafa; }
	  
	  .add-icon {
		  width: 30rpx;
		  height: 30rpx;
		  display: inline-block;
		  vertical-align: middle;
		  margin: -5rpx 6rpx 0 0;
	  }
  }
  .card-item {
	 // border-bottom: 2rpx solid #F3F3F3;
	 padding: 30rpx 0;
	 width: 100%;
	 display: flex;
	 justify-content: space-between;
	 align-items: center;
	 font-size: 30rpx;
	 
	 &.current {
		 background: url('/static/images/information/checkbox.png') no-repeat right center;
		 background-size: 30rpx 30rpx;
	 }
	 
	 .bank-logo {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		vertical-align: middle;
		margin: -8rpx 10rpx 0 0;
	 }
	 .bank-name {
		font-weight: 400;
		color: #2C2E3A; 
	 }
	 .edit { 
		 color: #00B0F9;
	  }
	 .right {
		 vertical-align: middle;
		 display: inline-block;
		 margin-top: -10rpx;
	 }
  }
  
  ::v-deep {
    .uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;
    }
  }
}
</style>
