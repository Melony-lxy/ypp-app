<!-- 订单详情中相关议价格记录 -->
<template>
  <view class="card-section bargaining-records">
    <view class="relate-title">相关议价记录</view>
    <view class="relate-main">
      <!-- 我的议价 start -->
      <view class="relate-colum mine">
        <view class="sub-title">{{ title[0] }}</view>
		<view v-if="otherData && showAvatar" class="avatar-info">
			<image :src="otherData.buyerAvatar || '/static/images/profile.png'" class="avatar"></image>
			<text>{{ otherData.buyerNickName }}</text>
		</view>
        <view class="item-row" v-for="(item, i) in _data[0]" :key="`m-${i}`">
         <image class="number-icon" :src="`/static/images/discussPrice/number0${i + 1}.png`"></image>
          <view class="right-info" v-if="item.type==1">
            <view class="price">¥{{ item.price }}</view>
            <view class="date">{{ item.time }}</view>
          </view>
		  <view class="right-info" v-if="item.type==2">
		    <view class="view-jjyj">拒绝议价</view>
		  </view>
        </view>
		<view class="no-data" v-if="!(_data[0].length)">无</view>
      </view>
      <!-- 我的议价 END -->
      <!-- 卖家议价 start -->
      <view class="relate-colum sellers">
        <view class="sub-title">{{ title[1] }}</view>
		<view v-if="otherData && showAvatar" class="avatar-info">
			<image class="avatar" :src="otherData.sellerAvatar || '/static/images/profile.png'"></image>
			<text>{{ otherData.sellerNickName }}</text>
		</view>
        <view class="item-row" v-for="(item, i) in _data[1]" :key="`s-${i}`">
          <view class="right-info" v-if="item.type==1">
            <view class="price yellow">¥{{ item.price }}</view>
            <view class="date">{{ item.time }}</view>
          </view>
		  <view class="right-info" v-if="item.type==2">
		    <view class="view-jjyj">拒绝议价</view>
		  </view>
        </view>
		<view class="no-data" v-if="!(_data[1].length)">无</view>
      </view>
      <!-- 卖家议价 END -->
    </view>
  </view>
</template>


<script setup>
import { ref, reactive, computed, watchEffect } from "vue"

const props = defineProps({
  data: {
    type: Object,
    default: function() {
		return {}
	}
  },
  // 0 : 买家 卖家 1:我的 卖家议价 2: 我的 买家
  pageType: {
    type: Number,
    default: 0,
  },
  showAvatar: {
	type: Boolean,
	default: false,  
  },
  otherData: {
    type: Object,
    default: function() {
		return null
	}
  }
})

const title = computed(() => {
	const _map = {
		0: ['买家议价', '卖家议价'],
		1: ['我的议价', '卖家议价'],
		2: ['我的议价', '买家议价']
	}
	return _map[props.pageType] 
})

const _data = computed(() => {
	let buyerList = []
	let sellerList = []
	const _data = props.data
	
	for(let i = 1; i< 6; i++) {
	  const buyerQuotedPrice = _data[`buyerQuotedPrice${i}`] || _data[`buyQuotedPrice${i}`]
	  const buyerQuotedTime = _data[`buyerQuotedTime${i}`] || _data[`buyQuotedTime${i}`]
	  const buyQuotedType = _data[`buyQuotedType${i}`] || _data[`buyerQuotedType${i}`]
	  const sellerQuotedPrice = _data[`sellerQuotedPrice${i}`] || _data[`sellQuotedPrice${i}`]
	  const sellerQuotedTime = _data[`sellerQuotedTime${i}`] || _data[`sellQuotedTime${i}`]
	  const sellQuotedType = _data[`sellQuotedType${i}`] || _data[`sellerQuotedType${i}`]
	  
	  const buyer = { price: buyerQuotedPrice, time: buyerQuotedTime, type: buyQuotedType }
	  const seller = { price: sellerQuotedPrice, time: sellerQuotedTime, type: sellQuotedType }
	  if(buyQuotedType) buyerList.push(buyer)
	  if(sellQuotedType) sellerList.push(seller)
	}
	
	const _map = {
		0: [buyerList, sellerList],
		1: [buyerList, sellerList],
		2: [sellerList, buyerList]
	}
	return _map[props.pageType]
})

</script>

<style scoped lang="scss">
//相关议价记录
.bargaining-records {
  padding-top: 40rpx;
  .no-data {
	border-top: 1rpx dashed #D8D8D8;
	padding-top: 20rpx;
	color: #BF7D2B;
	font-weight: bold;
  }

  .relate-title {
    margin-left: -20rpx;
    font-weight: 400;
    font-size: 30rpx;
    color: #2C2E3A;
    line-height: 30rpx;
    padding: 10rpx 0 10rpx 20rpx;
    margin-bottom: 10rpx;
    background: url('/static/images/discussPrice/brush_icon.png') no-repeat 12rpx center;
    background-size: 94rpx auto;
  }

  .relate-main {
    background: #FFF8E3;
    border-radius: 12rpx;
    display: flex;

    .relate-colum {
      flex: 1;
      padding: 0 20rpx;

      // &:first-child .item-row {
      //   border: none !important;
      // }
	  
	  &.sellers {
		.sub-title { color: #BF7D2B;}  
	  }
	  
	  .avatar-info {
		  padding: 0 0 20rpx;
		  font-weight: 400;
		  font-size: 24rpx;
		  color: #656565;
		  .avatar {
			  width: 40rpx;
			  height: 40rpx;
			  border-radius: 50%;
			  vertical-align: middle;
			  margin:  -6rpx 12rpx 0 0;
		  }
	  }

      &.mine {
        background: #FFFDF7;
        box-shadow: 4rpx 0rpx 10rpx 0rpx #FFF1C8;
        border-radius: 12rpx;
        border: 2rpx solid #FFEAAA;
		min-width: 53%;
      }

      .sub-title {
        font-family: PingFangSC, PingFang SC;
        font-weight: 600;
        font-size: 28rpx;
        color: #2C2E3A;
        line-height: 28rpx;
        padding: 26rpx 0;
      }

      .item-row {
        height: 114rpx;
        display: flex;
        border-top: 1rpx dashed #D8D8D8;
        align-items: center;
        justify-content: space-between;


        .number-icon {
          width: 26rpx;
          height: 26rpx;
          margin-right: 20rpx;
        }

        .right-info {
          flex: 1;
          font-size: 26rpx;

          .price {
            font-weight: 600;
            color: #2C2E3A;

            &.yellow {
              color: #BF7D2B;
            }

            .number_split {
              font-size: 24rpx;
            }
          }

          .date {
            color: #ABABAB;
			font-size: 24rpx;
          }
		  .view-jjyj{
			  color: #FF5500;
		  }
        }
      }
    }
  }
}
</style>