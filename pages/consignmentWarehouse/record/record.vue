<template>
	<view class="page-record">
		<view class="view-head">
			<view class="view-tou">
				<image class="image-back" src="/static/images/head/back_image.png"></image>
				<view class="view-tou-name">记录</view>
			</view>
			<view class="view-xuan">
				<view class="view-xuan-box" @click="checkTab(0)">
					<view :class="xuanType===0?'view-xuan-name':'view-no-xuan-name'">入库记录</view>
					<view :class="xuanType===0?'view-yellow':'view-no-yellow'"></view>
				</view>
				<view class="view-xuan-box" @click="checkTab(1)">
					<view :class="xuanType===1?'view-xuan-name':'view-no-xuan-name'">提货记录</view>
					<view :class="xuanType===1?'view-yellow':'view-no-yellow'"></view>
				</view>
			</view>
		</view>
		<z-paging class="view-paging" ref="pagingRecord" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view v-for="(item,index) in dataList">
				<view class="view-record-box">
					<view style="display: flex;">
						<image class="image-ls"></image>
						<view style="display: flex; flex-direction: column;">
							<view class="view-black">龙/蛇贺岁纪念钞(8同号)</view>
							<view class="view-grey">数量:10对</view>
							<view class="view-grey">标签:通货散对</view>
							<view class="view-little-grey">2025-05-19 12:12:35</view>
						</view>
					</view>
					<image v-if="index%7==0" class="image-zhang" src="/static/images/consignmentWarehouse/yi-ruku.png" mode="heightFix"></image>
					<image v-if="index%7==0" class="image-left-tou" src="/static/images/consignmentWarehouse/wai-dai-fahuo.png" mode="heightFix"></image>
					<view class="text-24-hour">*平台将在72小时内完成藏品的验货与入库流程</view>
					<view class="text-cs">预约已超时</view>
					<view class="view-button-box">
						<label class="label-yellow">完成提货</label>
						<label class="label-white">查看物流</label>
					</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const xuanType = ref(0);
	const pagingRecord = ref(null);
	const dataList = ref([]);

	const checkTab = (type) => {
		xuanType.value = type;
		pagingRecord.value.reload();
	}

	const queryList = (pageNo, pageSize) => {
		const newItems = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
		pagingRecord.value.completeByNoMore(newItems, false);
	}
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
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

	.page-record {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

		.view-head {
			width: 100vw;
			// height: 252rpx;
			background: #FFFFFF;

			.view-tou {
				display: flex;
				align-items: center;
				justify-content: center;
				position: relative;
				height: 50rpx;
				margin-top: 126rpx;

				.image-back {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
				}

				.view-tou-name {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}
			}

			.view-xuan {
				margin-top: 46rpx;
				display: flex;
				margin-bottom: 4rpx;


				.view-xuan-box {
					display: flex;
					flex-direction: column;
					align-items: center;
					margin: 0 auto;
				}

				.view-xuan-name {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-no-xuan-name {
					font-weight: 400;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
					margin-top: 4rpx;
				}

				.view-yellow {
					width: 52rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 4rpx;
					margin-top: 4rpx;
				}

				.view-no-yellow {
					width: 52rpx;
					height: 8rpx;
					border-radius: 4rpx;
					margin-top: 4rpx;
				}
			}
		}

		.view-paging {
			flex: 1;
			width: 100vw;
			padding: 0 28rpx;

			.view-record-box {
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 28rpx 20rpx;
				margin-top: 20rpx;
				position: relative;

				.image-ls {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					border: 1rpx solid;
					margin-right: 16rpx;
				}

				.view-black {
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.view-grey {
					font-weight: 400;
					font-size: 26rpx;
					color: #656565;
					line-height: 26rpx;
					margin-top: 18rpx;
				}

				.view-little-grey {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 16rpx;
				}

				.text-24-hour {
					font-weight: 400;
					font-size: 24rpx;
					color: #BF7D2B;
					line-height: 24rpx;
					margin-top: 20rpx;
				}

				.text-cs {
					font-weight: 400;
					font-size: 26rpx;
					color: #FF5500;
					line-height: 26rpx;
					margin-top: 20rpx;
				}

				.image-zhang {
					height: 120rpx;
					position: absolute;
					right: 20rpx;
					top: 32rpx;
				}

				.image-left-tou {
					height: 48rpx;
					position: absolute;
					left: 0;
					top: 0;
				}

				.view-button-box {
					display: flex;
					flex-direction: row-reverse;
					column-gap: 24rpx;

					.label-yellow {
						padding: 14rpx 28rpx;
						background: #FFC400;
						border-radius: 28rpx;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: inline-flex;
					}

					.label-white {
						padding: 14rpx 28rpx;
						border-radius: 28rpx;
						border: 2rpx solid #D8D8D8;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						display: inline-flex;
					}
				}

			}
		}
	}
</style>