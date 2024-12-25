<!-- 我买到的 -->
<template>
  <view class="container">
    <custom-nav-bar>我买到的</custom-nav-bar>

    <view class="scroll-tab-menu">
      <view class="menu-item" v-for="(item, i) in tabMenuList" :class="current === i && 'active'" @click="tabClick(i)"
        :key='`menu-${i}`'>
        <text class="name">{{ item.name }}</text>
        <text v-if="item.count" class="count">{{ item.count }}</text>
      </view>
    </view>

    <view class="view-body">
      <z-paging ref="paging" v-model="dataList" :fixed="false" @query="queryList">
        <template #refresher="{ refresherStatus }">
          <customRefresher :status="refresherStatus" />
        </template>
        <template #loadingMoreNoMore>
          <customNomore />
        </template>
        <view class="card-section" v-for="(item, i) in dataList" :key="`item-${i}`"
          :class="`orderBox-${item.orderStatus}`">

          <view class="order-status" v-if="item.orderStatus !== ''">
            <view class="order-mark" :class="`status-${item.orderStatus}`">
              <text class="icon"></text>{{ MAP_STATUS[item.orderStatus] }}
            </view>
            <!-- 只售后有 -->
            <text v-if="item.orderStatus === 1" class="after-sales-info">
              {{ getAfterSalesInfo(item.afterSalesStatus) }}

              <!-- 卖家提供了新的举证 显示 -->
              <text v-if="item.afterSalesStatus === 3" class="link-btn">去查看</text>
            </text>
          </view>
          <view class="avatar-info">
            <image class="avatar" :src="item.avatar" mode="aspectFill"></image>
            <view class="user-name">对方用户昵称</view>
            <view class="contact-seller">联系卖家</view>
          </view>
          <view @click="goDetailPage(item)">
            <view class="pro-info">商品名称：2024年贺岁纪念钞</view>
            <view class="selected-info">
              <view class="selected-title">成交冠号(共8张)</view>
              <view class="selected-main">
                J012345608、J012345608、J012345608
                J012345608、J012345608、J012345608
              </view>
              <!-- 待支付 -->
              <block v-if="item.orderStatus === 1">
                <view class="total-price">
                  <text class="t0">参考总价:¥199090.00</text><text class="t1">需付款:</text>
                  <text class="t2">¥290000.</text><text class="t3">00</text>
                </view>
              </block>
              <block v-else>
                <view class="total-price">
                  <text class="t0">参考总价:¥199090.00</text><text class="t1">成交总价:</text>
                  <text class="t2">¥290000.</text><text class="t3">00</text>
                  <!-- 待收货 -->
                  <view class="receipt-tip" v-if="item.orderStatus === 6">
                    卖家催收了该订单，记得确认收货哦～
                    <image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
                    <uni-icons custom-prefix="custom-icon" color="#666" type="clear" size="26"></uni-icons>
                  </view>
                </view>
              </block>
            </view>
          </view>
          <!-- 待支付 -->
          <block v-if="item.orderStatus === 1">
            <view class="time-row">
              <view class="time">支付剩余时间:1:59:59</view>
              <view><button class="btn btn-confirm">继续支付</button></view>
            </view>
          </block>
          <!-- 售后中 -->
          <block v-if="item.orderStatus === 1">
            <view class="action-row">
              <!-- 等待卖家处理 -->
              <block v-if="item.afterSalesStatus === 0">
                <button class="btn btn-confirm" @click="openPop(cancelApplyPopDom)">撤销申请</button>
              </block>
              <!-- 卖家已拒绝您的申请 -->
              <!-- 商家已同意您的售后申请 -->
              <block v-else-if="item.afterSalesStatus === 4">
                <navigator url="/pages/order/deliverGoods/index"><button class="btn btn-confirm">去退货</button>
                </navigator>
              </block>

              <!-- 拦截中-->
              <block v-else-if="item.afterSalesStatus === 6">
                <button class="btn btn-confirm" @click="openPlatformInterventionPop">平台介入</button>
              </block>

              <block v-else>
                <button class="btn" @click="openPlatformInterventionPop">平台介入</button>
                <button class="btn" @click="goAdduceEvidence">去举证</button>
                <button class="btn btn-confirm" @click="openPop(cancelApplyPopDom)">撤销申请</button>
              </block>
            </view>
          </block>
          <!-- 平台介入中 -->
<!--          <block v-if="item.orderStatus === 8">
            <view class="action-row">
              <button class="btn btn-confirm" @click="openPop(cancelApplyPopDom)">关闭申请</button>
            </view>
          </block> -->
          <!-- 待收货、待签收 -->
          <block v-if="item.orderStatus === 2 || item.orderStatus === 3">
            <view class="action-row">
              <button class="btn" @tap="applyAfterSales">申请售后</button>
              <button class="btn btn-confirm">确认收货</button>
            </view>
          </block>
          <!-- 待签收 -->
          <view class="ver-mid courier-number" v-if="item.orderStatus === 3">
            <view class="label">快递单号:</view>
            <view class="number-info">
              <text class="number">302081127131030</text>
              <text class="line">|</text>
              <text class="copy">复制</text>
            </view>
          </view>

          <block v-if="item.orderStatus === 2">
            <!-- 退款成功 -->
            <view class="total-price ver-mid spe-info">
              <view class="refund-txt">已退款成功</view>
              <view>
                <text class="t1">退款金额:</text>
                <text class="t2">¥290000.</text><text class="t3">00</text>
              </view>
            </view>
            <!-- 退款失败 -->
            <view class="total-price ver-mid spe-info">
              <view class="refund-txt fail">退款失败</view>
              <view>
                <text style="color: #bf7d2b">查看原因</text>
                <uni-icons color="#BF7D2B" custom-prefix="custom-icon" type="right" size="14"></uni-icons>
              </view>
            </view>
          </block>
        </view>
        <!-- <uni-load-more :status="noMoreData ? 'noMoreData' : 'loading'"></uni-load-more> -->
      </z-paging>
    </view>

    <!-- toast提示 -->
    <custom-toast ref="toast" />
    <!-- 选择售后类型pop -->
    <SelectAfterSalesTypePop v-if="isShowPop" ref="selectAfterSalesType" @closePop="setIsShowPop(false)">
    </SelectAfterSalesTypePop>
    <!-- 平台介入 -->
    <PlatformIntervention ref="platformInterventionDom"></PlatformIntervention>
    <!-- 拒绝 -->
    <Refuse ref="refuseDom"></Refuse>

    <!-- 撤销申请pop -->
    <custom-confirm ref="cancelApplyPopDom" title="撤销申请" @sumitEvent="confirmCallBackHandle">
      请确保您的货品已收到或与对方协商一致，您确定要撤销本次操作吗？
    </custom-confirm>
  </view>
</template>
<script setup>
import { ref, nextTick } from "vue";
import { getOrderDetail } from '@/api/order/order.js';
import { onLoad, onUnload } from "@dcloudio/uni-app";
import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
import PlatformIntervention from '../components/PlatformIntervention.vue'
import Refuse from '../components/Refuse.vue'
import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
import customNomore from '@/components/custom-nomore/custom-nomore.vue'
const paging = ref(null)

// 买家  @Schema(description = "订单状态【1-待支付】、【2-待收货】 、【3-待签收】、【4-交易成功】、【9-异常】、【99-售后】")
const tabMenuList = ref([
  { name: '全部订单', count: '', value: '' },
  { name: '待支付', count: 12, value: 1 },
  { name: '待收货', count: 3, value: 2 },
  { name: '待签收', count: '', value: 3 },
  { name: '交易成功', count: '', value: 4 },
  { name: '异常', count: '', value: 9 },
  { name: '售后', count: '', value: 99 }
])
const current = ref(0)
const cancelApplyPopDom = ref(null)
const toast = ref(null)
const isShowPop = ref(false)
/** 我买到的订单状态 */
// 待支付 待收货  待签收  售后中 平台介入中 交易成功 交易关闭 异常

/**
 * 【1-待支付】、【2-已支付】 、【3-待收货】、【4-已完成】、【9-异常】、【99-售后】
*/
const MAP_STATUS = ref({
  0: "待支付", //1
  1: "售后中", //99 不做
  //2: "退款", //
  3: "交易成功", //4
  4: "交易关闭", //9
  5: "异常", //5 6 7
  6: "待收货", //2
  7: "待签收",  //3
  8: "平台介入中", //待定
})

// const MAP_STATUS = ref({
//   1: "待支付", 
//   4: "交易成功", 
//   9: "交易关闭",
//   5: "异常",
//   6: "异常",
//   7: "异常",
//   2: "待收货" ,
//   3: "待签收"
// })
// const MAP_STATUS = ref({
//   1: "待支付", 
//   4: "交易成功",
//   9: "交易关闭", 
//   5: "异常",
//   6: "异常",
//   7: "异常",
//   2: "待收货" ,
//   3: "待签收", 
// })
//售后中 对应的状态
const MAP_AFTER_SALES = {
  0: "等待卖家处理",
  1: "卖家已拒绝您的申请",
  2: "举证中",
  3: "卖家提供了新的举证",
  4: "商家已同意您的售后申请",
  5: "商家已拒收了您发的商品",
  6: "拦截中"
}
//跳转到订单详情
const goDetailPage = (item) => {
  const { orderStatus, afterSalesStatus } = item
  let url = `/pages/order/orderDetail/index?orderStatus=${item.orderStatus}`
  //售后中
  if (orderStatus === 1) {
    /**
    * pageType: 1 我买到的  2:我卖出的
      */
    url = `/pages/order/orderDetail/afterSalesDetail_buyer?orderStatus=${item.orderStatus}&afterSalesType=${afterSalesStatus}&pageType=1`
  }
  //异常订单
  if (orderStatus === 5) {
    url = `/pages/order/abnormalOrder/index?orderStatus=${item.orderStatus}&pageType=1`
  }
  //平台介入中
  if (orderStatus === 8) {
    url = `/pages/order/orderDetail/platformIntervention?orderStatus=${item.orderStatus}&pageType=1`
  }
  uni.navigateTo({ url })
}
const noMoreData = ref(false)
/** 测试数据 */
const test = [
  { orderStatus: 0, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_476.jpg" },
  { orderStatus: 6, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg" },
  { orderStatus: 7, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg" },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 0 },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 1 },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 2 },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 3 },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 4 },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 5 },
  { orderStatus: 1, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg", afterSalesStatus: 6 },
  { orderStatus: 2, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_10829.jpg" },
  { orderStatus: 3, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_710.jpg" },
  { orderStatus: 4, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg" },
  { orderStatus: 5, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg" },
  { orderStatus: 8, avatar: "https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg" },
]

const dataList = ref([])

let params = {
  pageNumber: 1,
  pageSize: 10,
  keyword: "",
  categoryId: "",
}

onLoad((e) => {
  // params.categoryId = e.categoryId
  params.categoryId = "1348576427264204947";
  getGoodsHandle();


  getOrderDetail({ orderCode: '' }).then(() => {

  })
})

const queryList = (pageNo, pageSize) => {
  uni.request({
    url: `https://buyer-api.pickmall.cn/buyer/goods/goods/es?pageNumber=${pageNo}&pageSize=${pageSize}&keyword=&categoryId=1348576427264204947`,
  }).then(res => {
    const { result } = res.data
    const { records, pages } = result
    console.log(records)
    paging.value.complete(records)
  }).catch(res => {
    paging.value.complete(false)
  })
}

const loadmore = () => {
  if (noMoreData.value) return
  // params.pageNumber++
  // getGoodsHandle()
};
const getGoodsHandle = async () => {
  console.log("getGoodsHandle");
  const { pageNumber, pageSize, keyword, categoryId } = params
  const { data } = await uni.request({
    url: `https://buyer-api.pickmall.cn/buyer/goods/goods/es?pageNumber=${pageNumber}&pageSize=${pageSize}&keyword=${keyword}&categoryId=${categoryId}`,
  })
  if (data.code !== 200) return
  const { records, pages } = data.result
  if (pageNumber + 1 > pages) noMoreData.value = true
  dataList.value.push(...records)
}

const tabClick = (i) => {
  if (current.value != i) {
    current.value = i
  }
}
//打开延长收货pop
const openPop = (v) => {
  v.open()
}

const confirmCallBackHandle = () => {
  cancelApplyPopDom.value.close()
  toast.value.show({
    message: "已撤销申请",
    duration: 1500,
  })
}


//售后对应状态
const getAfterSalesInfo = (v) => {
  if (v === '') return ''
  return MAP_AFTER_SALES[v] || ''
}

//申请售后
const selectAfterSalesType = ref(null)
const applyAfterSales = () => {
  setIsShowPop(true)
  nextTick(() => {
    selectAfterSalesType.value.openPop()
  })
}

//平台介入
const platformInterventionDom = ref(null)
const openPlatformInterventionPop = () => {
  platformInterventionDom.value.openPop()
}

//拒绝
const refuseDom = ref(null)
const openRefusePop = () => {
  refuseDom.value.openPop()
}

//举证
const goAdduceEvidence = () => {
  uni.navigateTo({
    url: '/pages/order/adduceEvidence/index'
  })
}
///pages/order/myBought/index

const setIsShowPop = (v) => {
  isShowPop.value = v
}

defineExpose({ isShowPop })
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

.courier-number {
  font-size: 28rpx;
  margin-top: 22rpx;
  border-top: 2rpx dashed #F3F3F3;
  border-top: 2rpx dashed #f8f8f8;
  padding: 25rpx 0 5rpx;
  position: relative;

  &:before {
    content: '';
    width: 15rpx;
    height: 30rpx;
    background-color: #F8F8F8;
    border-top-right-radius: 50px;
    border-bottom-right-radius: 50px;
    position: absolute;
    left: -20rpx;
    top: -16rpx;
    box-shadow: inset -4rpx 1rpx 4rpx #rgba(44, 46, 58, 0.04);
  }

  &:after {
    content: '';
    width: 15rpx;
    height: 30rpx;
    background-color: #F8F8F8;
    border-top-left-radius: 50px;
    border-bottom-left-radius: 50px;
    position: absolute;
    right: -20rpx;
    top: -16rpx;
    box-shadow: inset 4rpx 1rpx 4rpx rgba(44, 46, 58, 0.04);
  }

  .label {
    color: #2C2E3A;
  }

  .number {
    color: #BF7D2B;
  }

  .line {
    color: #ABABAB;
    margin: 0 10rpx
  }

}

.link-btn {
  font-weight: 600;
  font-size: 26rpx;
  color: #FFC400;
  padding-right: 24rpx;
  background: url(/static/images/order/arr-right.png) no-repeat right center;
  background-size: 16rpx auto;
  display: inline-block;
  margin-left: 10rpx;
}

.receipt-tip {
  height: 54rpx;
  background: linear-gradient(270deg, #77C16C 0%, #429234 100%);
  border-radius: 0rpx 40rpx 0rpx 0rpx;
  padding: 0 32rpx 0 70rpx;
  display: inline-block;
  position: absolute;
  top: -54rpx;
  left: 35rpx;
  color: #fff;
  line-height: 54rpx;

  .monster-icon {
    width: 108rpx;
    height: 120rpx;
    position: absolute;
    left: -35rpx;
    top: -56rpx;
  }

  .uni-icons {
    position: absolute;
    right: -20rpx;
    top: -35rpx;
    cursor: pointer;
  }
}

.total-price {
  position: relative;
}

.card-section {
  background: #fff;
  box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44, 46, 58, 0.04);
  border-radius: 12rpx;
  padding: 0 20rpx 20rpx;
  position: relative;
  margin-bottom: 20rpx;

  .pro-info {
    font-size: 28rpx;
    margin-bottom: 20rpx;
  }

  .spe-info {
    margin-top: 20rpx;

    .refund-txt {
      color: #bf7d2b;
      font-size: 30rpx;
      font-weight: 600;

      &.fail {
        color: #ff5500;
      }
    }
  }

  .order-status {
    margin-bottom: 20rpx;

    .after-sales-info {
      font-weight: 400;
      font-size: 28rpx;
      color: #BF7D2B;
      margin-left: 12rpx;
      display: inline-block;
      margin-top: 10rpx;
    }

    .order-mark {
      height: 48rpx;
      background: #ffc400;
      padding: 0 26rpx 0 16rpx;
      border-radius: 12rpx 0rpx 12rpx 0rpx;
      font-weight: 600;
      font-size: 28rpx;
      color: #fff;
      line-height: 48rpx;
      text-align: center;
      margin: 0 0 0 -20rpx;
      display: inline-block;

      .icon {
        height: 30rpx;
        width: 34rpx;
        display: inline-block;
        vertical-align: middle;
        margin-top: -3rpx;
        margin-right: 4rpx;
      }

      // 0: "待支付",
      // 1: "售后中",
      // 2: "退款",
      // 3: "交易成功",
      // 4: "交易关闭",
      // 5: "异常",
      // 6: "待收货" ,
      // 7: "待签收", 
      // 8: "平台介入中", 
      //待支付
      &.status-1 .icon {
        background: url('/static/images/order/waitPaying.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //售后中、平台介入中
      // &.status-1 .icon,
      // &.status-8 .icon {
      //   background: url('/static/images/order/afterSale.png') no-repeat center center;
      //   background-size: 32rpx 32rpx;
      // }

      //退款
      // &.status-2 .icon {
      //   background: url(/static/images/order/refund.png) no-repeat center center;
      //   background-size: 32rpx 32rpx;
      // }

      // 交易成功、交易关闭
      &.status-3 .icon,
      &.status-4 .icon {
        display: none;
      }

      &.status-3,
      &.status-4 {
        background: none;
        color: #ffc400;
        padding: 20rpx 0 40rpx 20rpx;
      }

      //异常
      &.status-5 .icon {
        background: url(/static/images/order/abnormal.png) no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //待收货
      &.status-6 .icon,
      &.status-7 .icon {
        background: url(/static/images/order/car.png) no-repeat center center;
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
      color: #bf7d2b;
      font-size: 28rpx;
      padding-left: 30rpx;
      background: url(/static/images/order/clock.png) no-repeat left center;
      background-size: 26rpx 26rpx;
    }
  }
}

.orderBox-2,
.orderBox-4,
.orderBox-5 {
  .selected-info {
    background: #f8f8f8;

    .selected-title {
      filter: grayscale(100%);
    }

    .total-price {
      background: #eee;

      .t0 {
        color: #ababab;
        font-size: 24rpx;
      }

      .t1 {
        color: #ababab;
      }

      .t2,
      .t3 {
        color: #2c2e3a;
      }
    }
  }
}

.orderBox-2 .selected-info {

  .t2,
  .t3 {
    color: #ababab !important;
  }
}
</style>
