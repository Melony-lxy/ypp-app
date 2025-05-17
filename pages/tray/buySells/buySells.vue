<template>
	<view class="view-buy-sell">
		<view class="view-header">
			<view class="center-style view-title">
				<image src="/static/images/tray/back_image.png" @click="clickBack()"></image>
				{{tagName}}{{spec}}/{{productCategoryType==='grail_sell'?'出售':'求购'}}
			</view>
			<view class="center-style view-price-box">
				<text>单价</text>
				<text>¥{{price}}</text>
				<text>数量 {{count}}{{countUnit}}</text>
			</view>
		</view>

		<z-paging class="view-paging" ref="pagingBuySell" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-box" v-for="(item,index) in dataList" @click="clickJumpDetail(item.publishId)">
				<view class="between-style">
					<view class="between-style">
						<text class="text-black">{{item.productName}}</text>
						<image class="image-dun" src="/static/images/information/bzj.png" mode="heightFix"></image>
						<image class="image-dun" src="/static/images/information/dbjy.png" mode="heightFix"></image>
					</view>
					<image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image>
				</view>
				<view class="view-spxq text-grey">{{item.descriptionDetails}}</view>
				<view class="between-style">
					<text class="text-red">¥{{item.sumPrice}}</text>
					<text class="text-grey">{{item.count}}{{item.unit}}</text>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { getGrailPublishList } from '@/api/publish/publish.js';

	const pagingBuySell = ref(null);
	const dataList = ref([]);
	const spec = ref('');
	const productCategoryType = ref('');
	const tagName = ref('');
	const banknoteType = ref(0);
	const consecutiveType = ref(1);
	const grailPublishStatisticDTO = ref({});

	const price = ref('');
	const count = ref('');
	const countUnit = ref('');

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		})
	}
	const clickJumpDetail = (publishId) => {
		if(productCategoryType.value==='grail_purchase'){
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderType=16`
			})
		}else if(productCategoryType.value==='grail_sell'){
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${publishId}`
			})
		}
	}

	const queryList = (pageNo, pageSize) => {
		getGrailPublishList({
			type: banknoteType.value,
			consecutiveType: consecutiveType.value,
			spec: spec.value,
			tagName: tagName.value,
			productCategoryType: productCategoryType.value,
			grailPublishStatisticDTO: grailPublishStatisticDTO.value
		}).then(res => {
			if (res.code == 200) {
				const newItems = res.data || [];
				pagingBuySell.value.completeByNoMore(newItems, true);
			}
		}).catch(res => {
			pagingBuySell.value.complete(false);
		})
	}
	onLoad((options) => {
		spec.value = options.spec || '';
		banknoteType.value = options.banknoteType || '';
		consecutiveType.value = Number(options.consecutiveType || '');
		tagName.value = options.tagName || '';
		productCategoryType.value = options.productCategoryType || '';
		grailPublishStatisticDTO.value = JSON.parse(decodeURIComponent(options.grailPublishStatisticDTO));
		price.value = grailPublishStatisticDTO.value.price;
		count.value = grailPublishStatisticDTO.value.count;
		countUnit.value = grailPublishStatisticDTO.value.countUnit;
		// console.log("grailPublishStatisticDTO.value: " + JSON.stringify(grailPublishStatisticDTO.value));
	});
</script>

<style scoped lang="scss">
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

	.view-buy-sell {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;

		.view-header {
			width: 100vw;
			height: 254rpx;
			background: #FFFFFF;

			.view-title {
				height: 50rpx;
				margin-top: 118rpx;
				// border: 1rpx solid;

				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;

				image {
					width: 48rpx;
					height: 48rpx;
					margin: 0 16rpx;
				}
			}

			.view-price-box {
				height: 30rpx;
				margin-top: 42rpx;
				padding-left: 28rpx;
				// border: 1rpx solid;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;

				text:nth-child(2) {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin: 0 28rpx 0 2rpx;
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-box {
				height: 198rpx;
				margin-top: 20rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 30rpx 20rpx;

				.text-black {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.text-red {
					font-weight: 600;
					font-size: 34rpx;
					color: #FF5500;
					line-height: 34rpx;
				}

				.image-extend {
					width: 12rpx;
					height: 20rpx;
				}

				.image-dun {
					width: 30rpx;
					height: 30rpx;
					margin: 0 0 0 12rpx;
				}

				.view-spxq {
					margin: 24rpx 0;
					overflow: hidden;
					white-space: nowrap;
					text-overflow: ellipsis;
				}
			}
		}
	}
</style>