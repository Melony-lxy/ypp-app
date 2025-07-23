<template>
	<view class="view-page">
		<view class="view-header" id="touId" :style="{ opacity: headerOpacity }">
			<view class="title-text">2025吉祥文化30克心形银币(永结同心)纪念币</view>
			<view class="between-style" style="margin-top: 12rpx;">
				<view class="text-jiag">¥900</view>
				<view class="text-shul">仅剩10件</view>
			</view>
		</view>
		<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png" />
		<scroll-view class="view-body" :enable-flex="true" :scroll-y="true" @scroll="scrollMethod">
			<view class="view-image-box" @click="previewImageClick(0)">
				<image class="image-tu" mode="aspectFill" :src="imageLinks[0]"></image>
			</view>
			<view class="view-price-box">
				<view class="between-style">
					<view style="display: flex; align-items: end;">
						<text class="view-price-yuan">¥</text>
						<text class="view-price-num">900</text>
						<text class="view-price-label">市场最新价</text>
					</view>
					<view class="center-style">
						<text class="view-price-stock">仅剩10件</text>
						<image class="price-extend-img" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
				<view class="view-price-title">2025吉祥文化30克心形银币(永结同心)纪念币</view>
				<view class="center-style">
					<image class="price-image-rdzq" src="/static/images/hotTopic/rdzq-zi.png"></image>
					<image class="price-image-wan" src="/static/images/hotTopic/bai-wan.png"></image>
					<text class="text-yellow" style="margin-right: 24rpx;">百万次交易数据</text>
					<image class="price-image-wan" src="/static/images/hotTopic/hang-ye.png"></image>
					<text class="text-yellow">行业最全</text>
				</view>
			</view>
			<view class="view-jcxq">
				<view class="text-jcxq">基础详情</view>
				<view class="view-box-yellow">
					<view class="yellow-content">
						中国人民银行定于2025年5月11日发行2025吉祥文化金银纪念币一套。该套纪念币共6枚，30克心形银质“永结同心”纪念币为其中一枚，均为中华人民共和国法定货币。
					</view>
					<image class="image-gf" src="/static/images/hotTopic/guan-fang.png"></image>
				</view>
				<view class="text-xxzs">信息展示</view>
				<view class="view-xx-box">
					<view class="text-name">纪念币名称</view>
					<view class="text-value">2025吉祥文化30克心形银币(永结同心)纪念币</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">最大发行量</view>
					<view class="text-value">40000</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">初始发售价</view>
					<view class="text-value">650</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">年号</view>
					<view class="text-value">2025</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">面额</view>
					<view class="text-value">10元</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">纪念币项目</view>
					<view class="text-value">2025吉祥文化金银纪念币</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">质量</view>
					<view class="text-value">精制</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">材质</view>
					<view class="text-value">银</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">成色</view>
					<view class="text-value">99.9%</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">重量</view>
					<view class="text-value">30克</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">形状</view>
					<view class="text-value">心形</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">规格尺寸</view>
					<view class="text-value">外接正方形边长40</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">题材</view>
					<view class="text-value">民风民俗类</view>
				</view>
				<view class="view-xx-box">
					<view class="text-name">系列</view>
					<view class="text-value">传统文化系列</view>
				</view>
				<view class="text-xxzs">参考图样</view>
				<image class="image-ckty" :src="imageLinks[0]" mode="widthFix"></image>
				<view class="text-tajs">30克心形精制银质纪念币正面图案</view>
				<image class="image-ckty" :src="imageLinks[0]" mode="widthFix"></image>
				<view class="text-tajs">30克心形精制银质纪念币反面图案</view>
			</view>

		</scroll-view>
		<view class="view-but-group">
			<label class="label-white">去发布</label>
			<label class="label-yellow">立即交易</label>
		</view>
	</view>
</template>

<script setup>
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { ref, nextTick, onMounted, getCurrentInstance } from 'vue';
	const instance = getCurrentInstance();

	const topVo = ref(0);
	const headerOpacity = ref(0);
	const imageLinks = ref(['https://ypp-china-1325306284.cos.ap-shanghai.myqcloud.com/catalog%2FgoldCoin%2F2025%E5%90%89%E7%A5%A5%E6%96%87%E5%8C%96%2F30%E5%85%8B%E5%BF%83%E5%BD%A2%E9%93%B6%E5%B8%81.png']);


	const previewImageClick = (index) => {
		let urls = [...imageLinks.value];
		uni.previewImage({
			current: urls[index],
			urls: urls
		});
	};
	const clickBack = () => {
		uni.navigateBack({ delta: 1 });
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

	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance.proxy);
		query
			.select("#touId")
			.boundingClientRect((data) => {
				topVo.value = data.height;
			})
			.exec();
	});
	onLoad((options) => {

	})
</script>

<style lang="scss" scoped>
	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.back-button {
		width: 48rpx;
		height: 48rpx;
		position: fixed;
		left: 16rpx;
		top: 118rpx;
		z-index: 90;
	}

	.view-page {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			position: fixed;
			z-index: 20;
			width: 100vw;
			height: 206rpx;
			padding: 108rpx 28rpx 0 84rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				overflow-x: auto;
				white-space: nowrap;
			}

			.text-jiag {
				font-weight: 600;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
			}

			.text-shul {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			height: 100vh;
			overflow-y: auto;
			display: flex;
			flex-direction: column;
			padding-bottom: 20rpx;

			.view-image-box {
				width: 100vw;
				height: 510rpx;
				background: #FFFFFF;
				display: flex;
				justify-content: center;
				padding-top: 146rpx;

				.image-tu {
					width: 324rpx;
					height: 324rpx;
				}
			}

			.view-price-box {
				margin: 20rpx 28rpx;
				padding: 20rpx 20rpx 28rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.view-price-yuan {
					font-weight: 600;
					font-size: 32rpx;
					color: #FF5500;
					line-height: 24rpx;
				}

				.view-price-num {
					font-weight: bold;
					font-size: 52rpx;
					color: #FF5500;
					line-height: 48rpx;
				}

				.view-price-label {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 10rpx;
				}

				.view-price-stock {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.view-price-title {
					font-weight: 400;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					margin-top: 16rpx;
					margin-bottom: 20rpx;
				}

				.price-extend-img {
					width: 14rpx;
					height: 22rpx;
					margin-left: 6rpx;
				}

				.price-image-rdzq {
					width: 110rpx;
					height: 26rpx;
					margin-right: 16rpx;
				}

				.price-image-wan {
					width: 28rpx;
					height: 28rpx;
					margin-right: 4rpx;
				}

				.text-yellow {
					font-weight: 400;
					font-size: 24rpx;
					color: #E6C9A5;
					line-height: 24rpx;
				}

			}

			.view-jcxq {
				margin: 0 28rpx 20rpx;
				padding: 30rpx 20rpx 0;
				background: #FFFFFF;
				display: flex;
				flex-direction: column;
				.text-jcxq {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.view-box-yellow {
					margin: 28rpx 0 0;
					padding: 20rpx;
					min-height: 150rpx;
					background: linear-gradient(90deg, rgba(255, 248, 221, 0.39) 0%, rgba(255, 196, 0, 0.17) 48%, rgba(255, 247, 219, 0.26) 100%);
					border-radius: 12rpx;
					position: relative;

					.yellow-content {
						font-weight: 300;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						position: relative;
						z-index: 10;
					}


					.image-gf {
						width: 96rpx;
						height: 96rpx;
						position: absolute;
						right: 16rpx;
						bottom: 4rpx;
						z-index: 1;
					}
				}

				.text-xxzs {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-top: 24rpx;
				}

				.view-xx-box {
					display: flex;
					align-items: center;
					margin-top: 46rpx;

					.text-name {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						width: 150rpx;
						// border: 1rpx solid;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.text-value {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
					}
				}

				.image-ckty {
					width: 322rpx;
					display: flex;
					margin: 0 auto;
				}

				.text-tajs {
					display: flex;
					align-items: center;
					justify-content: center;
					width: 100%;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin: 12rpx 0 60rpx;
				}
			}


		}

		.view-but-group {
			display: flex;
			flex-grow: 0;
			flex-shrink: 0;
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			justify-content: space-between;
			padding: 30rpx 26rpx 0;

			.label-white {
				width: 300rpx;
				height: 88rpx;
				border-radius: 46rpx;
				border: 2rpx solid #CCCBCF;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.label-yellow {
				width: 300rpx;
				height: 88rpx;
				background: #FFC400;
				border-radius: 46rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
	}
</style>