<template>
  <view class="container">
	<custom-nav-bar>议价记录</custom-nav-bar>
	
    <view class="view-body" v-if="dataInfo">
      <scroll-view>
        <!-- top-detail  start-->
        <view class="discussprice-section top-detail calendar-bind">
          <view class="avatar-info">
            <image class="avatar" :src="_params.userType === 'seller' ? dataInfo.buyUserAvatar : dataInfo.sellUserAvatar"></image>
            <view class="user-name">{{ _params.userType === 'seller' ? dataInfo.buyUserName : dataInfo.sellUserName }}</view>
          </view>
          <view class="info-row">商品名称：{{ dataInfo.productName }}</view>
          <view class="info-row gray-color">创建时间：{{ _params.createTime }}</view>

          <view class="selected-info">
            <view class="selected-title">已选冠号(共{{ dataInfo.crownNumbers.split(',').length }}张)</view>
            <view class="selected-main">
			  {{ getCrownNumbers(dataInfo.crownNumbers) }}
            </view>
            <view class="total-price">
              <text class="t1">参考总价:</text> <text class="t2">¥{{ dataInfo.sumReferencePrice }}</text>
            </view>
          </view>
        </view>
        <!-- top-detail  start-->
		
		<view class="discussprice-section">
			<!-- 相关议价记录 -->
			<RelatedBargainingRecords :data="dataInfo.multipleQuotesVO" :pageType="_params.userType === 'seller' ? 2 : 1" />
			<!-- <RelatedBargainingRecords leftBargainingTile="我的议价" rightBargainingTile="卖家议价" /> -->
		</view>
      </scroll-view>

    </view>
    <!-- view-body END-->
  </view>
</template>

<script setup>
import RelatedBargainingRecords  from '../../order/components/RelatedBargainingRecords.vue'
import { viewRecords } from '/api/trade/trade.js'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { ref } from 'vue'
const dataInfo = ref(null)
const _params = ref(null)
const selectType = ref(0)
const clickBack = () => {
  uni.navigateBack({
    delta: 1
  })
}


const getCrownNumbers = (arr) => {
  return arr.split(',').join('、') || ''
}

const viewRecordsHandle = async(bargainId)=> {
	const res = await viewRecords(bargainId)
	if(res.code !== 200) return
	dataInfo.value = res.data
}

onLoad((options) => {
	_params.value = options
	viewRecordsHandle(options.bargainId)
})
	
</script>

<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";
.container {
  width: 750rpx;
  height: 100vh;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;

  .view-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 20rpx 28rpx;
    background: #F8F8F8;
    overflow-y: scroll;
    -webkit-overflow-scrolling: touch;


    .discussprice-section {
      padding: 20rpx;
      background: #fff;
      box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
      border-radius: 12rpx;
      margin-bottom: 16rpx;
    }

    .top-detail {
      padding-bottom: 50rpx;
      position: relative;

      .avatar-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24rpx;

        .avatar {
          width: 56rpx;
          height: 56rpx;
          border-radius: 56rpx;
          display: block;
          margin-right: 10rpx;
        }

        .user-name {
          flex: 1;
          color: #656565;
          font-size: 28rpx;
          font-weight: 400;
        }
      }

      .info-row {
        line-height: 28rpx;
        margin-bottom: 20rpx;
        color: #2C2E3A;
        font-size: 28rpx;

        &.gray-color {
          color: #ABABAB;
          margin-bottom: 26rpx;
        }
      } 
    }
  }
}
</style>