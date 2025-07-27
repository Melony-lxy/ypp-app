<template>
	<view class="page-add">
		<view class="view-head">
			<view class="between-style">
				<image @click="backClick" class="image-close" src="/static/images/head/close.png"></image>
				<view class="text-tjrk">添加入库</view>
			</view>
			<button @tap="tapNext">下一步</button>
		</view>
		<view class="view-body">
			<view class="card-box">
				<view class="between-style">
					<view class="name-h1">添加寄售品种</view>
					<view class="text-little-grey">*目前仅支持这一个品种，更多品种请敬请期</view>
				</view>
				<view class="view-pz-box">
					<view>
						<view class="view-fist-box">
							<view class="text-label-bq">贵金属纪念币</view>
							<view class="view-zhan"></view>
						</view>
					</view>
					<view class="view-box-bq">
						<view class="text-label-bq">国家宝藏(统一气象)</view>
					</view>
				</view>
			</view>
			<view class="card-box" style="padding-bottom: 38rpx;">
				<view class="name-h1">添加参数</view>
				<view class="between-style little-hang">
					<view class="between-style">
						<view class="text-black">单位</view>
						<!-- <view class="text-little-grey" style="margin-left: 8rpx;">1对=龙蛇各一张</view> -->
					</view>
					<view class="text-grey">套</view>
				</view>
				<view class="between-style" style="margin-top: 34rpx;">
					<view class="text-black">标签/数量</view>
					<!-- <view class="text-little-grey" style="margin-left: 8rpx;">例:散钞一对请填1，标十一组请填10</view> -->
				</view>
				<view class="between-style big-hang" v-for="(item,index) in tagList">
					<view v-if="item.enabled" class="center-style" :class="item.ifSelect?'view-bq':'view-bq-no'">{{item.tagName}}</view>
					<view v-if="!item.enabled" class="center-style view-bq-no" style="color: #ABABAB;">{{item.tagName}}</view>
					<view class="view-shu-add" v-if="item.enabled">
						<image :src="`/static/images/consignmentWarehouse/subtract${item.quantity==0?'-none':''}.png`" @click="clickSubtract(item)"></image>
						<view>{{item.quantity}}{{item.consecutiveType==2&&item.quantity>0?'0':''}}</view>
						<image src="/static/images/consignmentWarehouse/add.png" @click="clickAdd(item)"></image>
					</view>
					<view v-if="!item.enabled" style="font-size: 22rpx;">*当前标签未开通入库</view>
				</view>
			</view>
			<!-- <view class="text-jxcpfh">*寄售藏品需符合：</view>
			<view class="text-pf">全品裸钞、PMG68分以上、ACG67+分以上、PCGS69分以上</view> -->
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import { consign, getConsignCategory } from '@/api/publish/publish.js';

	const quantity = ref(0);
	const tagList = ref([]);

	const backClick = () => {
		uni.navigateBack({
			delta: 1
		})
	};
	const tapNext = () => {
		let jumpList = [];
		tagList.value.forEach(p => {
			if (p.ifSelect) {
				jumpList.push({
					productName: p.productName,
					consignCategoryId: p.id,
					productCategoryId: p.productCategoryId,
					consecutiveType: p.consecutiveType,
					tagName: p.tagName,
					count: p.quantity,
					unit: p.unit
				})
			}
		});
		if (jumpList.length === 0) {
			uni.showToast({
				icon: 'none',
				title: '请至少选择一个标签'
			})
			return
		};
		let objStr = encodeURIComponent(JSON.stringify(jumpList))
		uni.redirectTo({
			url: `/pages/consignmentWarehouse/deliverGoodsDetail/deliverGoodsDetail?objStr=${objStr}`
		})
	};

	const clickAdd = (item) => {
		item.quantity++;
		item.ifSelect = true;
	};
	const clickSubtract = (item) => {
		if (item.quantity <= 0) {
			return
		} else {
			item.quantity--;
			if (item.quantity === 0) {
				item.ifSelect = false;
			}
		}
	};


	onLoad(() => {
		consign().then(res => {
			res.data.forEach(p => {
				p.quantity = 0;
				p.ifSelect = false;
			})
			tagList.value = res.data;
			console.log("res: " + JSON.stringify(res));
		});
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}


	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.page-add {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 228rpx;
			background: #FFFFFF;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 100rpx 28rpx 0;

			.image-close {
				width: 36rpx;
				height: 36rpx;
			}

			.text-tjrk {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 28rpx;
			}

			button {
				// width: 140rpx;
				height: 56rpx;
				background: #FFC400;
				border-radius: 28rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 0;

				&:after {
					display: none;
				}
			}

		}

		.view-body {
			width: 100vw;
			display: flex;
			flex-direction: column;
			flex: 1;
			overflow-y: auto;

			.card-box {
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 32rpx 20rpx 0;
				margin: 20rpx 28rpx 0;
				flex-grow: 0;
				flex-shrink: 0;

				.name-h1 {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}


				.little-hang {
					height: 100rpx;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.big-hang {
					height: 110rpx;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.text-black {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}


				.text-grey {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.text-little-grey {
					font-weight: 400;
					font-size: 22rpx;
					color: #ABABAB;
					line-height: 22rpx;
				}


				.view-bq {
					padding: 16rpx 20rpx;
					background: #FFF0DC;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
				}

				.view-bq-no {
					padding: 16rpx 20rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.view-shu-add {
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 214rpx;
					height: 60rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 0 8rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

					image {
						width: 40rpx;
						height: 40rpx;
					}
				}


				.view-pz-box {
					display: flex;
					flex-direction: column;
					margin-top: 22rpx;
					margin-bottom: 32rpx;

					.view-fist-box {
						display: inline-flex;
						flex-direction: column;
						align-items: center;
					}

					.view-zhan {
						margin-top: 5rpx;
						width: 0;
						height: 0;
						border-left: 16rpx solid transparent;
						border-right: 16rpx solid transparent;
						border-bottom: 16rpx solid #f8f8f8;
					}

					.text-label-bq {
						height: 50rpx;
						background: #FFF0DC;
						border-radius: 12rpx;
						padding: 12rpx 28rpx;
						display: inline-flex;
						align-items: center;
						justify-content: center;
						font-weight: 600;
						font-size: 26rpx;
						color: #BF7D00;
						line-height: 26rpx;
					}

					.view-box-bq {
						height: 110rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						display: flex;
						width: auto;
						padding: 30rpx 20rpx 0;
					}
				}
			}



			.text-jxcpfh {
				font-weight: 400;
				font-size: 22rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 28rpx;
				margin-top: 10rpx;
			}

			.text-pf {
				font-weight: 400;
				font-size: 22rpx;
				color: #FF5500;
				line-height: 34rpx;
				margin-left: 28rpx;
			}

		}


	}
</style>