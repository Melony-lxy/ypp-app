<template>
	<view>
		<z-paging class="view-page" :default-page-no="0" ref="pagingBuySell" :refresher-enabled="false" use-page-scroll :scrollable="false" :loading-more-enabled="!ifLoaded" @query="queryList" v-model="virtualList" :hide-empty-view="hideEmptyView" @contentHeightChanged="contentHeightChanged" :auto="false" :auto-clean-list-when-reload="false">
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<template #top>
				<view v-if="props.selfTabIndex==2">
					<view class="view-second-menu">
						<view v-for="(item, i) in subSecondTabMenu" @click="secondTabChange(i)">
							<text :class="currentSecondTabIndex === i?'text-munu-select':'text-munu-unselect'">{{ item }}</text>
						</view>
					</view>
					<view class="deal-info-header">
						<view class="name-col">名称</view>
						<view class="count-col">数量</view>
						<view class="price-col">单价</view>
					</view>
				</view>
			</template>
			<view class="view-cj" v-if="props.selfTabIndex == 2">
				<view class="item-row" v-for="item in virtualList" @tap="goToDetail(item)">
					<view class="top-info">
						<view class="view-name">
							<view class="title">{{ item.productName }}</view>
							<text v-if="['004'].includes(item.orderSource)" class="purchase-icon">求</text>
							<text v-if="['001','002','003'].includes(item.orderSource)" class="sales-icon">售</text>
						</view>
						<view class="count">{{ item.totalCount }}{{ item.orderUnit || '张'}}</view>
						<view class="price">¥{{ (item.totalPrice/item.totalCount).toFixed(2) || 0 }}</view>
					</view>
					<view class="view-tag-box" v-if="getNumbersInfo(item).hasTagNameList">
						<view class="text-tag-zx" v-for="(tag,tagIndex) in getNumbersInfo(item).tagNameList">{{tag}}</view>
					</view>
					<template v-if="getNumbersInfo(item).hasNumbers">
						<view class="view-hang">
							<view class="view-hang-little">
								<text class="crownNumbers" v-if="getNumbersInfo(item).numbers">{{ getNumbersInfo(item).numbers }}</text>
							</view>
						</view>
					</template>
					<template v-else>
						<view class="view-hang" v-if="item.descDetails">
							<view class="view-hang-little">
								<text class="descDetails">{{ item.descDetails }}</text>
							</view>
						</view>
					</template>
					<view class="view-time">{{item.timeSpan}}</view>
				</view>
			</view>
			<template v-if="props.selfTabIndex == 0||props.selfTabIndex == 1">
				<view class="view-pb-cs">
					<view class="view-left-right-bx" :key="indexPb" :id="`pbId${indexPb}`" v-for="(columnList,indexPb) in bigColumnList">
						<view v-for="(item,index) in columnList" :key="index" class="view-sp-box" @click="goToProductDetail(item.id)">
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
							<view class="view-user-row">
								<image class="ima-avatar" :src="item.avatar||'/static/images/profile.png'"></image>
								<text class="text-nc">{{item.nickName||'暂无待定'}}</text>
							</view>
						</view>
					</view>
				</view>
			</template>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref, onMounted, watch, nextTick, getCurrentInstance } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { myPublishList, getPurchaseOrderList } from '@/api/publish/publish.js';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import { getMoneyImgUrl, getPublishPackageItemDTOList } from '@/utils/common';
	const instance = getCurrentInstance().proxy;

	const emit = defineEmits(['heightChanged']);

	const props = defineProps({
		selfTabIndex: {
			type: Number,
			default: 0,
		},
		tabTop: {
			type: Number,
			default: 0,
		},
		currentIndex: {
			type: Number,
			default: 0
		}
	});

	// 监听传入的 currentIndex
	watch(
		() => props.currentIndex,
		async (newVal) => {
			if (newVal === props.selfTabIndex) {
				// 懒加载：当滑动到当前 item 时才加载
				await nextTick(); // 确保视图更新完成
				setTimeout(() => {
					pagingBuySell.value.reload();
				}, 100);
			}
		}, { immediate: true } // 立即执行一次，对应 immediate: true
	);

	const ifFirstOnload = ref(true);

	const subSecondTabMenu = ref(['发布成交', '配号成交']);
	const currentSecondTabIndex = ref(0);
	const secondTabChange = (i) => {
		currentSecondTabIndex.value = i;
		pagingBuySell.value.reload();
	}

	const height = ref(0);
	const hideEmptyView = ref(true);
	const completeFunc = ref(null);

	//瀑布流
	const map_identifyType = ref({ 1: '散钞', 2: '标十', 3: '标百', 4: '多规格' });
	const pagingBuySell = ref(null);
	const virtualList = ref([]);
	const scrollable = ref(false);
	const ifLoaded = ref(false);
	const leftColumnListSize = ref(0);
	const rightColumnListSize = ref(0);
	const bigColumnList = ref([
		[],
		[]
	]);

	const queryList = async (pageNo, pageSize) => {
		const params = { pageNum: pageNo, pageSize: pageSize }
		if (props.selfTabIndex == 0) params.orderStatus = 0
		if (props.selfTabIndex == 2) {
			if (currentSecondTabIndex.value == 0) {
				params.orderSourceIds = ["002", "003", "004"]
			} else if (currentSecondTabIndex.value == 1) {
				params.orderSourceIds = ["001"]
			}
		}

		let res = null;
		if (props.selfTabIndex == 0) res = await myPublishList(params);
		if (props.selfTabIndex == 1) res = await getPurchaseOrderList(params);
		if (props.selfTabIndex == 2) res = await finishedOrderDetail(params);

		if (res.code == 200) {
			const data = res.data
			const list = data.rows || []
			list.forEach(item => {
				if (props.selfTabIndex == 0) {
					item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png';
				} else if (props.selfTabIndex == 1) {
					item.image = getMoneyImgUrl(item.productCategoryId, item.specItemList) || '/static/images/common/logo-big.png';
				}
			})
			await pagingBuySell.value.completeByNoMore(list, !data.hasNext)
			hideEmptyView.value = false;
			//请求结束，调用父组件的下拉刷新结束回调函数，使得父组件中的z-paging下拉刷新结束
			if (completeFunc.value) {
				completeFunc.value();
			}
			if (props.selfTabIndex == 0 || props.selfTabIndex == 1) {
				ifLoaded.value = true;
				dealNextImage();
			}
		} else {
			pagingBuySell.value.complete([])
		}
	}

	//计算瀑布流高度并分配图片
	const dealNextImage = () => {
		if (leftColumnListSize.value == 0) {
			leftColumnListSize.value += 1;
			bigColumnList.value[0].push(virtualList.value[0]);
		} else {
			const query = uni.createSelectorQuery().in(instance);
			if (!query) return
			query
				.selectAll("#pbId0, #pbId1")
				.boundingClientRect((data) => {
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
				})
				.exec();
		}
	}
	//图片加载完成方法
	const loadMethod = () => {
		if ((leftColumnListSize.value + rightColumnListSize.value) < virtualList.value.length) {
			dealNextImage();
		} else {
			ifLoaded.value = false;
		}
	}

	// 当列表高度改变时，通知页面的swiper同步更改高度
	const contentHeightChanged = (height) => {
		const finalHeight = virtualList.value.length ? height : 0;
		// 限制内容最小高度为屏幕可见高度减z-tabs高度。注意，页面中有使用slot="top"插入的view，则此处的minHeight还应该减去slot="top"插入的view的高度
		const minHeight = uni.getSystemInfoSync().windowHeight - props.tabTop;
		emit('heightChanged', Math.max(finalHeight, minHeight));
	}

	//设置下拉刷新
	const setReload = (completeFunc) => {
		completeFunc.value = completeFunc;
		if (props.selfTabIndex == 0 || props.selfTabIndex == 1) {
			bigColumnList.value = [
				[],
				[]
			];
			leftColumnListSize.value = 0;
			rightColumnListSize.value = 0;
		}
		pagingBuySell.value.reload();
	}

	const setDoLoadMore = () => {
		pagingBuySell.value.doLoadMore();
	}

	const setClear = () => {
		if (props.selfTabIndex == 0 || props.selfTabIndex == 1) {
			bigColumnList.value = [
				[],
				[]
			];
			leftColumnListSize.value = 0;
			rightColumnListSize.value = 0;
		}
		pagingBuySell.value.clear();
		hideEmptyView.value = true;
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
	const goToDetail = (item) => {
		const { publishId, buyerUserId, sellerUserId, orderCode, orderStatus, orderSource } = item
		let url = '';

		if (orderSource === '002' || orderSource === '003') {
			url = `/pages/publish/goodsDetail/index?id=${publishId}&orderCode=${orderCode}`
		} else if (orderSource === '004') {
			url = `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderCode=${orderCode}`
		} else if (orderSource === '001') {
			url = `/pages/discussPrice/discussPriceRecord/detail?orderCode=${orderCode}`
		}
		uni.navigateTo({ url })
	}
	const getNumbersInfo = (item) => {
		const { crownNumbers = [], labelInfos = '' } = item
		let numbers = ''
		const tagNameList = crownNumbers.map(item => item.tagName).filter(tagName => tagName);
		const labelInfosList = labelInfos ? JSON.parse(labelInfos).map(item => item.name) : []
		for (let i = 0; i < crownNumbers.length; i++) {
			const row = crownNumbers[i]
			const dot = (i !== crownNumbers.length - 1) ? '、' : ''
			numbers += getPublishPackageItemDTOList(row.crownType, row.numDetails) + dot
		}

		numbers = numbers.replace(/\n/g, '');
		return {
			tagNameList: tagNameList.length ? tagNameList : labelInfosList,
			numbers,
			hasNumbers: numbers.length,
			hasTagNameList: tagNameList.length || labelInfosList.length
		}
	}

	onShow(() => {
		if (!ifFirstOnload.value) {
			loadMethod();
		} else {
			ifFirstOnload.value = false;
		}
	});
	defineExpose({ setReload, setDoLoadMore, setClear })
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
		height: calc(100vh - 182rpx);
		width: 100%;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.view-second-menu {
			display: flex;
			align-items: center;
			padding: 10rpx 28rpx;
			border-top: 2rpx solid rgba(171, 171, 171, 0.2);
			border-bottom: 2rpx solid rgba(171, 171, 171, 0.2);
			column-gap: 40rpx;
			background: #F8F8F8;

			.text-munu-select {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.text-munu-unselect {
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 30rpx;
			}
		}

		.deal-info-header {
			display: flex;
			font-weight: 400;
			font-size: 26rpx;
			color: #ABABAB;
			padding: 20rpx 0;
			background: #F8F8F8;
			margin-left: 28rpx;
			margin-right: 28rpx;
			background: #F8F8F8;

			.name-col {
				padding-left: 30rpx;
				width: 50%;
			}

			.count-col {
				width: 25%;
				text-align: center;
			}

			.price-col {
				width: 25%;
				text-align: center;
			}
		}

		.view-cj {
			background: #FFFFFF;
			border-radius: 12rpx;
			padding: 20rpx;
			margin: 0 28rpx;

			.item-row {
				padding: 24rpx 0;
				border-bottom: 1px solid #F3F3F3;
				// border: 1rpx solid;

				&:last-child {
					border-bottom: none;
				}

				.view-hang {
					width: 100%;
					height: 66rpx;
					background: #F8F8F8;
					border-radius: 8rpx;
					padding: 0 8rpx;
					margin-top: 16rpx;

					display: flex;
					align-items: center;
					overflow: hidden;
				}

				.view-tag-box {
					display: flex;
					flex-wrap: wrap;
					gap: 10rpx;
					margin-top: 16rpx;
				}

				.text-tag-zx {
					// height: 46rpx;
					width: auto;
					padding: 12rpx 14rpx;
					background: #FFF7EF;
					border-radius: 8rpx;
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: center;
					flex-wrap: nowrap;
					font-weight: 400;
					font-size: 22rpx;
					color: #D38400;
					line-height: 22rpx;
				}

				.descDetails {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;

					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;
					word-break: break-all;
					max-width: 100%;

				}

				.view-hang-little {
					height: 40rpx;
					display: block;

					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;
					min-width: 0;
					max-width: 100%;
				}

				.tags-row {
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
					// min-width: 0;
				}

				.crownNumbers {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					// min-width: 0;
				}

				.view-time {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 16rpx;
				}

				.top-info {
					display: flex;
					// justify-content: space-between;
					align-items: center;
					// border: 1rpx solid;

					.view-name {
						display: flex;
						align-items: center;
						width: 50%;

						.title {
							margin-right: 10rpx;
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							overflow: hidden;
							-webkit-box-orient: vertical;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 1;
						}
					}

					.count {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						width: 25%;
						text-align: center;
					}

					.price {
						font-weight: 400;
						font-size: 30rpx;
						color: #FF5500;
						width: 25%;
						text-align: center;
					}
				}

				.purchase-icon,
				.sales-icon {
					background: #43a3f3;
					color: #fff;
					font-size: 20rpx;
					display: inline-block;
					width: 42rpx;
					height: 30rpx;
					line-height: 30rpx;
					border-radius: 6rpx;
					text-align: center;
					vertical-align: middle;
					// margin: -4rpx 0 0 6rpx;
				}

				.sales-icon {
					background: #FF5500;
				}
			}
		}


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

					.view-user-row {
						display: flex;
						align-items: center;
						background: #FFFFFF;
						border-radius: 0 0 12rpx 12rpx;
						padding: 0 16rpx 24rpx;

						.ima-avatar {
							width: 36rpx;
							height: 36rpx;
							border-radius: 100%;
							margin-right: 4rpx;
						}

						.text-nc {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
						}
					}
				}
			}
		}

		// ::v-deep {
		// 	.uni-scroll-view {

		// 	}
		// }
	}
</style>