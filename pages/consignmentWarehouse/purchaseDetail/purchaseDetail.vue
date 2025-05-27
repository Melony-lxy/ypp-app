<template>
	<view class="view-purchase">
		<view class="view-header" :style="{ opacity: headerOpacity, pointerEvents: headerOpacity<0.2 ? 'none' : 'auto' }">
			<image v-if="headerOpacity>=0.2" @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">求购详情</text>
		</view>
		<image v-if="headerOpacity<0.2" @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />

		<scroll-view class="view-body" :enable-flex="true" :scroll-y="true" @scroll="scrollMethod">
			<view class="view-lunbo">
				<swiper style="height: 100%; width: 100%;" :indicator-dots="true" indicator-color="rgba(216, 216, 216)" indicator-active-color="rgba(255, 196, 0)">
					<swiper-item v-for="(item,index) in imageLinks">
						<image class="image-ge" :src="item" mode="aspectFit" @click="previewImageClick(index)"></image>
					</swiper-item>
				</swiper>
			</view>
			<view class="view-tou-box">
				<view class="between-style">
					<view class="price-text"><text style="font-size: 32rpx;">¥</text>1680</view>
					<view class="deposit-text">均价:¥390 求购数量:9对</view>
				</view>
				<view class="center-style" style="margin-top: 20rpx;">
					<view class="product-name">龙/蛇全同号</view>
					<image style="width: 32rpx; height: 32rpx; margin-left: 8rpx;" src="/static/images/consignmentWarehouse/house-order.png"></image>
					<view class="mode-text">寄售模式</view>
				</view>
			</view>
			<view class="view-user-box">
				<view class="center-style">
					<image class="image-avatar" src="/static/images/profile.png"></image>
					<view>
						<view class="text-user-name">用户名称9866</view>
						<image class="bussiness-iamge" :src="1===1 ? '/static/images/information/personal.png' : '/static/images/information/enterprise.png'"></image>
					</view>
				</view>
				<view class="center-style" style="margin-top: 28rpx;">
					<text class="text-label">交易金额</text><text class="text-value">1000元</text>
					<text class="text-label" style="margin-left: 40rpx;">交易次数</text><text class="text-value">168次</text>
				</view>
			</view>
			<view class="view-product-box">
				<view class="product-title">商品详情</view>
				<view class="center-style" style="margin-top: 24rpx;">
					<view class="deposit-label">保证金</view>
					<view class="deposit-value">10%</view>
				</view>
				<view class="product-deposit-tip">*此商品为保证金交易:买家如有违约行为，将被扣除保证金</view>
				<view class="product-tag-title">标签</view>
				<view class="view-yellow-box">
					<view class="product-tag-content">通货标十对(非尾41)</view>
					<view class="between-style" style="margin-top: 20rpx;">
						<view class="purchase-quantity">求购数量:9对</view>
						<view class="purchase-quantity">最小求购数量:1对</view>
					</view>
					<view class="center-style" style="margin-top: 24rpx;">
						<view class="price-label">单价:</view>
						<view class="price-value">¥390</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<view class="view-foot between-style">
			<view class="center-style">
				<view class="text-lx shu-center-style">
					<image class="image-lx" src="/static/images/information/store-icon.png"></image>店铺
				</view>
				<view class="text-lx shu-center-style" style="margin-left: 48rpx;">
					<image class="image-lx" src="/static/images/information/contact-icon.png"></image>联系
				</view>
			</view>
			<label class="lable-sell">立即出售</label>
		</view>
	</view>
</template>

<script setup>
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getCalculateRatio } from '@/utils/common';
	import { ref } from 'vue';
	const topVo = ref(0);
	const headerOpacity = ref(0);

	const imageLinks = ref([
		"http://pic.kc0011.net/uploadfile/2025-5-27/202552713511658338.jpg",
		"http://pic.kc0011.net/uploadfile/2025-5-27/202552713513266305.jpg",
		"http://pic.kc0011.net/uploadfile/2025-5-27/202552713514689517.jpg",
		"http://pic.kc0011.net/uploadfile/2025-5-27/20255271352080677.jpg"
	]);


	const previewImageClick = (index) => {
		uni.previewImage({
			current: imageLinks.value[index],
			urls: imageLinks.value,
			success: function(data) {
				console.log('成功' + JSON.stringify(data));
				console.log('imageLinks.value' + JSON.stringify(imageLinks.value));
			},
			fail: function(err) {
				console.log(err.errMsg);
			}
		});
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};


	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop < topVo.value) {
			headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}
	};


	onLoad((options) => {
		getCalculateRatio().then(res => {
			topVo.value = 206 * res;
		});



	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-purchase {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;


		.back-button {
			width: 48rpx;
			height: 48rpx;
			position: absolute;
			left: 16rpx;
			top: 118rpx;
			z-index: 10;
		}

		.view-header {
			position: fixed;
			z-index: 10;
			width: 100vw;
			height: 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: center;
			border-bottom: 2rpx solid #F3F3F3;

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
			}


		}


		.view-body {
			width: 100vw;
			flex: 1;
			overflow-y: auto;
			display: flex;
			flex-direction: column;
			// padding-bottom: 50rpx;

			.view-lunbo {
				width: 100vw;
				height: 546rpx;

				.image-ge {
					width: 100%;
					height: 100%;
					background: rgba(255, 248, 222, 0.82);
				}
			}

			.view-tou-box {
				width: 100vw;
				height: 168rpx;
				background: linear-gradient(180deg, #FFFFFF 0%, #F8F8F8 100%);
				border-radius: 12rpx;
				padding: 28rpx;

				.price-text {
					font-family: DINAlternate, DINAlternate;
					font-weight: bold;
					font-size: 52rpx;
					color: #FF5500;
					line-height: 48rpx;
				}

				.deposit-text {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.product-name {
					font-weight: 500;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.mode-text {
					font-weight: 500;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
				}
			}

			.view-user-box {
				// width: 100vw;
				height: 208rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				margin: 0 28rpx;
				display: flex;
				flex-direction: column;
				padding: 30rpx 20rpx 0;

				.image-avatar {
					width: 88rpx;
					height: 88rpx;
					margin-right: 8rpx;
				}

				.text-user-name {
					font-weight: 500;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.bussiness-iamge {
					width: 72rpx;
					height: 34rpx;
					margin-top: 10rpx;
				}

				.text-label {
					font-weight: 400;
					font-size: 24rpx;
					color: #656565;
					line-height: 24rpx;
				}

				.text-value {
					font-weight: 600;
					font-size: 28rpx;
					color: #FF5500;
					line-height: 28rpx;
					margin-left: 8rpx;
				}
			}

			.view-product-box {
				// width: 694rpx;
				height: 462rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				margin: 20rpx 28rpx 0;
				padding: 36rpx 20rpx 30rpx;



				.product-title {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}


				.deposit-label {
					font-weight: 600;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.deposit-value {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.product-deposit-tip {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 30rpx;
					margin-top: 16rpx;
				}

				.product-tag-title {
					font-weight: 600;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-top: 30rpx;
				}

				.view-yellow-box {
					margin: 20rpx 0;
					padding: 24rpx 20rpx 36rpx;
					background: #FFF8EE;
					border-radius: 12rpx;

					.product-tag-content {
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
					}


					.purchase-quantity {
						font-weight: 400;
						font-size: 28rpx;
						color: #656565;
						line-height: 28rpx;
					}

					.price-label {
						font-weight: 400;
						font-size: 24rpx;
						color: #656565;
						line-height: 24rpx;
					}

					.price-value {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
					}
				}
			}

		}

		.view-foot {
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			padding: 0 28rpx;

			.text-lx {
				font-weight: 400;
				font-size: 22rpx;
				color: #656565;
				line-height: 22rpx;
			}

			.image-lx {
				width: 44rpx;
				height: 44rpx;
				margin-bottom: 10rpx;
			}

			.lable-sell {
				width: 400rpx;
				height: 84rpx;
				background: #00B0F9;
				border-radius: 42rpx;
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 42rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
	}
</style>