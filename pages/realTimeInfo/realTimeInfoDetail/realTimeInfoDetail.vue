<template>
	<view class="view-page">
		<view class="view-header" id="touId" :style="{ opacity: headerOpacity, pointerEvents: headerOpacity<0.2 ? 'none' : 'auto' }">
			<image v-if="headerOpacity>=0.2" @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">咨讯详情</text>
		</view>
		<image v-if="headerOpacity<0.2" @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />

		<scroll-view class="view-body" :enable-flex="true" :scroll-y="true" @scroll="scrollMethod">
			<view class="view-lunbo" v-if="ifImage">
				<swiper style="height: 100%; width: 100%;" :indicator-dots="true" indicator-color="rgba(216, 216, 216)" indicator-active-color="rgba(255, 196, 0)">
					<swiper-item v-for="(item,index) in imageLinks">
						<image class="image-ge" :src="item" mode="aspectFit" @click="previewImageClick(index)"></image>
					</swiper-item>
				</swiper>
			</view>
			<view style="height: 206rpx;" v-if="!ifImage"></view>
			<view class="view-title">{{title}}</view>
			<view class="view-time">{{time}} 来源:网络</view>
			<view v-if="brief&&brief.length>0" class="view-nrgy-box">
				<view class="between-style" style="margin: 18rpx 16rpx 0;">
					<view class="text-nrgy">内容摘要</view>
					<view class="text-zxzb">*该标签由AI识别，内容仅供参考，请仔细甄别</view>
				</view>
				<view v-for="(item,index) in brief">
					<view class="center-style" style="margin: 20rpx; 0 0 16rpx" v-if="(!ifExtend&&index<=2)||ifExtend">
						<view class="text-tag-zx">{{item.tag}}</view>
						<view class="text-price-zx">¥{{item.price}}</view>
						<view class="text-price-zx">数量{{item.quantity}}</view>
					</view>
				</view>
				<view class="view-zkgd" @click="clickExtend()" v-if="brief&&brief.length>3">
					{{ifExtend?'收起':'展开更多'}}
					<image :class="['image-zkgd', ifExtend ? 'rotate-180' : '']" src="/static/images/hotTopic/extend_more.png"></image>
				</view>
			</view>
			<view class="view-look">
				<rich-text :nodes="contentWithStyle" class="rich-text"></rich-text>
			</view>
		</scroll-view>
	</view>
</template>

<script setup>
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { ref, nextTick, onMounted, getCurrentInstance } from 'vue';
	const instance = getCurrentInstance();

	const topVo = ref(0);
	const headerOpacity = ref(0);
	const ifExtend = ref(false);
	const brief = ref([]);
	const imageLinks = ref([]);
	const title = ref('');
	const time = ref('');
	const content = ref('');
	const contentWithStyle = ref('');
	const ifImage = ref(false);

	const previewImageClick = (index) => {
		let urls = [...imageLinks.value];
		uni.previewImage({
			current: urls[index],
			urls: urls
		});
	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickExtend = () => {
		ifExtend.value = !ifExtend.value;
	}

	const scrollMethod = (e) => {
		if (ifImage.value) {
			const scrollTop = e.detail.scrollTop;
			if (scrollTop < topVo.value) {
				headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
			} else {
				if (headerOpacity.value < 1) {
					headerOpacity.value = 1;
				}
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
		let temp = JSON.parse(decodeURIComponent(options.objVo));
		content.value = temp.content;
		imageLinks.value = temp.imageLinks || [];
		ifImage.value = Boolean(imageLinks.value && imageLinks.value.length > 0);
		if (!ifImage.value) {
			headerOpacity.value = 1;
		}
		brief.value = temp.brief;
		title.value = temp.title;
		time.value = temp.time;
		contentWithStyle.value = temp.contentWithStyle;

		contentWithStyle.value = contentWithStyle.value
			// 1. 去掉所有 font-family 和 font-size
			.replace(/(?:font-family|font-size)\s*:[^;"]*;?/gi, '')
			// 2. 去掉原有的 img style
			.replace(/<img\b([^>]*)\sstyle="[^"]*"/g, '<img$1')
			// 3. 给 img 标签加上新的样式和居中
			.replace(/<img\b([^>]*)/g, '<img$1 style="display:block;margin:20rpx auto;max-width:670rpx;height:auto;"')
			// 4. 处理font大小和family
			.replace(/<font([^>]*)(face|size)="[^"]*"/gi, '<font$1');
	})
</script>

<style lang="scss" scoped>
	.center-style {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.between-style {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.view-page {
		width: 100vw;
		height: 100vh;
		background: #FFFFFF;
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
			height: 100vh;
			overflow-y: auto;
			display: flex;
			flex-direction: column;
			padding-bottom: 50rpx;

			.view-lunbo {
				width: 100vw;
				height: 546rpx;

				.image-ge {
					width: 100%;
					height: 100%;
					background: rgba(255, 248, 222, 0.82);
				}
			}

			.view-title {
				font-weight: 600;
				font-size: 40rpx;
				color: #2C2E3A;
				line-height: 54rpx;
				margin: 16rpx 28rpx;
			}

			.view-time {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				margin-left: 28rpx;
			}

			.view-nrgy-box {
				border-top: 4rpx solid #FCEAAF;
				width: 694rpx;
				// height: 294rpx;
				background: #FBFBFB;
				border-radius: 12rpx;
				margin: 20rpx 28rpx;
				padding-bottom: 12rpx;

				.text-nrgy {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-zxzb {
					font-weight: 400;
					font-size: 20rpx;
					color: #ABABAB;
					line-height: 20rpx;
				}

				.text-tag-zx {
					height: 46rpx;
					width: auto;
					padding: 12rpx 14rpx;
					background: #FFF7EF;
					border-radius: 8rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 400;
					font-size: 22rpx;
					color: #D38400;
					line-height: 22rpx;
				}

				.text-price-zx {
					height: 46rpx;
					width: auto;
					padding: 12rpx 14rpx;
					background: #FFF5F6;
					border-radius: 8rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: 400;
					font-size: 22rpx;
					color: #FF5500;
					line-height: 22rpx;
					margin-left: 12rpx;
				}

				.view-zkgd {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 34rpx;
					margin-top: 12rpx;
					display: flex;
					align-items: center;
					justify-content: center;

					.image-zkgd {
						width: 24rpx;
						height: 16rpx;
						transition: transform 0.3s ease;

						&.rotate-180 {
							transform: rotate(180deg);
						}
					}
				}
			}

			.view-look {
				display: flex;
				flex-direction: column;
				padding-left: 32rpx;
				padding-right: 32rpx;
				overflow-y: visible;

				:deep(.rich-text) {
					font-size: 28rpx;
					font-family: PingFangSC, PingFang SC !important;

					p,
					div,
					span {
						font-weight: 400;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 42rpx;
						white-space: normal !important;
						word-break: break-all;
					}

					h1 {
						font-size: 36rpx;
					}

					h2 {
						font-size: 32rpx;
					}
				}
			}
		}
	}
</style>