<!-- 更改纪念钞属性 -->
<template>
  <uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false">
	<view class="pop-header">
		添加纪念钞属性
		<uni-icons type="closeempty" size="24" @tap="closePop" color="#999"></uni-icons>
	</view>
    <view class="pop-body">
		<view class="section-box">
			<view class="h1-title"><text class="title">添加纪念钞属性</text><text class="tip">详细的属性更容易被搜索到哟～</text></view>
			<view class="idefy-panel">
			  <view class="left-add-numbers">
			    <view class="title-row">添加号码</view>
			    <view class="idefy-row">
			      <view class="idefy-cell" @click="closePop(),emits('openRecognition', '1')">图片识别<uni-icons type="right" color="#fff"
			          size="14"></uni-icons></view>
			      <view class="idefy-cell" @click="closePop(), emits('openRecognition', '2')">输入识别<uni-icons type="right" color="#fff"
			          size="14"></uni-icons></view>
			    </view>
			  </view>
			  <view class="middle-or">
			    <image class="or-icon" mode="aspectFit" src="/static/images/information/or-icon.png"></image>
			  </view>
			  <view class="add-label-panel" @click="closePop(),emits('filterMark')">
			    <view class="title-row">添加标签<uni-icons type="right" color="#fff" size="14"></uni-icons>
			    </view>
			  </view>
			</view>
		</view>
    </view>
  </uni-popup>
</template>


<script setup>
import { computed, ref } from "vue"
const emits = defineEmits(['openRecognition', 'filterMark'])
const popup = ref(null)

const openPop = (v) => {
  popup.value.open()
}

const closePop = () => {
  popup.value.close()
}
// const checkboxChange = (e)=> {
// 	emits('callBack', e.detail.data.text)
// 	closePop()
// }

defineExpose({ openPop })
</script>

<style scoped lang="scss">
.custom-popup {
 
  ::v-deep {
	.uni-popup__wrapper {
	  background: #F8F8F8 !important;
	  border-radius: 20rpx 20rpx 0rpx 0rpx;	
	}
  }
  // <view class="section-box">
  // 	<view class="h1-title"><text class="title">添加纪念钞属性</text><text class="tip">详细的属性更容易被搜索到哟～</text></view>
  .section-box {
	background: #fff;
	border-radius: 12rpx;
	padding: 30rpx 20rpx;
	margin-bottom: 180rpx;
	.h1-title {
		margin-bottom: 24rpx;
		.title { font-weight: 600; font-size: 28rpx; color: #2C2E3A;}
		.tip { font-weight: 400; font-size: 24rpx; color: #ABABAB; }
	}
  }
  .idefy-panel  {
  	display: flex;
  	align-items: center;
  	justify-content: space-between;
  	color: #fff;
  	
  	.title-row {
  		font-weight: 600;
  		font-size: 26rpx;
  		margin-bottom: 10rpx;
  		
  		.uni-icons {
  			vertical-align: middle;
  			margin-top: -6rpx;
  		}
  	}
  	.left-add-numbers {
  		padding: 16rpx 0 16rpx 16rpx;
  		background: url('/static/images/information/blue-bg.png') no-repeat;
  		background-size: 100% 100%;
  		width: 356rpx;
  		height: 190rpx;
  		.idefy-row {
  			display: flex;
  			
  			.idefy-cell {
  				flex: 1;
  				text-align: center;
  				font-weight: 500;
  				font-size: 20rpx;
  				color: #fff;
  				height: 120rpx;
  				padding-top: 86rpx;
  				
  				.uni-icons {
  					vertical-align: middle;
  					margin-top: -6rpx;
  				}
  			}
  		}
  	}
  	.middle-or {
  		flex: 1;
  		text-align: center;
  		
  		.or-icon {
  			width: 36rpx;
  			height: 36rpx;
  			display: block;
  			margin: 0 auto;
  		}
  	}
  	.add-label-panel {
  		padding: 16rpx;
  		background: url('/static/images/information/yellow-bg.png') no-repeat;
  		background-size: 100% 100%;
  		width: 238rpx;
  		height: 190rpx;
  	}
  }
  .pop-header {
	height: 88rpx;
	line-height: 88rpx;
	position: relative;
	text-align: center;
	font-weight: 600;
	font-size: 32rpx;
	padding: 0 26rpx;
	color: #656565;
	
	.uniui-closeempty {
	  position: absolute;
	  right: 24rpx;
	  top: 0;
	}
  }
  
  .pop-body {
	  overflow-y: auto;
	  padding: 0 28rpx 30rpx 28rpx;
	  max-height: 85vh;
	  scroll-behavior: smooth;
	  -webkit-overflow-scrolling: touch;
	  background: #F8F8F8;
	  border-radius: 0 0 20rpx 20rpx;
  }
}
</style>
