<!-- 成交列表 -->
<template>
  <view class="deal-list">
    <view class="item-row" v-for="item in props.dataList" @tap="goToDetail(item)">
      <view class="top-info">
        <view class="title">{{ item.productName }}</view>
        <view class="count">{{ item.totalCount }}{{ item.orderUnit || '张'}}</view>
        <view class="price">¥{{ (item.totalPrice/item.totalCount).toFixed(2) || 0 }}</view>
      </view>
	  <template v-if="getNumbersInfo(item).hasValue">
		 <view class="tags-row" v-if="getNumbersInfo(item).tagNameList.length">
			<text class="tags" v-for="tags in getNumbersInfo(item).tagNameList" v-show="tags">{{ tags }}</text>
		 </view>
		 <view class="crownNumbers" v-if="getNumbersInfo(item).numbers">{{ getNumbersInfo(item).numbers }}</view>
	  </template>
	  <template v-else>
		<view class="descDetails" v-if="item.descDetails">{{ item.descDetails }}</view> 
	  </template>
  <!--    <view class="role-panel">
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
      </view> -->
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from "vue"
import { getPublishPackageItemDTOList } from '@/utils/common.js'
const props = defineProps({
  tabValue: {
    type: Number,
    default: 0 //0:发布 1；议价
  },
  dataList: {
	type: Array,
	default: function() {
		return []
	}  
  }
})

const getNumbersInfo = (item) => {
   const { crownNumbers = [], labelInfos = '' } = item
   let numbers = ''
   const tagNameList = crownNumbers.map(item => item.tagName)
   const labelInfosList = labelInfos ? JSON.parse(labelInfos).map(item => item.name) : []
   for(let i = 0; i< crownNumbers.length; i++) {
	  const row = crownNumbers[i]
	  const dot = (i !== crownNumbers.length - 1) ? '、' : ''
	  numbers += getPublishPackageItemDTOList(row.crownType, row.numDetails) + dot
   }
   
   return {
	  tagNameList: tagNameList.length ? tagNameList : labelInfosList,
	  numbers,
	  hasValue: tagNameList.length || labelInfosList.length || numbers
   }	
}

const goToDetail = (item) => {
	const { publishId, buyerUserId, sellerUserId, orderCode, orderStatus } = item
	const url = props.tabValue == 0 ? `/pages/information/goodsDetail/index?id=${publishId}&finished=1&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=${orderStatus}`
									: `/pages/discussPrice/discussPriceRecord/detail?orderCode=${orderCode}`
	uni.navigateTo({ url })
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
    padding: 24rpx 0;
    border-bottom: 1px solid #F3F3F3;

    &:last-child {
      border-bottom: none;
    }
	.descDetails {
		font-size: 26rpx;
		color: #ABABAB;
		margin-top: 4rpx;
	}
	.tags-row {
	  margin-top: 8rpx;
	  .tags {
		 font-size: 26rpx;
		 color: #BF7D2B;
		 background: #FFF0DC;
		 border-radius: 4rpx;
		 height: 38rpx;
		 line-height: 38rpx;
		 display: inline-block;
		 padding: 0 8rpx;
		 margin: 10rpx 10rpx 0 0;
	  }
	}
	.crownNumbers {
		margin-top: 18rpx;
		font-size: 24rpx;
		color: #ABABAB;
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
	}
    .top-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      

      .title {
        width: calc(50% + 15rpx);
		margin-right: 10rpx;
        font-weight: 400;
        font-size: 28rpx;
        color: #2C2E3A;
		overflow: hidden;
		-webkit-box-orient: vertical;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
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
