<template>
  <view class="container">
	<!-- custom-nav-bar -->
	<custom-nav-bar>发布详情</custom-nav-bar>

	<view class="view-body">
	  <view class="section-card">
		<view class="collection-name"><text>藏品名称</text> <text>2024年贺岁纪念钞</text></view>
	  </view>
	  
	  <view class="section-card">
		  <view class="title-h1">打包出售包含冠号</view>
		  <view class="pack-cell" v-for="item in 3">
			  <view class="pro-info">
				<view class="img-box">
					<image class="img" src="/static/images/information/hsc.png"></image>
				</view>  
				<view class="right-info">
					<view class="title ver-mid">散钞带4<text class="total-num">数量:8</text></view>
					<view class="desc">J012345671、J012345671、J012345671、J012345671J012345671、J012345671J012345671、J012345671</view>
					<view class="reference-price">参考价:¥70.00</view>
					<view class="action-row">
					  <view class="price">¥70.00</view>
					  <view class="btn-group">
						<button class="btn">删除</button>
						<button class="btn btn-confirm" >编辑</button>
					  </view>
					</view>
				</view>
			  </view>
		  </view>
		  
		  <view class="bottom-summary">
			<view class="summary-title ver-mid">
			  <view>识别数量:118张</view>
			  <view>出售总价</view>
			</view>
			<view class="summary-value ver-mid">
				<view class="label">参考总价:¥2380.00</view>
				<view class="value">¥1680.00</view>
			</view>
		  </view>
	  </view>
	  
	 <view class="section-card">
		<view class="title-h1">价格/库存/等备份</view>
		{{ currentPriceMode }}
		<view class="cell-row">
		  <view class="label">价格模式</view>
		  <view class="value">
			<view class="radio-box">
				<view class="radio-cell">一口价</view>
			</view>
		  </view>
		</view>
	 </view>
	  
	</view>
    
  </view>
</template>

<script setup>
import { ref } from 'vue'
const currentPriceMode = ref('1')
const priceMode = ref([{ name: '一口价', value: '1' }, { name: '一口价2', value: '2' }])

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
  
  .cell-row {
	 display: flex;
	 align-items: center;
	 justify-content: space-between;
	 
	 .label { width: 140rpx;}
	 .value { flex: 1;}
		 
	 .custom-radio {
		position: relative;
		
	 }
  }
  .radio-box {
	.radio-cell {
		height: 50rpx;
		line-height: 50rpx;
		background: #F8F8F8;
		border-radius: 12rpx;
		display: inline-block;
		padding: 0 18rpx;
		font-weight: 400;
		font-size: 26rpx;
		color: #2C2E3B;
	}
  }
  .menu-item {
  	  width: 50% !important; 
  	  text-align: center;
  }
  .bottom-summary {
	background: #FFFBF5;
	border-radius: 0rpx 0rpx 12rpx 12rpx;
	padding: 24rpx;
	margin:  0 -28rpx -28rpx;
	border-top: 2rpx solid #ffe5cd;
	position: relative;
	
	&:before {
		content: '';
		position: absolute;
		left: -7rpx;
		top: -10rpx;
        width: 0;
        height: 0;
		border-color: transparent #ffbb67 transparent transparent;
		border-style: solid;
		border-width: 10rpx 8rpx 0 0;
	}
	
	&:after {
		content: '';
		position: absolute;
		right: -6rpx;
		top: -10rpx;
	    width: 0;
	    height: 0;
		border-color: #ffbb67 transparent transparent transparent;
		border-style: solid;
		border-width: 10rpx 0 0 8rpx;
		transform: rotate(180deg);
		
	}

	
	.summary-title {
		margin-bottom: 8rpx;
	}
	
	.summary-value {
		.label { 
			font-size: 24rpx;
			color: #ABABAB;
			text-decoration: line-through;
		}
		
		.value {
			font-weight: 600;
			font-size: 34rpx;
			color: #FF5500;
		}
	}
  }
  .subimt-btn {
    height: 90rpx;
    line-height: 90rpx;
    background: #ffc400;
    border-radius: 52rpx;
    text-align: center;
    font-weight: 600;
    font-size: 32rpx;
    color: #fff;
    margin: 0 28rpx;
    display: block;
    letter-spacing: 3rpx;
    margin-top: 45rpx;
  
    &:after {
      display: none;
    }
  
    &:active {
      opacity: 0.9;
    }
  }
}

.view-body {
  flex: 1;
  padding: 20rpx 28rpx;
  overflow-y: scroll;
   -webkit-overflow-scrolling: touch;
}

.section-card {
	 background: #FFFFFF;
	 border-radius: 12rpx;
	 padding: 26rpx;
	 margin-bottom: 20rpx;
	 
	 .pack-cell { 
		 margin-bottom: 44rpx;
		 &:last-child {
			 margin-bottom: 14rpx; 
		 }
	  }
	 .collection-name {
		color: #ABABAB;
	 }
	 .title-h1 {
		 font-weight: 600;
		 font-size: 28rpx;
		 color: #2C2E3A;
		 margin-bottom: 24rpx;
	 }
	 
	 .action-row {
		 display: flex;
		 justify-content: space-between;
		 align-items: center;
		 
		 .price { 
			 font-weight: 600;
			 font-size: 28rpx;
			 color: #FF5500;
		 }
		.btn-group {
			margin-top: -10rpx;
			.btn { 
				height: 56rpx; 
				line-height: 56rpx; 
				min-width: 112rpx !important; 
			}
		}
	 }
	 .pro-info {
		 display: flex;
		 justify-content: space-between;
		 
		 .img-box {
			width: 156rpx;
			height: 156rpx;
			background: #FFF7DE;
			border-radius: 12rpx;
			margin-right: 16rpx;
			display: flex;
			justify-content: center;
			margin-top: 8rpx;
			
			image {
				max-width: 70rpx;
				max-height: 100%;
				margin: 0 auto;
			}
		 }
		 
		 .right-info {
			flex: 1;
			
			.title {
				font-weight: 500;
				font-size: 30rpx;
				color: #2C2E3A;
				margin-bottom: 12rpx;
				
				.total-num {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
				}
			}
			
			.reference-price {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABBA;
			}
			
			.desc {
				height: 28rpx;
				line-height: 28rpx;
				margin-bottom: 10rpx;
				color: #656565;
				overflow : hidden;
				text-overflow: ellipsis;
				display: -webkit-box;
				-webkit-line-clamp: 1;
				-webkit-box-orient: vertical;
			}
			.price-row {
			  .price {
				color: #FF5500;
				display: inline-block;
				font-size: 24rpx;
				font-weight: 600;
				margin-right: 24rpx;
			  }
			  .unit {
				  font-size: 24rpx;
				  color: #ABABAB;
              }
			  .big-font {
			  	font-size: 34rpx !important;
			  }
			  .edit {
				  font-size: 26rpx;
				  color: #935223;
				  image {
					  width: 24rpx;
					  height: 28rpx;
					  vertical-align: middle;
					  margin: -4rpx 6rpx 0 0;
				  }
			  }
			}
		 }
	 }
	 
   }
</style>
