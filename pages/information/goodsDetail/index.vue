<template>
  <view class="container">
	  <!-- banner-section start -->
	  <view class="banner-section">
	    <view class="nav-back" @click="navBack"><uni-icons custom-prefix="custom-icon" color="#fff" type="back" size="24"></uni-icons>
	    </view>
	    <uni-swiper-dot class="swiper-box" @clickItem="clickItem" :current="current" field="content">
	      <swiper class="swiper-box" @change="change" :current="swiperDotIndex">
	        <swiper-item v-for="(item, index) in bannerList" :key="index" @click="previewImage(index)" :data-src="item">
	          <view class="swiper-item" :class="'swiper-item' + index">
	            <image class="banner-img" :src="item" mode="heightFix"></image>
	          </view>
	        </swiper-item>
	      </swiper>
	    </uni-swiper-dot>
	    <view class="swiper-detail"><text style="color: #F5BD60;">{{ current + 1 }}</text>/{{ bannerList.length }}</view>
	  </view>
    <view class="view-body">
      <!-- banner-section END -->
      <view class="pro-header">
        <view class="price-row">
			<view><text class="unit">¥</text><text class="price">{{ dataObj.totalSellingPrice }}</text></view>
			<view class="right-info"><text>均价:¥{{ (dataObj.totalSellingPrice/dataObj.souvenirCoinNumber).toFixed(2) || 0 }}</text><text>数量:{{ dataObj.souvenirCoinNumber }}张</text></view>
		</view>
        <view class="title">{{ dataObj.productName }}</view>
        <view class="guarantee-row">
         <view class="cell" v-if="isHaveappraisalInstitution">
            <image class="icon" src="/static/images/information/pjb.png" mode="heightFix"></image>
            <text>评级币</text>
          </view>
          <view class="cell" v-if="dataObj.needTradeMargin">
            <image class="icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
            <text>保证金</text>
          </view>
          <view class="cell" v-if="dataObj.transactionMode">
            <image class="icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
            <text>担保交易</text>
          </view>
        </view>
      </view>
      <view class="section-box pro-detail">
        <view class="row">
          <view class="label">有效期</view>
          <view class="value">{{dataObj.validityPeriodBeginTime}}—{{dataObj.validityPeriodEndTime}}</view>
        </view>
        <view class="row">
          <view class="label">价格模式</view>
          <view class="value"> {{ map_priceMode[dataObj.priceModel]}}</view>
        </view>
		<view class="row">
			<view class="label">品相评级</view>
			<view class="value"><text class="mark">{{ map_productCondition[dataObj.productCondition]}}</text><text class="mark" v-if="dataObj.appraisalInstitutionName">{{ dataObj.appraisalInstitutionName }}</text></view>
		</view>
        <view class="row">
          <view class="label">保证金</view>
          <view class="value">
            <view> {{ dataObj.needTradeMargin ? `${dataObj.tradingMarginRatio * 100}%` : '无' }}</view>
            <view class="guarantee-desc" v-if="dataObj.needTradeMargin">*此商品采用保证金交易:为保护买卖双方的利益，双方都需要缴纳保证金。如有违约行为，违约方将被扣除保证金。</view>
          </view>
        </view>
        <view class="row">
          <view class="label">发货</view>
          <view class="value">{{ map_currentCargoStatus[dataObj.currentCargoStatus]}}<text class="line">｜</text>{{ map_delivery[dataObj.delivery]}}<text class="line">｜</text>发货地:{{ dataObj.shippingProvince }}</view>
        </view>
<!--        <view class="row">
          <view class="label">售后</view>
          <view class="value">退货退款</view>
          <uni-icons color="#C2C2C2" class="right-icon" type="right" size="16"></uni-icons>
        </view> -->
      </view>

      <view class="section-box user-info" v-if="statisticsInfo">
        <view class="avatar-info">
          <image class="avatar" :src="statisticsInfo.userAvatar"></image>
          <view>
            <view class="user-name">{{ statisticsInfo.nickName }}</view>
            <view>
              <image class="icon-type" :src="(statisticsInfo.verificationType == 1) ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
            </view>
          </view>
        </view>
        <view class="deal-info">
          <text class="label">交易金额</text><text class="value">{{ statisticsInfo.totalAmount/10000 }}万</text>
          <text class="label">交易次数</text><text class="value">{{ statisticsInfo.totalCount }}次</text>
        </view>
      </view>

      <view class="section-box">
        <view class="title-h2">商品详情</view>
		<view class="desc">{{ dataObj.descriptionDetails }}</view>
		<block v-if="dataObj.orderType == 0">
			<view class="sub-desc">打包出售包含冠号</view>
			<view v-for="(item, i) in dataObj.itemDTOList" :key="`list-${i}`">
				<BankNotes :data="item" />
			</view>
		</block>
      </view>
	  <view>vuex_user_Id: {{ vuex_user_Id }} dataObj.userId:{{ dataObj.userId }}</view>
    </view>
	<!-- v-if="vuex_user_Id !== dataObj.userId" -->
	
    <view class="fixed-bottom" v-if="vuex_user_Id !== dataObj.userId">
      <view class="submit-info">
        <view class="left">
          <view class="link">
            <navigator url="/pages/information/store/index"><image class="icon" src="/static/images/information/store-icon.png"></image>店铺</navigator>
          </view>
          <view class="link" @click="clickLxmj(dataObj.userId)">
            <image class="icon" src="/static/images/information/contact-icon.png"></image>联系
          </view>
        </view>
        <navigator :url="`/pages/information/goodsDetail/orderConfirm?id=${publishOrderId}&pageType=1`">
			<button class="btn-submit">立即购买</button>
		</navigator>
      </view>
    </view>

  </view>
</template>

<script setup>
import { computed, ref, reactive } from "vue"
import BankNotes from './components/BankNotes.vue'
import { gePublishDetail } from '@/api/information/publish.js'
import { statisticsOrderCountAndAmount } from '@/api/order/order.js'
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { createChatChannel } from '/api/chat/chat.js'

const current = ref(0)
const swiperDotIndex = ref(0)
const showAll = ref(false)
const publishOrderId = ref('')
const bannerList = ref([])
const dataObj = ref([])
const statisticsInfo = ref(null)
const vuex_user_Id = ref('')

const map_priceMode = ref({
	0: '一口价',
	1: '议价'
})
//品相
const map_productCondition = ref({
	0: '全品',
	1: '上品',
	2: '中品',
	3: '差品',
	4: '个别瑕疵',
	5: '部分瑕疵',
})

//currentCargoStatus
//当前货物状态
const map_currentCargoStatus = ref({
	0: '现货'
})
//发货方式
const map_delivery = ref( {
	0: '包邮'
})

//预览
const previewImage = (index) => {
  const currentImg = bannerList.value[index]
  uni.previewImage({
  	current: currentImg,
  	urls: bannerList.value
  })
}

const clickLxmj = (oppositeUserId) => {
		createChatChannel({ oppositeUserId: oppositeUserId }).then(res => {
			console.log(JSON.stringify(res))
			// const conversationID = 'C2C' + res.data.oppositeChatId;
			const conversationID = 'C2C' + '463680222';
			uni.navigateTo({
				url: `/TUIKit/components/TUIChat/index?conversationID=${conversationID}`
			});
		})

	}
	
const isHaveappraisalInstitution = computed(() => {
	const itemDTOList = dataObj.value.itemDTOList || []
	return itemDTOList.some(item => item.appraisalInstitutionId)
})

const clickItem = (e) => {}

const change = (e) => {
  current.value = e.detail.current
}

const navBack = () => {
  uni.navigateBack({ delta: 1 })
}

const statisticsOrderCountAndAmountHandle = async(userId) => {
	const res = await statisticsOrderCountAndAmount({ userId })
	if(res.code !== 200) return
	statisticsInfo.value = res.data
}

const gePublishDetailHandle = async(publishOrderId) => {
  uni.showLoading({ title: '' })
  const res = await gePublishDetail(publishOrderId)
  uni.hideLoading()
  if(res.code !== 200) return
  dataObj.value = res.data
  const { firstItemImageUrl, itemDTOList = [], pictureDetails, userId } = res.data
  // const _firstItemImageUrl = firstItemImageUrl ? firstItemImageUrl.split(',') : []
  const _pictureDetails = pictureDetails ? pictureDetails.split(',') : []
  const itemDTOListIMG = itemDTOList.map(item => item.imageUrls)
  bannerList.value = [...itemDTOListIMG, ..._pictureDetails]
  
  
  statisticsOrderCountAndAmountHandle(userId)
}
onLoad((e) => {
  publishOrderId.value = e.id
  gePublishDetailHandle(e.id)
  
  vuex_user_Id.value = uni.getStorageSync('storage_data').vuex_user_Id
})

</script>

<style scoped lang="scss">
.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: PingFangSC, PingFang SC;
  overflow: hidden;
  background: #F8F8F8;
}
.sticky-box {
	position: -webkit-sticky; 
	position: sticky;
	top: 0; 
	z-index: 10; 
}
	
.fixed-bottom {
  padding-top: 20rpx;
  height: 172rpx;
  background: #FFFFFF;
  box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

  .submit-info {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .btn-submit {
      height: 84rpx;
      line-height: 84rpx;
      background: #FF5500;
      border-radius: 200rpx;
      font-weight: 600;
      font-size: 30rpx;
      color: #FFFFFF;
      width: 400rpx;
      margin-right: 28rpx;

      &:active {
        opacity: 0.9;
      }

      &:after {
        display: none;
      }
    }

    .left {
      flex: 1;
      padding-left: 28rpx;

      .link {
        display: inline-block;
        text-align: center;
        color: #656565;
        font-size: 22rpx;
        margin-right: 48rpx;

        image {
          width: 44rpx;
          height: 44rpx;
          display: block;
          margin: 0 auto 8rpx;
        }
      }
    }
  }
}

.view-body {
  flex: 1;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 60rpx;
}

.section-box {
  background: #fff;
  border-radius: 12rpx;
  margin: 0 28rpx 20rpx;
  padding: 20rpx;

  .title-h2 {
    font-weight: 500;
    font-size: 30rpx;
    color: #2C2E3A;
    margin-bottom: 10rpx;
  }

  .sub-desc {
    color: #ABABAB;
    font-weight: 600;
    font-size: 28rpx;
    margin-bottom: 12rpx;
  }
  .desc {
    color: #2C2E3A;
    font-size: 28rpx;
    margin-bottom: 28rpx;
  }
}
    .mark {
      height: 32rpx;
      line-height: 32rpx;
      background: #FDF1DE;
      border-radius: 12rpx;
      padding: 0 14rpx;
      display: inline-block;
      font-size: 24rpx;
      color: #BF7D2B;
      margin-left: 8rpx;
    }
.user-info {
  .avatar-info {
    display: flex;
    margin-bottom: 16rpx;

    .avatar {
      width: 88rpx;
      height: 88rpx;
      border-radius: 50%;
      margin-right: 12rpx;
    }

    .user-name {
      font-weight: 500;
      font-size: 28rpx;
      color: #2C2E3A;
      margin-bottom: 12rpx;
    }

    .icon-type {
      width: 72rpx;
      height: 34rpx;
      margin-right: 6rpx;
    }
  }

  .deal-info {
    .label {
      color: #656565;
      font-size: 24rpx;
      margin-right: 6rpx;
    }

    .value {
      font-weight: 600;
      font-size: 28rpx;
      color: #FF5500;
      margin-right: 40rpx;
    }
  }
}

.pro-detail {
  .guarantee-desc {
    color: #C2C2C2;
    font-size: 24rpx;
  }

  .row {
    display: flex;
    font-size: 28rpx;
    padding: 10rpx 0;

    .label {
      width: 130rpx;
      color: #ABABAB;
    }

    .value {
      flex: 1;
    }

    .line {
      font-size: 28rpx;
      color: #D8D8D8;
      margin: 0 6rpx;
    }



    .right-icon {
      margin-top: 12rpx;
    }
  }
}

.pro-header {
  padding: 28rpx;

  .guarantee-row {
    .cell {
      display: inline-block;
      margin-right: 24rpx;

      .icon {
        width: 40rpx;
        height: 40rpx;
        display: inline-block;
        vertical-align: middle;
        margin: -4rpx 6rpx 0 0;
      }
    }
  }

  .price-row {
    margin-bottom: 10rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	
	.right-info {
		font-weight: 400;
		font-size: 26rpx;
		color: #ABABAB;
		uni-text {
			margin-left: 20rpx;
		}
	}
    .unit {
	  color: #FF5500;
	  font-weight: bold;
      font-size: 32rpx;
      margin-right: 6rpx;
    }

    .price {
	  color: #FF5500;
	  font-weight: bold;
      font-size: 52rpx;
    }
  }

  .title {
    font-weight: 500;
    font-size: 32rpx;
    color: #2C2E3A;
    margin-bottom: 18rpx;
  }

  .sub-info {
    display: flex;
    justify-content: space-between;
    width: 100%;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-bottom: 20rpx;

    .desc {
      flex: 1;
      color: #656565;
     
      &.limit {
        height: 40rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 1;
		 -webkit-box-orient: vertical;
      }
    }

    .arrow {
      width: 24rpx;
      height: 16rpx;
      transform: rotate(180deg);
    }

    .toggle-btn {}
  }
}

.banner-section {
  height: 562rpx;
  position: relative;

  .nav-back {
    position: absolute;
    left: 28rpx;
    top: 108rpx;
    background: rgba(0, 0, 0, 0.5);
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    display: inline-block;
    z-index: 100;
    text-align: center;
    line-height: 56rpx;
  }

  .swiper-detail {
    position: absolute;
    right: 26rpx;
    bottom: 30rpx;
    z-index: 100;
    background: rgba(0, 0, 0, 0.5);
    width: 72rpx;
    height: 34rpx;
    line-height: 34rpx;
    display: inline-block;
    text-align: center;
    font-size: 24rpx;
    color: #fff;
    border-radius: 18rpx;
  }
}

.swiper-box {
  height: 562rpx;
  background: #FFF8E1;

  .banner-img {
    height: 562rpx;
    margin: 0 auto;
  }

  ::v-deep {
    .uni-swiper__dots-box {
      display: none;
    }
  }
}
</style>