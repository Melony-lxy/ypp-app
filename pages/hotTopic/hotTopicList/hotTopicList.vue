<template>
	<view class="page-hot">
		<view class="view-head">
			<image class="image-back" src="/static/images/head/back_image.png" @click="clickBack"></image>
			<view class="view-title">全部热点</view>
		</view>
		<view class="view-body">
			<image class="img-rdzj" src="/static/images/home/hot-title.png"></image>
			<view class="hot-info">
				<view class="hot-cell" @tap="goToHot(item,'banknote')" v-for="(item,index) in banknoteCategoryVOList">
					<image class="img" :src="item.categoryUrl" mode="aspectFit"></image>
					<view class="top-rank" v-if="index === 0"><text class="top-txt">TOP</text><text class="view-amount">25万+人浏览</text></view>
					<view v-else class="top-rank"></view>
					<view class="title">
						{{item.categoryName}}
						<image class="image-extend" mode="heightFix" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
				<view class="hot-cell" @tap="goToHot(item,'coin')" v-for="(item,index) in souvenirCategoryVOList">
					<image class="img" :src="item.categoryUrl" mode="aspectFit"></image>
					<view style="height: 32rpx;">&nbsp;</view>
					<view class="title">
						{{item.categoryName}}
						<image class="image-extend" mode="heightFix" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
			</view>
		</view>

	</view>
</template>

<script setup>
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { ref, computed } from "vue";
	import { getHotList } from '@/api/publish/publish.js';
	import { testPay } from "../../../api/order/order";
	const banknoteCategoryVOList = ref([]);
	const souvenirCategoryVOList = ref([]);
	const goToHot = (item, moneyType) => {
		let url = ``;
		if (moneyType === 'banknote') {
			url = `/pages/hotTopic/hotTopicOperate/hotTopicIndex?productCategoryId=${item.productCategoryId}` +
				`&productName=${item.categoryName}` +
				`&moneyType=${moneyType}` +
				`&productHeaderPic=${item.adUrl}`;
		} else if (moneyType === 'coin') {
			url = `/pages/hotTopic/hotTopicOperate/hotTopicIndex?categoryId=${item.categoryId}` +
				`&categoryName=${item.categoryName}` +
				`&productCategoryId=${item.productCategoryId}` +
				`&specificationsName=${item.specificationsName}` +
				`&year=${item.year}` +
				`&moneyType=${moneyType}` +
				`&productHeaderPic=${item.adUrl}` +
				`&coinPublishVo=${encodeURIComponent(JSON.stringify(item))}`;
		}

		uni.navigateTo({
			url: url
		});
	};
	const clickBack = () => {
		uni.navigateBack({ delta: 1 })
	}
	onLoad(() => {
		getHotList().then(res => {
			banknoteCategoryVOList.value = res.data.banknoteCategoryVOList || [];
			souvenirCategoryVOList.value = res.data.souvenirCategoryVOList || [];
		});
	});
</script>

<style scoped lang="scss">
	.page-hot {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;

		.view-head {
			width: 100vw;
			height: 206rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			border-bottom: 1rpx solid #D8D8D8;
			position: relative;

			.view-title {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-top: 126rpx;
			}

			.image-back {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 28rpx;
				top: 126rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			display: flex;
			flex-direction: column;
			overflow-y: auto;
			padding: 20rpx 28rpx 30rpx;

			.img-rdzj {
				width: 170rpx;
				height: 36rpx;
				display: flex;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.hot-info {
				display: flex;
				flex-wrap: wrap;

				.hot-cell {
					padding-bottom: 34rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					padding: 36rpx 0 28rpx 0;
					width: 50%;
					border-bottom: 1rpx solid #D8D8D8;

					&:active {
						background: #FAFAFA;
					}

					&:nth-child(2n+1) {
						border-right: 1rpx solid #D8D8D8;
					}

					.img {
						height: 232rpx;
						width: 300rpx;
						display: block;
						margin: 0 auto;
					}

					.top-rank {
						background: #f7f5ef;
						display: inline-block;
						height: 32rpx;
						line-height: 32rpx;
						border-radius: 6rpx;
						font-size: 24rpx;
						margin: 20rpx 24rpx 14rpx;
						margin-right: auto;

						.top-txt {
							display: inline-block;
							background: #272932;
							color: #f3b34c;
							padding: 0 14rpx;
							border-radius: 6rpx 0 0 6rpx;

						}

						.view-amount {
							color: #333;
							padding: 0 18rpx;
						}
					}

					.title {
						margin: 0 24rpx;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 36rpx;
					}

					.image-extend {
						height: 28rpx;
						vertical-align: middle;
					}
				}
			}

		}

	}
</style>