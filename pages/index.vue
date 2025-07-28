<template>
	<view>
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
		<z-paging class="paging-style" ref="pagindexRef" :hide-empty-view="true" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod">
			<template #refresher="{refresherStatus}">
				<custom-refresher :status="refresherStatus" />
			</template>
			<view class="view-header" id="headId">
				<view class="view-hello">{{helloStr}}</view>
				<view class="between-style">
					<view class="shu-center-style" v-for="(item,index) in jingangList" :key="index" @click="clickJgButton(index)">
						<image class="image-jg" :src="item.imageUrl"></image>
						<text class="text-jg">{{item.name}}</text>
					</view>
				</view>
				<view class="view-zixun" @click="jumpZixun">
					<image class="image-redian" src="/static/images/firstIndex/rdzx.png"></image>
					<swiper class="swiper-class" vertical :autoplay="true" :interval="3000" :duration="1000" circular>
						<swiper-item class="swiper-item-class" v-for="item in newsList">
							<text class="text-redian-ming">{{item.noticeTitle}}</text>
						</swiper-item>
					</swiper>
					<image class="image-enter" src="/static/images/user/enter.png"></image>
				</view>
				<view class="view-js-pan" @click="openPassword">
					<view class="text-jssc">寄售商城</view>
					<view class="view-hrkq center-style">
						<text class="text-hrkq">火热开启</text>
						<image class="image-hrkq" src="/static/images/firstIndex/yellow_enter.png"></image>
					</view>
					<view class="text-lyts">龙驭天时｜蛇盘地利｜一脉同号定坤仪</view>
					<view class="view-trend-box" v-for="(item,index) in consignDayKList">
						<image class="image-pan-js" src="/static/images/first/l-s-hun.png"></image>
						<view class="text-bq-tou">{{item.tagName}}</view>
						<view class="center-style" style="margin-top: 18rpx;">
							<image class="image-trend" :src="`/static/images/consignmentWarehouse/${item.dayK.f5>=0?'up':'down'}.png`"></image>
							<view :class="item.dayK.f5>=0?'text-big-red':'text-big-green'">{{item.dayK.f0}}&nbsp;</view>
							<text :class="item.dayK.f5>=0?'text-little-red':'text-little-green'">{{item.dayK.f5>=0?'+':''}}{{item.dayK.f6}} {{item.dayK.f5>=0?'+':''}}{{item.dayK.f5}}%</text>
						</view>
						<view class="view-line-box">
							<view class="view-up-yuan"></view>
							<view class="view-line"></view>
							<view class="view-down-yuan"></view>
						</view>
					</view>
				</view>
				<view class="between-style" style="margin-top: 20rpx; margin-bottom: 24rpx;">
					<view class="text-rdzj">热点直击</view>
					<view class="center-style" @click="clickCkqb">
						<text class="text-ckqb">查看全部</text>
						<image class="image-ckqb" src="/static/images/user/enter.png"></image>
					</view>
				</view>
				<view class="hot-info">
					<view class="hot-cell" @tap="goToHot(item)" v-for="(item,index) in banknoteCategoryVOList">
						<image class="img" :src="item.mainImage" mode="aspectFit"></image>
						<view class="title">{{item.name}}</view>
					</view>
					<view class="hot-cell">
						<image class="img" src="/static/images/home/more-hot.png" mode="aspectFit"></image>
						<view class="title" style="color: #ABABAB;">期待更多热点...</view>
					</view>
				</view>
			</view>
			<view class="sticky-box" id="tabId">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
				</view>
			</view>

			<swiper class="swiper-view" duration="300" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="currentTabIndex">
				<swiper-item v-for="(itemSwiper,indexSwiper) in subTabMenu" :key="indexSwiper">
					<firstPageBuySell :ref="el => setFirstPageBuySellRef(el, indexSwiper)" :selfTabIndex="indexSwiper" />
				</swiper-item>
			</swiper>
		</z-paging>
		<oneQueryPrice v-if="ifOneQuery" :oneQueryTimes="oneQueryTimes" :popType="popTypeQueryPrice" :platform="platform" @close="ifOneQuery=false" />
		<loongSnakeSelect v-if="ifLoongSnakeSelect" @close="ifLoongSnakeSelect=false" :popType="popTypeLoong" />
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="clickJumpJsPan" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance, nextTick } from "vue";
	import { onLoad, onShow, onHide, onTabItemTap } from "@dcloudio/uni-app";
	import { getSearchTimes } from '@/api/product/productTemp.js';
	import { toast } from '@/utils/common';
	import { getNoticeTop, getAudit } from '@/api/system/user.js';
	import store from '@/store';
	import { getHotList, getConsignClosedDay } from '@/api/publish/publish.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import firstPageBuySell from '@/components/firstPageBuySell/firstPageBuySell.vue';
	import oneQueryPrice from '@/components/firstIndex/oneQueryPrice.vue';
	import loongSnakeSelect from '@/components/firstIndex/loongSnakeSelect.vue';
	const instance = getCurrentInstance().proxy;

	const ifHide = ref(false);
	const ifShowLogin = ref(true);

	//用户参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const userId = computed(() => store.state.user.userId);

	//系统参数
	const platform = ref('');
	const screenWidth = ref('');
	const screenHeight = ref('');
	const bottomHeight = ref('0');
	const deviceId = ref('');
	const ifFirstOnload = ref(true);

	//问候语
	const helloStr = ref('');

	//寄售仓库
	const ifPassword = ref(false);
	const consignDayKList = ref([]);
	const openPassword = () => {
		if (!ifLogin.value) {
			toast('请先登录');
			return
		}
		ifPassword.value = true;
	}
	const clickJumpJsPan = () => {
		let item = consignDayKList.value[0];
		uni.navigateTo({
			url: `/pages/consignmentWarehouse/secondTrend/secondTrend?consecutiveType=${item.consecutiveType}&tagNameVo=${item.tagName}&consignCategoryId=${item.consignCategoryId}`
		})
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

	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});
	const ifClickCheck = ref(false);
	const firstPageBuySellRefs = ref([]);
	const topValue = ref(0);
	const canScroll = ref(false);
	const ifDisableWild = ref(true);
	const setFirstPageBuySellRef = (el, index) => {
		if (el) {
			firstPageBuySellRefs.value[index] = el
		}
	}
	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i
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
	const animationfinishMethod = (e) => {
		selectStyle.value = {};
		let index = e.detail.current;
		currentTabIndex.value = index;
		ifClickCheck.value = false;
	}

	//下拉刷新
	const pagindexRef = ref(null);
	const queryList = () => {
		pagindexRef.value.complete(true);
	};
	const pullMethod = () => {
		firstPageBuySellRefs.value[currentTabIndex.value].setReload();
	}

	const scrollMethod = (e) => {
		if (e.detail.scrollTop >= (topValue.value - 1) && ifDisableWild.value) {
			setTimeout(() => {
				ifDisableWild.value = false;
				firstPageBuySellRefs.value[0].setToScrollWild(false);
				firstPageBuySellRefs.value[1].setToScrollWild(false);
				firstPageBuySellRefs.value[2].setToScrollWild(false);
			}, 5000)

		}
		if (e.detail.scrollTop < (topValue.value - 1) && !ifDisableWild.value) {
			ifDisableWild.value = true;
			firstPageBuySellRefs.value[0].setToScrollWild(true);
			firstPageBuySellRefs.value[1].setToScrollWild(true);
			firstPageBuySellRefs.value[2].setToScrollWild(true);
		}
		if (e.detail.scrollTop >= (topValue.value - 1) && !canScroll.value) {
			canScroll.value = true;
			showTabbarFirstTop();
			firstPageBuySellRefs.value[0].setToScroll(true);
			firstPageBuySellRefs.value[1].setToScroll(true);
			firstPageBuySellRefs.value[2].setToScroll(true);
		}
		if (e.detail.scrollTop < (topValue.value - 1) && canScroll.value) {
			canScroll.value = false;
			hideTabbarFirstTop();
			firstPageBuySellRefs.value[0].setToScroll(false);
			firstPageBuySellRefs.value[1].setToScroll(false);
			firstPageBuySellRefs.value[2].setToScroll(false);
		}


	}

	// 资讯数据
	const newsList = ref([]);
	const jumpZixun = () => {
		uni.navigateTo({
			url: '/pages/first/noticeList/index'
		});
	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};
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

	//热点相关参数
	const banknoteCategoryVOList = ref([]);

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
		getHello();
		if (ifLogin.value) {
			store.dispatch('GetIOSInfo');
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
		});
		getConsignClosedDay({}).then(res => {
			consignDayKList.value = res.data;
		});
	}
	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		console.log("systemInfo: " + JSON.stringify(systemInfo));
		deviceId.value = systemInfo.deviceId;
		platform.value = systemInfo.platform;
		screenWidth.value = systemInfo.screenWidth;
		screenHeight.value = systemInfo.screenHeight;
		if (platform.value === 'ios') {
			bottomHeight.value = systemInfo.screenHeight - systemInfo.windowHeight - systemInfo.safeArea.top + 4
		}
		initData();
	});
	onShow(() => {
		if (canScroll.value) {
			showTabbarFirstTop();
		}
		if (!ifFirstOnload.value) {
			initData();
		} else {
			ifFirstOnload.value = false;
		}
	});
	onTabItemTap((e) => {
		if (ifHide.value) {
			console.log('返回不掉用方法');
			ifHide.value = false;
		} else {
			console.log('调用方法刷新');
		}
	});
	onHide(() => {
		ifHide.value = true;
		console.log("隐藏。。。。。。 ");

		hideTabbarFirstTop();
	});

	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance);
		query
			.select("#headId")
			.boundingClientRect((data) => {
				topValue.value = data.height;
			})
			.exec();
	});


	const showTabbarFirstTop = () => {
		if (!pagindexRef.value) return
		// #ifdef H5
		let maskPublishMenu = document.getElementById('maskPublishMenu');
		if (!maskPublishMenu) {
			maskPublishMenu = document.createElement('div');
			maskPublishMenu.id = 'maskPublishMenu';
			maskPublishMenu.style.position = 'fixed';
			maskPublishMenu.style.bottom = '0';
			maskPublishMenu.style.left = '0';
			maskPublishMenu.style.width = ((screenWidth.value - 70) / 4) + 'px';
			maskPublishMenu.style.height = '55px';
			maskPublishMenu.style.backgroundColor = 'rgba(255,255,255,1)';
			maskPublishMenu.style.zIndex = '1000';
			const buyImg = document.createElement('img');
			buyImg.src = '/static/images/tabbar/go_top.png';
			buyImg.alt = 'do_top';
			buyImg.style.width = 40 + 'px';
			buyImg.style.height = 40 + 'px';
			buyImg.style.margin = 'auto';
			maskPublishMenu.appendChild(buyImg);

			maskPublishMenu.addEventListener('click', () => {
				pagindexRef.value.scrollToTop();
				maskPublishMenu.style.display = 'none';
			});
		}
		maskPublishMenu.style.display = 'flex';
		document.body.appendChild(maskPublishMenu);
		// #endif

		// #ifdef APP-PLUS
		let maskPublishMenuApp = plus.nativeObj.View.getViewById('maskPublishMenuApp');
		if (!maskPublishMenuApp) {
			maskPublishMenuApp = new plus.nativeObj.View(
				'maskPublishMenuApp', {
					bottom: bottomHeight.value + 'px',
					left: '0px',
					height: '55px',
					width: ((screenWidth.value - 70) / 4) + 'px',
					backgroundColor: 'rgba(255,255,255,1)'
				});
			maskPublishMenuApp.drawBitmap(
				'/static/images/tabbar/go_top.png', {
					top: '0px',
					left: '0px',
					height: '100%',
					width: '100%',
				}, {
					top: 7.5 + 'px',
					left: ((screenWidth.value - 70) / 4 - 40) / 2 + 'px',
					width: 40 + 'px',
					height: 40 + 'px'
				});
			maskPublishMenuApp.addEventListener("click", e => {
				pagindexRef.value.scrollToTop();
				maskPublishMenuApp.hide();
			});
		}
		maskPublishMenuApp.show();
		// #endif
	}

	// 隐藏tabbar顶部元素
	const hideTabbarFirstTop = () => {
		// #ifdef H5
		// 隐藏 H5 平台的 maskPublishMenu
		let maskPublishMenu = document.getElementById('maskPublishMenu');
		if (maskPublishMenu) {
			maskPublishMenu.style.display = 'none';
		}
		// #endif

		// #ifdef APP-PLUS
		// 隐藏 APP-PLUS 平台的 maskPublishMenuApp
		try {
			let maskPublishMenuApp = plus.nativeObj.View.getViewById('maskPublishMenuApp');
			if (maskPublishMenuApp) {
				maskPublishMenuApp.hide();
			}
		} catch (e) {
			console.log('隐藏 APP 元素失败:', e);
		}
		// #endif
	}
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
		overflow-y: auto;
		font-family: PingFangSC, PingFang SC;
		background: #FFFFFF;
		padding-top: 88rpx;
		position: relative;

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
				margin-top: 32rpx;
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
				height: 262rpx;
				margin-top: 20rpx;
				padding: 28rpx 24rpx;
				background: url(/static/images/firstIndex/jssc_background.png);
				background-size: contain;
				position: relative;

				.view-hrkq {
					position: absolute;
					right: 52rpx;
					top: 20rpx;

					.text-hrkq {
						font-weight: 600;
						font-size: 26rpx;
						color: #FFE000;
						line-height: 26rpx;
					}

					.image-hrkq {
						width: 22rpx;
						height: 22rpx;
						margin-left: 8rpx;
					}
				}

				.text-jssc {
					font-weight: 600;
					font-size: 30rpx;
					color: #17171A;
					line-height: 30rpx;
					position: relative;
					z-index: 1;

					&::before {
						content: '';
						width: 134rpx;
						height: 12rpx;
						background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
						border-radius: 6rpx;
						position: absolute;
						bottom: 0;
						left: 0;
						z-index: -1;
					}
				}

				.text-lyts {
					font-weight: 400;
					font-size: 24rpx;
					color: #9DA2A9;
					line-height: 24rpx;
					margin-top: 20rpx;
				}

				.view-trend-box {
					width: 646rpx;
					height: 110rpx;
					padding: 18rpx 0 18rpx 144rpx;
					border-radius: 6rpx;
					background: #FEF8EA;
					border: 1rpx solid #FAF1DC;
					margin-top: 20rpx;
					position: relative;

					.image-pan-js {
						width: 86rpx;
						height: 86rpx;
						position: absolute;
						left: 16rpx;
						top: 12rpx;
					}

					.text-bq-tou {
						font-weight: 400;
						font-size: 28rpx;
						color: #B6802B;
						line-height: 28rpx;
					}

					.text-big-red {
						font-weight: 600;
						font-size: 24rpx;
						color: #FF5500;
						line-height: 24rpx;
					}

					.text-little-red {
						font-weight: 400;
						font-size: 22rpx;
						color: #FF5500;
						line-height: 22rpx;
					}

					.text-big-green {
						font-weight: 600;
						font-size: 24rpx;
						color: #29C96E;
						line-height: 24rpx;
					}

					.text-little-green {
						font-weight: 400;
						font-size: 22rpx;
						color: #29C96E;
						line-height: 22rpx;
					}

					.image-trend {
						width: 14rpx;
						height: 18rpx;
						margin-right: 4rpx;
					}

					.view-line-box {
						width: 24rpx;
						height: 110rpx;
						position: absolute;
						top: 0;
						left: 110rpx;
						display: flex;
						flex-direction: column;
						align-items: center;

						.view-up-yuan {
							width: 24rpx;
							height: 24rpx;
							margin-top: -12rpx;
							background: #FFFFFF;
							border-radius: 100%;
						}

						.view-line {
							flex: 1;
							width: 1rpx;
							border: 1rpx solid #F1E0B7;
						}

						.view-down-yuan {
							width: 24rpx;
							height: 24rpx;
							margin-bottom: -12rpx;
							background: #FFFFFF;
							border-radius: 100%;
						}
					}
				}
			}

			.hot-info {
				background: #fff;
				border-radius: 12rpx;
				display: flex;
				align-items: center;
				overflow-x: auto;

				.hot-cell {
					flex-grow: 0;
					flex-shrink: 0;
					display: flex;
					flex-direction: column;
					align-items: center;
					padding-left: 28rpx;
					padding-right: 28rpx;
					width: 308rpx;
					height: 250rpx;
					position: relative;
					// border: 1rpx solid;

					&:not(:last-child)::after {
						content: '';
						position: absolute;
						right: 0;
						top: 50%;
						transform: translateY(-50%);
						width: 2rpx;
						height: 244rpx;
						background: linear-gradient(180deg, #FFFFFF 0%, #F8F8F8 17%, #F8F8F8 47%, #F8F8F8 76%, #FFFFFF 100%);
					}

					.img {
						height: 150rpx;
						width: 250rpx;
						position: relative;
						// border: 1rpx solid;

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
							left: 0;
							top: 0;
						}
					}

					.title {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 36rpx;
						margin-top: 16rpx;
					}

				}
			}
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

		.swiper-view {
			width: 100vw;
			height: calc(100vh - 182rpx);
			overflow: hidden;
			background: #F8F8F8;
		}
	}
</style>