<!-- 历史举证 -->
<template>
  <view class="container">
    <custom-nav-bar>历史举证</custom-nav-bar>
    <!-- view-body -->
    <view class="view-body">
      <z-paging ref="paging" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
        <template #refresher="{ refresherStatus }">
          <customRefresher :status="refresherStatus" />
        </template>
        <template #loadingMoreNoMore>
          <customNomore />
        </template>
        <view class="list-panel">
          <!-- item-row start -->
          <view class="item-row" v-for="(item, i) in dataList" :key="`list-${i}`">
            <view class="date">{{ item.createTime }}</view>
            <view class="avatar-info">
              <image class="avatar" :src="item.userAvatar || '/static/images/profile.png'"></image>
              <view class="user-name">{{ item.nickName }}</view>
            </view>
            <view class="info">{{ item.evidenceDesc }}</view>

            <view class="img-section">
              <!-- 		  <view class="image-item">
			  			<video class="video-define" src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" enable-danmu danmu-btn controls></video>
			  		  </view>	 -->
              <view class="image-item" v-for="(img, _i) in item.evidencePictUrls" :key="`img-${_i}`">
                <image :data-src="img" :src="img" @tap="previewImage(img, item.evidencePictUrls)"></image>
              </view>

            </view>
          </view>
          <!-- item-row end -->
        </view>
      </z-paging>
    </view>

  </view>
</template>
<script setup>
import { computed, ref, reactive } from "vue"
import { onLoad, onUnload } from "@dcloudio/uni-app"
import { queryPlatformAfterSaleEvidence } from '@/api/order/order.js'
import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
import customNomore from '@/components/custom-nomore/custom-nomore.vue'
const dataList = ref([])
const platformAfterSalesCode = ref('')
const paging = ref(null)
const imageList = ref(['https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg', 'https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg'])
const previewImage = (url, list) => {
  uni.previewImage({
    current: url,
    urls: list
  })
}

const queryList = (pageNo, pageSize) => {
  const params = {
    platformAfterSalesCode: platformAfterSalesCode.value,
    pageNum: pageNo,
    pageSize: 15
  }
  uni.showLoading({ title: '' })
  queryPlatformAfterSaleEvidence(params).then((res) => {
    paging.value.complete(res.data.rows || [])
    uni.hideLoading()
  }).catch(res => {
    paging.value.complete([])
    uni.hideLoading()
  })
}

onLoad((e) => {
  platformAfterSalesCode.value = e.platformAfterSalesCode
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
  background: #fff;

  .list-panel {
    padding: 0 28rpx;
  }

  .no-data {
    text-align: center;
    padding-top: 144rpx;

    image {
      width: 212rpx;
      height: 160rpx;
      margin: 0 auto;
    }

    .txt {
      text-align: 'center';
      color: #C2C2C2;
      font-weight: 400;
      font-size: 28rpx;
      padding-top: 20rpx;
    }
  }

  .item-row {
    padding-bottom: 36rpx;
    padding-left: 28rpx;
    // border-left: 1rpx dashed #ccc;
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
    }

    .date {
      font-weight: 400;
      font-size: 24rpx;
      color: #ABABAB;
      margin-bottom: 12rpx;
      line-height: 1;
    }

    .info {
      font-weight: 400;
      font-size: 30rpx;
      color: #2C2E3A;
    }
  }

  .img-section {
    overflow: hidden;
    padding-top: 20rpx;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10rpx;
    padding: 10rpx;

    .image-item {
      width: 134rpx;
      height: 134rpx;
      position: relative;
      border-radius: 16rpx;

      image,
      .video-define {
        width: 100%;
        height: 100%;
        border-radius: 16rpx;
      }
    }
  }
}


.view-body {
  flex: 1;
  padding: 20rpx 0;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
}
</style>
