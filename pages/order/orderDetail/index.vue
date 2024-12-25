<!-- 除售后中、异常、平台介入中 的订单详情 -->
<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>
      <!-- 待签收 -->
      <view v-if="orderState === 7">还剩<text style="color: #ff5500;">1天12小时14分钟</text>自动收货</view>
      <block v-else>{{ getTitle }}</block>
    </custom-nav-bar>

    <!-- view-body -->
    <view class="view-body">
      orderState {{ orderState }} {{ orderState === 1 }}
      <!-- 待支付 待收货-->
      <view class="card-section" v-if="orderState === 1 || orderState === 2">
        <view class="address">上海市上海市黄浦区龙华东路金融A座289</view>
        <view class="user-info"><text class="nickName">用户昵称</text><text>18329902292</text></view>
      </view>

      <view class="card-section calendar-bind">
        <view class="avatar-info">
          <image class="avatar" src="/static/images/profile.png"></image>
          <view class="user-name">对方用户昵称</view>
        </view>
        <view class="pro-info">商品名称：2024年贺岁纪念钞</view>
        <view class="control-box" :class="IS_SHOW_ALL ? 'all-info' : 'part-info'">
          <!-- 已选冠号列表 -->
          <SelectedCrownNumberList />
			
		   <!-- 发布订单 -->
  <!--        <view class="pro-info">
            <view class="img-box">
              <image class="img" src="/static/images/information/hsc.png"></image>
            </view>
            <view class="right-info">
              <view class="title">2024年贺岁纪念钞</view>
              <view class="desc">详细描述信息吧啦吧啦吧啦显示一行详细描述信息吧啦吧啦吧啦显示一行</view>
            </view>
          </view>
          <BankNotes /> -->

          <!-- order-info-box start -->
          <view class="order-info-box">
            <view class="order-item">
              <label>参考总价:</label>
              <view class="value price">¥1990.<text>00</text></view>
            </view>
            <view class="order-item">
              <label>成交总价:</label>
              <view class="value price">¥1990.<text>00</text></view>
            </view>
            <view class="order-item">
              <label>订单编号:</label>
              <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
            </view>
            <view class="order-item">
              <label>创建时间:</label>
              <view class="value">2024-11-27 13:10:30</view>
            </view>

            <view class="order-item">
              <label>付款时间:</label>
              <view class="value">2024-11-27 13:10:30</view>
            </view>

            <view class="order-item">
              <label>快递单号:</label>
              <view class="value">8123456783828474858 | <text class="color_deep">复制</text></view>
            </view>
            <view class="order-item">
              <label>上传照片:</label>
            </view>

          </view>
        </view>
        <view class="toggle-btn" @click="toggleEvent" :class="IS_SHOW_ALL ? 'opened' : ''">
          <text>{{ IS_SHOW_ALL ? '收起' : '展开' }}</text>
          <image src="/static/images/order/arr-up.png"></image>
        </view>
        <!-- order-info-box END -->
      </view>
      <!-- 相关议价格记录  -->
      <RelatedBargainingRecords leftBargainingTile="我的议价" rightBargainingTile="买家议价" />
    </view>
    <view class="fixed-bottom" @touchmove.prevent>
      <view class="inner-section">
        <button class="contact-btn" open-type="contact" @click="contactUs">
          <image src="/static/images/order/contact.png"></image>联系
        </button>
        <!-- 待支付 -->
        <block v-if="orderState === 1">
          <view class="right-info">
            <view class="price-info">
              <text>合计:</text>
              <view class="price">¥268800.00</view>
            </view>
            <view class="pay-btn">
              <view class="pay">继续付款</view>
              <view class="remaining-time">剩余05:39:07</view>
            </view>
          </view>
        </block>
        <!-- 卖家去发货（待发货） -->
        <block v-if="orderState === 11">
          <view class="right-info">
            <navigator url="/pages/order/deliverGoods/index">
              <view class="pay-btn">
                <view class="pay">去发货</view>
                <view class="remaining-time">剩余05:39:07</view>
              </view>
            </navigator>
          </view>
        </block>
        <!-- 待签收 -->
        <block v-if="orderState === 7">
          <view class="right-info">
            <view class="btn-group">
              <button class="btn">申请售后</button>
              <button class="btn btn-confirm">确认收货</button>
            </view>
          </view>
        </block>

        <!-- 已发货 -->
        <block v-if="orderState === 12">
          <view class="right-info">
            <view class="btn-group">
              <button class="btn btn-confirm">提醒收货</button>
            </view>
          </view>
        </block>
      </view>
    </view>

  </view>
</template>

<script setup>
/***
我买到的
const MAP_STATUS = ref({
  0: "待支付",
  1: "售后中",
  2: "退款",
  3: "交易成功",
  4: "交易关闭",
  5: "异常",
  6: "待收货",
  7: "待签收",
  8: "平台介入中",
})
我卖出的订单状态
const MAP_STATUS = ref({
  1: "售后中",
  3: "交易成功",
  4: "交易关闭",
  5: "异常",
  8: "平台介入中", 
  10: "已提交",
  11: "待发货",
  12: "已发货"
})

**/
import { onLoad, onUnload } from "@dcloudio/uni-app"
import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
import RelatedBargainingRecords from '../components/RelatedBargainingRecords.vue'
import BankNotes from "../../information/goodsDetail/components/BankNotes.vue"

import { computed, ref } from 'vue'
const IS_SHOW_ALL = ref(false)
const test = ref('123')
const type = ref('12')
const orderState = ref('')

const toggleEvent = () => {
  IS_SHOW_ALL.value = !IS_SHOW_ALL.value
}
const contactUs = (e) => {
  console.log(e)
}
const _TITLE = {
  1: '继续支付',
  7: '待收货订单详情',
  12: '已发货订单详情'
  // 1: '继续支付',
}

const getTitle = computed(() => {
  return _TITLE[orderState.value] || '订单详情'
})
onLoad((e) => {
  const { orderStatus = '' } = e
  orderState.value = orderStatus !== '' && orderStatus * 1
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
  background: #F8F8F8;


  .sub-title {
    font-weight: 400;
    font-size: 24rpx;
    color: #656565;
    line-height: 24rpx;
    padding-top: 16rpx;
  }
}

.control-box {
  overflow: hidden;

  &.part-info {
    height: 600rpx;
  }
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;

  .card-section {
    background: #fff;
    border-radius: 12rpx;
    padding: 24rpx 20rpx;
    margin-bottom: 20rpx;

    .address {
      font-weight: 400;
      font-size: 28rpx;
      color: #2c2e3a;
      padding-left: 32rpx;
      background: url('/static/images/order/address.png') no-repeat left 6rpx;
      background-size: 26rpx 32rpx;
      margin-bottom: 16rpx;
      line-height: 44rpx;
    }

    .user-info {
      color: #ababab;
      font-size: 28rpx;
      padding-left: 32rpx;

      .nickName {
        margin-right: 20rpx;
      }
    }

    .pro-info {
      font-size: 28rpx;
      margin-bottom: 20rpx;
    }

    .toggle-btn {
      color: #ABABAB;
      font-size: 26rpx;
      font-weight: 500;
      margin: 0 auto;
      width: 140rpx;
      text-align: center;
      padding: 16rpx 0;

      image {
        width: 24rpx;
        height: 16rpx;
        margin: 0 0 0 10rpx;
        transition: all 0.2s ease-in-out;
        transform: rotate(-180deg);
      }

      &.opened {
        image {
          transform: rotate(-360deg);
        }
      }
    }
  }
}

.pro-info {
  display: flex;
  justify-content: space-between;

  .img-box {
    width: 156rpx;
    height: 156rpx;
    background: #FFF7DE;
    border-radius: 12rpx;
    margin-right: 16rpx;
    display: flex;
    justify-content: center;

    image {
      max-width: 70rpx;
      max-height: 100%;
      margin: 0 auto;
    }
  }

  .right-info {
    flex: 1;

    .title {
      font-weight: 500;
      font-size: 30rpx;
      color: #2C2E3A;
      margin-bottom: 12rpx;
    }

    .desc {
      height: 28rpx;
      line-height: 28rpx;
      margin-bottom: 24rpx;
      color: #656565;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
    }
  }
}
</style>
