<!-- 订单详情中相关议价格记录 -->
<template>
  <view class="card-section bargaining-records">
    <view class="relate-title">相关议价记录</view>
    <view class="relate-main">
      <!-- 我的议价 start -->
      <view class="relate-colum mine">
        <view class="sub-title">我的议价</view>
        <view class="item-row" v-for="(item, i) in (pageType == 1? quoted.buyerList : quoted.sellerList)" :key="`m-${i}`">
          <image class="number-icon" :src="`/static/images/discussPrice/number0${i + 1}.png`"></image>
          <view class="right-info" v-if="item.type==1">
            <view class="price">¥{{ item.price }}</view>
            <view class="date">2024-12-12 10:25</view>
          </view>
		  <view class="right-info" v-if="item.type==2">
		    <view class="view-jjyj">拒绝议价</view>
		  </view>
        </view>
		<view class="no-data" v-if="!(pageType == 1? quoted.buyerList.length : quoted.sellerList.length)">无</view>
      </view>
      <!-- 我的议价 END -->
      <!-- 买家议价 start -->
      <view class="relate-colum sellers">
        <view class="sub-title">{{ pageType === 1 ? '卖家议价' : '买家议价' }}</view>
        <view class="item-row" v-for="(item, i) in (pageType == 1? quoted.sellerList : quoted.buyerList)" :key="`s-${i}`">
          <view class="right-info" v-if="item.type==1">
            <view class="price yellow">¥{{ item.price }}</view>
            <view class="date">2024-12-12 10:25</view>
          </view>
		  <view class="right-info" v-if="item.type==2">
		    <view class="view-jjyj">拒绝议价</view>
		  </view>
        </view>
		<view class="no-data" v-if="!(pageType == 1? quoted.sellerList.length : quoted.buyerList.length)">无</view>
      </view>
      <!-- 买家议价 END -->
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
  pageType: {
    type: Number,
    default: 1,
  }
})

const quoted = computed(() => {
	let buyerList = []
	let sellerList = []
	const _data = props.data
	
	for(let i = 1; i< 6; i++) {
	  const buyerQuotedPrice = _data[`buyerQuotedPrice${i}`] || _data[`buyQuotedPrice${i}`]
	  const buyerQuotedTime = _data[`buyerQuotedTime${i}`] || _data[`buyQuotedTime${i}`]
	  const buyQuotedType = _data[`buyQuotedType${i}`] || _data[`buyQuotedType${i}`]
	  const sellerQuotedPrice = _data[`sellerQuotedPrice${i}`] || _data[`sellQuotedPrice${i}`]
	  const sellerQuotedTime = _data[`sellerQuotedTime${i}`] || _data[`sellQuotedTime${i}`]
	  const sellQuotedType = _data[`sellQuotedType${i}`] || _data[`sellQuotedType${i}`]
	  
	  const buyer = { price: buyerQuotedPrice, time: buyerQuotedTime, type: buyQuotedType }
	  const seller = { price: sellerQuotedPrice, time: sellerQuotedTime, type: sellQuotedType }
	  buyerList.push(buyer)
	  sellerList.push(seller)
	  // if(buyerQuotedPrice) buyerList.push(buyer)
	  // if(sellerQuotedPrice) sellerList.push(seller)
	}
	
	return { buyerList, sellerList }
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
      padding: 0 28rpx;

      // &:first-child .item-row {
      //   border: none !important;
      // }
	  
	  &.sellers {
		.sub-title { color: #BF7D2B;}  
	  }

      &.mine {
        background: #FFFDF7;
        box-shadow: 4rpx 0rpx 10rpx 0rpx #FFF1C8;
        border-radius: 12rpx;
        border: 2rpx solid #FFEAAA;
      }

      .sub-title {
        font-family: PingFangSC, PingFang SC;
        font-weight: 600;
        font-size: 28rpx;
        color: #2C2E3A;
        line-height: 28rpx;
        text-align: center;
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