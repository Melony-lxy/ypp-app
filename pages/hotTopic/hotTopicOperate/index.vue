<template>
	<view class="container-hot">
		<view class="header-hot">
			<view class="title-xq">{{productName}}</view>
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
		</view>

		<view class="view-body-hot">
			<z-paging ref="paging" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<image class="image_loone_snake" :src="productPic"></image>
				<view class="view-gh-head">
					<text>类型</text>
					<image @click="clickOpenTag" class="image_filter" src="/static/images/hotTopic/filter_tag.png"></image>
					<text @click="clickOpenTag">筛选</text>
					<view @click="clickOpenTag" v-if="tagNames && tagNames.length > 0" class="tag-box tag-box-no">
						{{ tagNames.join('、') }}
					</view>
					<view v-else class="tag-box tag-box-have" @click="clickOpenTag">
						<view class="text-xzghlx">选择冠号标签类型</view>
						<image class="image-jr" src="/static/images/hotTopic/brown_enter.png"></image>
					</view>
				</view>
				<view class="view-list-box">
					<view class="view-select-tab">
						<image :src="selectTabPicBuy" :style="{ zIndex: zIndexBuy }" @click="clickCkeckTab(2)"></image>
						<image :src="selectTabPicSell" :style="{ zIndex: zIndexSell }" @click="clickCkeckTab(1)"></image>
						<image :src="selectTabPicTransacted" :style="{ zIndex: zIndexTransacted }" @click="clickCkeckTab(3)"></image>
					</view>
					<view class="view-title">
						<view>单价/数量</view>
						<view>时间/标签</view>
						<view @click="clickCkeckSort">{{selectSortInfo}}
							<image class="image-sort" :src="selectSortPic"></image>
						</view>
					</view>
					<image class="image-head-list" v-if="dataList.length>0" :src="selectListHeadPic"></image>
					<view class="view-list-little-box" v-for="(item,index) in dataList" :key="index" @click="goToDetail(item)">
						<view>¥{{item.unitPrice}}</view>
						<view>{{item.createTime}}</view>
						<view>{{item.quantity}}{{item.unit}}</view>
						<view>{{item.tagName}}</view>
						<view></view>
					</view>
				</view>
			</z-paging>
		</view>
		<view class="view-foot-hot">
			<image class="image-button" @click="clickBuy" src="/static/images/hotTopic/publish_buy.png"></image>
			<image class="image-button" @click="clickSell" src="/static/images/hotTopic/publish_sell.png"></image>
		</view>
		<FilterTag v-if="ifFilterTag" @close="clickCloseTag" @updateTag="clickUpdateTag" />
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import store from '@/store';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import FilterTag from '@/components/filterTag/FilterTag.vue';
	import { hotspotQuery } from '@/api/information/publish.js';

	const ifLogin = computed(() => store.state.user.ifLogin);
	const productCategoryId = ref('');
	const productName = ref('');
	const productPic = ref('');
	const selectTab = ref(1);
	const selectTabPicBuy = ref('/static/images/hotTopic/buy_2.png');
	const selectTabPicSell = ref('/static/images/hotTopic/sell_2.png');
	const selectTabPicTransacted = ref('/static/images/hotTopic/transacted_2.png');
	const selectListHeadPic = ref('/static/images/hotTopic/blue_head.png');
	const zIndexBuy = ref(10);
	const zIndexSell = ref(30);
	const zIndexTransacted = ref(10);
	const tagIds = ref([]);
	const tagNames = ref([]);
	const tagMapList = ref([]);
	const crownType = ref('1');
	const more = ref('0');

	const selectSortPic = ref('/static/images/hotTopic/price_sort.png');
	const selectSortInfo = ref('价格排序');
	const selectSortIndex = ref(0);

	const paging = ref(null);
	const dataList = ref([]);
	const ifFilterTag = ref(false);

	const goToDetail = (item) => {
		// selectTab 1: 卖盘 3: 已成交
		const { hotId, buyerUserId = '', sellerUserId = '' } = item
		const _map = {
			1: `/pages/information/goodsDetail/index?id=${hotId}`,
			3: `/pages/information/goodsDetail/index?id=${hotId}&finished=1&buyerUserId=${buyerUserId}&sellerUserId=${sellerUserId}&orderStatus=4`
		}
		const url = _map[selectTab.value]
		url && uni.navigateTo({ url })
	}

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickBuy = () => {
		// console.log('发布求购。。。')
		uni.showToast({
			icon: 'none',
			title: '发布求购功能暂未开发，敬请期待'
		})
	};
	const clickSell = () => {
		// console.log('发布出售。。。')
		// uni.showToast({
		// 	icon: 'none',
		// 	title: '发布出售功能暂未开发，敬请期待'
		// })
		if (ifLogin.value) {
			cilckNumberDetail();
		} else {
			uni.navigateTo({
				url: '/pages/login?tabNum=3'
			});
		}

	};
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
				url: '/pages/warehouse/findNumberDetail/index?crownType=' + crownType.value +
					'&tagIds=' + tagIdsStr + '&productCategoryId=' + productCategoryId.value + '&tagNames=' + headTagStr + '&more=' + more.value + '&productName=' + productName.value
			});
		}

	};
	const clickOpenTag = () => {
		ifFilterTag.value = true;
	};
	const clickCloseTag = () => {
		ifFilterTag.value = false;
	};
	const clickUpdateTag = (objVo) => {
		tagIds.value = objVo.tagIds;
		tagNames.value = objVo.tagNames;
		tagMapList.value = objVo.tagMapList;
		crownType.value = objVo.crownType;
		more.value = objVo.more;
		// console.log(JSON.stringify(objVo))
		paging.value.reload();
	};
	const queryList = async (pageNo, pageSize) => {

		let objData = {
			productCategoryId: productCategoryId.value,
			type: selectTab.value,
			crownType: crownType.value,
			tagCategoryList: tagMapList.value,
			priceSort: selectSortIndex.value,
			pageNo: pageNo,
			pageSize: pageSize
		}
		// console.log(JSON.stringify(objData))
		hotspotQuery(objData).then(res => {
			// console.log(JSON.stringify(res))
			if (res.data.hasNext) {
				paging.value.completeByNoMore(res.data.rows, false);
			} else {
				paging.value.completeByNoMore(res.data.rows, true);
			}
		}).catch(res => {
			paging.value.complete(false);
		})


	}

	const clickCkeckTab = (selectTabParam) => {
		if (selectTab.value == selectTabParam) return
		selectTab.value = selectTabParam;
		if (selectTab.value == 2) {
			selectTabPicBuy.value = '/static/images/hotTopic/buy_1.png';
			selectTabPicSell.value = '/static/images/hotTopic/sell_1.png';
			selectTabPicTransacted.value = '/static/images/hotTopic/transacted_1.png';
			selectListHeadPic.value = '/static/images/hotTopic/red_head.png';
			zIndexBuy.value = 30;
			zIndexSell.value = 20;
			zIndexTransacted.value = 10;
		} else if (selectTab.value == 1) {
			selectTabPicBuy.value = '/static/images/hotTopic/buy_2.png';
			selectTabPicSell.value = '/static/images/hotTopic/sell_2.png';
			selectTabPicTransacted.value = '/static/images/hotTopic/transacted_2.png';
			selectListHeadPic.value = '/static/images/hotTopic/blue_head.png';
			zIndexBuy.value = 10;
			zIndexSell.value = 30;
			zIndexTransacted.value = 10;
		} else if (selectTab.value == 3) {
			selectTabPicBuy.value = '/static/images/hotTopic/buy_3.png';
			selectTabPicSell.value = '/static/images/hotTopic/sell_3.png';
			selectTabPicTransacted.value = '/static/images/hotTopic/transacted_3.png';
			selectListHeadPic.value = '/static/images/hotTopic/yellow_head.png';
			zIndexBuy.value = 10;
			zIndexSell.value = 20;
			zIndexTransacted.value = 30;
		} else {}
		paging.value.reload();
	};
	const clickCkeckSort = () => {
		if (selectSortIndex.value == 0 || selectSortIndex.value == 1) {
			selectSortPic.value = '/static/images/hotTopic/price_desc.png';
			selectSortIndex.value = 2;
			selectSortInfo.value = '按价格降序';
		} else if (selectSortIndex.value == 2) {
			selectSortPic.value = '/static/images/hotTopic/price_asc.png';
			selectSortIndex.value = 1;
			selectSortInfo.value = '按价格升序';
		} else {}
		paging.value.reload();
	};

	onLoad((options) => {
		if (options) {
			productCategoryId.value = options.productCategoryId || "";
			if (BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code == productCategoryId.value) {
				productPic.value = '/static/images/hotTopic/snake_background.png';
				productName.value = BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info;
			} else if (BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code == productCategoryId.value) {
				productPic.value = '/static/images/hotTopic/loong_background.png';
				productName.value = BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.info;
			} else {}
		}
	});
</script>

<style scoped lang="scss">
	.container-hot {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow-y: hidden;
		font-family: PingFangSC, PingFang SC;

		.header-hot {
			width: 750rpx;
			height: 206rpx;
			flex-grow: 0;
			flex-shrink: 0;
			background: #FFFFFF;
			position: relative;

			.back-button {
				width: 36rpx;
				height: 36rpx;
				position: absolute;
				left: 28rpx;
				top: 126rpx;
			}

			.title-xq {
				width: 750rpx;
				height: 36rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				position: absolute;
				top: 126rpx;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}

		.view-body-hot {
			flex-grow: 0;
			flex-shrink: 0;
			flex: 1;
			overflow-y: auto;
			display: flex;
			flex-direction: column;
			background: #FFFFFF;

			.image_loone_snake {
				width: 750rpx;
				height: 300rpx;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.view-gh-head {
				width: 750rpx;
				height: 210rpx;
				flex-grow: 0;
				flex-shrink: 0;
				background: #F8F8F8;
				border-radius: 24rpx 24rpx 0rpx 0rpx;
				z-index: 99;
				position: relative;

				&:nth-child(2) {
					margin-top: -20px;
				}

				text {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					position: absolute;
					top: 30rpx;

					&:nth-child(1) {
						left: 28rpx;
					}

					&:nth-child(3) {
						right: 28rpx;
					}
				}

				.image_filter {
					width: 34rpx;
					height: 28rpx;
					position: absolute;
					top: 30rpx;
					right: 88rpx;
				}

				.tag-box {
					position: absolute;
					width: 694rpx;
					height: 116rpx;
					background: #FFFFFF;
					border-radius: 12rpx;
					left: 28rpx;
					top: 74rpx;

				}

				.tag-box-have {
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

				.tag-box-no {
					padding: 20rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #B6802B;
					line-height: 38rpx;
				}
			}

			.view-list-box {
				flex-grow: 0;
				flex-shrink: 0;
				width: 750rpx;
				// height: 70rpx;
				// border: 1rpx solid;
				// overflow: visible;


				.view-select-tab {
					width: 750rpx;
					height: 70rpx;
					position: sticky;
					top: 0;
					z-index: 999;

					image {
						width: 268rpx;
						height: 70rpx;

						//从第二个子元素开始应用 
						&:nth-child(n+2) {
							margin-left: -28rpx;
						}
					}
				}

				.view-title {
					width: 750rpx;
					height: 64rpx;
					background: linear-gradient(180deg, #FFFFFF 0%, #F8F8F8 100%);
					// border: 1rpx solid;
					position: sticky;
					top: 70rpx;
					z-index: 999;

					display: flex;
					flex-direction: row;
					align-items: center;
					// justify-content: center;

					font-weight: 400;
					font-size: 24rpx;

					line-height: 24rpx;

					view:nth-child(1) {
						color: #656565;
						margin-left: 48rpx;
					}

					view:nth-child(2) {
						color: #656565;
						margin-left: 70rpx;
					}

					view:nth-child(3) {
						color: #00B0F9;
						margin-left: 230rpx;
						display: flex;
						align-items: center;

						.image-sort {
							width: 20rpx;
							height: 24rpx;
							margin-left: 4rpx;
						}
					}



				}

				.image-head-list {
					width: 694rpx;
					height: 104rpx;
					margin-left: 28rpx;
					position: sticky;
					top: 134rpx;
				}

				.view-list-little-box {
					width: 694rpx;
					height: 116rpx;
					margin-left: 28rpx;
					padding-left: 20rpx;
					position: relative;
					background: #FFFFFF;
					background: rgba(255, 255, 255, 0.5);

					&:nth-child(4) {
						border-radius: 20rpx 20rpx 0rpx 0rpx;
						margin-top: -110rpx;
					}

					view:nth-child(1) {
						font-weight: 600;
						font-size: 28rpx;
						color: #FF5500;
						line-height: 28rpx;
						position: absolute;
						left: 20rpx;
						top: 24rpx;
					}

					view:nth-child(2) {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						position: absolute;
						left: 198rpx;
						top: 28rpx;
					}

					view:nth-child(3) {
						font-weight: 400;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
						position: absolute;
						left: 20rpx;
						bottom: 12rpx;
					}

					view:nth-child(4) {
						font-weight: 400;
						font-size: 24rpx;
						color: #2C2E3A;
						line-height: 24rpx;
						position: absolute;
						left: 198rpx;
						bottom: 12rpx;
					}

					view:nth-child(5) {
						width: 654rpx;
						// height: 2rpx;
						border: 0.5rpx solid #F3F3F3;
						// border-bottom: 0.3rpx solid #D8D8D8;
						position: absolute;
						bottom: 0;
					}
				}
			}
		}

		.view-foot-hot {
			flex-grow: 0;
			flex-shrink: 0;
			width: 750rpx;
			height: 172rpx;
			padding-top: 32rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

			.image-button {
				width: 368rpx;
				height: 84rpx;

				&:first-child {
					margin-left: 28rpx;
				}

				&:last-child {
					margin-left: -42rpx;
				}
			}
		}
	}
</style>