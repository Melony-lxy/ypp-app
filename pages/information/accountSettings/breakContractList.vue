<template>
  <view class="container">
    <custom-nav-bar>
      <view>违约记录</view>
      <template v-slot:right>
        <navigator url="/pages/information/accountSettings/breakContract-rules">
			<view class="rule"><uni-icons color="#FFC400" custom-prefix="custom-icon" type="info" size="20"></uni-icons>规则
			</view>
		</navigator>
      </template>
    </custom-nav-bar>
    <view class="view-body smooth-scrolling">
      <view class="card-section gray" v-for="item in 10">
        <view class="avatar-info">
          <image class="avatar" src="/static/images/profile.png" mode="aspectFill"></image>
          <view class="user-name">对方用户昵称</view>
          <view class="contact-seller">联系卖家</view>
        </view>

        <view class="pro-info">商品名称：2024年贺岁纪念钞</view>
        <view class="selected-info">
          <view class="selected-title">成交冠号(共8张)</view>
          <view class="selected-main">
            J012345608、J012345608、J012345608
            J012345608、J012345608、J012345608
          </view>

          <view class="total-price gray">
            <text class="t0">参考总价:¥199090.00</text><text class="t1">成交总价:</text>
            <text class="t2">¥290000.</text><text class="t3">00</text>
          </view>
        </view>

        <view class="total-price ver-mid spe-info">
          <view class="refund-txt">已退款成功</view>
          <view>
            <text class="t1">退款金额:</text>
            <text class="t2">¥290000.</text><text class="t3">00</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

</script>
<style scoped lang="scss">
@import "@/static/scss/orderCommon.scss";

.container {
  width: 750rpx;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: PingFangSC, PingFang SC;
  background: #f8f8f8;

  .rule {
    color: #FFC400;
    font-weight: 500;
    font-size: 30rpx;
    color: #FFC400;

    .uni-icons {
      vertical-align: middle;
      display: inline-block;
      margin: 0 2rpx 0 0;
    }
  }
}

.view-body {
  flex: 1;
  padding: 24rpx;
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
  
  .card-section {
	background: #fff;
	box-shadow: 2rpx 4rpx 8rpx 0rpx rgba(44,46,58,0.04);
	border-radius: 12rpx;
	padding: 20rpx;
	margin-bottom: 24rpx;
	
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
	
	&.gray {
	  .selected-info { background: #F8F8F8;}
	  .selected-main { color: #ABABAB;}
	  .total-price.gray {
		  background: #eee;
		 .t1,.t2,.t3 { color: #ABABAB;}
	  }
	  .selected-title {
		 color: #000;
		 filter: grayscale(100%);
	  }
	}
  }
}
</style>
