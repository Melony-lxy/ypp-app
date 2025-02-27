<template>
  <view class="container">
	<custom-nav-bar>配号详情</custom-nav-bar>
	
    <view class="view-body" v-if="dataInfo">
      <scroll-view>
        <!-- top-detail  start-->
        <view class="discussprice-section top-detail calendar-bind">
          <view class="info-row" style="padding-top: 10rpx;">商品名称：{{ dataInfo.productName }}</view>
          <view class="info-row gray-color">成交时间：{{ dataInfo.payTime }}</view>

          <view class="selected-info">
            <view class="selected-title">已选冠号(共{{ dataInfo.totalCount }}张)</view>
            <view class="selected-main" style="white-space: pre-line;">
			  {{ getCrownNumbers(dataInfo.crownNumbers) }}
            </view>
            <view class="total-price">
			  <!-- <text class="t0" style="text-decoration: none;">单价:¥199.00</text> -->
              <text class="t1">成交总价:</text> <text class="t2">¥{{ dataInfo.totalPrice }}</text>
            </view>
          </view>
        </view>
        <!-- top-detail start-->
		
		<view class="discussprice-section">
			<!-- 相关议价记录 -->
			<RelatedBargainingRecords :data="dataInfo.bargainOrderRecordVO" :showAvatar="true" :otherData="otherData" />
		</view>
      </scroll-view>

    </view>
    <!-- view-body END-->
  </view>
</template>

<script setup>
import RelatedBargainingRecords  from '../../order/components/RelatedBargainingRecords.vue'
import { queryOrderDetailNoToken } from '/api/order/order.js'
import { onLoad } from "@dcloudio/uni-app"
import { getPublishPackageItemDTOList } from '@/utils/common.js'
import { ref } from 'vue'
const dataInfo = ref(null)
const _params = ref(null)
const selectType = ref(0)
const otherData = ref(null)

const getCrownNumbers = (arr = []) => {
	let str = ''
	arr.forEach(item => {
		const { crownType, numDetails } = item
		str += `、${getPublishPackageItemDTOList(item.crownType, item.numDetails)}`
	})
	return str.substr(1)
}

const queryOrderDetailNoTokenHandle = async(orderCode)=> {
	const res = await queryOrderDetailNoToken({ orderCode })
	if(res.code !== 200) return
	const bargainDetailOrderInfoVO =  res.data.bargainDetailOrderInfoVO
	const { sellerAvatar, sellerNickName, buyerAvatar, buyerNickName } = bargainDetailOrderInfoVO
	otherData.value = {
		sellerAvatar,
		sellerNickName,
		buyerAvatar,
		buyerNickName
	}
	dataInfo.value = bargainDetailOrderInfoVO
}

onLoad((options) => {
	_params.value = options
	queryOrderDetailNoTokenHandle(options.orderCode)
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