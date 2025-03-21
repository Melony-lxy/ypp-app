<!-- 请选择当前物品状态 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="dialog">
    <view class="pop-body">
	  <view class="title-h2">请选择当前物品状态</view>
	  
	  <view class="list">
		 <view class="item-row" :class="(selectId === 1) && 'active'" @click="selectId=1">
			 <image class="icon" src="/static/images/order/wfh.png"></image>
			 <view class="right-info">
				 <view class="title-h3">我已发货</view>
				 <view class="desc">如果您已发货需要自行核查快递信息对物品进行拦截</view>
			 </view>
		 </view>
		 <view class="item-row" :class="(selectId === 0) && 'active'" @click="selectId=0">
		 	 <image class="icon" src="/static/images/order/yfh.png"></image>
		 	<view class="right-info">
		 		<view class="title-h3">我未发货</view>
		 		<view class="desc">如果您未发货，点击确定货款将退还买家账户</view>
		 	</view>
		 </view>
	  </view>
	  <view class="confirm-group">
	    <button class="confirm-button" @click="closePop">取消</button>
	    <button class="confirm-button btn-ok" @click="confirmAfterSalesHandle">确定</button>
	  </view>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref, reactive } from "vue"
import { confirmAfterSales } from '/api/order/order.js'
const emit = defineEmits(['closePop', 'callBack'])
const popup = ref(null)
const selectId = ref('')
const afterSaleCode = ref('')
const confirmAfterSalesHandle = async() => {
	if(selectId.value === '') {
	  return  uni.showToast({
	  	title: '请选择当前物品的状态',
	  	duration: 2000,
		icon:"none"
	  })	
	}
	const params = {
		isAgree: 1, //0表示拒绝 1表示同意
		afterSaleCode: afterSaleCode.value,
		isSentItem: selectId.value
	}
  uni.showLoading({ title: '', mask: true })
  const res = await confirmAfterSales(params)
  uni.hideLoading()
  if(res.code !== 200) return
  emit('callBack')
  closePop()
}

const openPop = (_afterSaleCode) => {
  afterSaleCode.value = _afterSaleCode
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}

defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
	.confirm-group {
	  display: flex;
	  border-top: 1rpx solid #eaeaea;
	
	  .confirm-button {
	    flex: 1;
	    border: none;
	    border-radius: 0;
	    font-size: 34rpx;
		height: 106rpx;
		line-height: 106rpx;
	    background: #fff;
		  font-weight: 600;
	
	    &:active {
	      background: #eee;
	    }
	
	    &.btn-ok {
	      color: #ffc400;
	      border-left: 1rpx solid #eaeaea !important;
	    }
	
	    &:after {
	      display: none;
	    }
	  }
	}
  .pop-body {
	  overflow-y: auto;
	  max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  
	  .title-h2 {
		text-align: center;
		padding: 50rpx 0 40rpx;
		font-weight: 600;
		font-size: 34rpx;
		color: #2C2E3A;
	  }

	  .list {
		 padding: 0 46rpx 25rpx;
		 .item-row {
			 display: flex;
			 align-items: center;
			 justify-content: space-between;
			 background: #FDFDFD;
			 border-radius: 12rpx;
			 border: 2rpx solid #E8E8E9;
			 padding: 30rpx 14rpx 30rpx 32rpx;
			 margin-bottom: 36rpx;
			 position: relative;
			 
			 &.active {
				background: rgba(255,196,0,0.05);
				border: 2rpx solid #FFC400;
				
				.title-h3 { color: #FFC400 !important;}
				
				&:after {
					content: '';
					position: absolute;
					right: 0;
					top: 0;
					width: 34rpx;
					height: 30rpx;
					display: block;
					background: url('/static/images/order/active-icon.png') no-repeat;
					background-size: 100% 100%;
				}
			 }
			 
			 .icon {
				 width: 40rpx;
				 height: 40rpx;
				 margin-right: 26rpx;
			 }
			 .right-info {
				 flex: 1;
				 .title-h3 {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					margin-bottom: 16rpx;
				 }
				 .desc {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 40rpx;
				 }
			 }
		 }
	  }
  }
  
  ::v-deep {
    .uni-popup__wrapper {
	  background: #fff !important;
	  border-radius: 20rpx;
	  width: 85%;
	  overflow: hidden;
    }
  }
}
</style>
