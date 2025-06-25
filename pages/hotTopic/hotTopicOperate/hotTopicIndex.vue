<template>
	<view class="view-hot">
		<view class="view-header" :style="{ opacity: headerOpacity, pointerEvents: headerOpacity<0.2 ? 'none' : 'auto' }">
			<image v-if="headerOpacity>=0.2" class="back-button" @click="clickBack" src="/static/images/head/back_image.png"></image>
			<text class="title-text">{{productName}}</text>
		</view>
		<z-paging class="view-body" ref="pagingHot" :fixed="false" v-model="dataList" :default-page-no="0" :default-page-size="10" @query="queryList" @scroll="scrollMethod" :auto-clean-list-when-reload="true" :auto-scroll-to-top-when-reload="false">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>

			<view class="view-pageing-head" :style="{ backgroundImage: `url(${productHeaderPic})` }">
				<image v-if="headerOpacity<0.2" @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />
				<view class="view-price-box" @click="clickJumpPrice">
					<view class="view-price">{{hotCurrency}}{{hotPrice}}</view>
					<view class="view-time">{{moneyType==='banknote'?hotLabel:''}} {{hotDate}}</view>
					<image v-if="moneyType==='banknote'" style="width: 16rpx; height: 24rpx; margin-left: 5rpx;" src="/static/images/mine/extend-light-grey.png"></image>
				</view>
			</view>
			<view class="view-content">
				<view class="view-mz" v-if="moneyType==='banknote'">
					<view>类型</view>
					<view @click="clickOpenTagPop">
						<image class="image_filter" src="/static/images/hotTopic/filter_tag.png"></image>筛选
					</view>
				</view>
				<view class="view-selec-bq" v-if="moneyType==='banknote'">
					<view v-if="tagNames && tagNames.length > 0" class="tag-box tag-box-have ">
						{{ tagNames.join('、') }}
					</view>
					<view v-else class="tag-box tag-box-no" @click="clickOpenTagPop">
						<view class="text-xzghlx">选择冠号标签类型</view>
						<image class="image-jr" src="/static/images/hotTopic/brown_enter.png"></image>
					</view>
					<view class="view-gun-bq">
						<view class="view-cybq">常用标签</view>
						<view class="view-bq-list" @touchmove.stop>
							<view v-for="(item,index) in gdBqList" :key="index" @click="clickSelect(item)" class="view-dg-bq">{{item.tagOnlyNames.join(' ')}}
								<image v-if="!item.isSelf" class="image-fire-tag" src="/static/images/hotTopic/fire_tag.png"></image>
							</view>
						</view>
						<view @click="clickOpenTagUsePop" class="view-tjbq">添加标签<image src="/static/images/mine/extend-light-grey.png"></image>
						</view>
					</view>
				</view>
				<view class="view-select-tou" :style="{ margin: `20rpx ${marginLeft}rpx 0` }">
					<view class="view-select-qg" :class="selectTab===2?'view-select-qg-yes':'view-select-qg-no'" @click="clickCkeckTab(2)">求购
						<image v-if="selectTab===2" class="image-select" src="/static/images/hotTopic/second_select.png"></image>
					</view>
					<view :class="selectTab===1?'view-select-qg-yes':'view-select-qg-no'" class="view-select-qg" @click="clickCkeckTab(1)">出售
						<image v-if="selectTab===1" class="image-select" src="/static/images/hotTopic/second_select.png"></image>
					</view>
					<view :class="selectTab===3?'view-select-qg-yes':'view-select-qg-no'" class="view-select-qg" @click="clickCkeckTab(3)">已成交
						<image v-if="selectTab===3" class="image-select" src="/static/images/hotTopic/second_select.png"></image>
					</view>
					<view class="view-ghbqxq">{{moneyType==='banknote'?'冠号标签详情':'纪念币详情'}}</view>
					<view class="view-px" @click="clickCkeckSort">{{selectSortInfo}}
						<image class="image-sort" :src="selectSortPic"></image>
					</view>
				</view>
				<view class="view-list-box">
					<view v-for="(item,index) in dataList">
						<view v-if="moneyType==='banknote'&&!item.numbers" class="view-list-detail" @click="goToDetail(item)">
							<view class="view-black">{{item.tagName}}</view>
							<view class="view-hezi" style="margin-top: 20rpx;">
								<view class="view-hezi">
									<view class="view-red">¥{{item.unitPrice}}</view>
									<view class="view-grey">/{{item.unit}}</view>
								</view>
								<view class="view-sc">收藏热度
									<image class="image-huo" src="/static/images/hotTopic/fire_height.png" v-for="i in (item.hotValue || 0)"></image>
									<image class="image-huo" src="/static/images/hotTopic/fire_low.png" v-for="i in (5-(item.hotValue || 0))"></image>
								</view>
							</view>
							<view class="view-hezi" style="margin-top: 16rpx;">
								<view class="view-grey">{{item.quantity}}{{item.unit}}</view>
								<view class="view-grey">{{item.createTime}}</view>
							</view>
						</view>

						<view v-if="moneyType==='banknote'&&item.numbers" class="view-list-detail" @click="goToDetail(item)">
							<view class="view-hezi">
								<view class="view-black">{{item.tagName}}</view>
								<view class="view-grey">{{item.quantity}}{{item.unit}}</view>
							</view>
							<view class="view-grey" style="margin-top: 12rpx; overflow: hidden;white-space: nowrap;text-overflow: ellipsis;">{{item.numbers}}</view>
							<view class="view-hezi" style="margin-top: 20rpx;">
								<view class="view-hezi">
									<view class="view-red">¥{{item.unitPrice}}</view>
									<view class="view-grey">/{{item.unit}}</view>
								</view>
								<view class="view-grey">{{item.createTime}}</view>
							</view>
						</view>

						<view v-if="moneyType==='coin'" class="view-list-detail" @click="goToDetail(item)">
							<view class="view-hezi">
								<view class="view-black">{{item.name}}</view>
								<view class="view-grey">{{item.createTime}}</view>
							</view>
							<view class="view-hezi" style="margin-top: 20rpx;">
								<view class=" view-red">¥{{item.unitPrice}}</view>
								<view class="view-grey">{{item.quantity}}{{item.unit}}</view>
							</view>
						</view>

					</view>
				</view>
			</view>
		</z-paging>
		<view class="view-foot">
			<image class="image-button" @click="clickPurchase" src="/static/images/hotTopic/publish_buy.png"></image>
			<image class="image-button" @click="clickSell" src="/static/images/hotTopic/publish_sell.png"></image>
		</view>
		<FilterTag ref="filterTagRef" :crownType="crownType" :tagIds="tagIds" :tagNames="tagNames" :tagMapList="tagMapList" :tagMapPublishList="tagMapPublishList" :productCategoryId="productCategoryId" :more="more" @updateTag="clickUpdateTag" />
		<FilterTagCommonUse ref="filterTagCommonUseRef" :gdBqList="gdBqList" :productCategoryId="productCategoryId" />

		<uni-popup ref="publishWayRef" type="bottom" :safeArea="false">
			<view class="publish-way-pop">
				<view class="header-title-pop">
					请选择发布方式
					<image class="image-close" @click="closePublishWay()" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-way" @click="cilckNumberDetail()">仓库内发布</view>
				<view class="view-way" @click="cilckJumpPublish()">仓库外发布</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import FilterTag from '@/components/filterTag/FilterTag222.vue';
	import FilterTagCommonUse from '@/components/filterTag/FilterTag333.vue';
	import store from '@/store';
	import { getCalculateRatio } from '@/utils/common';
	import { hotspotQuery, hotspotQuerySouvenir, getHotPrice, getUserHotTag } from '@/api/publish/publish.js';

	const ifLogin = computed(() => store.state.user.ifLogin);

	const topVo = ref(0);
	const changeTop = ref(0);
	const headerOpacity = ref(0);
	const marginLeft = ref(28);
	const pagingHot = ref(null);
	const dataList = ref([]);
	const gdBqList = ref([]);
	const tagNames = ref([]);
	const crownType = ref('');
	const tagMapList = ref([]);
	const tagMapPublishList = ref([]);
	const tagIds = ref([]);
	const more = ref('0');

	const productCategoryId = ref('');
	const productName = ref('');
	const moneyType = ref('');
	const productHeaderPic = ref('');
	const categoryId = ref('');
	const categoryName = ref('');
	const specificationsName = ref('');
	const year = ref(null);
	const coinPublishVo = ref('');

	const hotPrice = ref('');
	const hotLabel = ref('');
	const hotDate = ref('');
	const hotCurrency = ref('');

	const selectTab = ref(2);
	const selectSortPic = ref('/static/images/hotTopic/price_sort.png');
	const selectSortInfo = ref('价格排序');
	const selectSortIndex = ref(null);

	const filterTagRef = ref(null);
	const filterTagCommonUseRef = ref(null);
	const publishWayRef = ref(null);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickJumpPrice = () => {
		if (moneyType.value === 'banknote') {
			uni.navigateTo({
				url: '/pages/price/price/index'
			})
		}
	};

	const clickOpenTagPop = () => {
		filterTagRef.value.openFilter();
	};
	const clickOpenTagUsePop = () => {
		if (ifLogin.value) {
			filterTagCommonUseRef.value.openFilter();
		} else {
			uni.navigateTo({
				url: '/pages/login?jumpType=self'
			});
		}
	};

	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop < topVo.value) {
			headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}

		if (scrollTop < changeTop.value) {
			if (marginLeft.value === 0) {
				marginLeft.value = 28;
			}
		} else {
			if (marginLeft.value > 0) {
				marginLeft.value = 0;
			}
		}
	};

	const clickSelect = (item) => {
		// console.log("item: " + JSON.stringify(item));
		tagNames.value = [...item.tagNames];
		crownType.value = item.consecutiveType + '';
		tagMapList.value = [
			...item.hotTagList.map(tag => ({
				type: tag.category,
				tagId: tag.tagId
			}))
		];
		tagMapPublishList.value = [
			...item.hotTagList.map(tag => ({
				category: tag.category,
				id: tag.tagId,
				name: tag.tagName
			}))
		];
		tagIds.value = [
			...item.hotTagList.map(tag => tag.tagId)
		];
		more.value = item.more + '';
		pagingHot.value.reload();
	};
	const clickUpdateTag = (objVo) => {
		console.log("objVo: " + JSON.stringify(objVo));
		tagIds.value = objVo.tagIds;
		tagNames.value = objVo.tagNames;
		tagMapList.value = objVo.tagMapList;
		tagMapPublishList.value = objVo.tagMapPublishList;
		crownType.value = objVo.crownType;
		more.value = objVo.more;
		pagingHot.value.reload();
	};
	const clickCkeckTab = (selectTabParam) => {
		if (selectTab.value == selectTabParam) return
		selectTab.value = selectTabParam;
		pagingHot.value.reload();
	};
	const clickCkeckSort = () => {
		if (!selectSortIndex.value || selectSortIndex.value == 1) {
			selectSortPic.value = '/static/images/hotTopic/price_desc.png';
			selectSortIndex.value = 2;
			selectSortInfo.value = '按价格降序';
		} else if (selectSortIndex.value == 2) {
			selectSortPic.value = '/static/images/hotTopic/price_asc.png';
			selectSortIndex.value = 1;
			selectSortInfo.value = '按价格升序';
		} else {}
		pagingHot.value.reload();
	};
	const goToDetail = (item) => {
		if (selectTab.value === 1) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${item.hotId}`
			});
		} else if (selectTab.value === 2) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${item.hotId}`
			});
		} else if (selectTab.value === 3) {
			if (item.orderSource === '002' || item.orderSource === '003') {
				uni.navigateTo({
					url: `/pages/publish/goodsDetail/index?id=${item.hotId}&orderCode=${item.orderCode}`
				});
			} else if (item.orderSource === '004') {
				uni.navigateTo({
					url: `/pages/publish/goodsDetail/purchaseIndex?id=${item.hotId}&orderCode=${item.orderCode}`
				});
			}
		}
	}

	const closePublishWay = () => {
		publishWayRef.value.close();
	}
	const clickPurchase = () => {
		if (moneyType.value === 'banknote') {
			//仓库外纸币求购
			// console.log("tagMapPublishList.value: " + JSON.stringify(tagMapPublishList.value));
			let url = '';
			if (tagMapPublishList.value && tagMapPublishList.value.length > 0) {
				let selectTagsListStr = encodeURIComponent(JSON.stringify(tagMapPublishList.value));
				let mType = '';
				let consecutiveNumType = '';
				const _map = {
					'1': 'san',
					'2': 'shi',
					'3': 'bai'
				}
				if (!more.value || more.value == '0') {
					mType = _map[crownType.value];
					consecutiveNumType = crownType.value;
				} else if (more.value == '1') {
					consecutiveNumType = -1;
					mType = 'san';
				}
				url = `/pages/publish2/purchaseDetailNew/purchaseDetailNew?productCategoryId=${productCategoryId.value}&selectTagsListStr=${selectTagsListStr}&mType=${mType}&consecutiveNumType=${consecutiveNumType}`
			} else {
				url = `/pages/publish2/purchaseDetailNew/purchaseDetailNew?productCategoryId=${productCategoryId.value}`;
			}
			uni.navigateTo({
				url
			})
		} else {
			uni.navigateTo({
				url: `/pages/publish2/purchaseDetailNew/purchaseDetailNew?productCategoryId=${BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code}&coinPublishVo=${coinPublishVo.value}`
			})
		}

	}
	const clickSell = () => {
		if (moneyType.value === 'banknote') {
			publishWayRef.value.open();
		} else {
			uni.navigateTo({
				url: `/pages/publish2/detailNew/detailNew?productCategoryId=${BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code}&orderType=1&coinPublishVo=${coinPublishVo.value}`
			})
		}
	};
	const cilckJumpPublish = () => {
		//仓库外纸币出售
		// console.log("tagMapPublishList.value: " + JSON.stringify(tagMapPublishList.value));
		let url = '';
		if (tagMapPublishList.value && tagMapPublishList.value.length > 0) {
			let selectTagsListStr = encodeURIComponent(JSON.stringify(tagMapPublishList.value));
			let mType = '';
			let consecutiveNumType = '';
			const _map = {
				'1': 'san',
				'2': 'shi',
				'3': 'bai'
			}
			if (!more.value || more.value == '0') {
				mType = _map[crownType.value];
				consecutiveNumType = crownType.value;
			} else if (more.value == '1') {
				consecutiveNumType = -1;
				mType = 'san';
			}
			url = `/pages/publish2/detailNew/detailNew?orderType=1&productCategoryId=${productCategoryId.value}&selectTagsListStr=${selectTagsListStr}&mType=${mType}&consecutiveNumType=${consecutiveNumType}`;
		} else {
			url = `/pages/publish2/detailNew/detailNew?orderType=1&productCategoryId=${productCategoryId.value}`;
		}
		uni.navigateTo({
			url
		})
	}
	const cilckNumberDetail = () => {
		let tagIdsStr = encodeURIComponent(JSON.stringify(tagIds.value))
		let headTagStr = '';
		if (tagNames.value.length > 0) {
			for (let i = 0; i < tagNames.value.length; i++) {
				headTagStr = headTagStr + tagNames.value[i] + '、';
			}
			headTagStr = headTagStr.slice(0, -1);
		}

		if (crownType.value == '1' && more.value != '1') {
			uni.navigateTo({
				url: '/pages/warehouse/findLooseNumberDetail/index?crownType=' + crownType.value +
					'&tagIds=' + tagIdsStr + '&productCategoryId=' + productCategoryId.value + '&tagNames=' + headTagStr + '&productName=' + productName.value
			});
		} else {
			uni.navigateTo({
				url: '/pages/warehouse/findNumberDetail/index?crownType=' + (crownType.value ? crownType.value : '1') +
					'&tagIds=' + tagIdsStr + '&productCategoryId=' + productCategoryId.value + '&tagNames=' + headTagStr + '&more=' + more.value + '&productName=' + productName.value
			});
		}

	};

	//接口调用
	const queryList = (pageNo, pageSize) => {
		if (moneyType.value === 'banknote') {
			let objData = {
				productCategoryId: productCategoryId.value,
				type: selectTab.value,
				crownType: crownType.value,
				tagCategoryList: tagMapList.value,
				priceSort: selectSortIndex.value,
				pageNo: pageNo,
				pageSize: pageSize
			}
			hotspotQuery(objData).then(res => {
				if (res.data.hasNext) {
					pagingHot.value.completeByNoMore(res.data.rows, false);
				} else {
					pagingHot.value.completeByNoMore(res.data.rows, true);
				}
			}).catch(res => {
				pagingHot.value.complete(false);
			})
		} else {
			let objData = {
				type: selectTab.value,
				year: year.value,
				categoryId: categoryId.value,
				specificationsName: specificationsName.value,
				priceSort: selectSortIndex.value,
				pageNo: pageNo,
				pageSize: pageSize
			}
			hotspotQuerySouvenir(objData).then(res => {
				if (res.data.hasNext) {
					pagingHot.value.completeByNoMore(res.data.rows, false);
				} else {
					pagingHot.value.completeByNoMore(res.data.rows, true);
				}
			}).catch(res => {
				pagingHot.value.complete(false);
			})
		}
	};

	const getUserHotTagMethod = () => {
		getUserHotTag({ productCategoryId: productCategoryId.value }, ifLogin.value).then(res => {
			let tempList = res.data;
			tempList.forEach(p => {
				let consecutiveType = p.hotTagList[0].consecutiveType;
				let category = p.hotTagList[0].category;
				let consecutiveTypeDesc = '';
				if (consecutiveType == 1) {
					consecutiveTypeDesc = '散钞';
				} else if (consecutiveType == 2) {
					consecutiveTypeDesc = '标十';
				} else if (consecutiveType == 3) {
					consecutiveTypeDesc = '标百';
				}
				if (category === 'special') {
					p.more = 1;
				} else {
					p.more = 0;
				}
				p.consecutiveType = consecutiveType;
				p.consecutiveTypeDesc = consecutiveTypeDesc;
				p.tagNames = [p.consecutiveTypeDesc, ...p.hotTagList.map(tag => tag.tagName)];
				p.tagOnlyNames = [...p.hotTagList.map(tag => tag.tagName)];
			})
			gdBqList.value = res.data;

		});
	}

	onLoad((options) => {
		getCalculateRatio().then(res => {
			topVo.value = 164 * res;
			if (moneyType.value === 'banknote') {
				changeTop.value = 638 * res;
			} else {
				changeTop.value = 206 * res;
			}
		});

		moneyType.value = options.moneyType;

		if (moneyType.value === 'banknote') {
			productCategoryId.value = options.productCategoryId;
			productName.value = options.productName;
			productHeaderPic.value = options.productHeaderPic;
		} else if (options.moneyType === 'coin') {
			productCategoryId.value = options.productCategoryId;
			categoryId.value = options.categoryId;
			categoryName.value = options.categoryName;
			specificationsName.value = options.specificationsName;
			year.value = Number(options.year || '0');
			productHeaderPic.value = options.productHeaderPic;
			coinPublishVo.value = options.coinPublishVo;
		}

		let params = {
			productCategoryId: productCategoryId.value
		}
		if (moneyType.value === 'coin') {
			params = {
				productCategoryId: productCategoryId.value,
				year: year.value,
				categoryId: categoryId.value,
				specificationsName: specificationsName.value
			}
		}
		getHotPrice(params).then(res => {
			hotPrice.value = res.data.price;
			hotLabel.value = res.data.label;
			hotDate.value = res.data.date;
			hotCurrency.value = res.data.currency;
		});


		if (moneyType.value === 'banknote') {
			getUserHotTagMethod();
			uni.$on('reloadGetUserHotTagMethod', getUserHotTagMethod);
		}

	});
	onUnload(() => {
		if (moneyType.value === 'banknote') {
			uni.$off('reloadGetUserHotTagMethod');
		}
	})
</script>

<style scoped lang="scss">
	.view-hot {
		width: 100vw;
		height: 100vh;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.view-header {
			width: 100vw;
			height: 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			position: fixed;
			top: 0;
			z-index: 10;
			display: flex;
			justify-content: center;

			.back-button {
				width: 44rpx;
				height: 44rpx;
				position: absolute;
				left: 28rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}


		.view-body {
			flex: 1;
			width: 100vw;
			position: relative;
			display: flex;
			flex-direction: column;
			overflow-y: auto;



			.view-pageing-head {
				width: 100vw;
				height: 512rpx;
				// background: url('/static/images/hotTopic/loong_header.png');
				background-repeat: repeat-x;
				background-size: contain;
				background-position: left;
				position: relative;
				display: flex;
				justify-content: center;

				.back-button {
					width: 56rpx;
					height: 56rpx;
					position: absolute;
					left: 28rpx;
					top: 108rpx;
				}

				.view-price-box {
					width: 552rpx;
					height: 60rpx;
					margin-top: 402rpx;
					background: #FFFFFF;
					border-radius: 30rpx;
					display: flex;
					align-items: center;
					justify-content: center;

					.view-price {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 36rpx;
						// margin-left: 86rpx;
					}

					.view-time {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 8rpx;
					}
				}

			}

			.view-content {
				width: 100vw;
				margin-top: -24rpx;
				background: #F8F8F8;
				border-radius: 24rpx 24rpx 0rpx 0rpx;
				position: relative;
				height: auto;
				display: flex;
				flex-direction: column;

				.view-mz {
					width: 100%;
					padding: 24rpx 28rpx 16rpx;
					display: flex;
					align-items: center;
					justify-content: space-between;

					.image_filter {
						width: 34rpx;
						height: 28rpx;
					}

					view:last-child {
						display: flex;
						align-items: center;
					}
				}

				.view-selec-bq {
					margin: 0 28rpx;
					height: 274rpx;
					background: #FFFFFF;
					border-radius: 12rpx;

					.tag-box {
						height: 116rpx;
						margin: 0 20rpx;
						background: #FFFFFF;
						left: 28rpx;
						top: 74rpx;
						border-bottom: 1rpx solid #F3F3F3;
					}

					.tag-box-have {
						padding: 20rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #B6802B;
						line-height: 38rpx;
					}

					.tag-box-no {

						display: flex;
						justify-content: center;
						align-items: center;

						.text-xzghlx {
							font-weight: 400;
							font-size: 26rpx;
							color: #B6802B;
							line-height: 26rpx;
						}

						.image-jr {
							width: 26rpx;
							height: 26rpx;
							margin-left: 12rpx;
						}
					}

					.view-gun-bq {
						display: flex;
						flex-direction: column;

						.view-cybq {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-left: 20rpx;
							margin-top: 16rpx;
						}

						.view-bq-list {
							width: 100%;
							height: 60rpx;
							display: flex;
							flex-direction: row;
							align-items: flex-end;
							position: relative;
							overflow-x: auto;

							.view-dg-bq {
								flex-grow: 0;
								flex-shrink: 0;
								height: 50rpx;
								margin-left: 28rpx;
								background: #F7F7F7;
								border-radius: 12rpx;
								font-weight: 400;
								font-size: 26rpx;
								color: #2C2E3A;
								line-height: 26rpx;
								display: flex;
								align-items: center;
								padding: 0 20rpx;
								flex-wrap: nowrap;
								position: relative;


								.image-fire-tag {
									width: 22rpx;
									height: 26rpx;
									position: absolute;
									right: -4rpx;
									top: -8rpx;
								}

							}


						}

						.view-tjbq {
							font-weight: 500;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							margin-top: 25rpx;

							image:last-child {
								width: 16rpx;
								height: 24rpx;
								margin-left: 6rpx;
							}
						}
					}
				}

				.view-select-tou {
					height: 136rpx;
					background: linear-gradient(180deg, #FFF6E9 0%, #FFFFFF 100%);
					box-shadow: inset 0rpx 2rpx 0rpx 0rpx #FFFFFF;
					border-radius: 12rpx 12rpx 0rpx 0rpx;
					position: sticky;
					top: 200rpx;
					z-index: 20;
					display: flex;
					// align-items: center;
					justify-content: space-around;
					// border: 1rpx solid;
					padding-top: 20rpx;

					.view-select-qg {
						display: flex;
						flex-direction: column;
						justify-content: space-between;
						align-items: center;
						height: 45rpx;

						.image-select {
							width: 52rpx;
							height: 6rpx;
						}
					}

					.view-select-qg-no {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
					}

					.view-select-qg-yes {
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
					}

					.view-ghbqxq {
						font-weight: 400;
						font-size: 24rpx;
						color: #656565;
						line-height: 24rpx;
						position: absolute;
						left: 20rpx;
						bottom: 16rpx;
					}

					.view-px {
						font-weight: 400;
						font-size: 24rpx;
						color: #00B0F9;
						line-height: 24rpx;
						display: flex;
						align-items: center;
						position: absolute;
						right: 20rpx;
						bottom: 16rpx;

						.image-sort {
							flex-grow: 0;
							flex-shrink: 0;
							width: 20rpx;
							height: 24rpx;
							margin-left: 4rpx;
						}
					}

				}

				.view-list-box {
					background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 100%);
					border-radius: 0rpx 0rpx 12rpx 12rpx;
					margin: 0rpx 28rpx;
					padding: 8rpx 20rpx 24rpx;

					.view-list-detail {
						border-bottom: 1rpx solid #D8D8D8;
						margin-top: 30rpx;
						padding-bottom: 30rpx;
						display: flex;
						flex-direction: column;

						.view-hezi {
							display: flex;
							align-items: center;
							justify-content: space-between;
						}

						.view-black {
							font-weight: 500;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							max-width: 384rpx;
							display: inline-block;
							overflow: hidden;
							white-space: nowrap;
							text-overflow: ellipsis;
						}

						.view-grey {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							display: inline-block;
						}

						.view-red {
							font-weight: 600;
							font-size: 32rpx;
							color: #FF5500;
							line-height: 32rpx;
							display: inline-flex;
						}

						.view-sc {
							font-weight: 400;
							font-size: 24rpx;
							color: #656565;
							line-height: 24rpx;
							display: flex;
							align-items: center;

							.image-huo {
								width: 22rpx;
								height: 22rpx;
								margin-left: 8rpx;

							}
						}

						.view-yellow {
							font-weight: 400;
							font-size: 22rpx;
							color: #BF7D2B;
							line-height: 22rpx;
							background: #FFF0DC;
							border-radius: 4rpx;
							padding: 4rpx 10rpx;
							width: auto;
							display: inline-flex;
							align-items: center;
							justify-content: center;
							width: fit-content;
						}
					}


				}
			}
		}

		.view-foot {
			flex-grow: 0;
			flex-shrink: 0;
			width: 100vw;
			height: 172rpx;
			padding-top: 32rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			justify-content: center;

			.image-button {
				width: 368rpx;
				height: 84rpx;

				&:last-child {
					margin-left: -42rpx;
				}
			}
		}


		.publish-way-pop {
			width: 100vw;
			height: 470rpx;
			background: #FFFFFF;
			border-radius: 32rpx 32rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.header-title-pop {
				height: 112rpx;
				width: 100vw;
				font-weight: 500;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				border-bottom: 2rpx solid #F9F9F9;
				background: center;
				position: relative;

				.image-close {
					width: 34rpx;
					height: 34rpx;
					position: absolute;
					right: 26rpx;
				}
			}

			.view-way {
				width: 100vw;
				height: 114rpx;
				// background: #F9F9F9;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				&:hover {
					background: #F9F9F9;
				}
			}
		}
	}
</style>