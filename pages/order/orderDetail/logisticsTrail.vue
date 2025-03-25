<!-- 物流 -->
<template>
  <view class="logistics-page">
	  <!-- <custom-nav-bar>查看物流</custom-nav-bar> -->
   <view class="nav-row" @click.stop.prevent="navBack">
      <view class="nav-back">
        <uni-icons custom-prefix="custom-icon" color="#333" type="back" size="24"></uni-icons>
      </view>
	  <view style="padding-top: 10rpx;">查看物流</view>
    </view>
	<view class="map-wrap">
	  <web-view :webview-styles="webviewStyles" style="height: 440rpx; width: 100%;" :fullscreen="false"
	    :src="mapTrailUrl"></web-view>
	</view>
    <view class="view-body">
      <view class="logistics-info">
        <view class="left-cell">
          <!-- <image class="img" src="/static/images/profile.png"></image> -->
          {{ _tranMap[tranCom] }} {{ logisticsNumber }}
        </view>
        <view class="right-cell" @click="copyClipboar(logisticsNumber)">复制</view>
      </view>

      <view class="list-wrap">
        <view class="item-row" v-for="(item, i) in logisticsList" :key="`logistics-${i}`">
          <view class="date"><text class="status">{{ item.status }}</text>{{ item.time }}</view>
          <view class="l-context">
            <text v-for="(_con, _i) in item.contextList" @click="makePhoneCall(_con)"
              :class="_con.type === 2 && 'phone'">{{ _con.value }}</text>
          </view>
        </view>
      </view>

      <view class="recipient-info">
        <text class="icon">收</text>
        <view class="addresse-info">
          <view class="address">{{ recevierInfo.address }}</view>
          <view class="nick-name">{{ recevierInfo.nickName }} {{ recevierInfo.phone }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from "vue"
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { queryMapView } from '@/api/order/order.js'

const orderCode = ref('')
const isFixed = ref(false)
const isShow = ref(false)
const tranCom = ref('')
const mapTrailUrl = ref('')
// https://api.kuaidi100.com/tools/map/d6221a0cb34638c5cd6325e3e6c07b09_121.473667,31.230525_5
const logisticsList = ref([])
const logisticsNumber = ref('')
const webviewStyles = ref({
  top: 90,
  height: 240,
  // hardwareAccelerated: true,
  // useDefaultIndicator: true,
  // supportMultipleWindows: true,
  // setSupportMultipleWindows: true
  // border: 'none'
})

const _tranMap = ref({
  'shunfeng': '顺丰速运',
  'zhongtong': '中通快递',
  'yuantong': '圆通国际',
  'huitongkuaidi': '百世快递',
  'shentong': '申通快递',
  'yunda': '韵达快递',
  'ems': 'EMS',
  'jd': '京东物流',
  'zhaijisong': '宅急送',
  'debangkuaidi': '德邦快递',
  'shansong': '闪送',
  'kfw': '快服务'
})

const recevierInfo = ref({
  address: '',
  nickName: '',
  phone: ''
})

const _params = ref({
  trackingNumbers: '',
  trackingCompany: '',
  orderCode: ''
})

const navBack = () => {
  uni.navigateBack({ delta: 1 })
}
const makePhoneCall = async (_con) => {
  const { type, value } = _con
  if (type === 1) return
  uni.makePhoneCall({
    phoneNumber: value, // 电话号码
    success: function () { },
    fail: function () { }
  })
}

/** 提取手机电话 */
function extractPhoneNumber(text) {
  // 定义一个更灵活的正则表达式来匹配多种格式的手机号码
  const regex = /\+?\d{1,4}?[-.\s]?\(?(?:\+?86)?\)?[-.\s]?\d{1,3}[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g;
  const matches = text.match(regex);
  return matches ? matches : [];
}
/** 字符手机拼接成数组  */
const joinPhoneContext = (text) => {
  //let text = "请联系我：+86 13800138000，或者使用备用号码：0086-156-0025-6000。";
  const phoneNumbers = extractPhoneNumber(text);
  //console.log(phoneNumbers); // 输出: ["+86 13800138000", "0086-156-0025-6000"]
  let arr = []
  for (let i = 0; i < phoneNumbers.length; i++) {
    const item = phoneNumbers[i]
    const telIndex = text.indexOf(item)
    const phoneLen = item.length
    const lastEndIndex = telIndex + phoneLen
    const _S = text.substring(0, telIndex)
    const _E = text.substring(telIndex, lastEndIndex)
    arr.push(...[{ type: 1, value: _S }, { type: 2, value: _E }])
    const newText = text.substring(lastEndIndex)
    text = newText
    if (i === phoneNumbers.length - 1) {
      arr.push({ type: 1, value: newText })
    }
  }
  return arr
}

/**
 * trackingType: 1- 订单快递查询 2-审批拒绝快递查询 3-退货快递查询
 * trackingNumbers: 1-trackingNumber 2-rejectTrackingNumbers 3- refundTrackingNumbers
 * trackingCompany: 1-trackingCompany 2-rejectTrackingCompany 3- refundTrackingCompany
*/
const queryMapViewHandle = async () => {
  // const params = {
  //   orderCode: '2502211553567716',
  //   trackingNumbers: 'SF3150748231988',
  //   trackingCompany: "shunfeng", 
  //   trackingType: 1,
  // }
  // const res = await queryMapView(params)
  uni.showLoading({ title: '' })
  const res = await queryMapView(_params.value).catch(() => { uni.hideLoading() })
  uni.hideLoading()
  if (res.code !== 200) return
  const _data = res.data.queryTrackMapResp
  isShow.value = !!(_data.data)
  if (!_data.data) {
    return uni.showToast({
      title: _data.message,
      duration: 2000,
      icon: "none"
    })
  }
  const { address, nickName, phone } = res.data
  recevierInfo.value = { address, nickName, phone }
  const { trailUrl, data, nu, com } = _data
  mapTrailUrl.value = trailUrl
  tranCom.value = com
  // mapTrailUrl.value = 'https://api.kuaidi100.com/tools/map/727f5bd0e9772561ce4ab7b371360f80_121.473667,31.230525_7'
  logisticsList.value = data.map(item => {
    const context = item.context
    const contextList = joinPhoneContext(item.context)
    return Object.assign({ ...item, contextList })
  })
  logisticsNumber.value = nu
}
// 复制
const copyClipboar = async (value) => {
  uni.setClipboardData({
    data: value,
    success: function () { }
  })
}

onLoad((e) => {
  _params.value = e
  queryMapViewHandle()
})
</script>

<style scoped lang="scss">
.logistics-page {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;

  .view-body {
    flex: 1;
    padding: 90rpx 0 90rpx;
    overflow-y: scroll;
    -webkit-overflow-scrolling: touch;
    background: #fff;
  }

  .map-wrap {
    height: 440rpx;
	margin: -4rpx;
    overflow: hidden;
	background: #fff;
  }

  .nav-row {
    // position: fixed;
    // left: 0;
    // top: 0;
	height: 80rpx;
	padding-top: 90rpx;
    width: 100%;
	font-weight: 500;
	font-size: 34rpx;
	color: #2C2E3A;
    z-index: 999999999999999 !important;
	background: #fff;
	box-sizing: content-box;
    // display: flex;
    // justify-content: space-between;
    // align-items: center;
	text-align: center;

    .nav-back {
      // background: rgba(0, 0, 0, 0.5);
      width: 60rpx;
      height: 60rpx;
      border-radius: 50%;
      display: inline-block;
      z-index: 100;
      text-align: center;
      line-height: 60rpx;
	  position: absolute;
	  left: 30rpx;

      &.spe {
        background: none;
      }
    }
  }

  .logistics-content {
    padding: 40rpx 28rpx;
  }

  .recipient-info {
    display: flex;
    justify-content: space-between;
    padding: 0 24rpx 60rpx;

    .icon {
      width: 41rpx;
      height: 48rpx;
      display: inline-block;
      color: #fff;
      text-align: center;
	  font-weight: bold;
      line-height: 40rpx;
      background: url('/static/images/order/step_bg.png') no-repeat;
      background-size: 100% 100%;
      margin-right: 12rpx;
      font-size: 22rpx;
    }

    .addresse-info {
      flex: 1;

      .address {
        font-weight: 600;
        font-size: 30rpx;
        color: #2C2E3A;
        line-height: 40rpx;
        margin-bottom: 12rpx;
      }
    }

    .nick-name {
      font-weight: 400;
      font-size: 26rpx;
      color: #656565;
    }
  }

  .logistics-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #2C2E3A;
    font-size: 28rpx;
    height: 56rpx;
    margin-bottom: 30rpx;
    padding: 0 24rpx 24rpx;

    .left-cell {
      .img {
        width: 56rpx;
        height: 56rpx;
        background: #D8D8D8;
        border-radius: 50%;
        margin-right: 10rpx;
        display: inline-block;
        vertical-align: middle;
        margin-top: -6rpx;
      }
    }

    .right-cell {
      .line {
        color: #C2C2C2;
        margin: 0 10rpx;
      }
    }
  }

  .list-wrap {
    padding: 10rpx 24rpx 10rpx 42rpx;
  }

  .item-row {
    padding-bottom: 42rpx;
    padding-left: 28rpx;
    // border-left: 1rpx dotted #ccc;
    position: relative;

    &:before {
      position: absolute;
      content: '';
      left: -8rpx;
      top: 0;
      width: 12rpx;
      height: 12rpx;
      background: #FFFFFF;
      border: 2rpx solid #ABABAB;
      display: inline-block;
      border-radius: 50%;
	  z-index: 10;
    }
	&:after {
	  position: absolute;
	  content: '';
	  left: -1rpx;
	  top: 0;
	  width: 2rpx;
	  height: 100%;
	  border-left: 2rpx dashed #ccc;
	  display: inline-block;
	}

    &:first-child {
      &:before {
        background: #FFC400;
        border-color: #FFC400;
      }

      .status {
        color: #FFC400 !important;
      }
    }

    .sticky-box {
      position: -webkit-sticky;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .date {
      font-weight: 400;
      font-size: 26rpx;
      color: #ABABAB;
      margin-bottom: 12rpx;
      line-height: 1;
      // position: -webkit-sticky;
      // position: sticky;
      // top: 0;
      // z-index: 10;

      .status {
        font-weight: 600;
        font-size: 30rpx;
        color: #2C2E3A;
        margin-right: 12rpx;
        margin-top: -6rpx;
        display: inline-block;
      }
    }

    .l-context {
      font-size: 27rpx;
      color: #666;
      line-height: 42rpx;

      .phone {
        color: #00B0F9
      }
    }
  }
}
</style>
