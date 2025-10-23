<template>
	<view>
		<z-paging class="paging-style" ref="pagingFirst" :hide-empty-view="true" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod" @scrolltolower="loadingStatusChangeMethod" id="pageId">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #top>
				<view style="height: 88rpx;">

				</view>
			</template>
			<view class="view-header" id="headerId">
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
			</view>
			<view class="sticky-box" id="tabId">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
				</view>
			</view>
			<view v-if="currentTabIndex==2" class="sticky-box-2" id="tabId2">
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
			<swiper class="swiper-view" duration="300" @transition="transitionMethd" @animationfinish="animationfinishMethodSon" :disable-touch="true" :current="currentTabIndex" :style="{height: swiperHeightReal+'px'}">
				<swiper-item v-for="(itemSwiper,indexSwiper) in subTabMenu" :key="indexSwiper" class="swiper-item-view">
					<firstPageBuySell :ref="el => setIndexWaterRef(el, indexSwiper)" :selfTabIndex="indexSwiper" :currentTabIndex="currentTabIndex" :currentSecondTabIndex="currentSecondTabIndex" @setParentHeight="setParentHeight" />
				</swiper-item>
			</swiper>
		</z-paging>
		<view class="view-login" v-if="!ifLogin&&ifShowLogin">
			<image @click="ifShowLogin=false" class="image-quan-cha" src="/static/images/head/quan_cha_2.png"></image>
			<view class="view-login-black">
				<image class="image-long-tou" src="/static/images/login/long_tou.png"></image>
				<view>
					<view class="text-hyypp">欢迎来到艺品品</view>
					<view class="text-bzcg">一键掌控藏品，收藏价值不再错过！</view>
				</view>
				<label @click="jmupToLogin" class="login-label">马上登录</label>
			</view>
		</view>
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
	import { ref, computed, getCurrentInstance, onMounted } from "vue";
	import { onLoad, onShow, onHide, onTabItemTap } from "@dcloudio/uni-app";
	import { toast } from '@/utils/common';
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import firstPageBuySell from '@/components/firstPageBuySell/firstPageBuySell.vue';
	import oneQueryPrice from '@/components/firstIndex/oneQueryPrice.vue';
	import loongSnakeSelect from '@/components/firstIndex/loongSnakeSelect.vue';
	import { getHotList, consignCategory3, getConsignClosedDay } from '@/api/publish/publish.js';
	import { getSearchTimes } from '@/api/product/productTemp.js';
	import { getNoticeTop, getAudit } from '@/api/system/user.js';
	import { showLottery } from '@/api/lottery/lottery.js';
	const instance = getCurrentInstance().proxy;

	//用户参数
	const ifLogin = computed(() => store.state.user.ifLogin);
	const ifShowLogin = ref(true);

	//系统参数
	const platform = ref('');
	const screenWidth = ref('');
	const screenHeight = ref('');
	const bottomHeight = ref('0');
	const deviceId = ref('');


	//计算高度相关参数
	const swiperHeight = ref([0, 0, 0]);
	const swiperHeightReal = ref(0);
	const pageHeight = ref(0);
	const headerHeight = ref(0);
	const headerTop = ref(0);
	const tabIdHeight = ref(0);
	const scrollTopList = ref([0, 0, 0]);

	//二级tab切换
	const subSecondTabMenu = ref(['发布成交', '配号成交']);
	const currentSecondTabIndex = ref(0);
	const secondTabChange = (i) => {
		if (currentSecondTabIndex.value == i) return
		currentSecondTabIndex.value = i;
		indexWaterRefs.value[currentTabIndex.value].setReload();
		swiperHeightReal.value = swiperHeight.value[currentTabIndex.value] = pageHeight.value - (tabIdHeight.value * 3) - headerTop.value;
	}

	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});
	const ifClickCheck = ref(false);
	const ifSticky = ref(false);
	const ifHide = ref(false);
	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i

		swiperHeightReal.value = swiperHeight.value[currentTabIndex.value]
		pagingFirst.value.scrollToY(scrollTopList.value[currentTabIndex.value])
	}
	const transitionMethd = (e) => {
		if (ifClickCheck.value) return;
		let dx = e.detail.dx;
		let per = Math.abs(dx) / screenWidth.value * 100;

		if (dx > 0) {
			if (currentTabIndex.value == 0 || currentTabIndex.value == 1) {
				selectStyle.value = {
					left: `calc((200% - 68rpx)/2 + ${per}%)`
				}
			}
		}
		if (dx < 0) {
			if (currentTabIndex.value == 1 || currentTabIndex.value == 2) {
				selectStyle.value = {
					right: `calc((200% - 68rpx)/2 + ${per}%)`
				}
			}
		}
	}
	const animationfinishMethodSon = (e) => {
		let oldIndex = currentTabIndex.value;
		selectStyle.value = {};
		let index = e.detail.current;
		currentTabIndex.value = index;
		if (e.detail.current != oldIndex) {
			swiperHeightReal.value = swiperHeight.value[currentTabIndex.value]
			pagingFirst.value.scrollToY(scrollTopList.value[currentTabIndex.value])
		}
		ifClickCheck.value = false;
	}

	//父组件ref及其相关方法
	const pagingFirst = ref(null);
	const scrollMethod = (e) => {
		if (e.detail.scrollTop + 1 >= headerHeight.value) {
			ifSticky.value = true;
			uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/go_top.png' })
			for (var index = 0; index < scrollTopList.value.length; index++) {
				var p = scrollTopList.value[index];
				if (index == currentTabIndex.value) {
					scrollTopList.value[index] = e.detail.scrollTop;
				} else {
					if (p <= headerHeight.value) {
						scrollTopList.value[index] = headerHeight.value;
					}
				}
			}
		} else {
			ifSticky.value = false;
			uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/home_.png' })
			for (var index = 0; index < scrollTopList.value.length; index++) {
				scrollTopList.value[index] = e.detail.scrollTop;
			}
		}
	}
	const queryList = () => {
		pagingFirst.value.complete(true);
	};
	const pullMethod = () => {
		indexWaterRefs.value[currentTabIndex.value].setReload();
		if (currentTabIndex.value == 2) {
			swiperHeightReal.value = swiperHeight.value[currentTabIndex.value] = pageHeight.value - (tabIdHeight.value * 3) - headerTop.value;
		} else if (currentTabIndex.value == 0 || currentTabIndex.value == 1) {
			swiperHeightReal.value = swiperHeight.value[currentTabIndex.value] = pageHeight.value - tabIdHeight.value - headerTop.value;
		}
	}
	const loadingStatusChangeMethod = () => {
		indexWaterRefs.value[currentTabIndex.value].setLoadmore();
	}

	//子组件ref绑定
	const indexWaterRefs = ref([]);
	const setIndexWaterRef = (el, index) => {
		if (el) {
			indexWaterRefs.value[index] = el
		}
	}
	const setParentHeight = (obj) => {
		if (obj.height > swiperHeight.value[currentTabIndex.value]) {
			swiperHeight.value[obj.index] = obj.height + 10
			swiperHeightReal.value = swiperHeight.value[currentTabIndex.value]
		}
	}


	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};

	//问候语
	const helloStr = ref('');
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

	const ifShowLottery = ref(false);
	const cdjRef = ref(null);
	const showFirstView = ref(true);
	const changeMethod = (e) => {
		if (!e.show) {
			uni.setStorageSync('open_chouj_tishi', 1)
		} else {
			// 弹窗打开时，2秒后切换到第二个视图
			let timerout = setTimeout(() => {
				showFirstView.value = false;
				clearTimeout(timerout);
			}, 5500);
		}
	}


	const initData = () => {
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
	onShow(() => {
		initData();
	})
	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		deviceId.value = systemInfo.deviceId;
		platform.value = systemInfo.platform;
		screenWidth.value = systemInfo.screenWidth;
		screenHeight.value = systemInfo.screenHeight;
	});
	onTabItemTap((e) => {
		if (!ifHide.value) {
			if (ifSticky.value) {
				ifSticky.value = false;
				pagingFirst.value.scrollToTop();
				for (var index = 0; index < scrollTopList.value.length; index++) {
					scrollTopList.value[index] = 0;
				}
				uni.setTabBarItem({ index: 0, selectedIconPath: '/static/images/tabbar/home_.png' })
			}
		} else {
			ifHide.value = false;
		}
	})

	onHide(() => {
		ifHide.value = true;
	})
	onMounted(() => {
		let timerout = setTimeout(() => {
			const query = uni.createSelectorQuery().in(instance);
			query
				.selectAll("#pageId,#headerId,#tabId")
				.boundingClientRect((data) => {
					pageHeight.value = data[0].height;
					headerHeight.value = data[1].height;
					headerTop.value = data[1].top;
					tabIdHeight.value = data[2].height;

					for (var index = 0; index < swiperHeight.value.length; index++) {
						swiperHeight.value[index] = pageHeight.value - tabIdHeight.value - headerTop.value;
					}
					swiperHeight.value[2] = swiperHeight.value[2] - (tabIdHeight.value * 2);
					swiperHeightReal.value = swiperHeight.value[0];
					clearTimeout(timerout);
				})
				.exec();
		}, 500)
	});
</script>


<style scoped lang="scss">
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

	.view-login {
		width: 694rpx;
		position: fixed;
		bottom: 150rpx;
		left: calc(50vw - 347rpx);
		z-index: 100;
		font-family: PingFangSC, PingFang SC;
		display: flex;
		flex-direction: column;
		align-items: end;

		.image-quan-cha {
			width: 32rpx;
			height: 32rpx;
			display: block;
			text-align: right;
		}

		.view-login-black {
			margin: 0 auto;
			height: 116rpx;
			width: 694rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			background: rgba(44, 46, 58, 0.9);
			border-radius: 14rpx;
			padding: 0 20rpx;

			.login-label {
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				width: 176rpx;
				height: 68rpx;
				background: #FFC400;
				border-radius: 48rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.image-long-tou {
				width: 78rpx;
				height: 84rpx;
			}

			.text-hyypp {
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
			}

			.text-bzcg {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-top: 16rpx;
			}
		}
	}


	.paging-style {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		overflow-y: hidden;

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
				// border: 1rpx solid;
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

		.sticky-box {
			display: flex;
			align-items: end;
			width: 100vw;
			height: 76rpx;
			padding: 0 28rpx 0;
			overflow-x: auto;
			background: #FFFFFF;

			position: sticky;
			top: 0rpx;
			z-index: 999;

			.view-menu-little {
				display: flex;
				height: 50rpx;
				// min-width: 68rpx;
				// margin-right: 68rpx;
				position: relative;
				width: 33%;
				// border: 1rpx solid;
				justify-content: center;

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
					bottom: 8rpx;
				}
			}
		}

		.sticky-box-2 {
			position: sticky;
			top: 76rpx;
			z-index: 999;
			background: #F8F8F8;

			.view-second-menu {
				width: 100vw;
				height: 76rpx;
				display: flex;
				align-items: center;
				padding: 0 28rpx;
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

			.deal-info-header {
				display: flex;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				height: 76rpx;
				align-items: center;
				background: #F8F8F8;
				margin-left: 28rpx;
				margin-right: 28rpx;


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
		}


		.swiper-view {
			width: 100vw;
			display: flex;
			flex-direction: column;
			overflow: hidden;
			background: #F8F8F8;

			.swiper-item-view {
				display: flex;
				flex-direction: column;
			}
		}

	}

	.view-cdj {
		display: flex;
		flex-direction: column;
		align-items: center;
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