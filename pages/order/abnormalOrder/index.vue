<template>
  <view class="container">
    <!-- custom-nav-bar -->
    <custom-nav-bar>异常订单</custom-nav-bar>
    <view class="view-body" v-if="dataInfo">
      <view class="section-box bg">
        <view class="title">异常订单</view>
        <view class="desc">
          此订单显示异常，如有疑问，请致电客服，我们将为您提供帮助。感谢您的理解与支持！
        </view>
        <view class="phone-row" @click="makePhoneCall">
          <image src="/static/images/order/phone2.png"></image>客服电话：400-6080-660
        </view>
      </view>

      <view class="section-box">
        <block v-if="orderSource === '002' || orderSource === '003'">
          <view class="publish-pro-info">
            <view class="img-box">
              <image class="img" :src="dataInfo.itemImageUrl" mode="aspectFit"></image>
            </view>
            <view class="right-info">
              <view class="title">{{ dataInfo.productName }}</view>
              <view class="desc">{{ dataInfo.descriptionDetails }}</view>
            </view>
          </view>
		 <view v-if="dataInfo.crownNumbers && dataInfo.crownNumbers.length" v-for="(item, i) in dataInfo.crownNumbers" :key="`list-${i}`">
			<BankNotes :data="item" />
		 </view>
        </block>
        <block v-else>
          <view class="pro-info" style="margin-bottom: 12rpx;">商品名称：{{ dataInfo.productName }}</view>
          <view class="selected-info">
            <view class="selected-title">选择冠号(共{{ dataInfo.crownNumbers.length }}张)</view>
            <view class="selected-main">
              {{ getCrownNumbers(dataInfo.crownNumbers) }}
            </view>
          </view>
        </block>

        <view class="order-info-box">
          <view class="order-item">
            <label>参考总价:</label>
            <view class="value price">¥{{ dataInfo.referencePrice }}</view>
          </view>
          <view class="order-item">
            <label>成交总价:</label>
            <view class="value price">¥{{ dataInfo.totalPrice }}</view>
          </view>
          <view class="order-item">
            <label>订单编号:</label>
            <view class="value">{{ orderCode }} | <text class="color_deep" @click="copyClipboar(orderCode)">复制</text>
            </view>
          </view>
          <view class="order-item">
            <label>创建时间:</label>
            <view class="value">{{ dataInfo.createTime }}</view>
          </view>
		  <view class="order-item" v-if="dataInfo.payTime">
		    <label>付款时间:</label>
		    <view class="value">{{ dataInfo.payTime }}</view>
		  </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { getSellerOrderDetail, getBuyerOrderDetail } from '@/api/order/order.js'
import BankNotes from "../../information/goodsDetail/components/BankNotes.vue"
import SelectedCrownNumberList from '../components/SelectedCrownNumberList.vue'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { getPublishPackageItemDTOList } from '@/utils/common.js'
const dataInfo = ref(null)
const orderSource = ref('001')
const orderCode = ref('')

const makePhoneCall = async() => {
	 const phoneNumber = "400-6080-660"
	 try {
	      const status = await uni.getSetting();
	      if (status.authSetting['scope.phone']) {
	        // 用户已授权电话权限，直接拨打电话
	        uni.makePhoneCall({
	          phoneNumber, // 电话号码
	          success: function() {
	            console.log('拨打电话成功！');
	          },
	          fail: function() {
	            console.log('拨打电话失败！');
	          }
	        });
	      } else {
	        // 用户未授权电话权限，请求授权
	        uni.authorize({
	          scope: 'scope.phone', // 授权范围，这里是电话权限
	          success() {
	            // 用户同意授权，此时可以再次调用拨打电话功能
	            uni.makePhoneCall({
					phoneNumber
				});
	          },
	          fail() {
	            console.log('授权失败');
	          }
	        });
	      }
	    } catch (error) {
	      console.error(error);
	    }
}
const getOrderDetail = async (orderCode, pageType) => {
  uni.showLoading({ title: '' })
  const res = (pageType == 1) ? await getBuyerOrderDetail({ orderCode })
							  : await getSellerOrderDetail({ orderCode })
  uni.hideLoading()
 
  if (res.code !== 200) return
  const { bargainDetailOrderInfoVO, packageDetailOrderInfoVO, commonDetailOrderInfoVO } = res.data
  orderSource.value = res.data.orderSource
  const map = {
  	  '001': bargainDetailOrderInfoVO,
  	  '002': packageDetailOrderInfoVO,
  	  '003': commonDetailOrderInfoVO
  }
  dataInfo.value = map[res.data.orderSource]
}

const getCrownNumbers = (arr = []) => {
	let str = ''
	arr.forEach(item => {
		const { crownType, numDetails } = item
		str += `、${getPublishPackageItemDTOList(item.crownType, item.numDetails)}`
	})
	return str.substr(1)
}

// 复制
const copyClipboar = async (value) => {
  uni.setClipboardData({
    data: value,
    success: function () {
      console.log('success')
    }
  })
}

onLoad((e) => {
  getOrderDetail(e.orderCode, e.pageType)
  orderCode.value = e.orderCode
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
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;

  .section-box {
    padding: 24rpx;
    background: #fff;
    border-radius: 12rpx;
    margin-bottom: 20rpx;

    &.bg {
      position: relative;
      background: linear-gradient(#FFFDF5 0%, #fff 100%);

      &:after {
        content: '';
        width: 178rpx;
        height: 178rpx;
        display: block;
        background: url('/static/images/order/bulb.png') no-repeat right top;
        background-size: 178rpx 178rpx;
        position: absolute;
        right: 0;
        top: 0;
      }
    }

    .phone-row {
      font-weight: 500;
      font-size: 28rpx;
      color: #BF7D2B;

      image {
        width: 28rpx;
        height: 28rpx;
        vertical-align: middle;
        margin: -4rpx 10rpx 0 0;
      }
    }

    .info-row {
      font-weight: 400;
      font-size: 28rpx;
      color: #2C2E3A;
      margin-bottom: 16rpx;
    }

    .title {
      font-weight: 600;
      font-size: 34rpx;
      color: #2C2E3A;
      margin-bottom: 4rpx;
      margin-bottom: 14rpx;
    }

    .desc {
      font-weight: 400;
      font-size: 28rpx;
      color: #2C2E3A;
      margin-bottom: 20rpx;
    }

    .tel {
      font-weight: 500;
      font-size: 28rpx;
      color: #BF7D2B;
    }
  }
}
</style>
