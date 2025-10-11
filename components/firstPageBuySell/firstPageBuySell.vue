<template>
	<view>
		<z-paging class="view-page" :auto="props.selfTabIndex==0" :default-page-no="0" ref="pagingBuySell" :loading-more-enabled="!ifLoaded" @query="queryList" v-model="virtualList" @onRefresh="pullMethod" @scroll="scrollMethod">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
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
			<view class="view-header" id="headId" v-if="props.selfTabIndex == 0">
				<view class="view-hello">{{helloStr}}</view>
				<view class="between-style">
					<view class="shu-center-style" v-for="(item,index) in jingangList" :key="index" @click="clickJgButton(index)">
						<image class="image-jg" :src="item.imageUrl"></image>
						<text class="text-jg">{{item.name}}</text>
					</view>
				</view>
				<image v-if="ifShowLottery" class="image-chou-jiang" src="/static/images/lottery/first-0chou.png" @click="clickJumpLottery" />
				<view class="view-zixun" @click="jumpZixun">
					<image class="image-redian" src="/static/images/firstIndex/rdzx.png"></image>
					<swiper class="swiper-class" vertical :autoplay="true" :interval="3000" :duration="1000" circular>
						<swiper-item class="swiper-item-class" v-for="item in newsList">
							<text class="text-redian-ming">{{item.noticeTitle}}</text>
						</swiper-item>
					</swiper>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>

				<view class="view-js-pan" @click="clickJumpCallback()">
					<view class="text-jssc">链上商城</view>
					<view class="view-hrkq center-style">
						<text class="text-hrkq">全程可溯｜真品保障</text>
					</view>
					<view class="between-style" style="margin-top: 10rpx;">
						<view class="text-lyts">独一无二 · 链上确权</view>
						<view class="view-trend-box" v-if="trendObj?.price">
							<view class="view-cjj" :style="{ color: trendObj.trendColor }">¥{{trendObj.price}}</view>
							<view class="view-zdf" :style="{ backgroundColor: trendObj.trendColor }">{{trendObj.percent}}
							</view>
						</view>
					</view>

					<view class="between-style" style="margin-top: 10rpx;">
						<image class="image-lian" src="/static/images/first/lianshang_000001.png" />
						<swiper class="swiper-js-box" previous-margin="70rpx" next-margin="70rpx" :autoplay="true" :circular="true" interval="3000" @animationfinish="animationfinishMethod" easing-function="easeInOutCubic" :indicator-dots="true" indicator-color="rgba(241, 241, 241)" indicator-active-color="rgba(255, 196, 0)">
							<swiper-item class="swiper-item-js" v-for="(itemSwiper,indexSwiper) in consignDayKList" :key="indexSwiper">
								<view :class="currentLianIndex==indexSwiper?'view-js-pz-selected':'view-js-pz'">
									<image class="image-gjbz" :src="itemSwiper?.imageUrl" mode="aspectFit"></image>
									<view class="text-bq-tou">{{itemSwiper?.productName}}</view>
								</view>
							</swiper-item>
						</swiper>
					</view>
				</view>
				<view class="between-style" style="margin-top: 20rpx;">
					<view class="text-rdzj">热点直击</view>
					<view class="center-style" @click="clickCkqb">
						<text class="text-ckqb">查看全部</text>
						<image class="image-ckqb" src="/static/images/user/enter.png"></image>
					</view>
				</view>
				<swiper class="swiper-view-hot" duration="300" :indicator-dots="true" indicator-color="rgba(241, 241, 241)" indicator-active-color="rgba(255, 196, 0)">
					<swiper-item class="swiper-item-style" v-for="(itemSwiper,indexSwiper) in banknoteCarouselList" :key="indexSwiper">
						<view class="hot-cell" :class="{'active':indexSwiper===0&&index===0}" @tap="goToHot(item)" v-for="(item,index) in itemSwiper">
							<image class="img" :src="item.mainImage" mode="aspectFit"></image>
							<view class="title">
								{{item.name}}
							</view>
						</view>
					</swiper-item>
				</swiper>
				<view class="text-rdzj" style="margin-bottom: 20rpx;">正在交易</view>
			</view>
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
			<view class="view-pb-cs" v-if="props.selfTabIndex == 0||props.selfTabIndex == 1">
				<view class="view-left-right-bx" :key="indexPb" :id="`pbId${indexPb}`" v-for="(columnList,indexPb) in bigColumnList">
					<view v-for="(item,index) in columnList" :key="index" class="view-sp-box" @click="goToProductDetail(item.id)">
						<view class="view-sp-box" v-if="item&&item.image">
							<view class="view-image-cj">
								<image class="image-sp-ge" :src="item?.image" mode="widthFix" @load="loadMethod" />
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
							<view class="view-tag-box" v-if="item.labelInfos">
								<view class="text-tag-zx" v-for="(tag,tagIndex) in item.labelInfos">{{tag.name}}</view>
							</view>
							<view class="view-tag-box" v-if="item.publishPackageItemDTOList&&item.publishPackageItemDTOList.length>0">
								<view class="text-tag-zx" v-for="(tag,tagIndex) in item.publishPackageItemDTOList">{{ tag.bankNoteNumberTags || tag.noteNumberTags || tag.tagName || tag.horizontalTagName||'' }}</view>
							</view>
							<view class=" view-user-row">
								<image class="ima-avatar" :src="item.avatar||'/static/images/profile.png'"></image>
								<text class="text-nc">{{item.nickName||'暂无待定'}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</z-paging>
		<oneQueryPrice v-if="ifOneQuery" :oneQueryTimes="oneQueryTimes" :popType="popTypeQueryPrice" :platform="platform" @close="ifOneQuery=false" />
		<loongSnakeSelect v-if="ifLoongSnakeSelect" @close="ifLoongSnakeSelect=false" :popType="popTypeLoong" />
		<uni-popup type="center" ref="cdjRef" @change="changeMethod">
			<view class="view-cdj" v-if="showFirstView">
				<image class="image-up" src="/static/images/first/chouiang/cjg-up.png"></image>
				<image class="image-zhuti" src="/static/images/first/chouiang/cj-zhuti.png"></image>
				<image class="image-down" src="/static/images/first/chouiang/cjg-down.png"></image>
			</view>
			<view class="view-cdj" v-else>
				<image class="image-close" src="/static/images/lottery/white-close.png" @click="cdjRef.close()" />
				<image class="image-nr" src="/static/images/lottery/kqcdj-di.png" />
				<label class="label-qcj" @click="clickJumpLottery">去抽奖</label>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted, watch, nextTick, computed, getCurrentInstance } from 'vue';
	import { onLoad, onShow, onUnload, onTabItemTap, onHide } from "@dcloudio/uni-app";
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import { myPublishList, getPurchaseOrderList, getHotList, consignCategory3, getConsignClosedDay } from '@/api/publish/publish.js';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import { getSearchTimes } from '@/api/product/productTemp.js';
	import { getNoticeTop, getAudit } from '@/api/system/user.js';
	import { showLottery } from '@/api/lottery/lottery.js';
	import { getMoneyImgUrl, getPublishPackageItemDTOList, toast } from '@/utils/common';
	import store from '@/store';
	import firstPageBuySell from '@/components/firstPageBuySell/firstPageBuySell.vue';
	import oneQueryPrice from '@/components/firstIndex/oneQueryPrice.vue';
	import loongSnakeSelect from '@/components/firstIndex/loongSnakeSelect.vue';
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

	//系统参数
	const platform = ref('');
	const screenWidth = ref('');
	const screenHeight = ref('');
	const bottomHeight = ref('0');
	const deviceId = ref('');

	const ifLogin = computed(() => store.state.user.ifLogin);
	const ifFirstOnload = ref(true);

	const ifFirstJiazai = ref(true);

	const ifShowLottery = ref(false);
	const cdjRef = ref(null);

	//回顶部相关
	const ifHide = ref(false);
	const ifCanTop = ref(false);

	const subSecondTabMenu = ref(['发布成交', '配号成交']);
	const currentSecondTabIndex = ref(0);
	const secondTabChange = (i) => {
		currentSecondTabIndex.value = i;
		pagingBuySell.value.reload();
	}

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

	watch(() => props.currentTabIndex, (newVal, oldVal) => {
		if (newVal == props.selfTabIndex) {
			if ((newVal == 1 || newVal == 2) && pagingBuySell.value && ifFirstJiazai.value) {
				pagingBuySell.value.reload();
				ifFirstJiazai.value = false;
			}
		}
	});


	const queryList = async (pageNo, pageSize) => {
		try {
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
				if (props.selfTabIndex == 0 || props.selfTabIndex == 1) {
					ifLoaded.value = true;
					dealNextImage();
				}
			} else {
				pagingBuySell.value.complete([])
			}
		} catch (error) {
			console.error('查询列表失败:', error);
			// 发生错误时，清空列表并显示错误状态
			pagingBuySell.value.complete([]);
		}
	}

	const pullMethod = () => {
		if (props.selfTabIndex == 0 || props.selfTabIndex == 1) {
			bigColumnList.value = [
				[],
				[]
			];
			leftColumnListSize.value = 0;
			rightColumnListSize.value = 0;
		}
		if (props.selfTabIndex == 0) {
			initData();
		}
	}
	const scrollMethod = (e) => {
		if (Number(e.detail.scrollTop) > 500 && !ifCanTop.value) {
			ifCanTop.value = true;
			uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/go_top.png' })
		}
		if (Number(e.detail.scrollTop) < 500 && ifCanTop.value) {
			ifCanTop.value = false;
			uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/home_.png' })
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
		if (!virtualList.value || virtualList.value.length === 0) return
		if ((leftColumnListSize.value + rightColumnListSize.value) < virtualList.value.length) {
			dealNextImage();
		} else {
			ifLoaded.value = false;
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


	//问候语
	const helloStr = ref('');

	//寄售仓库
	const consignDayKList = ref([]);
	const closedDay2List = ref([]);
	const trendObj = ref({
		price: 0,
		percent: '0%',
		trendColor: '',
	});
	const currentLianIndex = ref(0);
	const clickJumpCallback = () => {
		uni.navigateTo({
			url: '/pages/consignmentWarehouse/firstTrend/firstTrend'
		})
	}
	const animationfinishMethod = (e) => {
		currentLianIndex.value = e.detail.current;
		dealTrend(currentLianIndex);
	}

	const dealTrend = (index) => {
		const productName = consignDayKList.value[index.value].productName;
		if (closedDay2List.value) {
			for (let i = 0; i < closedDay2List.value.length; i++) {
				const p = closedDay2List.value[i];
				if (p.productName === productName) {
					trendObj.value.price = p.dayK.f0
					trendObj.value.percent = p.dayK.f5 + '%'
					if (p.dayK.f5 >= 0) {
						trendObj.value.trendColor = '#FF5500';
						trendObj.value.percent = '+' + trendObj.value.percent;
					} else {
						trendObj.value.trendColor = '#29C96E';
					}
					break;
				}
			}
		}
	}

	//金刚页
	//寻号配号相关参数
	const searchTimes = ref(0);
	const searchLoginTimes = ref(0);
	const oneQueryTimes = ref(0);
	const popTypeQueryPrice = ref('');
	const oneKeyTimes = ref(0);
	const ifOneQuery = ref(false);
	const popTypeLoong = ref('');
	const ifLoongSnakeSelect = ref(false);
	const jingangList = ref([
		{ name: '一键查价', imageUrl: '/static/images/firstIndex/yjcj.png' },
		{ name: '一键配号', imageUrl: '/static/images/firstIndex/yjph.png' },
		{ name: '一键寻号', imageUrl: '/static/images/firstIndex/yjxh.png' },
		{ name: '纪念钞大盘', imageUrl: '/static/images/firstIndex/jncdp.png' },
	])

	// 资讯数据
	const newsList = ref([]);
	const jumpZixun = () => {
		uni.navigateTo({
			url: '/pages/first/noticeList/index'
		});
	}
	const clickCkqb = () => {
		uni.navigateTo({
			url: '/pages/hotTopic/hotTopicList/hotTopicList'
		});
	};
	const oneTouchFindJump = () => {
		uni.navigateTo({
			url: '/pages/first/searchNumber/searchNumber'
		});
	};
	const clickJumpLottery = () => {
		uni.navigateTo({
			url: '/pages/member/lottery/lottery'
		});
		cdjRef.value.close();
	};

	//热点相关参数
	const banknoteCategoryVOList = ref([]);
	const banknoteCarouselList = ref([]);

	const goToHot = (item) => {
		let url = ``;
		if (item.moneyType === 'banknote') {
			url = `/pages/hotTopic/hotIntroduction/hotIntroduction?productCategoryId=${item.productCategoryId}` +
				`&productName=${item.name}` +
				`&moneyType=${item.moneyType}` +
				`&id=${item.id}`
		} else if (item.moneyType === 'coin') {
			url = `/pages/hotTopic/hotIntroduction/hotIntroduction?categoryId=${item.categoryId}` +
				`&categoryName=${item.name}` +
				`&productCategoryId=${item.productCategoryId}` +
				`&specificationsName=${item.specificationsName}` +
				`&year=${item.year}` +
				`&moneyType=${item.moneyType}` +
				`&id=${item.id}`
		}

		uni.navigateTo({
			url: url
		});
	}
	const clickJgButton = (index) => {
		if (index == 0) {
			if (ifLogin.value) {
				if (searchLoginTimes.value > 0) {
					popTypeQueryPrice.value = 'query';
					oneQueryTimes.value = searchLoginTimes.value;
					ifOneQuery.value = true;
				} else {
					toast('今日次数用尽，请明日再来');
				}
			} else {
				if (searchTimes.value > 0) {
					popTypeQueryPrice.value = 'query';
					oneQueryTimes.value = searchTimes.value;
					ifOneQuery.value = true;
				} else if (searchTimes.value === 0 && searchLoginTimes.value > 0) {
					popTypeQueryPrice.value = 'login';
					ifOneQuery.value = true;
				} else {
					toast('今日次数用尽，请明日再来');
				}
			}
		} else if (index == 1) {
			popTypeLoong.value = 'oneFind';
			ifLoongSnakeSelect.value = true;
		} else if (index == 2) {
			oneTouchFindJump();
		} else if (index == 3) {
			popTypeLoong.value = 'bigPan';
			ifLoongSnakeSelect.value = true;
		}
	}


	onTabItemTap((e) => {
		if (props.currentTabIndex == props.selfTabIndex) {
			if (!ifHide.value) {
				if (ifCanTop.value) {
					ifCanTop.value = false;
					pagingBuySell.value.scrollToTop();
					uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/home_.png' })
				}
			} else {
				ifHide.value = false;
			}
		}
	})

	onHide(() => {
		if (props.currentTabIndex == props.selfTabIndex) {
			ifHide.value = true;
		}
	})

	const showFirstView = ref(true);
	const changeMethod = (e) => {
		if (!e.show) {
			uni.setStorageSync('open_chouj_tishi', 1)
		} else {
			// 弹窗打开时，2秒后切换到第二个视图
			setTimeout(() => {
				showFirstView.value = false;
			}, 5500);
		}
	}

	const getHello = () => {
		const date = new Date();
		const hour = date.getHours();
		if (hour >= 6 && hour < 11) {
			helloStr.value = 'Hi,早上好！';
		} else if (hour >= 11 && hour < 14) {
			helloStr.value = 'Hi,中午好！';
		} else if (hour >= 14 && hour < 18) {
			helloStr.value = 'Hi,下午好！';
		} else if (hour >= 18 && hour < 22) {
			helloStr.value = 'Hi,晚上好！';
		} else if (hour >= 22 || hour < 6) {
			helloStr.value = '夜深了！';
		}
	};
	const initData = () => {
		if (props.selfTabIndex == 1 || props.selfTabIndex == 2) {
			return;
		}
		getHello();
		if (ifLogin.value) {
			store.dispatch('GetIOSInfo').then();
		};
		if (deviceId.value) {
			getSearchTimes({
				keyStr: deviceId.value
			}, ifLogin.value).then(res => {
				searchTimes.value = res.data.times;
				searchLoginTimes.value = res.data.loginTimes;
				oneKeyTimes.value = res.data.oneKeyTimes;
			});
		};
		getNoticeTop().then(res => {
			newsList.value = res.data;
		});
		getHotList().then(res => {
			banknoteCategoryVOList.value = res.data.list || [];
			banknoteCarouselList.value = [];
			for (let i = 0; i < banknoteCategoryVOList.value.length; i += 3) {
				const group = banknoteCategoryVOList.value.slice(i, i + 3);
				banknoteCarouselList.value.push(group);
			}
		});
		consignCategory3().then(res => {
			consignDayKList.value = res.data;
		});
		getConsignClosedDay().then(res => {
			closedDay2List.value = res.data;
			dealTrend(currentLianIndex);
		});
		showLottery().then(res => {
			ifShowLottery.value = res.data || false;
			if (ifShowLottery.value) {
				let tishiFlag = uni.getStorageSync('open_chouj_tishi');
				if (!tishiFlag) {
					cdjRef.value.open();
				}
			}
		});
	};
	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		deviceId.value = systemInfo.deviceId;
		platform.value = systemInfo.platform;
		screenWidth.value = systemInfo.screenWidth;
		screenHeight.value = systemInfo.screenHeight;
	})
	onShow(() => {
		initData();
		if (!ifFirstOnload.value) {
			loadMethod();
		} else {
			ifFirstOnload.value = false;
		}
	});
	const setCanTop = () => {
		if (ifCanTop.value) {
			uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/go_top.png' })
		} else {
			uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/home_.png' })
		}
	};
	defineExpose({ setCanTop })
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

		.view-second-menu {
			display: flex;
			align-items: center;
			padding: 10rpx 28rpx;
			border-top: 2rpx solid rgba(171, 171, 171, 0.2);
			border-bottom: 2rpx solid rgba(171, 171, 171, 0.2);
			column-gap: 40rpx;
			background: #FFFFFF;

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

		.view-header {
			width: 100vw;
			padding: 24rpx 28rpx 0;
			display: flex;
			flex-direction: column;
			background: #FFFFFF;

			.view-hello {
				font-weight: 500;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin-bottom: 24rpx;
			}

			.image-chou-jiang {
				width: 694rpx;
				height: 136rpx;
				margin-top: 28rpx;
			}

			.image-jg {
				width: 84rpx;
				height: 84rpx;
				margin-bottom: 12rpx;
			}

			.text-jg {
				font-weight: 400;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
			}

			.text-rdzj {
				font-weight: 600;
				font-size: 30rpx;
				color: #17171A;
				line-height: 30rpx;
			}

			.text-ckqb {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
			}

			.image-ckqb {
				width: 16rpx;
				height: 24rpx;
				margin-left: 6rpx;
			}

			.view-zixun {
				height: 64rpx;
				margin-top: 22rpx;
				background: #F8F8F8;
				border-radius: 200rpx;
				border: 2rpx solid #F3F3F3;
				display: flex;
				align-items: center;

				.image-redian {
					width: 154rpx;
					height: 64rpx;
					margin-right: 12rpx;
					opacity: 1;
				}

				.swiper-class {
					height: 64rpx;
					flex: 1;

					.swiper-item-class {
						width: 100%;
						height: 64rpx;
						display: flex;
						align-items: center;

						.text-redian-ming {
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							overflow-x: hidden;
							text-overflow: ellipsis;
							white-space: nowrap;
						}
					}
				}

				.image-enter {
					width: 16rpx;
					height: 24rpx;
					margin: 0 18rpx;
				}
			}

			.view-js-pan {
				width: 694rpx;
				height: 304rpx;
				margin-top: 20rpx;
				padding: 28rpx 24rpx;
				background: url(/static/images/firstIndex/jssc_background.png);
				background-size: contain;
				position: relative;

				.view-hrkq {
					position: absolute;
					right: 18rpx;
					top: 20rpx;

					.text-hrkq {
						font-weight: 600;
						font-size: 26rpx;
						color: #FFE000;
						line-height: 26rpx;
					}
				}

				.text-jssc {
					font-weight: 600;
					font-size: 30rpx;
					color: #17171A;
					line-height: 30rpx;
				}

				.text-lyts {
					font-weight: 400;
					font-size: 24rpx;
					color: #9DA2A9;
					line-height: 24rpx;
				}

				.view-trend-box {
					width: 340rpx;
					height: 34rpx;
					// border: 1rpx solid;
					display: flex;
					justify-content: center;
					align-items: center;

					.view-cjj {
						font-weight: 600;
						font-size: 20rpx;
						color: #FF5500;
						line-height: 24rpx;
						margin-right: 4rpx;
					}

					.view-zdf {
						// width: 102rpx;
						height: 34rpx;
						padding: 0 10rpx;
						background: #FF5500;
						border-radius: 4rpx;

						font-weight: 600;
						font-size: 20rpx;
						color: #FFFFFF;
						line-height: 20rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}
				}

				.image-lian {
					width: 276rpx;
					height: 156rpx;
					border-radius: 12rpx;
				}

				.swiper-js-box {
					width: 340rpx;
					height: 180rpx;

					::v-deep {
						.uni-swiper-dot {
							width: 16rpx;
							height: 4rpx;
							border-radius: 4rpx;
						}

						.uni-swiper-dots-horizontal {
							bottom: 0px;
						}
					}


					.swiper-item-js {
						width: 200rpx;
						height: 170rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						border-radius: 12rpx;
						position: relative;
						// border: 1rpx solid;

						.view-js-pz {
							display: flex;
							flex-direction: column;
							align-items: center;
							justify-content: space-between;
							background: #FFFFFF;
							box-shadow: 2rpx 2rpx 12rpx 0rpx rgba(0, 0, 0, 0.09);
							border-radius: 12rpx;
							width: 168rpx;
							height: 132rpx;
							transition: all 0.3s ease-in-out;
							transform: scale(1);

							view {
								font-weight: 400;
								font-size: 24rpx;
								color: #ABABAB;
								line-height: 24rpx;
								white-space: nowrap;
								overflow: hidden;
								text-overflow: ellipsis;
								word-break: break-all;
								width: 168rpx;
								padding: 8rpx 16rpx;
								background: #F5F5F5;
								transition: all 0.3s ease-in-out;
							}

							image {
								width: 100rpx;
								height: 76rpx;
								margin-top: 8rpx;
								transition: all 0.3s ease-in-out;
							}
						}

						.view-js-pz-selected {
							display: flex;
							flex-direction: column;
							align-items: center;
							justify-content: space-between;
							width: 168rpx;
							height: 156rpx;
							background: #FFFFFF;
							box-shadow: 2rpx 2rpx 12rpx 0rpx rgba(0, 0, 0, 0.09);
							border-radius: 12rpx;
							transition: all 0.3s ease-in-out;
							transform: scale(1.1);

							view {
								font-weight: 400;
								font-size: 26rpx;
								color: #2C2E3A;
								line-height: 26rpx;
								white-space: nowrap;
								overflow: hidden;
								text-overflow: ellipsis;
								word-break: break-all;
								width: 168rpx;
								padding: 8rpx 16rpx;
								background: #F5F5F5;
								transition: all 0.3s ease-in-out;
							}

							image {
								width: 100rpx;
								height: 84rpx;
								margin-top: 16rpx;
								transition: all 0.3s ease-in-out;
							}
						}
					}
				}
			}

			.swiper-view-hot {
				height: 260rpx;
				width: 100%;
				padding-top: 20rpx;

				::v-deep {
					.uni-swiper-dot {
						width: 16rpx;
						height: 4rpx;
						border-radius: 4rpx;
					}
				}

				.swiper-item-style {
					display: flex;
					justify-content: space-between;
					align-items: start;
					position: relative;
					height: 220rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.hot-cell {
					flex-grow: 0;
					flex-shrink: 0;
					display: flex;
					flex-direction: column;
					align-items: center;
					width: 192rpx;
					position: relative;

					&.active:after {
						content: '最新';
						width: 72rpx;
						height: 36rpx;
						background: #FFC400;
						border-radius: 8rpx 0rpx 8rpx 0rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						font-weight: 600;
						font-size: 22rpx;
						color: #FFFFFF;
						line-height: 22rpx;
						position: absolute;
						left: 20rpx;
						top: 0rpx;
					}

					.img {
						height: 136rpx;
						width: 136rpx;
						flex-grow: 0;
						flex-shrink: 0;
					}

					.title {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 36rpx;
						display: -webkit-box;
						-webkit-box-orient: vertical;
						-webkit-line-clamp: 2;
						overflow: hidden;
						text-overflow: ellipsis;
						word-break: break-all;
					}
				}
			}

			.hot-info {
				background: #fff;
				border-radius: 12rpx;
				display: flex;
				align-items: center;
				overflow-x: auto;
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
				}

				.crownNumbers {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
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
					align-items: center;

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
					display: flex;
					flex-direction: column;
					position: relative;
					padding-bottom: 20rpx;

					.view-tag-box {
						display: flex;
						flex-wrap: wrap;
						gap: 10rpx;
						background: #FFFFFF;
						padding: 16rpx 24rpx 0;
					}

					.text-tag-zx {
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
						padding: 16rpx 24rpx 0;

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
						padding: 16rpx 16rpx 24rpx;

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
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 1;
							-webkit-box-orient: vertical;
						}
					}
				}
			}
		}
	}

	.view-cdj {
		display: flex;
		flex-direction: column;
		align-items: center;
		// border: 1rpx solid;
		overflow: hidden;

		.image-close {
			width: 44rpx;
			height: 44rpx;
			margin-left: 514rpx;
		}

		.image-nr {
			width: 560rpx;
			height: 620rpx;
		}

		.label-qcj {
			width: 456rpx;
			height: 98rpx;
			background: url(/static/images/lottery/btn-qcj.png);
			background-size: contain;
			background-repeat: no-repeat;
			font-weight: 600;
			font-size: 34rpx;
			color: #FFFFFF;
			line-height: 34rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-top: 30rpx;
		}

		.image-up {
			width: 180rpx;
			height: 80rpx;
			margin-bottom: -40rpx;
			z-index: 20;
			animation: moveLeftToRight 1s infinite;
		}

		.image-zhuti {
			width: 750rpx;
			height: 300rpx;
			z-index: 10;
		}

		.image-down {
			width: 180rpx;
			height: 80rpx;
			margin-top: -40rpx;
			z-index: 20;
			animation: moveRightToLeft 1s infinite;
		}

		@keyframes moveLeftToRight {
			0% {
				transform: translateX(-500rpx);
			}

			100% {
				transform: translateX(500rpx);
			}
		}

		@keyframes moveRightToLeft {
			0% {
				transform: translateX(500rpx);
			}

			100% {
				transform: translateX(-500rpx);
			}
		}
	}
</style>