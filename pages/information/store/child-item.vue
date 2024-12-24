<template>
  <view class="child-item" :class="{ isShow }">
	<view class="chao-mark">散钞</view>
    <img class="pic" :src="item.imgUrl" mode="widthFix" @load="load" @error="load" />
          <view class="info-section">
            <view class="title">2024年贺岁纪念钞</view>
            <view class="desc">详细描述信息显示一详细描述信息显示一详细描述信息显示一详细描述信息显示一</view>
            <view class="guarantee-row">
              <view class="cell">
                <image class="icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
                <text>保证金</text>
              </view>
              <view class="cell">
                <image class="icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
                <text>担保交易</text>
              </view>
            </view>

            <view><text class="mark">全品</text><text class="mark">PMG评级</text></view>
            <view class="price-row">
				<view>
					<text class="unit">¥</text>
					<text class="value">20000.00</text>
				</view>
				<view class="spe-mark">一口价</view>
            </view>
          </view>
  </view>
</template>

<script setup>
  import { ref } from 'vue'
  defineProps({
    item: {
      type: Object,
      default: () => ({})
    }
  })

  const isShow = ref(false)

  const emit = defineEmits(['load', 'error'])

  function load(e) {
    isShow.value = true
    emit('load', e)
  }
</script>

<style lang="scss" scoped>
  .child-item {
    font-size: 0;
    border-radius: 10rpx;
    margin-bottom: 20rpx;
    // overflow: hidden;
    transition: all ease 0.35s;
    opacity: 0;
	position: relative;
	
	.chao-mark {
		width: 72rpx;
		height: 34rpx;
		line-height: 34rpx;
		background: #5C97E0;
		border-radius: 0rpx 200rpx 200rpx 0rpx;
		position: absolute;
		top: 20rpx;
		left: -4rpx;
		text-align: center;
		font-weight: 600;
		font-size: 22rpx;
		color: #FFFFFF;
		z-index: 10;
		
		&:after {
			content: '';
			width: 0;
			height: 0;
			position: absolute;
			left: 0;
			bottom: -5rpx;
			z-index: 1;
		    border-top: 4rpx solid #3366A5;
			border-right: 4rpx solid transparent;
			border-bottom: 4rpx solid transparent;
			border-left:4rpx solid #3366A5;
			transform: rotate(90deg);
		}
	}
	
    .pic {
      width: 100%;
    }
    
    &.isShow {
      opacity: 1;
    }
	
	.info-section {
	  padding: 20rpx;
	  background: #fff;
		
		.title {
		  font-weight: 500;
		  font-size: 30rpx;
		  color: #2C2E3A;
		  margin-bottom: 5rpx;
		}
		
		.desc {
		  height: 40rpx;
		  line-height: 40rpx;
		  overflow: hidden;
		  text-overflow: ellipsis;
		  display: -webkit-box;
		  -webkit-line-clamp: 1;
		  font-size: 28rpx;
		  color: #656565;
		  -webkit-box-orient: vertical;
		}
		
		.mark {
		  height: 32rpx;
		  line-height: 32rpx;
		  background: #FDF1DE;
		  border-radius: 12rpx;
		  padding: 0 14rpx;
		  font-size: 24rpx;
		  color: #BF7D2B;
		  display: inline-block;
		  margin-right: 12rpx;
		}
		
		.price-row {
		  color: #FF5500;
		  font-weight: 600;
		  padding: 8rpx 0 0;
		  display: flex;
		  justify-content: space-between;
		  align-items: center;
		  
		  .spe-mark {
			 font-size: 24rpx;
			 color: #656565;
		  }
		
		  .unit {
		    font-size: 24rpx;
		  }
		
		  .value {
		    font-size: 34rpx;
		  }
		}
	}
	
	.guarantee-row {
	  margin-bottom: 8rpx;
	
	  .cell {
	    display: inline-block;
	    margin-right: 24rpx;
	    font-size: 24rpx;
	    color: #ABABAB;
	
	    .icon {
	      width: 32rpx;
	      height: 32rpx;
	      display: inline-block;
	      vertical-align: middle;
	      margin: -4rpx 6rpx 0 0;
	    }
	  }
	}
  }
</style>
