<template>
  <view class="container">
	<custom-nav-bar>
		<text>提现</text>
		<template #right><navigator class="record-btn" url="/pages/withdrawal/record/index">记录</navigator></template>

	</custom-nav-bar>
	{{ settlementCard }}
	<view class="bank-card-panel">
		<view class="title-h1">账户余额</view>
		<view class="account-balance"><text class="f1">¥</text><text class="f2">{{ accountData.balanceAmt }}</text></view>
		<view class="account-info ver-mid">
			<text>可提现金额:¥{{ accountData.avlBal }}</text>
			<view>冻结金额:¥{{ accountData.frzBal }}<uni-icons color="#804E29" custom-prefix="custom-icon" type="help" size="17"></uni-icons></view>
		</view>
	</view>
	
	<view class="card-section add-bank-card" @tap="selectBankCard">
		<image src="/static/images/information/add-icon.png"></image>
		<text>添加银行卡</text>
	</view>
	
	<view class="card-section account-style ver-mid">
		<view class="label">到账方式</view>
		<view class="card-info" @tap="selectBankCard">
			<!-- <image class="bank-logo" src="/static/images/information/zs-logo.png"></image> -->
			<text>{{ settlementCard.cardName }}</text>
			<uni-icons custom-prefix="custom-icon" color="#C2C2C2" type="right" size="16"></uni-icons>
		</view>
	</view>
	
	<view class="card-section withdrawal-amount">
		<view class="title">提现金额</view>
		<view class="amount-row ver-mid">
			<text class="yuan">¥</text>
			<input class="input" placeholder="请输入提现金额" />
			<text class="all">全部</text>
		</view>
<!-- 		<view class="charge-row ver-mid">
		  <text class="charge-value">手续费: ¥750</text>
		  <text class="charge-tip">手续费规则:2.5‰(会员尊享价)</text>
		</view> -->
	</view>
	
	<button class="subimt-btn" @tap="openConfirmPop">提现</button>
	
	<custom-confirm ref="withdrawalPop" title="确认提现" @sumitEvent="withdrawalHandle">
		 将提现<text class="orange-txt">299250元</text>至尾号为<text class="orange-txt">6868的中国招商银行卡</text>中，操作成功后无法取消，请您仔细核对后再点击确定
	</custom-confirm>
	
<!-- 	<uni-popup ref="bankCardPopup" class="custom-popup" type="bottom">
	  <view class="pop-header">选择提现到账账户</view>
	</uni-popup> -->
	<!-- 选择银行卡 -->
	<SelectBankCard ref="bankCardPopup" @callBack="getSelectedBankInfo" />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { balanceQuery } from '@/api/pay/pay.js'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import SelectBankCard from './components/SelectBankCard.vue'
const withdrawalPop = ref(null)
const bankCardPopup = ref(null)
const accountData = ref(null)
const settlementCard = ref(null)
const currentAccountId = ref('')

const balanceQueryHandle = async() => {
	const userId = uni.getStorageSync('storage_data').vuex_user_Id
	const res = await balanceQuery({ userId })
	if(res.code !== 200) return
	const { accountVOS, settlementCardVO }  = res.data
	settlementCard.value = settlementCardVO
	accountData.value = accountVOS.filter(item => item.accountId === currentAccountId.value)[0]
}

balanceQueryHandle()

//选择、新增银行卡
const selectBankCard = () => {
	bankCardPopup.value.openPop(settlementCard.value)
}
//提现确认
const openConfirmPop = () => {
  withdrawalPop.value.open()	
}

//提交
const withdrawalHandle = () => {
  withdrawalPop.value.close()
  uni.navigateTo({
    url: '/pages/withdrawal/withdrawalSuccess/index'
  })
  //...
}

const getSelectedBankInfo = (bankInfo) => {
  console.log(bankInfo)
}

onLoad((e) => {
	currentAccountId.value = e.accountId
})
	
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: linear-gradient( 180deg, #FFEEAE 0%, #F8F8F8 600rpx);
  font-family: PingFangSC, PingFang SC;
  // background: #f8f8f8;
  
  ::v-deep {
	.custom-nav-bar { 
		background: none; 
		border: none; 
	}
  }
  .orange-txt { color: #ff4100; }
  .record-btn {
	color: #FFC400;
	display: inline-block;
	width: 100rpx;
	font-size: 34rpx;
		 
	&.navigator-hover {  background: none;}
   }
  .bank-card-panel {
	  width: 714rpx;
	  height: 346rpx;
	  background: url(/static/images/information/withdraw_bg.png) no-repeat center center;
	  background-size: 100% 100%;
	  color: #804E29;
	  position: relative;
	  margin: 0 0 20rpx 18rpx;
	  
	  .title-h1 {
		  text-align: center;
		  font-size: 30rpx;
		  font-weight: 500;
		  padding: 74rpx 0 32rpx;
	  }
	  
	  .account-balance {
		  text-align: center;
		  font-weight: 600;
		  
		  .f1 {  font-size: 32rpx;}
		  .f2 { font-size: 50rpx;}
		  .f3 { font-size: 30rpx;}
	  }
	  
	  .account-info { 
		  font-size: 26rpx; 
		  font-weight: 500;
		  padding: 0 32rpx;
		  position: absolute;
		  bottom: 0;
		  left: 0;
		  width: 100%;
		  height: 100rpx;
		  line-height: 100rpx;
		  
		  &:after {
			  content: '';
			  position: absolute;
			  left: 50%;
			  width: 2rpx;
			  height: 82rpx;
			  top: 8rpx;
			  background: linear-gradient( 180deg, #FFDB70 0%, #804E29 50%, #FFDA6E 100%);
			  opacity: 0.2;
		  }
		  
		  .uni-icons { vertical-align: middle; margin-top: -6rpx;}
	  }
  }
  
  .card-section {
	 background: #fff; 
	 border-radius: 12rpx;
	  margin: 0 28rpx 20rpx;
  }
  .add-bank-card {
	  height: 108rpx;
	  line-height: 108rpx;
	  text-align: center;
	  font-weight: 400;
	  
	  &:active { background: #fafafa;}
	 image {
		 width: 28rpx;
		 height: 28rpx;
		 display: inline-block;
		 vertical-align: middle;
		 margin: -4rpx 10rpx 0 0;
	 }
  }
  
  .account-style {
	height: 108rpx;
	line-height: 108rpx;
	padding: 0 20rpx;
	font-size: 28rpx;
	line-height: 108rpx;
	
	.label {
		color: #ABABAB;
		font-size: 28rpx;
	}
	.card-info {
	  color: #2C2E3A;
	  .bank-logo {
		  height: 40rpx;
		  width: 40rpx;
		  vertical-align: middle;
		  margin-right: 6rpx;
		  margin-top: -8rpx;
	  }
	}
	.uni-icons { 
		display: inline-block;
		vertical-align: middle;
		
	}
  }
  
  .withdrawal-amount {
	padding: 24rpx 20rpx;
	
	.title {
		font-weight: 500;
		font-size: 28rpx;
		color: #ABABAB;
		margin-bottom: 35rpx;
	}
	
	.amount-row {
	   display: flex;
	   border-bottom: 2rpx solid #D8D8D8;
	   padding-bottom: 10rpx;
	   margin-bottom: 20rpx;
	   
	   .yuan { 
		   font-weight: 600;
		   font-size: 34rpx;
		   color: #2C2E3A;
		   margin-right: 12rpx;
	   }
	   .input { 
		   flex: 1;
		   font-size: 44rpx;
		   color: #2C2E3A;
		   font-weight: 600;
		}
		::v-deep {
			.input-placeholder { 
			   color: #999;
			   font-weight: normal;
			   font-size: 32rpx;
			}
		}
		.all {
			color: #5C97E0;
			font-weight: 500;
			font-size: 28rpx;
		}
	}
	.charge-row { 
	  .charge-value {
		  color: #BF7D2B;
		  font-size: 28rpx;
		  font-weight: 500;
	  }
	  
	  .charge-tip {
		color: #ABABAB;
		font-size: 24rpx;
		font-weight: 400;  
	  }
	}
  }
  
  .subimt-btn {
	  height: 104rpx;
	  line-height: 104rpx;
	  background: #FFC400;
	  border-radius: 52rpx;
	  text-align: center;
	  font-weight: 600;
	  font-size: 34rpx;
	  color: #fff;
	  margin: 0 28rpx;
	  display: block;
	  letter-spacing: 3rpx;
	  margin-top: 45rpx;
	  
	  &:after {
		  display: none;
	  }
	  
	   &:active { opacity: 0.9;}
  }
}

::v-deep {
  .custom-popup {
	
	.uni-popup__wrapper {
		background: #fff !important;
		height: 600rpx;
		border-radius: 24rpx 24rpx 0 0;
	}	
  }
}


</style>