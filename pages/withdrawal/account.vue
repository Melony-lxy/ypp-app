<template>
  <view class="container">
	<custom-nav-bar>选择账户</custom-nav-bar>
	<view class="view-body">
		<navigator :url="`/pages/withdrawal/index?accountId=${item.accountId}`" v-for="item in accountList" :key="`item.accountId`">
			<view class="account-item" :class="currentAccountId === item.accountId && 'active'" @click="currentAccountId = item.accountId">
				<view class="title">
					<text>{{ item.acctTypeDesc }}</text>
					<uni-icons type="right" size="18" color="#C2C2C2"></uni-icons> 
				</view>
				<view class="account-balance"><text class="label">账户余额：</text><text class="balance">¥{{ item.balanceAmt }}</text></view>
			</view>
		</navigator>
	</view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { balanceQuery } from '@/api/pay/pay.js'
import store from '@/store';
const userId = computed(() => store.state.user.userId);
const accountList = ref([])
const currentAccountId = ref('')
const balanceQueryHandle = async() => {
	uni.showLoading({ title: '' })
	const res = await balanceQuery({ userId:userId.value }).catch(() => { uni.hideLoading() })
	uni.hideLoading()
	if(res.code !== 200) return
	const { accountVOS }  = res.data
	accountList.value = accountVOS
	currentAccountId.value = accountVOS[0].accountId
}

balanceQueryHandle()
</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  // background: #f8f8f8;
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
}
.account-item {
	padding: 45rpx 24rpx;
	background: #FDFDFD;
	border-radius: 12rpx;
	border: 2rpx solid #E8E8E9;
	margin-bottom: 40rpx;
	
	&.active {
		background: rgba(255,196,0,0.05);
		border-radius: 12rpx;
		border: 2rpx solid #FFC400;
	}
	.title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-weight: 600;
		font-size: 32rpx;
		color: #2C2E3A;
		margin-bottom: 20rpx;
	}
	.account-balance {
		font-size: 28rpx;
		.label { color: #ABABAB; }
		.balance { color: #FF5D0C; font-weight: 600; }
	}
}
</style>