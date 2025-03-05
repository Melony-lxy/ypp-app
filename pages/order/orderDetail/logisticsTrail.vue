<!-- 物流 -->
<template>
  <view class="logistics-page">
	<view class="nav-row">
		<view class="nav-back" :class="isFixed && 'spe'" @click="navBack">
			<uni-icons custom-prefix="custom-icon" :color="isFixed ? '#333' : '#fff'" type="back" size="24"></uni-icons>
		</view>
	</view>
	
     <view class="map-wrap">
		<web-view style="height: 490rpx; width: 102vw;"  :fullscreen="false" :src="mapTrailUrl" />
	 </view>
	 
	 <view class="logistics-content">
		<view class="logistics-info">
		  <view class="left-cell"><image class="img" src="/static/images/profile.png"></image>中通快递 {{ logisticsNumber }}</view>
		  <view class="right-cell">复制<text class="line">｜</text>联系物流</view>
		</view>
		
		<view class="list-wrap">
			<view class="item-row" v-for="(item, i) in logisticsList" :key="`logistics-${i}`">
				<view class="date"><text class="status">{{ item.status }}</text>{{ item.time }}</view>
				<view class="l-context">
				  <text v-for="(_con, _i) in item.contextList" :class="_i === 1 && 'phone'">{{ _con  }}</text>
				</view>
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
const mapTrailUrl = ref('')
// https://api.kuaidi100.com/tools/map/d6221a0cb34638c5cd6325e3e6c07b09_121.473667,31.230525_5
 const logisticsList = ref([])
 const logisticsNumber = ref('')
 
 const _params = ref({
	trackingNumbers: '',
	trackingCompany: '',
	orderCode: '' 
 })

const navBack = () => {
  uni.navigateBack({ delta: 1 })
}

/**
 * trackingType: 1- 订单快递查询 2-审批拒绝快递查询 3-退货快递查询
 * trackingNumbers: 1-trackingNumber 2-rejectTrackingNumbers 3- refundTrackingNumbers
 * trackingCompany: 1-trackingCompany 2-rejectTrackingCompany 3- refundTrackingCompany
*/
const queryMapViewHandle = async() => {
	// const params = {
	//   orderCode: '2502211553567716',
	//   trackingNumbers: 'SF3150748231988',
	//   trackingCompany: "shunfeng", 
	//   trackingType: 1,
	// }
	// const res = await queryMapView(params)
	const res = await queryMapView(_params.value)
	if(res.code !== 200) return
	const _data = res.data
	const { trailUrl, data, nu} = _data
	mapTrailUrl.value = trailUrl
	// mapTrailUrl.value = 'https://api.kuaidi100.com/tools/map/727f5bd0e9772561ce4ab7b371360f80_121.473667,31.230525_7'
	logisticsList.value = data.map(item => {
		const context = item.context
		const index = context.indexOf('电话：')
		const indexFrom = index + 3
		const start = context.substring(0, indexFrom)
		const phone = context.substring(indexFrom, indexFrom + 11)
		const end = context.substring(indexFrom + 11)
		let contextList = []
		contextList = (index !== -1) ? [start, phone, end] : [context]
		return Object.assign({...item, contextList })
	})
	logisticsNumber.value = nu
}

onLoad((e) => {
	_params.value = e
	queryMapViewHandle()
})
</script>

<style scoped lang="scss">
.logistics-page {
  overflow-x: hidden;
  background: #fff;
  min-height: 100vh;
  overflow: auto;
  .map-wrap {
	// position: relative;
	margin: -4rpx;
	background: #999;
	height: 485rpx;
	z-index: 10;
	overflow: hidden;
  }
  .nav-row {
	position: fixed;
	left: 0;
	top: 108rpx;
	width: 100%;
	z-index: 100;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0 28rpx;
	
	.nav-back {
	  background: rgba(0, 0, 0, 0.5);
	  width: 60rpx;
	  height: 60rpx;
	  border-radius: 50%;
	  display: inline-block;
	  z-index: 100;
	  text-align: center;
	  line-height: 60rpx;
		
		&.spe {
		  background: none;
		}
	}
  }
  .logistics-content {
	 padding: 40rpx 28rpx;
  }
  .logistics-info {
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	  color: #2C2E3A;
	  font-size: 28rpx;
	  height: 56rpx;
	  margin-bottom: 30rpx;
	  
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
	 padding-left: 10rpx;
  }
  .item-row {
    padding-bottom: 36rpx;
    padding-left: 28rpx;
    border-left: 1rpx dashed #ccc;
    position: relative;
  
    &:before {
      position: absolute;
      content: '';
      left: -7rpx;
      top: 1rpx;
      width: 12rpx;
      height: 12rpx;
      background: #FFFFFF;
      border: 2rpx solid #ABABAB;
      display: inline-block;
      border-radius: 50%;
    }
  
    &:first-child {
      &:before {
        background: #FFC400;
        border-color: #FFC400;
      }
	  
	  .status { color: #FFC400 !important;}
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
	  position: -webkit-sticky;
	  position: sticky;
	  top: 0; 
	  z-index: 10; 
	  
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
      font-weight: 400;
      font-size: 27rpx;
      color: #666;
	  line-height: 42rpx;
	  
	  .phone { color: #00B0F9}
    }
  }
}
</style>
