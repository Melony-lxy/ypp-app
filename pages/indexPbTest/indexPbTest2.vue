<template>
	<view>
		<z-paging class="paging-style" :default-page-no="tabPageInfo[currentTabIndex].pageNo" ref="pagindexRef" @query="queryList" @scroll="scrollMethod">
			<template #refresher="{refresherStatus}">
				<custom-refresher :status="refresherStatus" />
			</template>
			<view class="view-zw-box">

			</view>
			<view class="sticky-box" id="tabId">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
				</view>
			</view>


			<view class="view-cj" v-if="currentTabIndex == 2">
				<view class="item-row" v-for="item in tabDataList[2]" @tap="goToDetail(item)">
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
			<template v-if="currentTabIndex == 0||currentTabIndex == 1">
				<view class="view-pb-cs">
					<view class="view-left-right-bx" :key="indexPb" :id="`pbId${currentTabIndex}${indexPb}`" v-for="(columnList,indexPb) in bigColumnList[currentTabIndex]">
						<view v-for="(item,index) in columnList" :key="index" class="view-sp-box" @click="goToProductDetail(item.id)">
							<template v-if="item&&item.image">
								<view class="view-image-cj">
									<image class="image-sp-ge" :src="item?.image" mode="widthFix" @load="loadMethod" />
								</view>
								<view class="chao-mark" v-if="item?.identifyType">{{ map_identifyType[item.identifyType] }}</view>
								<view class="text-box" v-if="currentTabIndex == 0">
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
								<view class="text-box" v-if="currentTabIndex == 1">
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
							</template>
						</view>
					</view>
				</view>
			</template>
		</z-paging>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance, nextTick } from "vue";
	import { onLoad, onShow, onHide, onTabItemTap } from "@dcloudio/uni-app";
	import { myPublishList, getPurchaseOrderList } from '@/api/publish/publish.js';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import { getMoneyImgUrl, getPublishPackageItemDTOList } from '@/utils/common';

	const instance = getCurrentInstance().proxy;
	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});
	const ifClickCheck = ref(false);
	const topValue = ref(0);
	const canScroll = ref(false);
	const ifDisableWild = ref(true);
	const tabChange = (i) => {
		currentTabIndex.value = i;
		if (tabDataList.value[currentTabIndex.value].length === 0) {
			pagindexRef.value.reload(false);
		}

		setTimeout(() => {
			pagindexRef.value.scrollToY(tabPageInfo.value[currentTabIndex.value].scrollTop);
			console.log('执行跳转123456-----------');
		}, 1500)
	}

	const pagindexRef = ref(null);

	// 为每个tab单独存储数据
	const tabDataList = ref({
		0: [], // 出售数据
		1: [], // 求购数据  
		2: [] // 成交数据
	});

	// 为每个tab单独存储分页状态
	const tabPageInfo = ref({
		0: { pageNo: 1, hasMore: true, scrollTop: 0 },
		1: { pageNo: 1, hasMore: true, scrollTop: 0 },
		2: { pageNo: 1, hasMore: true, scrollTop: 0 }
	});

	const queryList = async (pageNo, pageSize) => {
		const params = { pageNum: pageNo, pageSize: pageSize }
		if (currentTabIndex.value == 0) params.orderStatus = 0
		if (currentTabIndex.value == 2) {
			params.orderSourceIds = ["002", "003", "004"]
		}

		let res = null;
		if (currentTabIndex.value == 0) res = await myPublishList(params);
		if (currentTabIndex.value == 1) res = await getPurchaseOrderList(params);
		if (currentTabIndex.value == 2) res = await finishedOrderDetail(params);

		if (res.code == 200) {
			const data = res.data
			const list = data.rows || []
			list.forEach(item => {
				if (currentTabIndex.value == 0) {
					item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png';
				} else if (currentTabIndex.value == 1) {
					item.image = getMoneyImgUrl(item.productCategoryId, item.specItemList) || '/static/images/common/logo-big.png';
				}
			})
			await pagindexRef.value.completeByNoMore(list, !data.hasNext)
			tabDataList.value[currentTabIndex.value].push(...list);
			if (currentTabIndex.value == 0 || currentTabIndex.value == 1) {
				ifLoaded.value = true;
				dealNextImage();
			}
		} else {
			pagindexRef.value.complete([])
		}
	};

	const scrollMethod = (e) => {
		tabPageInfo.value[currentTabIndex.value].scrollTop = e.detail.scrollTop;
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
	const goToProductDetail = (id) => {
		if (currentTabIndex.value == 0) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${id}`
			})
		} else if (currentTabIndex.value == 1) {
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


	//瀑布流
	const map_identifyType = ref({ 1: '散钞', 2: '标十', 3: '标百', 4: '多规格' });
	const scrollable = ref(false);
	const ifLoaded = ref(false);
	const columnSizes = ref({
		0: [0, 0], // tab0的左右列大小
		1: [0, 0] // tab1的左右列大小
	});
	const bigColumnList = ref({
		0: [
			[],
			[]
		],
		1: [
			[],
			[]
		]
	});

	//计算瀑布流高度并分配图片
	const dealNextImage = () => {
		const currentSizes = columnSizes.value[currentTabIndex.value];

		if (currentSizes[0] == 0) {
			currentSizes[0] += 1;
			bigColumnList.value[currentTabIndex.value][0].push(tabDataList.value[currentTabIndex.value][0]);
		} else {
			const query = uni.createSelectorQuery().in(instance);
			if (!query) return
			query
				.selectAll(`#pbId${currentTabIndex.value}0, #pbId${currentTabIndex.value}1`)
				.boundingClientRect((data) => {
					if (!data || data.length == 0) return
					let leftHeight = Number(data[0].height);
					let rightHeight = Number(data[1].height);
					if (leftHeight <= rightHeight) {
						bigColumnList.value[currentTabIndex.value][0].push(tabDataList.value[currentTabIndex.value][currentSizes[0] + currentSizes[1]]);
						currentSizes[0] += 1;
					} else {
						bigColumnList.value[currentTabIndex.value][1].push(tabDataList.value[currentTabIndex.value][currentSizes[0] + currentSizes[1]]);
						currentSizes[1] += 1;
					}
					// console.log("bigColumnList.value: " + JSON.stringify(bigColumnList.value));
				})
				.exec();
		}
	}

	//图片加载完成方法
	const loadMethod = () => {
		const currentSizes = columnSizes.value[currentTabIndex.value];
		if ((currentSizes[0] + currentSizes[1]) < tabDataList.value[currentTabIndex.value].length) {
			dealNextImage();
		} else {
			ifLoaded.value = false;
		}
	}
</script>

<style scoped lang="scss">
	.paging-style {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		padding-top: 88rpx;
		position: relative;

		// background: green;

		.view-zw-box {
			width: 100vw;
			height: 500rpx;
			background: red;

		}

		.sticky-box {
			display: flex;
			position: sticky;
			top: 0rpx;
			z-index: 10;
			width: 100vw;
			height: 94rpx;
			padding: 24rpx 28rpx 0;
			overflow-x: auto;
			background: linear-gradient(180deg, #fff 0%, #F9F8F7 100%);

			.view-menu-little {
				display: flex;
				height: 50rpx;
				min-width: 68rpx;
				margin-right: 68rpx;
				position: relative;

				.menu-select {
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.menu-unselect {
					font-weight: 600;
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
				}

				.view-select-yellow {
					width: 68rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #FFFFFF 0%, #FFC400 100%);
					border-radius: 4rpx;
					position: absolute;
					bottom: 0;
				}
			}

		}

		.view-cj {
			background: #FFFFFF;
			border-radius: 12rpx;
			padding: 20rpx;
			margin: 0 28rpx;
			min-height: calc(100vh - 182rpx);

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
			// margin-top: 600rpx;
			min-height: calc(100vh - 182rpx);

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

	}
</style>