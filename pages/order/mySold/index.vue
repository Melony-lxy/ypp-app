<!-- 我卖出的 -->
<template>
  <view class="container">
    <custom-nav-bar>我卖出的</custom-nav-bar>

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
        <view class="card-section" v-for="(item, i) in dataList" :key="`s{i}`"
           :class="`orderBox-${item[idefOrderInfoVO(item.orderSource)].orderStatus}`">
         <view class="order-status">
           <view class="order-mark" :class="`status-${item[idefOrderInfoVO(item.orderSource)].orderStatus}`">
             <text class="icon"></text>{{ item[idefOrderInfoVO(item.orderSource)].orderStatusDesc }}
           </view>
            <!-- 只售后有 -->
            <text v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99" class="after-sales-info">
              {{ getAfterSalesInfo(item.afterSalesStatus) }}

              <!-- 买家提供了新的举证 显示 -->
              <text v-if="item.afterSalesStatus === 7" class="link-btn">去查看</text>
            </text>
          </view>
          <view class="avatar-info">
            <image class="avatar" :src="item[idefOrderInfoVO(item.orderSource)].buyerAvatar" mode="aspectFill"></image>
            <view class="user-name">{{ item[idefOrderInfoVO(item.orderSource)].buyerNickName }}</view>
            <view class="contact-seller">联系卖家</view>
          </view>
          <view @click="goDetailPage(item.orderSource, item[idefOrderInfoVO(item.orderSource)])">
			  
			<view v-if="item.orderSource === '001'">
				<view class="pro-info">商品名称：{{ item[idefOrderInfoVO(item.orderSource)].productName }}</view>
				<view class="selected-info">
				  <view class="selected-title">成交冠号(共{{ item[idefOrderInfoVO(item.orderSource)].crownNumbers.length }}张)</view>
				  <view class="selected-main">
					{{ getCrownNumbers(item[idefOrderInfoVO(item.orderSource)].crownNumbers) }}
				  </view>
	 
					<view class="total-price">
					  <text class="t0">参考总价:¥{{ item[idefOrderInfoVO(item.orderSource)].referencePrice }}</text>
					  <text class="t1">成交总价:</text>
					  <text class="t2">¥{{ item[idefOrderInfoVO(item.orderSource)].totalPrice }}</text>
					</view>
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
          </view>
      <!-- <navigator :url="`/pages/order/deliverGoods/index?orderCode=${item[idefOrderInfoVO(item.orderSource)].orderCode}`"><button class="btn btn-confirm">去发货11</button>
                </navigator> -->
          <!-- 待发货 -->
          <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 2">
            <view class="time-row">
			  <!-- sentExpireTimeStamp -->
              <view class="time">
				  发货剩余时间:
				  <uni-countdown
				    v-if="item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp"
					:show-day="false" 
					:hour="dateFun(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).h" 
					:minute="dateFun(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).m" 
					:second="dateFun(item[idefOrderInfoVO(item.orderSource)].nowTimeStamp, item[idefOrderInfoVO(item.orderSource)].sentExpireTimeStamp).s" />
			  </view>
              <view>
                 <navigator :url="`/pages/order/deliverGoods/index?orderCode=${item[idefOrderInfoVO(item.orderSource)].orderCode}`">
					 <button class="btn btn-confirm">去发货</button>
                </navigator>
              </view>
            </view>
          </block>
		  <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 3">
			<view class="action-row">
				<button class="btn btn-confirm" @click="remindHandle(item[idefOrderInfoVO(item.orderSource)].orderCode)">提醒收货</button>
			</view>
		  </block>
          <!-- 售后中 暂时不做-->
          <block v-if="item[idefOrderInfoVO(item.orderSource)].orderStatus === 99">
            <view class="action-row">
              <!-- 待处理 -->
              <block v-if="item.afterSalesStatus === 0">
                <button class="btn btn-confirm">处理售后</button>
              </block>

              <!-- 待收货-->
              <block v-else-if="item.afterSalesStatus === 8">
                <button class="btn" @click="openPlatformInterventionPop">平台介入</button>
                <button class="btn" @click="openRefusePop">拒收</button>
                <button class="btn btn-confirm">确认收货同意退款</button>
              </block>

              <!-- 买家提供了新的举证、举证中-->
              <block v-else-if="item.afterSalesStatus === 7 || item.afterSalesStatus === 2">
                <button class="btn" @click="openPlatformInterventionPop">平台介入</button>
                <button class="btn" @click="goAdduceEvidence">去举证</button>
                <button class="btn btn-confirm" @click="openPop(afterSalesConfirmPop)">同意售后</button>
              </block>

              <!-- 举证中、拦截中-->
              <block v-else>
                <button class="btn" @click="openPlatformInterventionPop">平台介入</button>
                <button class="btn" @click="goAdduceEvidence">去举证</button>
                <button class="btn btn-confirm">确认收货同意退款</button>
              </block>
            </view>
          </block>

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

    <!-- 售后确认pop -->
    <custom-confirm ref="afterSalesConfirmPop" title="售后确认" @sumitEvent="confirmCallBackHandle">
      请确保您的货品已收到或与对方协商一致，您确定要同意本次售后操作吗？
    </custom-confirm>


  </view>
</template>
<script setup>
import { ref, nextTick } from "vue";
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { getOrderSellerList, getOrderBuyerList, urgReceiptOrderItems } from '@/api/order/order.js'
import SelectAfterSalesTypePop from '../components/SelectAfterSalesTypePop/Index.vue'
import PlatformIntervention from '../components/PlatformIntervention.vue'
import Refuse from '../components/Refuse.vue'
import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
import customNomore from '@/components/custom-nomore/custom-nomore.vue'

const tabMenuList = ref([])
const paging = ref(null)
const current = ref(0)
const afterSalesConfirmPop = ref(null)
const cancelApplyPop = ref(null)
const toast = ref(null)
const isShowPop = ref(false)
const currentTabStatus = ref('')
const dataList = ref([])
//卖家  @Schema(description = "订单状态【1-已提交】、【2-待发货】 、【3-已发货】、【4-交易成功】、【9-异常】、【99-售后】")
const MAP_STATUS = ref({
  //99: "售后中", //99 暂时不做
  4: "交易成功", //4
  //4: "交易关闭", //??
  9: "异常", //9
  //8: "平台介入中", //暂不做
  1: "已提交", //1
  2: "待发货", //2
  3: "已发货" //3
})

//售后中 对应的状态
const MAP_AFTER_SALES = {
  0: "待处理",
  1: "卖家已拒绝您的申请",
  2: "举证中",
  3: "卖家提供了新的举证",
  4: "商家已同意您的售后申请",
  5: "商家已拒收了您发的商品",
  6: "拦截中",
  //我买到的
  7: "买家提供了新的举证",
  8: "待收货",
}
const mockData = [
      {
              "orderSource": "002",
              "bargainOrderInfoVO": {
                "trackingNumber": ""
              },
              "publishOrderInfoVO": {
                "buyerUserId": 103,
                "buyerNickName": "王大爷\uD83D\uDE06",
                "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
                "orderCode": "2412291637212202",
                "productId": "6568a298d5714fb1ad5fdc57456371f5",
                "productName": "2024年贺岁纪念钞test",
                "totalPrice": 3190.0,
                "referencePrice": 62.0,
                "orderStatus": 1,
                "orderStatusDesc": "已提交",
                "isOverdueCollection": 0,
                "trackingNumber": "",
                "sentExpireTimeStamp": 0,
                "receiveExpireTimeStamp": 0,
                "nowTimeStamp": 1735541232241,
                "payExpireTime": "2024-12-29 16:52:21",
                "payExpireTimeStamp": 1735462341000,
                "isCreateHuiFuOrder": 0,
                "itemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/db39d7f7-b997-4c73-b40d-1624cc4c1f66.png",
                "descriptionDetails": "水电费水电费",
                "pictureDetails": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/2b77a08f-c1d7-4242-b323-e187d7f7f3ec.jpg"
              }
            },
            {
              "orderSource": "002",
              "bargainOrderInfoVO": {
                "trackingNumber": ""
              },
              "publishOrderInfoVO": {
                "buyerUserId": 103,
                "buyerNickName": "王大爷\uD83D\uDE06",
                "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
                "orderCode": "2412291637212202",
                "productId": "6568a298d5714fb1ad5fdc57456371f5",
                "productName": "2024年贺岁纪念钞test",
                "totalPrice": 3190.0,
                "referencePrice": 62.0,
                "orderStatus": 2,
                "orderStatusDesc": "待发货",
                "isOverdueCollection": 0,
                "trackingNumber": "",
                "sentExpireTimeStamp": 0,
                "receiveExpireTimeStamp": 0,
                "nowTimeStamp": 1735541232241,
                "payExpireTime": "2024-12-29 16:52:21",
                "payExpireTimeStamp": 1735462341000,
                "isCreateHuiFuOrder": 0,
                "itemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/db39d7f7-b997-4c73-b40d-1624cc4c1f66.png",
                "descriptionDetails": "水电费水电费",
                "pictureDetails": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/2b77a08f-c1d7-4242-b323-e187d7f7f3ec.jpg"
              }
            },
            {
              "orderSource": "002",
              "bargainOrderInfoVO": {
                "trackingNumber": ""
              },
              "publishOrderInfoVO": {
                "buyerUserId": 103,
                "buyerNickName": "王大爷\uD83D\uDE06",
                "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
                "orderCode": "2412291637212202",
                "productId": "6568a298d5714fb1ad5fdc57456371f5",
                "productName": "2024年贺岁纪念钞test",
                "totalPrice": 3190.0,
                "referencePrice": 62.0,
                "orderStatus": 3,
                "orderStatusDesc": "已发货",
                "isOverdueCollection": 0,
                "trackingNumber": "",
                "sentExpireTimeStamp": 0,
                "receiveExpireTimeStamp": 0,
                "nowTimeStamp": 1735541232241,
                "payExpireTime": "2024-12-29 16:52:21",
                "payExpireTimeStamp": 1735462341000,
                "isCreateHuiFuOrder": 0,
                "itemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/db39d7f7-b997-4c73-b40d-1624cc4c1f66.png",
                "descriptionDetails": "水电费水电费",
                "pictureDetails": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/2b77a08f-c1d7-4242-b323-e187d7f7f3ec.jpg"
              }
            },
            {
              "orderSource": "002",
              "bargainOrderInfoVO": {
                "trackingNumber": ""
              },
              "publishOrderInfoVO": {
                "buyerUserId": 103,
                "buyerNickName": "王大爷\uD83D\uDE06",
                "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
                "orderCode": "2412291637212202",
                "productId": "6568a298d5714fb1ad5fdc57456371f5",
                "productName": "2024年贺岁纪念钞test",
                "totalPrice": 3190.0,
                "referencePrice": 62.0,
                "orderStatus": 4,
                "orderStatusDesc": "交易成功",
                "isOverdueCollection": 0,
                "trackingNumber": "",
                "sentExpireTimeStamp": 0,
                "receiveExpireTimeStamp": 0,
                "nowTimeStamp": 1735541232241,
                "payExpireTime": "2024-12-29 16:52:21",
                "payExpireTimeStamp": 1735462341000,
                "isCreateHuiFuOrder": 0,
                "itemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/db39d7f7-b997-4c73-b40d-1624cc4c1f66.png",
                "descriptionDetails": "水电费水电费",
                "pictureDetails": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/2b77a08f-c1d7-4242-b323-e187d7f7f3ec.jpg"
              }
            },
            {
              "orderSource": "002",
              "bargainOrderInfoVO": {
                "trackingNumber": ""
              },
              "publishOrderInfoVO": {
                "buyerUserId": 103,
                "buyerNickName": "王大爷\uD83D\uDE06",
                "buyerAvatar": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/11/15/4c1f2dea-9645-4685-9259-e05664487997.png",
                "orderCode": "2412291637212202",
                "productId": "6568a298d5714fb1ad5fdc57456371f5",
                "productName": "2024年贺岁纪念钞test",
                "totalPrice": 3190.0,
                "referencePrice": 62.0,
                "orderStatus": 5,
                "orderStatusDesc": "异常",
                "isOverdueCollection": 0,
                "trackingNumber": "",
                "sentExpireTimeStamp": 0,
                "receiveExpireTimeStamp": 0,
                "nowTimeStamp": 1735541232241,
                "payExpireTime": "2024-12-29 16:52:21",
                "payExpireTimeStamp": 1735462341000,
                "isCreateHuiFuOrder": 0,
                "itemImageUrl": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/db39d7f7-b997-4c73-b40d-1624cc4c1f66.png",
                "descriptionDetails": "水电费水电费",
                "pictureDetails": "https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/yph/2024/12/29/2b77a08f-c1d7-4242-b323-e187d7f7f3ec.jpg"
              }
            }
    ]
//跳转到订单详情
const goDetailPage = (orderSource, infoVO) => {
  const { orderStatus, afterSalesStatus = '', orderCode } = infoVO
  const paramsUrl = `orderStatus=${orderStatus}&orderSource=${orderSource}&orderCode=${orderCode}&pageType=2`
  let url = `/pages/order/orderDetail/index?${paramsUrl}`
  //售后中
  if (orderStatus === 99) {
	// pageType: 1 我买到的  2:我卖出的
    url = `/pages/order/orderDetail/afterSalesDetail_seller?${paramsUrl}&afterSalesType=${afterSalesStatus}`
  }
  //异常订单
  if ([5,6,7,9].includes(orderStatus)) url = `/pages/order/abnormalOrder/index?${paramsUrl}`
  //平台介入中
  if (orderStatus === 8) {
    url = `/pages/order/orderDetail/platformIntervention?${paramsUrl}`
  }
  uni.navigateTo({ url })
}

const idefOrderInfoVO = (orderSource) => {
  const map = {
	  '001': 'bargainOrderInfoVO',
	  '002': 'packageOrderInfoVO',
	  '003': 'commonOrderInfoVO'
  }
  return map[orderSource]
}
const getCrownNumbers = (arr) => {
  return arr.join('、') || ''
}

const dateFun = (nowTimeStamp = 0, payExpireTimeStamp = 0) => {
  //const InfoVO = item.orderSource === '001' ? item.bargainOrderInfoVO : item.publishOrderInfoVO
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

const queryList = (pageNo, pageSize) => {
  const params = {
    pageNum: pageNo,
    pageSize: pageSize,
    orderStatus: '',
    // beginTime: "",
    // endTime: ""
  }

  getOrderSellerList(params).then(res => {
    const { rows, otherData } = res.data
    paging.value.complete(rows)
    tabMenuList.value = [{ name: '全部订单', count: '', code: '' }, ...otherData.jsonArray]
    // paging.value.complete(mockData)
  }).catch(res => {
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
//打开pop
const openPop = (v) => {
  v.open()
}

//延长收货请求
const confirmCallBackHandle = () => {
  afterSalesConfirmPop.value.close()
  toast.value.show({
    message: "确认成功",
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

//提醒收货
const remindHandle = async(orderCode) => {
	alert(orderCode)
  const res = await urgReceiptOrderItems({ orderCode })
  if(res.code === 200 ) {
	  uni.showToast({
	  	title: '催促成功',
	  	duration: 2000,
		icon:"none"
	  })
  }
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
  background: url('/static/images/order/arr-right.png') no-repeat right center;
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
      &.status-0 .icon {
        background: url('/static/images/order/waitPaying.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //售后中、平台介入中
      &.status-1 .icon,
      &.status-8 .icon {
        background: url('/static/images/order/afterSale.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //退款
      &.status-2 .icon {
        background: url('/static/images/order/refund.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      // 交易成功、交易关闭
      &.status-4 .icon {
        display: none;
      }

      &.status-4 {
        background: none;
        color: #ffc400;
        padding: 20rpx 0 40rpx 20rpx;
      }

      //异常
      &.status-9 .icon {
        background: url('/static/images/order/abnormal.png') no-repeat center center;
        background-size: 32rpx 32rpx;
      }

      //已提交
      &.status-1 .icon {
        background: url('/static/images/order/list-icon.png') no-repeat center center;
        background-size: 30rpx 32rpx;
      }

      //待收货、待签收、已发货、待发货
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

    .time {
      color: #bf7d2b;
      font-size: 28rpx;
      padding-left: 30rpx;
      background: url('/static/images/order/clock.png') no-repeat left center;
      background-size: 26rpx 26rpx;
    }
  }
}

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

    // filter: grayscale(100%);
  }
}

.orderBox-2 .selected-info {
  .t2,
  .t3 {
    color: #ababab !important;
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
</style>
