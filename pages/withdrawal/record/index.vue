<template>
  <view class="container withdrawal-record-page">
    <custom-nav-bar>记录</custom-nav-bar>
	
	<view class="scroll-tab-menu">
	  <view class="menu-item" v-for="(item,i) in tabMenuList" :class="current === i && 'active'" @click="tabClick(i)" :key='`menu-${i}`'>
		  <text class="name">{{ item }}</text>
	  </view>
	</view>
	
	<view class="view-body">
	  <z-paging ref="paging" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
	    <template #refresher="{ refresherStatus }">
	      <customRefresher :status="refresherStatus" />
	    </template>
	    <template #loadingMoreNoMore>
	      <customNomore />
	    </template>
		<!-- 提现记录 -->
		<block v-if="current === 0">
		   <view class="item-row" v-for="item in 20">
			   <view class="title-row ver-mid">
				   <view class="bank-info">
					   <image src="../../../static/images/information/zs-logo.png"></image>
					   <text>中国招商银行(6688)</text>
					</view>
				   <view class="price_t">¥300000</view>
			   </view>
			   <view class="date">2024-11-12</view>
		   </view>
		</block>
		
		<!-- 交易记录 -->
		<block v-if="current === 1">
		   <view class="item-row">
			   <view class="title-row ver-mid">
				   <view class="bank-info">
					   <image src="../../../static/images/profile.png"></image>
					   <text>用户昵称</text>
					</view>
				   <view class="price_t orangered">+¥300000</view>
			   </view>
			   <view class="date">2024-11-12</view>
		   </view>
	
			<view class="item-row">
				<view class="title-row ver-mid">
					<view class="bank-info">
						<image src="../../../static/images/profile.png"></image>
						<text>用户昵称</text>
					 </view>
					<view class="price_t">-¥800</view>
				</view>
				<view class="date">2024-11-12</view>
			</view>	   
		   
		</block>
	  </z-paging>
	</view>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { queryAccountFlow } from '@/api/pay/pay.js'
import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
import customNomore from '@/components/custom-nomore/custom-nomore.vue'
const tabMenuList = ref(["提现记录", "交易记录"])
const current = ref(0)
const dataList = ref([])
const paging = ref(null)
const _accountId = ref('')
const userId = uni.getStorageSync('storage_data').vuex_user_Id

const tabClick = (i) => {
  if (current.value != i) {
    current.value = i
  }
}

const queryList = async(pageNo, pageSize) => {
	const params = {
	  pageNum: pageNo,
	  pageSize,
	  userId,
	  accountId: _accountId.value,
	  transactionType: 2  //1 分账。2 提现 0或null 是全部
	}
	const res = await queryAccountFlow(params)
}

onLoad((e) => {
  _accountId.value = e.accountId
})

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
  background: #f8f8f8;
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  background: #f8f8f8;
}

.withdrawal-record-page {
  .menu-item { 
	  width: 50% !important; 
	  text-align: center;
  }
  .item-row {
    background: #fff;
    box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
    border-radius: 12rpx;
    padding: 24rpx;
    margin-bottom: 20rpx;

    .title-row {
      margin-bottom: 28rpx;
    }

    .bank-info {
      color: #656565;
      font-size: 28rpx;
      font-weight: 400;

      image {
        width: 40rpx;
        height: 40rpx;
        vertical-align: middle;
        border-radius: 50%;
        margin-top: -6rpx;
        margin-right: 10rpx;
      }
    }

    .price_t {
      font-weight: 600;
      font-size: 32rpx;
      color: #2c2e3a;
	  
	  &.orangered { color: #FF5500; }
    }

    .date {
      font-weight: 400;
      font-size: 28rpx;
      color: #ababab;
    }
  }
}
</style>

