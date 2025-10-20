<template>
	<view>
		<z-paging class="view-page" :auto="props.selfTabIndex==0" :default-page-no="0" ref="pagingMineWater" :refresher-enabled="false" :to-bottom-loading-more-enabled="false" :scrollable="false" @query="queryList" v-model="virtualList" @contentHeightChanged="contentHeightChangedMethod">
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-pb-cs">
				<view class="view-left-right-bx" :key="indexPb" :id="`pbId${indexPb}`" v-for="(columnList,indexPb) in bigColumnList">
					<view v-for="(item,index) in columnList" :key="index" @click="goToProductDetail(item.id)">
						<view class="view-sp-box" v-if="item&&item.image">
							<view class="view-image-cj">
								<image class="image-sp-ge" :src="item.image" mode="widthFix" @load="loadMethod" />
							</view>
							<view class="chao-mark" v-if="item.identifyType">{{ map_identifyType[item.identifyType] }}</view>
							<view class="text-box" v-if="props.selfTabIndex == 0">
								<view class="text-productname">{{ item.productName }}</view>
								<view class="guarantee-row">
									<image v-if="item.needTradeMargin" class="zan-icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
									<image v-if="item.transactionMode" class="zan-icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
									<view class="text-desc">{{ item.descriptionDetails }}</view>
								</view>
								<view class="detail-row">
									<text>单价:{{ (item.totalSellingPrice/item.souvenirCoinNumber).toFixed(2) || 0 }}</text>
									<text>{{ item.souvenirCoinNumber }}{{ item.unit ? item.unit : '张' }}</text>
								</view>
								<view class="price-total-row">
									<text class="text-yang">¥</text>
									<text>{{ item.totalSellingPrice }}</text>
								</view>
							</view>
							<view class="text-box" v-if="props.selfTabIndex == 1">
								<view class="text-productname">{{ item.productName }}</view>
								<view class="guarantee-row">
									<image v-if="item.needTradeMargin" class="zan-icon" src="/static/images/information/bzj.png" mode="heightFix"></image>
									<image v-if="item.transactionMode" class="zan-icon" src="/static/images/information/dbjy.png" mode="heightFix"></image>
									<view class="text-desc">{{ item.descriptionDetails }}</view>
								</view>
								<view class="detail-row">
									<text>单价:{{ item.transactionUnitPrice }}</text>
									<text>{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</text>
								</view>
								<view class="price-total-row">
									<text class="text-yang">¥</text>
									<text>{{ item.totalPrice }}</text>
								</view>
							</view>
						</view>

					</view>
				</view>
			</view>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref, onMounted, getCurrentInstance, watch } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { publishOrderMe, purchaseOrderPage } from '@/api/publish/publish.js';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import { getMoneyImgUrl, getPublishPackageItemDTOList } from '@/utils/common';
	const instance = getCurrentInstance().proxy;

	const props = defineProps({
		selfTabIndex: {
			type: Number,
			default: 0,
		},
		currentTabIndex: {
			type: Number,
			default: 0,
		}
	});
	const emit = defineEmits(['setParentHeight']);

	const ifFirstOnload = ref(true);
	const ifFirstJiazai = ref(true);

	//瀑布流
	const map_identifyType = ref({ 1: '散钞', 2: '标十', 3: '标百', 4: '多规格' });
	const pagingMineWater = ref(null);
	const virtualList = ref([]);
	const ifLoaded = ref(false);
	const leftColumnListSize = ref(0);
	const rightColumnListSize = ref(0);
	const bigColumnList = ref([
		[],
		[]
	]);

	watch(() => props.currentTabIndex, (newVal, oldVal) => {
		if (newVal == props.selfTabIndex) {
			if (pagingMineWater.value && ifFirstJiazai.value) {
				pagingMineWater.value.reload();
				ifFirstJiazai.value = false;
			}
		}
	});


	const queryList = async (pageNo, pageSize) => {
		try {
			const params = { pageNum: pageNo, pageSize: pageSize }
			if (props.selfTabIndex == 0) params.orderStatus = 0

			let res = null;
			if (props.selfTabIndex == 0) res = await publishOrderMe(params);
			if (props.selfTabIndex == 1) res = await purchaseOrderPage(params);

			if (res.code == 200) {
				const data = res.data
				if (data.hasContent) {
					const list = data.rows || []
					list.forEach(item => {
						if (props.selfTabIndex == 0) {
							item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png';
						} else if (props.selfTabIndex == 1) {
							item.image = getMoneyImgUrl(item.productCategoryId, item.specItemList) || '/static/images/common/logo-big.png';
						}
					})
					await pagingMineWater.value.completeByNoMore(list, !data.hasNext)
					ifLoaded.value = true;
					dealNextImage();
				} else {
					console.log('没有内容进来了');
					pagingMineWater.value.complete([])
				}
			} else {
				pagingMineWater.value.complete([])
			}
		} catch (error) {
			console.error('查询列表失败:', error);
			// 发生错误时，清空列表并显示错误状态
			pagingMineWater.value.complete([]);
		}
	}

	const contentHeightChangedMethod = (e) => {
		// emit('setParentHeight', { index: props.currentTabIndex, height: e })
	}

	//计算瀑布流高度并分配图片
	const dealNextImage = () => {
		if (leftColumnListSize.value == 0) {
			leftColumnListSize.value += 1;
			bigColumnList.value[0].push(virtualList.value[0]);
		} else {
			const query = uni.createSelectorQuery().in(instance);
			if (!query) return
			query.selectAll("#pbId0, #pbId1").boundingClientRect((data) => {
				if (!data || data.length == 0) return
				let leftHeight = Number(data[0].height);
				let rightHeight = Number(data[1].height);
				if (leftHeight <= rightHeight) {
					bigColumnList.value[0].push(virtualList.value[leftColumnListSize.value + rightColumnListSize.value]);
					leftColumnListSize.value += 1;
				} else {
					bigColumnList.value[1].push(virtualList.value[leftColumnListSize.value + rightColumnListSize.value]);
					rightColumnListSize.value += 1;
				}
			}).exec();
		}
	}
	//图片加载完成方法
	const loadMethod = () => {
		if (!virtualList.value || virtualList.value.length === 0) return

		const query = uni.createSelectorQuery().in(instance);
		if (!query) return
		query
			.selectAll("#pbId0, #pbId1")
			.boundingClientRect((data) => {
				if (!data || data.length == 0) return
				let leftHeight = Number(data[0].height);
				let rightHeight = Number(data[1].height);
				emit('setParentHeight', { index: props.currentTabIndex, height: leftHeight <= rightHeight ? rightHeight+150 : leftHeight+150 })
			})
			.exec();

		if ((leftColumnListSize.value + rightColumnListSize.value) < virtualList.value.length) {
			dealNextImage();
		} else {
			ifLoaded.value = false;
		}
	}

	//设置下拉刷新
	const setReload = () => {
		if (props.selfTabIndex == 0 || props.selfTabIndex == 1) {
			bigColumnList.value = [
				[],
				[]
			];
			leftColumnListSize.value = 0;
			rightColumnListSize.value = 0;
		}
		pagingMineWater.value.reload();
	}
	//设置上拉加载更多
	const setLoadmore = () => {
		// console.log('进来里面了');
		if (!ifLoaded.value) {
			pagingMineWater.value.doLoadMore();
		}
	}

	const goToProductDetail = (id) => {
		if (props.selfTabIndex == 0) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${id}`
			})
		} else if (props.selfTabIndex == 1) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${id}`
			})
		}
	};

	onShow(() => {
		if (!ifFirstOnload.value) {
			loadMethod();
		} else {
			ifFirstOnload.value = false;
		}
	});
	defineExpose({ setReload, setLoadmore })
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

	.view-page {
		width: 100%;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.view-pb-cs {
			display: flex;
			align-items: start;
			justify-content: space-between;
			width: calc(100vw - 56rpx);
			overflow-x: visible;
			margin: 0 28rpx;

			.view-left-right-bx {
				width: calc(50vw - 35rpx);

				.view-sp-box {
					height: auto;
					margin-bottom: 20rpx;
					display: flex;
					flex-direction: column;
					position: relative;

					.view-image-cj {
						width: 100%;
						border-radius: 12rpx 12rpx 0 0;
						max-height: 500rpx;
						overflow: hidden;
						display: flex;
						align-items: end;
						justify-content: center;

						.image-sp-ge {
							width: 100%;
							overflow-y: hidden;
							border-radius: 12rpx 12rpx 0 0;
							background: #FFFFFF;
						}
					}


					.chao-mark {
						height: 34rpx;
						padding: 0 14rpx;
						background: #5C97E0;
						border-radius: 0 100rpx 100rpx 0;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 600;
						font-size: 22rpx;
						color: #FFFFFF;
						line-height: 22rpx;
						position: absolute;
						top: 24rpx;
						left: -6rpx;
						z-index: 2;

						&:after {
							content: '';
							width: 0;
							height: 0;
							position: absolute;
							left: 0px;
							bottom: -7rpx;
							z-index: 1;
							border-top: 4rpx solid #3366A5;
							border-right: 4rpx solid transparent;
							border-bottom: 4rpx solid transparent;
							border-left: 4rpx solid #3366A5;
							transform: rotate(90deg);
						}

					}

					.text-box {
						background: #FFFFFF;
						padding: 24rpx 16rpx;

						.text-productname {
							font-weight: 500;
							font-size: 30rpx;
							color: #2C2E3A;
							line-height: 30rpx;
						}

						.guarantee-row {
							display: flex;
							align-items: center;
							column-gap: 8rpx;
							margin-top: 16rpx;

							.zan-icon {
								width: 28rpx;
								height: 28rpx;
								flex-grow: 0;
								flex-shrink: 0;
							}

							.text-desc {
								font-weight: 400;
								font-size: 28rpx;
								color: #656565;
								line-height: 28rpx;
								overflow: hidden;
								text-overflow: ellipsis;
								display: -webkit-box;
								-webkit-line-clamp: 1;
								-webkit-box-orient: vertical;
							}
						}

						.detail-row {
							display: flex;
							align-items: center;
							justify-content: space-between;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-top: 20rpx;
						}

						.price-total-row {
							font-weight: 600;
							font-size: 34rpx;
							color: #FF5500;
							line-height: 34rpx;
							margin-top: 16rpx;

							.text-yang {
								font-size: 24rpx;
								line-height: 24rpx;
							}
						}
					}

				}
			}
		}
	}
</style>