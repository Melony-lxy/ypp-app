<template>
	<view class="view-jsck">
		<view class="view-head-box">
			<view class="head-tou">
				<image @click="backClick" class="image-back" src="/static/images/head/back_image.png"></image>
				<view class="text-jsck">寄售仓库</view>
				<view class="text-guanli" @click="popGlRef.open()">管理</view>
			</view>
		</view>

		<view class="view-js-tou">
			<view class="between-style" style="margin: 28rpx 18rpx  0 24rpx;">
				<view class="text-jsjy">
					寄售交易<text style="font-size: 22rpx;">(人民币CNY)</text>
				</view>
				<view class="center-style">
					<label class="loong-label" @click="clickRecord('')">查看记录</label>
					<text class="text-jsgz" @click="clickJumpJsgz">寄售规则</text>
					<image style="width: 16rpx; height: 24rpx;" src="/static/images/head/brown_kuozhan.png"></image>
				</view>
			</view>
			<view class="view-bai">
				<view class="center-style">
					<view style="display: flex; flex-direction: column;">
						<view class="text-kczj">库存总计(元)</view>
						<view class="text-kczy-zhi">{{ifHaveContent?amount:'--'}}</view>
					</view>
					<view style="display: flex; flex-direction: column; margin-left: 100rpx;">
						<view class="text-jryk">今日盈亏(元)</view>
						<view class="view-up" v-if="ifHaveContent">
							<image class="image-jt" :src="profitAndLossRate>=0?'/static/images/consignmentWarehouse/up.png':'/static/images/consignmentWarehouse/down.png'"></image>
							<text :style="{color: profitAndLossRate>=0?'#FF5500':'#29C96E'}">{{profitAndLossAmount}}({{profitAndLossRate>=0?'+':''}}{{profitAndLossRate}}%)</text>
						</view>
						<view class="view-up" v-else>
							<text style="color: #2C2E3A;">--</text>
						</view>
					</view>
				</view>
				<view style="border-bottom: 2rpx solid #F3F3F3;"></view>
				<view class="between-style">
					<view class="center-style" @click="clickBought" style="position: relative;">
						<image class="image-maidao" src="/static/images/mine/maidao.png"></image>
						<text class="text-mdd">我买到的</text>
						<image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image>
						<text class="text-hong-shu" v-if="buyCount&&buyCount>0">{{buyCount}}</text>
					</view>
					<view class="center-style" @click="clickSold" style="position: relative;">
						<image class="image-maidao" src="/static/images/mine/maichu.png"></image>
						<text class="text-mdd">我卖出的</text>
						<image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image>
						<text class="text-hong-shu" v-if="sellCount&&sellCount>0">{{sellCount}}</text>
					</view>
					<view class="center-style" @click="clickPublish">
						<image class="image-maidao" src="/static/images/mine/fabu.png"></image>
						<text class="text-mdd">我的发布</text>
						<image class="image-extend" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
			</view>
		</view>
		<z-paging class="view-page-warehouse" ref="pagingWarehouse" v-model="items" @query="queryList" :fixed="false" :empty-view-center="false">
			<template #refresher="{refresherStatus}">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #empty>
				<view class="view-empty">
					<image class="image-jsck-no" src="/static/images/consignmentWarehouse/js-ck-no.png"></image>
					<label class="view-tjbb" @click="clickAdd">添加宝贝</label>
					<view style="display: flex; align-items: center; margin-top: 28rpx;">
						<view class="view-jsgz" @click="clickJumpJsgz">寄售规则</view>
						<image style="width: 16rpx; height: 24rpx; margin-left: 2rpx;" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
			</template>
			<view v-for="item in items" :key="item.id">
				<view class="loong-big">
					<image class="image-loong" :src="item.imageUrl" mode="aspectFit"></image>
					<view class="loong-right">
						<view class="loong-text-category">{{item.title}}</view>
						<view class="loong-text-stock">总库存:{{item.stock}}</view>
						<view class="loong-text-price">
							<text style="color: #ABABAB;">总计价格:</text>
							<text style="color: #FF5500;">¥{{item.amount}}</text>
						</view>
					</view>
				</view>
				<view class="view-little-title">
					<view class="text-pz-tou">品种</view>
					<view class="text-cc-tou">持仓</view>
					<view class="text-dqj-tou">当前价</view>
				</view>
				<view v-for="(littleVo,littleIndex) in item.consignStockDetailDTOList">
					<view class="view-little-shuju" v-if="(littleIndex<1)||(ifShowTradeMore&&littleIndex>=1)">
						<view class="text-pz-zhi">{{littleVo.tagName}}</view>
						<view class="text-cc-zhi">{{littleVo.stock}}{{littleVo.unit}}(冻结:{{littleVo.freezeStock}})</view>
						<view class="text-dqj-zhi" :style="{color: littleVo.profitAndLossRate>=0?'#FF5500':'#29C96E'}">{{(littleVo.f9).toFixed(2)}}</view>
					</view>
				</view>
				<view class="view-zk" @click="ifShowTradeMore=!ifShowTradeMore" v-if="item.consignStockDetailDTOList&&item.consignStockDetailDTOList.length>1">
					<text>{{ifShowTradeMore?'收起':'展开'}}</text>
					<image class="image-extend" :style="ifShowTradeMore?'transform: rotate(180deg)':''" src="/static/images/head/extend_down_grey.png"></image>
				</view>
				<view class="view-button-box">
					<label class="loong-label" @click="clickRecord(item?.productCategoryId)">查看记录</label>
					<label class="loong-label-yellow" @click="clickDetail(item.title)">查看详情</label>
				</view>
			</view>
		</z-paging>
		<uni-popup ref="popGlRef" type="right" mask-background-color="rgba(248, 248, 248, 0)">
			<view class="pop-chaxun-sc">
				<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
				<view class="view-box">
					<view class="text-xuanze-zi" @click="clickAdd">
						<image class="image-before" src="/static/images/consignmentWarehouse/fangzi-ru.png"></image>
						添加入库
					</view>
					<view class="text-xuanze-zi" @click="clickTakeDelivery">
						<image class="image-before" src="/static/images/consignmentWarehouse/fangzi-chu.png"></image>
						提货出库
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { ref, computed, onMounted } from "vue";
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import { getInventoryList, refreshConsignLogin } from '@/api/publish/publish.js';
	import { queryStorageOrderCount } from '@/api/order/order.js';
	import config from '@/config.js';
	const globalConfig = ref(config);

	const intervalLoginTimer = ref(null);

	//分页相关参数
	const items = ref([]);
	const pagingWarehouse = ref(null);
	const ifHaveContent = ref(false);

	const profitAndLossAmount = ref(0);
	const profitAndLossRate = ref(0);
	const amount = ref(0);

	const buyCount = ref(0);
	const sellCount = ref(0);

	const littleList = ref([
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: 899.00 },
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: 899.00 },
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: -899.00 },
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: 899.00 },
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: 899.00 },
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: -899.00 },
		{ name: '龙蛇全同号通货', allCount: 9800, freezeCount: 80, price: 899.00 },
	]);
	const ifShowTradeMore = ref(false);

	const queryList = (pageNo, pageSize) => {
		getInventoryList().then(res => {
			if (res.code == 200) {
				profitAndLossAmount.value = res.data.profitAndLossAmount || 0;
				profitAndLossRate.value = res.data.profitAndLossRate || 0;
				amount.value = res.data.amount || 0;
				const consignStockDetailWrapperList = res.data.consignStockDetailWrapperList || [];
				consignStockDetailWrapperList.forEach(p => {
					p.imageUrl = p.consignStockDetailDTOList[0]?.imageUrl;
					p.productCategoryId = p.consignStockDetailDTOList[0]?.productCategoryId;
				})
				pagingWarehouse.value.completeByNoMore(consignStockDetailWrapperList || [], true);
				ifHaveContent.value = true;
			}
		}).catch(res => {
			pagingWarehouse.value.complete(false);
		})

	};

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	}

	const clickDetail = (productName) => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/productTagList/productTagList?productName=' + productName
		})
	}
	const clickRecord = (productCategoryId) => {
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/record/record?productCategoryId=${productCategoryId}`
		})
	}


	const popGlRef = ref(null);
	const clickAdd = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/addWarehouse/addWarehouse'
		})
		popGlRef.value.close();
	}
	const clickTakeDelivery = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/takeDelivery/takeDelivery'
		})
		popGlRef.value.close();
	}
	const clickBought = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/myBought/myBought'
		})
	}
	const clickSold = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/mySold/mySold'
		})
	}
	const clickPublish = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/myPublish/myPublish'
		})
	}
	const clickJumpJsgz = () => {
		let site = globalConfig.value.appInfo.agreements[7]
		uni.navigateTo({
			url: `/pages/common/webview/index?title=${site.title}&url=${site.url}`
		})
	}
	const initData = () => {
		queryStorageOrderCount().then(res => {
			buyCount.value = res.data.buyerTotalCount;
			sellCount.value = res.data.sellerTotalCount;
		});
	}
	onShow(() => {
		initData();
	})
	onLoad(() => {
		if (!intervalLoginTimer.value) {
			intervalLoginTimer.value = setInterval(() => {
				refreshConsignLogin();
			}, 10 * 1000)
		}
	});

	onUnload(() => {
		if (intervalLoginTimer.value) {
			clearInterval(intervalLoginTimer.value);
		}
	});
</script>

<style scoped lang="scss">
	.between-style {
		display: flex;
		justify-content: space-between;
	}

	.center-style {
		display: flex;
		align-items: center;
	}

	.view-jsck {
		display: flex;
		flex-direction: column;
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;

		.loong-label {
			display: flex;
			justify-content: center;
			align-items: center;

			width: 168rpx;
			height: 56rpx;
			border-radius: 28rpx;
			border: 2rpx solid #D8D8D8;
			font-weight: 400;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			margin-right: 24rpx;
		}

		.view-head-box {
			width: 100vw;
			height: 491rpx;
			background: url(/static/images/consignmentWarehouse/jsck-background.png);
			background-size: contain;
			// border: 1rpx solid;

			.head-tou {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 120rpx;
				position: relative;

				.image-back {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
				}

				.text-jsck {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.text-guanli {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					position: absolute;
					right: 28rpx;
				}
			}


		}

		.view-js-tou {
			margin: -286rpx 28rpx 0;
			height: 312rpx;
			background: url(/static/images/consignmentWarehouse/ck-jc-di.png);
			background-size: contain;
			display: flex;
			flex-direction: column;

			.text-jsjy {
				font-weight: 600;
				font-size: 28rpx;
				color: #BF7D2B;
				line-height: 28rpx;
			}

			.text-jsgz {
				font-weight: 400;
				font-size: 24rpx;
				color: #BF7D2B;
				line-height: 24rpx;
			}



			.view-bai {
				height: 224rpx;
				background: #FFFFFF;
				border-radius: 38rpx 12rpx 38rpx 12rpx;
				margin: 20rpx 12rpx;
				padding: 36rpx 20rpx 30rpx;
				display: flex;
				flex-direction: column;
				justify-content: space-between;

				.text-kczy-zhi {
					font-weight: bold;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.text-kczj {
					font-weight: 400;
					font-size: 20rpx;
					color: #ABABAB;
					line-height: 20rpx;
					margin-bottom: 8rpx;
				}

				.text-jryk {
					font-weight: 400;
					font-size: 20rpx;
					color: #ABABAB;
					line-height: 20rpx;
					margin-bottom: 8rpx;
				}

				.view-up {
					font-family: DINAlternate, DINAlternate;
					font-weight: bold;
					font-size: 26rpx;
					line-height: 26rpx;
					display: flex;
					align-items: center;

					.image-jt {
						width: 14rpx;
						height: 20rpx;
						margin-right: 4rpx;
					}
				}

				.image-maidao {
					width: 34rpx;
					height: 34rpx;
				}

				.text-mdd {
					font-weight: 400;
					font-size: 22rpx;
					color: #2C2E3A;
					line-height: 22rpx;
					margin-left: 4rpx;
				}

				.image-extend {
					width: 12rpx;
					height: 20rpx;
					margin-left: 4rpx;
				}

				.text-hong-shu {
					top: -10rpx;
					right: 10rpx;
					position: absolute;
					background: #FF5500;
					color: #FFFFFF;
					height: 28rpx;
					min-width: 28rpx;
					line-height: 28rpx;
					border-radius: 28rpx;
					font-size: 22rpx;
					display: inline-block;
					text-align: center;
					padding: 0 2rpx;
					box-sizing: border-box;
				}
			}
		}

		.view-page-warehouse {
			flex: 1;
			display: flex;
			margin-top: 20rpx;
			background: #FFFFFF;
			border-radius: 32rpx 32rpx 0rpx 0rpx;
			overflow-y: scroll;
			padding-top: 20rpx;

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
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				flex-direction: row;
				margin: 0 28rpx;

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
				}
			}

			.view-little-title {
				display: flex;
				font-weight: 400;
				font-size: 24rpx;
				color: #C7C7C7;
				line-height: 24rpx;
				margin: 20rpx 28rpx 16rpx;

				.text-pz-tou {
					width: 40%;
				}

				.text-cc-tou {
					width: 30%;
					text-align: right;
				}

				.text-dqj-tou {
					width: 30%;
					text-align: right;
				}
			}

			.view-little-shuju {
				display: flex;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				margin: 0 28rpx 24rpx;
				padding-bottom: 26rpx;
				border-bottom: 1rpx solid #F3F3F3;

				.text-pz-zhi {
					width: 40%;
				}

				.text-cc-zhi {
					width: 30%;
					text-align: right;
				}

				.text-dqj-zhi {
					width: 30%;
					text-align: right;
				}
			}


			.view-zk {
				margin: 0 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				// border: 1rpx solid;
				margin-top: -26rpx;

				.image-extend {
					width: 24rpx;
					height: 16rpx;
				}
			}

			.view-button-box {
				margin-top: 34rpx;
				display: flex;
				flex-direction: row;
				justify-content: flex-end;
				border-bottom: 2rpx solid #F3F3F3;
				margin: 0 28rpx;
				padding: 28rpx 0;

				.loong-label-yellow {
					display: flex;
					justify-content: center;
					align-items: center;

					width: 168rpx;
					height: 56rpx;
					background: #FFC400;
					border-radius: 28rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
				}
			}

		}

		.pop-chaxun-sc {
			display: flex;
			flex-direction: column;

			margin-right: 26rpx;
			margin-top: 172rpx;

			.view-box {
				background: #F8F8F8;
				box-shadow: 0rpx 10rpx 16rpx 0rpx rgba(44, 46, 59, 0.16);
				border-radius: 8rpx;
				display: flex;
				flex-direction: column;
				padding-top: 20rpx;
				padding-bottom: 20rpx;
				margin-top: -2rpx;
			}

			.image-heijian {
				width: 20rpx;
				height: 14rpx;
				margin-left: 200rpx;
			}

			.image-before {
				width: 34rpx;
				height: 32rpx;
				margin-right: 14rpx;
			}

			.text-xuanze-zi {
				flex-grow: 0;
				flex-shrink: 0;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				height: 70rpx;
				padding-left: 28rpx;
				margin-top: 5rpx;
				display: flex;
				align-items: center;
				width: 242rpx;

				// 点击时的样式
				&:active {
					background: #EEEEEE;
				}
			}
		}
	}
</style>