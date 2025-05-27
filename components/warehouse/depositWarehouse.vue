<template>
	<view style="font-family: PingFangSC, PingFang SC;">
		<z-paging :style="{height:props.heightShu+'px'}" class="view-page-warehouse" ref="pagingWarehouse" v-model="items" @query="queryList" :fixed="false" :empty-view-center="false">
			<template #refresher="{refresherStatus}">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #empty>
				<view class="view-empty">
					<image class="image-jsck-no" src="/static/images/consignmentWarehouse/js-ck-no.png"></image>
					<label class="view-tjbb">添加宝贝</label>
					<view style="display: flex; align-items: center; margin-top: 28rpx;">
						<view class="view-jsgz">寄售规则</view>
						<image style="width: 16rpx; height: 24rpx; margin-left: 2rpx;" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
			</template>
			<view v-for="item in items" :key="item.id">
				<view class="loong-big">
					<image class="image-loong" :src="item.imageUrls[0]"></image>
					<view class="loong-right">
						<view class="loong-text-category">{{item.productName}}</view>
						<view class="loong-text-stock">总库存:{{item.stock}}</view>
						<view class="loong-text-price">
							<text style="color: #ABABAB;">总计价格:</text>
							<text style="color: #FF5500;">¥{{item.asset}}</text>
						</view>
						<view class="view-button-box">
							<label class="loong-label">订单</label>
							<label class="loong-label">记录</label>
							<label class="loong-label">详情</label>
						</view>
					</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { warehouseStatistic } from '@/api/product/productTemp.js';
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";

	const props = defineProps({
		heightShu: {
			type: Number,
			default: '0',
		}
	});


	//分页相关参数
	const items = ref([]);
	const pagingWarehouse = ref(null);



	const queryList = (pageNo, pageSize) => {
		warehouseStatistic().then(res => {
			if (res.code == 200) {
				if (!res.data.every(item => item === null)) {
					const newItems = res.data.filter(item => item !== null);
					newItems.forEach(item => {
						item.crownType = '1';
						item.tagLittleList = item.jsonObject.san.countList;
					})
					// pagingWarehouse.value.completeByNoMore([newItems[0]], true);
					pagingWarehouse.value.completeByNoMore([], true);
				} else {

				}
			}
		}).catch(res => {
			pagingWarehouse.value.complete(false);
		})

	};







	onLoad(() => {
		// uni.$on('reloadMyWarehouse', reloadMyWarehouse);
	});

	onUnload(() => {
		// uni.$off('reloadMyWarehouse', reloadMyWarehouse)
	})
</script>


<style scoped lang="scss">
	.view-page-warehouse {
		width: 100%;
		overflow-y: scroll;
		padding-top: 20rpx;
	}

	.view-empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 84rpx;

		.image-jsck-no {
			width: 552rpx;
			height: 410rpx;
		}

		.view-tjbb {
			width: 296rpx;
			height: 76rpx;
			background: #FFC400;
			border-radius: 40rpx;
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-top: 54rpx;
		}

		.view-jsgz {
			font-weight: 400;
			font-size: 26rpx;
			color: #ABABAB;
			line-height: 26rpx;
		}
	}



	.loong-big {
		height: 284rpx;
		background: #FFFFFF;
		box-shadow: 0rpx 6rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
		border-radius: 12rpx;
		display: flex;
		flex-direction: row;
		margin: 0 28rpx 30rpx;

		.image-loong {
			width: 160rpx;
			height: 160rpx;
			border-radius: 12rpx;
			margin-left: 20rpx;
			margin-top: 32rpx;
		}

		.loong-right {
			margin-left: 16rpx;
			margin-top: 32rpx;
			width: 500rpx;

			.loong-text-category {
				font-weight: 600;
				font-size: 30rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.loong-text-stock {
				margin-top: 20rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #C46200;
				line-height: 24rpx;
			}

			.loong-text-price {
				margin-top: 36rpx;
				font-weight: 400;
				font-size: 24rpx;
				line-height: 28rpx;
			}

			.view-button-box {
				margin-top: 34rpx;
				display: flex;
				flex-direction: row;
				justify-content: flex-end;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;

				.loong-label {
					width: 112rpx;
					height: 56rpx;
					border-radius: 12rpx;
					border: 2rpx solid #D8D8D8;
					display: flex;
					justify-content: center;
					align-items: center;
					margin-left: 20rpx;
					margin-right: 20rpx;
				}
			}
		}
	}


</style>