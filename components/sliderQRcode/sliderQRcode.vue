<template>
  <view>
  <view class="qrCode-box" :class="showAll ? 'full' : 'part'" @tap="showAll = !showAll">
    <view class="inner-wrap">
      <view class="logo-cell">
        <image class="logo" src="/static/images/common/logo_small.png"></image>
      </view>
      <view class="right-info">
        <view class="sub-desc">
          <view class="title">艺品品</view>
          <view class="desc">每一次收藏都是传承的开始</view>
        </view>
        <view class="qr-code-cell">
		 <image class="logo-mid" src="/static/images/common/logo_small.png"></image>
          <image class="img" :src="qrCodeUrl"></image>
        </view>
      </view>
    </view>
  </view>
  </view>
</template>
<script setup>
import config from '@/config.js'
import { ref, reactive, computed, nextTick } from 'vue'
import QRCode from 'qrcode-generator'
import { onLoad, onPageScroll, onShow } from "@dcloudio/uni-app"
import store from '@/store'

const showAll = ref(true)
const qrCodeUrl = ref(null)
// 生成二维码函数
const generateQRCode = (url) => {
  const qr = QRCode(0, 'L') // 0: QR_CODE_VERSION, 'L': Error Correction Level
  qr.addData(url)
  qr.make()
  const qrCodeImageUrl = qr.createDataURL(4) // 4: Image size
  qrCodeUrl.value = qrCodeImageUrl
}
onShow(() => {
  const invite_url = config.appInfo.invite_url
  const { inviterCode2 } = store.state.user
  const url = inviterCode2 ? `${invite_url}?inviterCode=${inviterCode2}` : invite_url
  generateQRCode(url)
})

onPageScroll((e) => {
  if (showAll.value) showAll.value = false
})
</script>
<style scoped lang="scss">
.qrCode-box {
  position: fixed;
  right: 0;
  bottom: 286rpx;
  height: 136rpx;
  background: #fff;
  border-radius: 166rpx 0rpx 0rpx 166rpx;
  border: 2rpx solid #F3F3F3;
  overflow: hidden;
  box-sizing: border-box;
  padding: 6rpx 0;
  border: 2rpx solid #F3F3F3;
  transition: width 0.35s ease-in-out;
  // display: flex;
  // align-items: center;
  // justify-content: space-between;

  .inner-wrap {
    height: 120rpx;
    overflow: hidden;
    padding: 0 0 0 30rpx;
  }

  &.full {
    width: 486rpx;
  }

  &.part {
    width: 114rpx;
  }

  .logo-cell {
    height: 120rpx;
    width: 64rpx;
    float: left;
  }

  .logo {
    width: 64rpx;
    height: 64rpx;
    border-radius: 20rpx;
    margin-top: 28rpx;
  }

  .right-info {
    float: right;
    width: 376rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .sub-desc {
    flex: 1;

    .title {
      font-weight: 600;
      font-size: 28rpx;
      color: #2C2E3A;
    }

    .desc {
      font-weight: 400;
      font-size: 20rpx;
      color: #ABABAB;
    }
  }

  .qr-code-cell {
    width: 124rpx;
    height: 124rpx;
	position: relative;

    .img {
      width: 100%;
      height: 100%;
    }
	
	.logo-mid {
		position: absolute;
		top: 52rpx;
		left: 51rpx;
		width: 20rpx;
		height: 20rpx;
		border: 2rpx solid #fff;
		z-index: 999;
	}
  }
}
</style>