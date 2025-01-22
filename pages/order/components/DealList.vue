<!-- 成交列表 -->
<template>
  <view class="deal-list">
    <view class="item-row" v-for="item in finishedOrderList" @tap="goToDetail(item)">
      <view class="top-info">
        <view class="title">{{ item.productName }}</view>
        <view class="count">{{ item.totalCount }}张</view>
        <view class="price">¥{{ (item.totalPrice/item.totalCount).toFixed(2) || 0 }}</view>
      </view>
      <view class="role-panel">
        <view class="role-cell">
          <view class="avatar">
            <text class="mark">卖</text>
            <image class="img" :src="item.sellerAvatar || '/static/images/profile.png'"></image>
          </view>
          <view class="nick-name">{{ item.sellerNickName }}</view>
        </view>
        <image class="handshakeIcon" src="/static/images/home/handshake.png"></image>
        <view class="role-cell">
          <view class="avatar">
            <text class="mark buyer">买</text>
            <image class="img" :src="item.buyerAvatar || '/static/images/profile.png'"></image>
          </view>
          <view class="nick-name">{{ item.buyerNickName }}</view>
        </view>
      </view>
    </view>
    <view v-if="!finishedOrderList.length" class="noData">暂无数据</view>
  </view>
</template>

<script setup>
import { computed, ref, reactive, watchEffect, watch } from "vue"
import { onLoad, onReachBottom, onPullDownRefresh } from '@dcloudio/uni-app'
import { finishedOrderDetail } from '@/api/order/order.js'
const finishedOrderList = ref([])
const pageNum = ref(0)
const orderSourceIds = ref([])
const props = defineProps({
  tabValue: {
    type: Number,
    default: 0 //0:发布 1；议价
  }
})
//配号成交
const finishedOrderDetailHandle = async() => {
  const params = {
    pageNum: pageNum.value,
    pageSize: 50,
    orderSourceIds: orderSourceIds.value
  }
  const res = await finishedOrderDetail(params)
  const rows = res.data.rows || []
  finishedOrderList.value .push(...rows)
}

watch(() => props.tabValue, (newVal, oldVal) => {
  pageNum.value = 0
  finishedOrderList.value = []
  orderSourceIds.value = (newVal === 0) ? ['002', '003'] : ['001']
  finishedOrderDetailHandle()
}, { immediate: true })

onReachBottom(() => {
  pageNum.value++
  finishedOrderDetailHandle()
})

const goToDetail = (item) => {
	const { publishId, buyerUserId, sellerUserId, orderCode } = item
	const url = props.tabValue == 0 ? `/pages/information/goodsDetail/index?id=${publishId}&finished=1&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}`
									: `/pages/discussPrice/discussPriceRecord/detail?orderCode=${orderCode}`
	uni.navigateTo({
		url
	})
}
</script>

<style scoped lang="scss">
.noData {
	text-align: center;
	padding: 50rpx 0;
	color: #ccc;
}
.deal-list {
  .item-row {
    padding: 28rpx 0;
    border-bottom: 1px solid #F3F3F3;

    &:last-child {
      border-bottom: none;
    }

    .top-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18rpx;

      .title {
        width: calc(50% + 25rpx);
        font-weight: 400;
        font-size: 28rpx;
        color: #2C2E3A;
      }

      .count {
        font-weight: 400;
        font-size: 28rpx;
        color: #2C2E3A;
        flex: 1;
      }

      .price {
        font-weight: 400;
        font-size: 30rpx;
        color: #FF5500;
      }
    }

    .role-panel {
      display: flex;
      align-items: center;

      .handshakeIcon {
        width: 36rpx;
        height: 26rpx;
        margin: 0 20rpx;
      }

      .role-cell {
        flex: 1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        max-width: 50%;

        .avatar {
          position: relative;
          width: 36rpx;
          height: 36rpx;
          margin-right: 10rpx;

          .img {
            width: 36rpx;
            height: 36rpx;
            border-radius: 50%;
          }

          .mark {
            width: 28rpx;
            height: 28rpx;
            background: #FF5500;
            border-radius: 16rpx;
            text-align: center;
            border-radius: 50%;
            color: #fff;
            font-size: 18rpx;
            line-height: 28rpx;
            position: absolute;
            z-index: 1;
            right: -14rpx;
            top: -14rpx;

            &.buyer {
              background: #00B0F9;
            }
          }
        }

        .nick-name {
          height: 30rpx;
          line-height: 30rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          font-weight: 400;
          font-size: 24rpx;
          color: #ABABAB;
          -webkit-box-orient: vertical;
          flex: 1;
        }

      }
    }
  }
}
</style>
