<!-- 我卖出的 -->
<template>
  <view class="container">
	<custom-nav-bar>我卖出的</custom-nav-bar>
	  
    <uni-segmented-control :current="current" class="cust-segmented" :values="tabMenuList" @clickItem="tabClick"
      styleType="button" activeColor="#ABABAB"></uni-segmented-control>

    <view class="view-body">
      <!-- 全部订单 -->
      <view v-show="current === 0">
        <view class="card-section" v-for="(item, i) in dataList" :key="`item-${i}`"
          :class="`orderBox-${item.orderStatus}`">
          <view class="order-status" v-if="item.orderStatus !== ''">
            <view class="order-mark" :class="`status-${item.orderStatus}`"><text class="icon"></text>{{
              MAP_STATUS[item.orderStatus] }}</view>
          </view>
          <view class="avatar-info">
            <image class="avatar" :src="item.avatar" mode="aspectFill"></image>
            <view class="user-name">对方用户昵称</view>
            <view class="contact-seller">联系卖家</view>
          </view>
          <view class="pro-info">商品名称：2024年贺岁纪念钞</view>
          <view class="selected-info">
            <view class="selected-title">成交冠号(共8张)</view>
            <view class="selected-main">
              J012345608、J012345608、J012345608
              J012345608、J012345608、J012345608
            </view>
            <!-- 待支付 -->
            <block v-if="item.orderStatus === 0">
              <view class="total-price">
                <text class="t0">参考总价:¥199090.00</text><text class="t1">需付款:</text> <text
                  class="t2">¥290000.</text><text class="t3">00</text>
              </view>
            </block>
            <block v-else>
              <view class="total-price">
                <text class="t0">参考总价:¥199090.00</text><text class="t1">成交总价:</text> <text
                  class="t2">¥290000.</text><text class="t3">00</text>
              </view>
            </block>
          </view>
		  <!-- 默认状态 -->
		  <block v-if="item.orderStatus === ''">
			<view class="time-row">
              <view class="time">支付剩余时间:1:59:59</view>
              <view><button class="btn btn-confirm">去发货</button></view>
            </view>
		  </block>
          <!-- 待支付 -->
          <block v-if="item.orderStatus === 0">
            <view class="time-row">
              <view class="time">支付剩余时间:1:59:59</view>
              <view><button class="btn btn-confirm">支付保证金(10%)</button></view>
            </view>
          </block>
          <!-- 待处理 -->
          <block v-if="item.orderStatus === 1">
            <view class="action-row">
              <button class="btn btn-confirm">处理售后</button>
            </view>
          </block>
		  
		  <!-- 处理中 -->
		  <block v-if="item.orderStatus === 6">
		    <view class="action-row">
			  <button class="btn">售后详情</button>
		      <button class="btn btn-confirm">修改处理</button>
		    </view>
		  </block>
		  <!-- 退款成功 --><!-- 退款失败 -->
<!--          <block v-if="item.orderStatus === 2">
            
            <view class="total-price ver-mid spe-info">
              <view class="refund-txt">已退款成功</view>
              <view>
                <text class="t1">退款金额:</text>
                <text class="t2">¥290000.</text><text class="t3">00</text>
              </view>
            </view>
            
            <view class="total-price ver-mid spe-info">
              <view class="refund-txt fail">退款失败</view>
              <view>
                <text style="color:#BF7D2B">查看原因</text> <uni-icons color="#BF7D2B" custom-prefix="custom-icon"
                  type="right" size="14"></uni-icons>

              </view>
            </view>
          </block> -->

        </view>
      </view>
    </view>
	<!-- 延长收货pop -->
	<uni-popup ref="delayDeliveryPop" type="center" :animation="false">
		<view class="custom-dialog">
			<view class="dialog-title">延长收货</view>
			<view class="dialog-content">每笔订单只能延长一次，确定延长收货时间吗</view>
			<view class="dialog-group">
				<button class="dialog-button" @click="closeDelayPop">取消</button>
				<button class="dialog-button btn-ok" @click="delayDeliveryHandle">确定</button>
			</view>
		</view>
	</uni-popup>
	
	<custom-toast ref="toast" />
  </view>
</template>
<script setup>
import { ref } from "vue";
const tabMenuList = ref(['全部订单', '待支付', '待收货', '退款中', '已成功'])
const current = ref(0)
const delayDeliveryPop = ref(null)
const toast = ref(null)

// /** 页面类型 */
// const MAP_PAGE_TYPE = ref({
//   1: '我买到的',
//   2: '我卖出的'
// })

/** 我买到的订单状态 */
const MAP_STATUS = ref({
  0: '待支付',
  1: '待处理',
  //2: '退款',
  3: '交易成功',
  4: '交易关闭',
  5: '异常',
  6: '处理中',
})

/** 测试数据 */
const dataList = ref([{
  orderStatus: 0,
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_476.jpg'
},
{
  orderStatus: '',
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg'
},
{
  orderStatus: 1,
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg'
},
{
  orderStatus: 6,
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg'
},
// {
//   orderStatus: 2,
//   avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_10829.jpg'
// },
{
  orderStatus: 3,
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_710.jpg'
},
{
  orderStatus: 4,
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg'
},
{
  orderStatus: 5,
  avatar: 'https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg'
}
])


const tabClick = (e) => {
  if (current.value != e.currentIndex) {
    current.value = e.currentIndex;
  }
}
// //打开延长收货pop
// const openDelayPop = ()=> {
// 	delayDeliveryPop.value.open()
// }

// //关闭延长收货pop
// const closeDelayPop = ()=> {
// 	delayDeliveryPop.value.close()
// }
// //延长收货请求
// const delayDeliveryHandle = () => {
// 	closeDelayPop()
//     toast.value.show({
// 	  message: '延长收货设置成功',
// 	  duration: 1500
//     })
// }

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

.custom-dialog {
	background: #fff;
	width: 654rpx;
	border-radius: 16rpx;
	backdrop-filter: blur(10px);
	overflow: hidden;
	
	.dialog-title {
		text-align: center;
		font-weight: 600;
		font-size: 34rpx;
		color: #2C2E3A;
		line-height: 34rpx;
		padding: 40rpx 24rpx;
	}
	
	.dialog-content {
		color: #2C2E3A;
		font-weight: 400;
		font-size: 30rpx;
		padding: 10rpx 28rpx 40rpx;
		
	}
	
	.dialog-group {
		display: flex;
		border-top: 1rpx solid #EAEAEA;
		
		.dialog-button {
			flex: 1;
			border: none;
			border-radius: 0;
			font-size: 34rpx;
			background: #fff;
			
			&:active { background: #eee;}
			
			&.btn-ok { 
				color: #FFC400; 
				border-left: 1rpx solid #EAEAEA;
			}
			
			&:after { display: none;}
		}
	}
}
.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  background: #F8F8F8;
}

.card-section {
  background: #fff;
  box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
  border-radius: 12rpx;
  padding: 20rpx;
  position: relative;
  margin-bottom: 20rpx;

  .pro-info {
    font-size: 28rpx;
    margin-bottom: 20rpx;
  }

  .spe-info {
    margin-top: 20rpx;

    .refund-txt {
      color: #BF7D2B;
      font-size: 30rpx;
      font-weight: 600;

      &.fail {
        color: #FF5500;
      }
    }
  }

  .order-status {
    .order-mark {
      height: 48rpx;
      background: #FFC400;
      border-radius: 12rpx 0rpx 12rpx 0rpx;
      font-weight: 600;
      font-size: 28rpx;
      color: #fff;
      line-height: 48rpx;
      width: 160rpx;
      text-align: center;
      margin: -20rpx 0 20rpx -20rpx;

      .icon {
        height: 30rpx;
        width: 34rpx;
        display: inline-block;
        vertical-align: middle;
        margin-top: -3rpx;
        margin-right: 4rpx;
      }

      &.status-0 .icon {
        background: url(../../../static/images/order/waitPaying.png) no-repeat center center;
        background-size: 32rpx 32rpx;
      }
      // 待处理、处理中
      &.status-1 .icon, &.status-6 .icon {
        background: url(../../../static/images/order/afterSale.png) no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      &.status-2 .icon {
        background: url(../../../static/images/order/refund.png) no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      // 交易成功、交易关闭
      &.status-3 .icon,
      &.status-4 .icon {
        display: none;
      }

      &.status-3,
      &.status-4 {
        background: none;
        color: #FFC400;
        padding-top: 10rpx;
      }


      &.status-5 .icon {
        background: url(../../../static/images/order/abnormal.png) no-repeat center center;
        background-size: 32rpx 32rpx;
      }

    }
  }

  .action-row {
    text-align: right;
    padding-top: 28rpx;
  }

  .btn {
    height: 56rpx;
    line-height: 56rpx;
  }

  .time-row {
    padding-top: 28rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .time {
      color: #BF7D2B;
      font-size: 28rpx;
      padding-left: 30rpx;
      background: url(../../../static/images/order/clock.png) no-repeat left center;
      background-size: 26rpx 26rpx;
    }
  }
}

.orderBox-2,
.orderBox-4,
.orderBox-5 {
  .selected-info {
    background: #F8F8F8;
	
	.selected-title {
		filter: grayscale(100%);
	}

    .total-price {
      background: #eee;

      .t0 {
        color: #ABABAB;
        font-size: 24rpx;
      }

      .t1 {
        color: #ABABAB;
      }

      .t2,
      .t3 {
        color: #2C2E3A;
      }
    }

    // filter: grayscale(100%);
  }

}

.orderBox-2 .selected-info {

  .t2,
  .t3 {
    color: #ABABAB !important;
  }
}

.cust-segmented {
  height: 80rpx;
  background: #fff;

  ::v-deep {
    .segmented-control__item--button {
      border: none;
      background: #fff;
    }

    .segmented-control__item--button--active {
      background: #fff !important;
      position: relative;

      &:after {
        content: '';
        width: 52rpx;
        height: 8rpx;
        background: linear-gradient(270deg, #FFF8E2 0%, #FFC400 100%);
        border-radius: 4rpx;
        position: absolute;
        bottom: 6rpx;
        left: 50%;
        margin-left: -26rpx;
      }

      .segmented-control__text {
        color: #2C2E3A !important;
        font-size: 32rpx;
      }

    }
  }
}
</style>