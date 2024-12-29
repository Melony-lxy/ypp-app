<!-- 我买到的 -->
<template>
  <view class="container">
    <custom-nav-bar>我买到的</custom-nav-bar>

    <view class="scroll-tab-menu">
      <view class="menu-item" v-for="(item, i) in tabMenuList" :class="current === i && 'active'"
        @click="tabClick(i, item)" :key='`menu-${i}`'>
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
        <view class="card-section" v-for="(item, i) in dataList" :key="`c{i}`"
          :class="`orderBox-${item[idefOrderInfoVO(item.orderSource)].orderStatus}`">

          <view class="order-status">
            <view class="order-mark" :class="`status-${item[idefOrderInfoVO(item.orderSource)].orderStatus}`">
              <text class="icon"></text>{{ item[idefOrderInfoVO(item.orderSource)].orderStatusDesc }}
            </view>
            <!-- 只售后有 -->
            <text v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99" class="after-sales-info">
              {{ getAfterSalesInfo(item.afterSalesStatus) }}

              <!-- 卖家提供了新的举证 显示 -->
              <text v-if="item.afterSalesStatus === 3" class="link-btn">去查看</text>
            </text>
          </view>
          <view class="avatar-info">
            <image class="avatar" :src="item[idefOrderInfoVO(item.orderSource)].sellerAvatar" mode="aspectFill"></image>
            <view class="user-name">{{ item[idefOrderInfoVO(item.orderSource)].sellerNickName }}</view>
            <view class="contact-seller">联系卖家</view>
          </view>

          <!-- 议价订单 -->
          <view v-if="item.orderSource === '001'" @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
            <view class="pro-info">商品名称：{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
            <view class="selected-info">
              <view class="selected-title">成交冠号(共{{ item[idefOrderInfoVO(item.orderSource)].crownNumbers.length }}张)</view>
              <view class="selected-main">
                {{ getCrownNumbers(item[idefOrderInfoVO(item.orderSource)].crownNumbers) }}
              </view>
              <!-- 待支付 -->
              <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 1">
                <view class="total-price">
                  <text class="t0">参考总价:¥{{ item[idefOrderInfoVO(item.orderSource)].referencePrice }}</text><text class="t1">需付款:</text>
                  <text class="t2">¥{{ item[idefOrderInfoVO(item.orderSource)].totalPrice }}</text>
                </view>
              </block>
              <block v-else>
                <view class="total-price">
                  <text class="t0">参考总价:¥{{ item[idefOrderInfoVO(item.orderSource)].referencePrice }}</text><text
                    class="t1">成交总价:</text>
                  <text class="t2">¥{{ item[idefOrderInfoVO(item.orderSource)].totalPrice }}</text>
                  <!-- 待收货 -->
                  <view class="receipt-tip"
                    v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2 && item[idefOrderInfoVO(item.orderSource)].isOverdueCollection">
                    卖家催收了该订单，记得确认收货哦～
                    <image class="monster-icon" src="/static/images/order/monster-icon.png"></image>
                    <!-- <uni-icons custom-prefix="custom-icon" color="#666" type="clear" size="26"></uni-icons> -->
                  </view>
                </view>
              </block>
            </view>
          </view>
          <!-- 发布订单 -->
          <view class="publish-pro-info" v-if="item.orderSource === '002'"
            @click="goDetailPage(item.orderSource, item.publishOrderInfoVO)">
            <view class="img-box">
              <image class="img" src="/static/images/information/hsc.png"></image>
            </view>
            <view class="right-info">
              <view class="title">{{ item.publishOrderInfoVO.productName }}</view>
              <view class="desc" v-if="item.publishOrderInfoVO.descriptionDetails">{{ item.publishOrderInfoVO.descriptionDetails }}</view>
              <view class="price"><text class="unit">¥</text><text class="value">{{ item.publishOrderInfoVO.totalPrice}}</text>
              </view>
            </view>
          </view>
          <!-- 待支付 -->
          <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 1 || item.publishOrderInfoVO.orderStatus === 1">
            <view class="time-row">
			 <view>
				  <view class="time" v-if="dateFun(item)">
					支付剩余时间: 
					<uni-countdown
					:show-day="false" 
					:hour="dateFun(item).h" 
					:minute="dateFun(item).m" 
					:second="dateFun(item).s" />
				  </view>
			  </view>
              <view><button v-if="item[idefOrderInfoVO(item.orderSource)].isCreateHuiFuOrder === 0" @click="toPay(item)" class="btn btn-confirm">继续支付</button></view>
            </view>
          </block>
          <!-- 售后中 -->
          <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99">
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
          <!--          <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 8">
            <view class="action-row">
              <button class="btn btn-confirm" @click="openPop(cancelApplyPopDom)">关闭申请</button>
            </view>
          </block> -->
          <!-- 待收货、待签收 -->
          <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2 || item[idefOrderInfoVO(item.orderSource)].orderStatus === 3">
            <view class="action-row">
              <!-- <button class="btn" @tap="applyAfterSales">申请售后</button> -->
			  <button class="btn btn-confirm" @click="receiveOrderItemsHandle(item[idefOrderInfoVO(item.orderSource)].orderCode)">确认收货</button>
            </view>
          </block>
          <!-- 待签收 -->
          <view class="ver-mid courier-number" v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3">
            <view class="label">快递单号:</view>
            <view class="number-info">
              <text class="number">302081127131030</text>
              <text class="line">|</text>
              <text class="copy">复制</text>
            </view>
          </view>
        </view>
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
import { getOrderBuyerList, receiveOrderItems } from '@/api/order/order.js'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
import PlatformIntervention from '../components/PlatformIntervention.vue'
import Refuse from '../components/Refuse.vue'
import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
import customNomore from '@/components/custom-nomore/custom-nomore.vue'
const paging = ref(null)

// 买家  @Schema(description = "订单状态【1-待支付】、【2-待收货】 、【3-待签收】、【4-交易成功】、【9-异常】、【99-售后】")
const tabMenuList = ref([
  { name: '全部订单', count: '', code: '' },
  { name: '待支付', count: '', code: 1 },
  { name: '待收货', count: '', code: 2 },
  { name: '待签收', count: '', code: 3 },
  { name: '交易成功', count: '', code: 4 },
  { name: '异常', count: '', code: 9 }
  // { name: '售后', count: '', code: 99 }
])
const current = ref(0)
const cancelApplyPopDom = ref(null)
const toast = ref(null)
const isShowPop = ref(false)
const currentTabStatus = ref('')
/** 我买到的订单状态 */

/**
 * 【1-待支付】、【2-已支付】 、【3-待收货】、【4-已完成】、【9-异常】、【99-售后】
*/

const MAP_STATUS = ref({
  1: "待支付",
  4: "交易成功",
  9: "交易关闭",
  5: "异常",
  6: "异常",
  7: "异常",
  2: "待收货",
  3: "待签收"
})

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

const idefOrderInfoVO = (orderSource) => {
  return orderSource === '001' ? `bargainOrderInfoVO` : 'publishOrderInfoVO'
}
const getCrownNumbers = (arr) => {
  return arr.join('、') || ''
}
//跳转到订单详情
const goDetailPage = (orderSource, infoVO) => {
  const { orderStatus, afterSalesStatus = '', orderCode } = infoVO
  const paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}&pageType=1`
  let url = `/pages/order/orderDetail/index?${paramsUrl}`
  //售后中
  if (orderStatus === 99) {
	// pageType: 1 我买到的  2:我卖出的
    url = `/pages/order/orderDetail/afterSalesDetail_buyer?${paramsUrl}&afterSalesType=${afterSalesStatus}`
  }
  //异常订单
  if ([5,6,7,9].includes(orderStatus)) url = `/pages/order/abnormalOrder/index?${paramsUrl}`
  //平台介入中
  if (orderStatus === 8) {
    url = `/pages/order/orderDetail/platformIntervention?${paramsUrl}`
  }
  uni.navigateTo({ url })
}

const toPay = (item) => {
  const { orderSource, bargainOrderInfoVO, publishOrderInfoVO } = item
  const orderCode = item[idefOrderInfoVO(item.orderSource)].orderCode
  const url = orderSource === '001' ? '/pages/order/confirmOrder/index' : '/pages/information/goodsDetail/orderConfirm'
  uni.navigateTo({ url: `${url}?orderCode=${orderCode}` })
}
/** 测试数据 */
const mockData = [
  {
    "orderSource": "001",
    "bargainOrderInfoVO": {
      "buyerUserId": 33333,
      "buyerNickName": "王大爷1😆",
      "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "sellerUserId": null,
      "sellerNickName": "王大爷😆",
      "sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "orderCode": "2412171544284981",
      "productId": "66666",
      "productName": "议价订单测试11111",
      "payExpireTime": "2024-12-17T07:59:29.000+00:00",
      "totalPrice": 490.33,
      "referencePrice": 500.00,
      "orderStatus": 1,
      "orderStatusDesc": "待支付",
	  
	  "nowTimeStamp": 1735196817728,
	  "payExpireTimeStamp": 1735121957000,
      "crownNumbers": [
        "J012345609...J012345609",
        "J012345609",
        "J012345609",
        "J012345609"
      ],
      "isOverdueCollection": 0,
      "sentExpireTime": "2024-12-17T07:59:29.000+00:00",
      "receiveExpireTime": "2024-12-17T07:59:29.000+00:00"
    },
    "publishOrderInfoVO": {

    }
  },
  {
    "orderSource": "002",
    "bargainOrderInfoVO": {
      "buyerUserId": "",
      "buyerNickName": "",
      "buyerAvatar": "",
      "sellerUserId": null,
      "sellerNickName": "",
      "sellerAvatar": "",
      "orderCode": "",
      "productId": "",
      "productName": "",
      "payExpireTime": "",
      "totalPrice": "",
      "referencePrice": "",
      "orderStatus": "",
      "orderStatusDesc": "",
      "crownNumbers": [],
      "isOverdueCollection": "",
      "sentExpireTime": "",
      "receiveExpireTime": ""
    },
    "publishOrderInfoVO": {
		"nowTimeStamp": 1735196817728,
		"payExpireTimeStamp": 1735121957000,
		"buyerUserId": 33333,
		"buyerNickName": "wwe",
		"buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
		"sellerUserId": null,
		"sellerNickName": "sdfsdfs",
		"sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
		"orderCode": "2412171544284982",
		"productId": "66666",
		"productName": "议价订单测试11111",
		"payExpireTime": "2024-12-17T07:59:29.000+00:00",
		"totalPrice": 490.33,
		"referencePrice": 500.00,
		"orderStatus": 1,
		"orderStatusDesc": "待支付",
		"crownNumbers": [
		  "J012345609...J012345609",
		  "J012345609",
		  "J012345609",
		  "J012345609"
		],
		"isOverdueCollection": 0,
		"sentExpireTime": "2024-12-17T07:59:29.000+00:00",
		"receiveExpireTime": "2024-12-17T07:59:29.000+00:00",
      "productName": "2024年贺岁纪念钞zz",
      "itemImageUrl": "https://www.logosc.cn/uploads/resources/2023/03/17/1679044581_thumb.jpg",
      "descriptionDetails": "详细描述信息吧啦吧啦吧啦显示一行详细描述信息吧啦吧啦吧啦显示一行",
      "totalPrice": "23339.00",
    }
  },
  {
    "orderSource": "001",
    "bargainOrderInfoVO": {
      "buyerUserId": 33333,
      "buyerNickName": "王大爷2😆",
      "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "sellerUserId": null,
      "sellerNickName": "王大爷😆",
      "sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "orderCode": "2412171544284981",
      "productId": "66666",
      "productName": "测试11111",
      "payExpireTime": "2024-12-17T07:59:29.000+00:00",
      "totalPrice": 490.33,
      "referencePrice": 500.00,
      "orderStatus": 2,
      "orderStatusDesc": "待收货",
      "crownNumbers": [
        "J012345609...J012345609",
        "J012345609",
        "J012345609",
        "J012345609"
      ],
      "isOverdueCollection": 1,
      "sentExpireTime": "2024-12-17T07:59:29.000+00:00",
      "receiveExpireTime": "2024-12-17T07:59:29.000+00:00"
    },
    "publishOrderInfoVO": {

    }
  },
  {
    "orderSource": "001",
    "bargainOrderInfoVO": {
      "buyerUserId": 33333,
      "buyerNickName": "王大爷3😆",
      "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "sellerUserId": null,
      "sellerNickName": "王大爷😆",
      "sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "orderCode": "2412171544284981",
      "productId": "66666",
      "productName": "测试11111",
      "payExpireTime": "2024-12-17T07:59:29.000+00:00",
      "totalPrice": 490.33,
      "referencePrice": 500.00,
      "orderStatus": 3,
      "orderStatusDesc": "待签收",
      "crownNumbers": [
        "J012345609...J012345609",
        "J012345609",
        "J012345609",
        "J012345609"
      ],
      "isOverdueCollection": 0,
      "sentExpireTime": "2024-12-17T07:59:29.000+00:00",
      "receiveExpireTime": "2024-12-17T07:59:29.000+00:00"
    },
    "publishOrderInfoVO": {

    }
  },
  {
    "orderSource": "001",
    "bargainOrderInfoVO": {
      "buyerUserId": 33333,
      "buyerNickName": "王大爷4😆",
      "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "sellerUserId": null,
      "sellerNickName": "王大爷😆",
      "sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "orderCode": "2412171544284981",
      "productId": "66666",
      "productName": "测试11111",
      "payExpireTime": "2024-12-17T07:59:29.000+00:00",
      "totalPrice": 490.33,
      "referencePrice": 500.00,
      "orderStatus": 4,
      "orderStatusDesc": "交易成功",
      "crownNumbers": [
        "J012345609...J012345609",
        "J012345609",
        "J012345609",
        "J012345609"
      ],
      "isOverdueCollection": 0,
      "sentExpireTime": "2024-12-17T07:59:29.000+00:00",
      "receiveExpireTime": "2024-12-17T07:59:29.000+00:00"
    },
    "publishOrderInfoVO": {

    }
  },
  {
    "orderSource": "001",
    "bargainOrderInfoVO": {
      "buyerUserId": 33333,
      "buyerNickName": "王大爷9😆",
      "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "sellerUserId": null,
      "sellerNickName": "王大爷😆",
      "sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "orderCode": "2412171544284981",
      "productId": "66666",
      "productName": "测试11111",
      "payExpireTime": "2024-12-17T07:59:29.000+00:00",
      "totalPrice": 490.33,
      "referencePrice": 500.00,
      "orderStatus": 9,
      "orderStatusDesc": "异常",
      "crownNumbers": [
        "J012345609...J012345609",
        "J012345609",
        "J012345609",
        "J012345609"
      ],
      "isOverdueCollection": 0,
      "sentExpireTime": "2024-12-17T07:59:29.000+00:00",
      "receiveExpireTime": "2024-12-17T07:59:29.000+00:00"
    },
    "publishOrderInfoVO": {

    }
  },
  {
    "orderSource": "001",
    "bargainOrderInfoVO": {
      "buyerUserId": 33333,
      "buyerNickName": "王大爷99😆",
      "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "sellerUserId": null,
      "sellerNickName": "王大爷😆",
      "sellerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
      "orderCode": "2412171544284981",
      "productId": "66666",
      "productName": "测试11111",
      "payExpireTime": "2024-12-17T07:59:29.000+00:00",
      "totalPrice": 490.33,
      "referencePrice": 500.00,
      "orderStatus": 99,
      "orderStatusDesc": "售后",
      "crownNumbers": [
        "J012345609...J012345609",
        "J012345609",
        "J012345609",
        "J012345609"
      ],
      "isOverdueCollection": 0,
      "sentExpireTime": "2024-12-17T07:59:29.000+00:00",
      "receiveExpireTime": "2024-12-17T07:59:29.000+00:00"
    },
    "publishOrderInfoVO": {

    }
  }
]
const dataList = ref([])

onLoad((e) => { })

const queryList = (pageNo, pageSize) => {
  const params = {
    pageNum: pageNo,
    pageSize: pageSize,
    orderStatus: currentTabStatus.value || ''
    // beginTime: "",
    // endTime: ""
  }

  getOrderBuyerList(params).then(res => {
	const { rows = [], otherData } = res.data
    paging.value.complete(rows)
	tabMenuList.value = [{ name: '全部订单', count: '', code: '' },...otherData.jsonArray]
    // paging.value.complete(mockData)
  }).catch(res => {
    // paging.value.complete(false)
	paging.value.complete([])
  })
}
const tabClick = (i, item) => {
  if (current.value != i) {
    current.value = i
  }
  currentTabStatus.value = item.code
  paging.value.reload()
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

//确认收货
const receiveOrderItemsHandle = async(orderCode) => {
	const res = await receiveOrderItems({ orderCode })
	if(res.code === 200) {
		uni.showToast({
			title: '操作成功',
			duration: 2000,
		    icon:"none"
		})
		paging.value.reload()
	}
}

const dateFun = (item) => {
  const InfoVO = item.orderSource === '001' ? item.bargainOrderInfoVO : item.publishOrderInfoVO
  const { nowTimeStamp = 0, payExpireTimeStamp = 0} = InfoVO
  if(!payExpireTimeStamp) return null
  const diffStamp = nowTimeStamp - payExpireTimeStamp
  if( diffStamp < 0) return null
  const myDate = new Date(diffStamp)
  //myDate.getTime() //获取时间戳
  const h = myDate.getHours()
  const m = myDate.getMinutes() 
  const s = myDate.getSeconds()
  
  return { h,m,s}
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

      //待支付
      &.status-1 .icon {
        background: url('/static/images/order/waitPaying.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //平台介入中、售后中
      // &.status-1 .icon,
      &.status-99 .icon {
        background: url('/static/images/order/afterSale.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //退款
      // &.status-2 .icon {
      //   background: url(/static/images/order/refund.png) no-repeat center center;
      //   background-size: 32rpx 32rpx;
      // }

      // 交易成功、交易关闭
      &.status-4 .icon,
      &.status-9 .icon {
        display: none;
      }

      &.status-4,
      &.status-9 {
        background: none;
        color: #ffc400;
        padding: 20rpx 0 40rpx 20rpx;
      }

      //异常
      &.status-5 .icon {
        background: url('/static/images/order/abnormal.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //待收货 待签收
      &.status-2 .icon,
      &.status-3 .icon {
        background: url('/static/images/order/car.png') no-repeat center center;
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

    .uni-countdown {
      display: inline-block;

      ::v-deep {
        .uni-countdown__number,
        .uni-countdown__splitor {
          color: #bf7d2b !important;
          font-size: 28rpx !important;
        }
      }
    }

    .time {
      color: #bf7d2b;
      font-size: 28rpx;
      padding-left: 30rpx;
      background: url('/static/images/order/clock.png') no-repeat left center;
      background-size: 26rpx 26rpx;
    }
  }
}

.orderBox-9,
.orderBox-5,
.orderBox-6 .orderBox-7 {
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

.publish-pro-info {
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

    .price {
      color: #2C2E3A;
      font-weight: 600;

      .unit {
        font-size: 24rpx;
      }

      .value {
        font-size: 32rpx;
      }
    }
  }
}

//退款
// .orderBox-2 .selected-info {

//   .t2,
//   .t3 {
//     color: #ababab !important;
//   }
// }</style>
