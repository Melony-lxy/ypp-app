<template>
	<view class="view-page">
		<view class="view-header" id="touId" :style="{ opacity: headerOpacity }">
			<view class="title-text">{{dataObj?.name}}</view>
			<view class="between-style" style="margin-top: 12rpx;">
				<view class="text-jiag">¥{{dataObj?.price}}</view>
				<view class="text-shul">仅剩{{sellCount+buyCount}}件</view>
			</view>
		</view>
		<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png" />
		<scroll-view class="view-body" :enable-flex="true" :scroll-y="true" @scroll="scrollMethod">
			<view class="view-image-box" @click="previewImageClick(0)">
				<image class="image-tu" mode="aspectFit" :src="imageLinks[0]"></image>
			</view>
			<view class="view-price-box">
				<view class="between-style">
					<view style="display: flex; align-items: end;">
						<text class="view-price-yuan">¥</text>
						<text class="view-price-num">{{dataObj?.price}}</text>
						<text class="view-price-label">市场最新价</text>
					</view>
					<view class="center-style" @click="spPopRef.open()">
						<text class="view-price-stock">仅剩{{sellCount+buyCount}}件</text>
						<image class="price-extend-img" src="/static/images/mine/extend-light-grey.png"></image>
					</view>
				</view>
				<view class="view-price-title">{{dataObj?.name}}</view>
				<view class="center-style">
					<image class="price-image-rdzq" src="/static/images/hotTopic/rdzq-zi.png"></image>
					<image class="price-image-wan" src="/static/images/hotTopic/bai-wan.png"></image>
					<text class="text-yellow" style="margin-right: 24rpx;">百万次交易数据</text>
					<image class="price-image-wan" src="/static/images/hotTopic/hang-ye.png"></image>
					<text class="text-yellow">行业最全</text>
				</view>
				<view class="view-gun-bq" v-if="moneyType==='banknote'">
					<view class="view-cybq">选择标签</view>
					<view class="center-style">
						<view class="view-bq-list">
							<view v-for="(item,index) in gdBqList" :key="index" @click="clickSelect(index,item)" class="view-dg-bq" :class="selectHotIndex==index?'active':''">
								{{item.tagOnlyNames.join(' ')}}
								<image v-if="!item.isSelf" class="image-fire-tag" src="/static/images/hotTopic/fire_tag.png"></image>
							</view>
						</view>
						<view @click="clickOpenTagUsePop" class="view-tjbq">添加标签<image src="/static/images/mine/extend-light-grey.png"></image>
						</view>
					</view>
					<view v-if="tagNames && tagNames.length > 0" class="text-yx">已选: {{ tagNames.join('、') }}</view>
				</view>
			</view>
			<view class="view-jcxq">
				<view class="text-jcxq">基础详情</view>
				<view class="view-box-yellow">
					<view class="yellow-content">
						{{dataObj?.intro}}
					</view>
					<image class="image-gf" src="/static/images/hotTopic/guan-fang.png"></image>
				</view>
				<view class="text-xxzs">信息展示</view>
				<view class="view-xx-box" v-for="(value,key) in dataObj?.discription">
					<view class="text-name">{{key}}</view>
					<view class="text-value">{{value}}</view>
				</view>
				<view class="text-xxzs">参考图样</view>
				<view v-for="(imageUrl,index) in  imageLinks2" @click="previewImageClick2(index)">
					<image class="image-ckty" :src="imageUrl" mode="widthFix"></image>
				</view>
			</view>
		</scroll-view>
		<view class="view-but-group">
			<label class="label-white" @click="publishWayRef.open()">去发布</label>
			<label class="label-yellow" @click="clickJumpTrad">立即交易</label>
		</view>
		<uni-popup ref="spPopRef" type="bottom" :safe-area="false">
			<view class="view-sp">
				<view class="between-style">
					<view class="center-style">
						<image class="image-logo" src="/static/logo/mipmap-hdpi/1024-1024.png"></image>
						<text class="text-yzsj">艺品品为你选择求购和出售的优质商家</text>
					</view>
					<image class="images-close" src="/static/images/head/close_grey.png" @click="spPopRef.close()"></image>
				</view>
				<view class="center-style" style="margin-top: 32rpx;">
					<text class="text-zg-name">当前最高求购价</text>
					<text class="text-zg-value">¥{{purchaseList&&purchaseList.length>0?purchaseList[0].unitPrice:'0'}}</text>
					<text class="purchase-icon">求</text>
				</view>
				<view class="view-sj-list">
					<view v-for="(item,index) in purchaseList" class="between-style view-sj-line" @click="goToDetail(2,item)" :class="index===0?'blue-jianbian':''">
						<view class="center-style">
							<text class="text-title-blue" v-if="index===0">当前最高</text>
							<text class="text-title-blue" v-if="index===1">次高优选</text>
							<text class="text-title-blue" v-if="index===2">价格适中</text>
							<image :src="item?.userInfo?.avatar||'/static/images/profile.png'" class="image-avater"></image>
							<text class="text-sj-name">商家{{(item?.userInfo?.userName||'').slice(0,1)}}*</text>
						</view>
						<view class="center-style">
							<text class="text-qgj-title">求购价</text>
							<text class="text-qgj-value">&nbsp;&nbsp;¥{{item.unitPrice}}</text>
						</view>
					</view>
					<image class="image-123" src="/static/images/hotTopic/blue-123.png"></image>
					<text class="text-jss">*仅展示部分商家供货信息</text>
				</view>
				<view class="center-style" style="margin-top: 46rpx;">
					<text class="text-zg-name">当前最低出售价</text>
					<text class="text-zg-value">¥{{sellList&&sellList.length>0?sellList[0].unitPrice:'0'}}</text>
					<text class="sales-icon">售</text>
				</view>
				<view class="view-sj-list">
					<view v-for="(item,index) in sellList" class="between-style view-sj-line" @click="goToDetail(1,item)" :class="index===0?'red-jianbian':''">
						<view class="center-style">
							<text class="text-title-red" v-if="index===0">当前最低</text>
							<text class="text-title-red" v-if="index===1">次低优选</text>
							<text class="text-title-red" v-if="index===2">价格适中</text>
							<image :src="item?.userInfo?.avatar||'/static/images/profile.png'" class="image-avater"></image>
							<text class="text-sj-name">商家{{(item?.userInfo?.userName||'').slice(0,1)}}*</text>
						</view>
						<view class="center-style">
							<text class="text-qgj-title">出售价</text>
							<text class="text-qgj-value">&nbsp;&nbsp;¥{{item.unitPrice}}</text>
						</view>
					</view>
					<image class="image-123" src="/static/images/hotTopic/red-123.png"></image>
					<text class="text-jss">*仅展示部分商家供货信息</text>
				</view>
				<view class="center-style" style="margin: 42rpx; justify-content: center;">
					<view class="view-left-line"></view>
					<text class="text-di-tishi">商家报价</text>
					<view class="view-dian"></view>
					<text class="text-di-tishi">实时比价</text>
					<view class="view-dian"></view>
					<text class="text-di-tishi">低价优先</text>
					<view class="view-right-line"></view>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="publishWayRef" type="bottom" :safeArea="false">
			<view class="publish-way-pop">
				<view class="header-title-pop">
					请选择发布方式
					<image class="image-close" @click="publishWayRef.close()" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-way" @click="clickPurchase()">
					发布求购
					<view class="text-wcp">(手上无藏品)</view>
				</view>
				<view class="view-way" @click="clickSell()">
					发布出售
					<view class="text-wcp">(手上有藏品)</view>
				</view>
				<!-- <view class="view-little-way" v-if="ifExtend" @click="cilckNumberDetail()">
					仓库内发布<text style="color: #ABABAB;">(我的仓库)</text>
				</view>
				<view class="view-little-way" v-if="ifExtend" @click="cilckJumpPublish()">仓库外发布&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</view> -->
			</view>
		</uni-popup>
		<uni-popup ref="publishWaySecondRef" type="bottom" :safeArea="false">
			<view class="publish-way-pop">
				<view class="header-title-pop">
					请选择发布方式
					<image class="image-close" @click="publishWaySecondRef.close()" src="/static/images/head/close_grey.png"></image>
				</view>
				<view class="view-way" @click="cilckNumberDetail()">仓库内发布</view>
				<view class="view-way" @click="cilckJumpPublish()">仓库外发布</view>
			</view>
		</uni-popup>
		<FilterTagCommonUse ref="filterTagCommonUseRef" :gdBqList="gdBqList" :productCategoryId="productCategoryId" />
	</view>
</template>

<script setup>
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import { ref, nextTick, onMounted, getCurrentInstance, computed } from 'vue';
	import { hotspotQuery, hotspotQuerySouvenir, hotView, getUserHotTag } from '@/api/publish/publish.js';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import FilterTagCommonUse from '@/components/filterTag/FilterTag333.vue';
	import store from '@/store';
	const instance = getCurrentInstance();

	const ifLogin = computed(() => store.state.user.ifLogin);

	const gdBqList = ref([]);
	const tagNames = ref([]);
	const crownType = ref('');
	const tagMapList = ref([]);
	const tagMapPublishList = ref([]);
	const tagIds = ref([]);
	const more = ref('0');
	const filterTagCommonUseRef = ref(null);
	const selectHotTagVo = ref(null);
	const selectHotIndex = ref(null);

	const topVo = ref(0);
	const headerOpacity = ref(0);
	const imageLinks = ref([]);
	const imageLinks2 = ref([]);

	const dataObj = ref(null);
	const sellCount = ref(0);
	const buyCount = ref(0);

	const productCategoryId = ref('');
	const productName = ref('');
	const moneyType = ref('');
	const categoryId = ref('');
	const categoryName = ref('');
	const specificationsName = ref('');
	const year = ref(null);
	const coinPublishVo = ref('');
	const rdId = ref('');

	const spPopRef = ref(null);
	const purchaseList = ref([]);
	const sellList = ref([]);

	const publishWayRef = ref(null);
	const publishWaySecondRef = ref(null);
	const ifExtend = ref(false);

	const previewImageClick = (index) => {
		let urls = [...imageLinks.value];
		uni.previewImage({
			current: urls[index],
			urls: urls
		});
	};
	const previewImageClick2 = (index) => {
		let urls = [...imageLinks2.value];
		uni.previewImage({
			current: urls[index],
			urls: urls
		});
	};
	const clickBack = () => {
		uni.navigateBack({ delta: 1 });
	};

	const clickSelect = (index, item) => {
		selectHotIndex.value = index;
		selectHotTagVo.value = item;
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
		// pagingHot.value.reload();
		dealInitialize();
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

	const clickJumpTrad = () => {
		let url = ``;
		if (moneyType.value === 'banknote') {
			url = `/pages/hotTopic/hotTopicOperate/hotTopicIndex?productCategoryId=${productCategoryId.value}` +
				`&productName=${productName.value}` +
				`&moneyType=${moneyType.value}`
			if (selectHotTagVo.value !== null) {
				url += `&selectHotTagVo=${encodeURIComponent(JSON.stringify(selectHotTagVo.value))}`
			}
		} else if (moneyType.value === 'coin') {
			url = `/pages/hotTopic/hotTopicOperate/hotTopicIndex?categoryId=${categoryId.value}` +
				`&categoryName=${categoryName.value}` +
				`&productCategoryId=${productCategoryId.value}` +
				`&specificationsName=${specificationsName.value}` +
				`&year=${year.value}` +
				`&moneyType=${moneyType.value}` +
				`&coinPublishVo=${coinPublishVo.value}`;
		}

		uni.navigateTo({
			url: url
		});
	};

	const goToDetail = (type, item) => {
		spPopRef.value.close();
		if (type == 1) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/index?id=${item.hotId}`
			});
		} else if (type == 2) {
			uni.navigateTo({
				url: `/pages/publish/goodsDetail/purchaseIndex?id=${item.hotId}`
			});
		}
	};

	const clickSell = () => {
		if (moneyType.value === 'banknote') {
			// ifExtend.value = !ifExtend.value;
			publishWaySecondRef.value.open();
		} else {
			uni.navigateTo({
				url: `/pages/publish2/detailNew/detailNew?productCategoryId=${BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code}&orderType=1&coinPublishVo=${coinPublishVo.value}`
			})
		}
	};

	const clickPurchase = () => {
		if (moneyType.value === 'banknote') {
			//仓库外纸币求购
			let url = '';
			if (tagMapPublishList.value && tagMapPublishList.value.length > 0) {
				let selectTagsListStr = encodeURIComponent(JSON.stringify(tagMapPublishList.value));
				let mType = '';
				let consecutiveNumType = '';
				const _map = { '1': 'san', '2': 'shi', '3': 'bai' }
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
	};

	const cilckJumpPublish = () => {
		//仓库外纸币出售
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

	const scrollMethod = (e) => {
		const scrollTop = e.detail.scrollTop;
		if (scrollTop < topVo.value) {
			headerOpacity.value = 1 - (topVo.value - scrollTop) / topVo.value;
		} else {
			if (headerOpacity.value < 1) {
				headerOpacity.value = 1;
			}
		}
	};

	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance.proxy);
		query
			.select("#touId")
			.boundingClientRect((data) => {
				topVo.value = data.height;
			})
			.exec();
	});
	const dealInitialize = () => {
		hotView({ id: rdId.value }).then(res => {
			dataObj.value = res.data;
			imageLinks.value = [dataObj.value.mainImage];
			imageLinks2.value = [...dataObj.value.displayImages];
			let objVo = {
				year: dataObj.value.year,
				categoryId: dataObj.value.categoryId,
				categoryName: dataObj.value.name,
				publishGoldCoinItemDTO: dataObj.value.publishGoldCoinItemDTO,
				type: dataObj.value.type
			}
			coinPublishVo.value = encodeURIComponent(JSON.stringify(objVo));
		})

		if (moneyType.value === 'banknote') {
			// 1出售 2求购
			// 1升序 2降序
			let objData = {
				productCategoryId: productCategoryId.value,
				pageNo: 0,
				pageSize: 3,
				crownType: crownType.value,
				tagCategoryList: tagMapList.value,
			}
			hotspotQuery({ ...objData, type: 1, priceSort: 1 }).then(res => {
				sellList.value = res.data.rows || [];
				sellCount.value = res.data.total || 0;
			})
			hotspotQuery({ ...objData, type: 2, priceSort: 2 }).then(res => {
				purchaseList.value = res.data.rows || [];
				buyCount.value = res.data.total || 0;
			})
		} else {
			let objData = {
				year: year.value,
				categoryId: categoryId.value,
				specificationsName: specificationsName.value,
				pageNo: 0,
				pageSize: 3
			}
			hotspotQuerySouvenir({ ...objData, type: 1, priceSort: 1 }).then(res => {
				sellList.value = res.data.rows || [];
				sellCount.value = res.data.total || 0;
			})
			hotspotQuerySouvenir({ ...objData, type: 2, priceSort: 2 }).then(res => {
				purchaseList.value = res.data.rows || [];
				buyCount.value = res.data.total || 0;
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
		moneyType.value = options.moneyType;
		rdId.value = options.id;
		if (moneyType.value === 'banknote') {
			productCategoryId.value = options.productCategoryId;
			productName.value = options.productName;
		} else if (options.moneyType === 'coin') {
			productCategoryId.value = options.productCategoryId;
			categoryId.value = options.categoryId;
			categoryName.value = options.categoryName;
			specificationsName.value = options.specificationsName;
			year.value = Number(options.year || '0');
		}
		if (moneyType.value === 'banknote') {
			getUserHotTagMethod();
			uni.$on('reloadGetUserHotTagMethod', getUserHotTagMethod);
		}
		dealInitialize();
	});
	onUnload(() => {
		if (moneyType.value === 'banknote') {
			uni.$off('reloadGetUserHotTagMethod', getUserHotTagMethod);
		}
	})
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

	.back-button {
		width: 48rpx;
		height: 48rpx;
		position: fixed;
		left: 16rpx;
		top: 118rpx;
		z-index: 90;
	}

	.view-page {
		width: 100vw;
		height: 100vh;
		background: #F8F8F8;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		position: relative;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			position: fixed;
			z-index: 20;
			width: 100vw;
			height: 206rpx;
			padding: 108rpx 28rpx 0 84rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				overflow-x: auto;
				white-space: nowrap;
			}

			.text-jiag {
				font-weight: 600;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
			}

			.text-shul {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
			}
		}

		.view-body {
			flex: 1;
			width: 100vw;
			height: 100vh;
			overflow-y: auto;
			display: flex;
			flex-direction: column;
			padding-bottom: 20rpx;

			.view-image-box {
				width: 100vw;
				height: 510rpx;
				background: #FFFFFF;
				display: flex;
				justify-content: center;
				padding-top: 146rpx;
				// border: 1rpx solid;

				.image-tu {
					width: 600rpx;
					height: 324rpx;
					// border: 1rpx solid;
				}
			}

			.view-price-box {
				margin: 20rpx 28rpx;
				padding: 20rpx 20rpx 28rpx;
				background: #FFFFFF;
				border-radius: 12rpx;

				.view-price-yuan {
					font-weight: 600;
					font-size: 32rpx;
					color: #FF5500;
					line-height: 24rpx;
				}

				.view-price-num {
					font-weight: bold;
					font-size: 52rpx;
					color: #FF5500;
					line-height: 48rpx;
				}

				.view-price-label {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-left: 10rpx;
				}

				.view-price-stock {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
				}

				.view-price-title {
					font-weight: 400;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
					margin-top: 16rpx;
					margin-bottom: 20rpx;
				}

				.price-extend-img {
					width: 14rpx;
					height: 22rpx;
					margin-left: 6rpx;
				}

				.price-image-rdzq {
					width: 110rpx;
					height: 26rpx;
					margin-right: 16rpx;
				}

				.price-image-wan {
					width: 28rpx;
					height: 28rpx;
					margin-right: 4rpx;
				}

				.text-yellow {
					font-weight: 400;
					font-size: 24rpx;
					color: #E6C9A5;
					line-height: 24rpx;
				}

				.view-gun-bq {
					display: flex;
					flex-direction: column;
					// border: 1rpx solid;

					.view-cybq {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 16rpx;
					}

					.view-bq-list {
						flex: 1;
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
							margin-right: 28rpx;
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

							&.active {
								background: #FFF0DC;
								color: #BF7D2B;
							}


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
						width: 148rpx;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						// margin-top: 25rpx;

						image:last-child {
							width: 16rpx;
							height: 24rpx;
							margin-left: 6rpx;
						}
					}

					.text-yx {
						font-weight: 400;
						font-size: 24rpx;
						color: #BF7D2B;
						line-height: 24rpx;
						margin-top: 16rpx;
					}
				}
			}

			.view-jcxq {
				margin: 0 28rpx 20rpx;
				padding: 30rpx 20rpx 0;
				background: #FFFFFF;
				display: flex;
				flex-direction: column;

				.text-jcxq {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.view-box-yellow {
					margin: 28rpx 0 0;
					padding: 20rpx;
					min-height: 150rpx;
					background: linear-gradient(90deg, rgba(255, 248, 221, 0.39) 0%, rgba(255, 196, 0, 0.17) 48%, rgba(255, 247, 219, 0.26) 100%);
					border-radius: 12rpx;
					position: relative;

					.yellow-content {
						font-weight: 300;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						position: relative;
						z-index: 10;
					}


					.image-gf {
						width: 96rpx;
						height: 96rpx;
						position: absolute;
						right: 16rpx;
						bottom: 4rpx;
						z-index: 1;
					}
				}

				.text-xxzs {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					margin-top: 24rpx;
				}

				.view-xx-box {
					display: flex;
					align-items: center;
					margin-top: 46rpx;

					.text-name {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
						width: 150rpx;
						// border: 1rpx solid;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.text-value {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
					}
				}

				.image-ckty {
					// width: 322rpx;
					width: 600rpx;
					display: flex;
					margin: 0 auto 60rpx;
				}

			}


		}

		.view-but-group {
			display: flex;
			flex-grow: 0;
			flex-shrink: 0;
			width: 100vw;
			height: 172rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;
			display: flex;
			justify-content: space-between;
			padding: 30rpx 26rpx 0;

			.label-white {
				width: 300rpx;
				height: 88rpx;
				border-radius: 46rpx;
				border: 2rpx solid #CCCBCF;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.label-yellow {
				width: 300rpx;
				height: 88rpx;
				background: #FFC400;
				border-radius: 46rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}


		.view-sp {
			width: 100vw;
			height: 990rpx;
			background: #F8F8F8;
			border-radius: 28rpx 28rpx 0rpx 0rpx;
			padding: 30rpx 28rpx 0;

			.image-logo {
				width: 48rpx;
				height: 48rpx;
				margin-right: 8rpx;
				border-radius: 12rpx;
			}

			.text-yzsj {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 30rpx;
			}

			.images-close {
				width: 34rpx;
				height: 34rpx;
			}

			.text-zg-name {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-right: 8rpx;
			}

			.text-zg-value {
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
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
				margin-left: 12rpx;
			}

			.sales-icon {
				background: #FF5500;
			}

			.view-sj-list {
				margin-top: 18rpx;
				height: 298rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				position: relative;
				overflow: hidden;

				.blue-jianbian {
					background: linear-gradient(270deg, #FFFFFF 0%, #E8F2F9 100%);
				}

				.red-jianbian {
					background: linear-gradient(270deg, #FFFFFF 0%, #FFEFF0 100%);
				}

				.view-sj-line {
					height: 78rpx;
					padding: 0 20rpx 0 66rpx;

					.text-title-blue {
						font-weight: 400;
						font-size: 24rpx;
						color: #00B0F9;
						line-height: 24rpx;
					}

					.text-title-red {
						font-weight: 400;
						font-size: 24rpx;
						color: #FF5500;
						line-height: 24rpx;
					}

					.image-avater {
						width: 36rpx;
						height: 36rpx;
						margin-right: 10rpx;
						margin-left: 40rpx;
						border-radius: 100%;
					}

					.text-sj-name {
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}

					.text-qgj-title {
						font-weight: 400;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
					}

					.text-qgj-value {
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}
				}

				.image-123 {
					width: 36rpx;
					height: 193rpx;
					position: absolute;
					top: 20rpx;
					left: 20rpx;
				}

				.text-jss {
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					position: absolute;
					bottom: 24rpx;
					left: 20rpx;
				}
			}

			.text-di-tishi {
				font-weight: 400;
				font-size: 22rpx;
				color: #ABABAB;
				line-height: 22rpx;
			}

			.view-left-line {
				width: 78rpx;
				height: 2rpx;
				margin-right: 8rpx;
				border: 2rpx solid;
				border-image: linear-gradient(135deg, rgba(200, 200, 200, 0), rgba(171, 171, 171, 0.21)) 2 2;
			}

			.view-dian {
				width: 6rpx;
				height: 6rpx;
				background: #D8D8D8;
				margin: 0 28rpx;
			}

			.view-right-line {
				width: 78rpx;
				height: 2rpx;
				margin-left: 8rpx;
				border: 2rpx solid;
				border-image: linear-gradient(135deg, rgba(171, 171, 171, 0.21), rgba(200, 200, 200, 0)) 2 2;
			}
		}

		.publish-way-pop {
			width: 100vw;
			background: #FFFFFF;
			border-radius: 32rpx 32rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;
			padding-bottom: 176rpx;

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
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				justify-content: center;


				.image-extend {
					width: 22rpx;
					height: 14rpx;
					position: absolute;
					right: -32rpx;
				}

				.text-wcp {
					display: flex;
					align-items: center;
					font-size: 28rpx;
					color: #ABABAB;
					position: relative;
				}

				&:hover {
					background: #F9F9F9;
				}
			}

			.view-little-way {
				width: 100vw;
				height: 108rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;

				&:hover {
					background: #F9F9F9;
				}
			}
		}
	}
</style>