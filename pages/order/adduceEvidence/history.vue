
<!-- 历史举证 -->
<template>
  <view class="container">
    <custom-nav-bar>历史举证</custom-nav-bar>
    <!-- view-body -->
    <view class="view-body">
	  <!-- item-row start -->
     <view class="item-row" v-for="item in 10">
        <view class="date">12-19 19:20</view>
        <view class="avatar-info">
          <image class="avatar" src="../../../static/images/profile.png"></image>
          <view class="user-name">对方用户昵称</view>
        </view>
        <view class="info">举证原因描述巴拉巴拉看见到付内发了快递那份快递纪念，开始你的可是你觉得呢是快递那莫。</view>

        <view class="img-section"> 
<!-- 		  <view class="image-item">
			<video class="video-define" src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4" enable-danmu danmu-btn controls></video>
		  </view>	 -->		  
          <view class="image-item" v-for="img in imageList">
            <image :data-src="img" :src="img" @tap="previewImage(img)"></image>
          </view>

        </view>
      </view>
	   <!-- item-row end -->
	   <block v-if="!dataList.length">
	     <view class="no-data">
	   		<image src="../../../static/images/order/no-data.png"></image>
	   		<view class="txt">暂无举证信息</view>
	     </view>
	   </block>
    </view>
	
  </view>
</template>
<script setup>
import { computed, ref, reactive } from "vue"
const dataList = ref([{ id: 1 }])
const imageList = ref(['https://images.dog.ceo//breeds//pembroke//n02113023_2054.jpg','https://images.dog.ceo//breeds//pembroke//n02113023_1912.jpg'])
const previewImage = (url) => {
  uni.previewImage({
  	current: url,
  	urls: imageList.value
  })
}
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
	  border-left: 1rpx dashed #979797;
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
		
		image, .video-define{
		  width: 100%;
		  height: 100%;
		  border-radius: 16rpx;
		}
	  }	  
  }
}


.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
   -webkit-overflow-scrolling: touch;
}
</style>
