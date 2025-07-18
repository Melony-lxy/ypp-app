<template>
	<view>
		<view v-if="!ifLogin" class="view-login">
			<text class="title-name">智能生肖钞号码管理</text>
			<label @click="jmupToLogin" class="login-label">立即登录</label>
		</view>
		<z-paging class="paging-style" ref="pagindexRef" :hide-empty-view="true" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod">
			<template #refresher="{refresherStatus}">
				<custom-refresher :status="refresherStatus" />
			</template>

			<view class="view-header">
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
					</view>
				</view>
				<view class="between-style" style="margin-top: 20rpx; margin-bottom: 24rpx;">
					<view class="text-rdzj">热点直击</view>
					<view class="center-style">
						<text class="text-ckqb">查看全部</text>
						<image class="image-ckqb" src="/static/images/user/enter.png"></image>
					</view>
				</view>
				<view class="hot-info">
					<view class="hot-cell" @tap="goToHot(item,'coin')" v-for="(item,index) in souvenirCategoryVOList">
						<image class="img" :src="item.categoryUrl" mode="aspectFit"></image>
						<view class="title">{{item.categoryName}}</view>
					</view>
					<view class="hot-cell" @tap="goToHot(item,'banknote')" v-for="(item,index) in banknoteCategoryVOList">
						<image class="img" :src="item.categoryUrl" mode="aspectFit"></image>
						<view class="title">{{item.categoryName}}</view>
					</view>
					<view class="hot-cell">
						<image class="img" src="/static/images/home/more-hot.png" mode="aspectFit"></image>
						<view class="more-qidai">期待更多热点...</view>
					</view>
				</view>
			</view>
			<view class="sticky-box" id="tabId">
				<view class="menu-panel">
					<view class="sub-tab-menu">
						<view class="menu" v-for="(item, i) in subTabMenu" @click="tabChange(i)" :class="{ active: (currentTabIndex === i) }">
							{{ item }}
							<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
						</view>
					</view>
					<view class="sub-tab-menu small" v-if="currentTabIndex === 2">
						<view class="menu" v-for="(item, i) in subSecondTabMenu" @click="secondTabChange(i)" :class="{ active: (currentSecondTabIndex === i) }">
							{{ item }}
							<view v-if="currentSecondTabIndex === i" class="view-select-yellow" :style="selectSecondStyle"></view>
						</view>
					</view>
				</view>
				<view class="deal-info-header" v-if="currentTabIndex === 2">
					<view class="name-col">名称</view>
					<view class="count-col">数量</view>
					<view class="price-col">单价</view>
				</view>
			</view>

			<swiper style="width: calc(100vw - 56rpx);margin: 0 28rpx; height: calc(100vh - 88rpx); overflow: hidden;" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="currentSwiperIndex">
				<swiper-item class="swiper-item" v-for="(itemSwiper,indexSwiper) in tabList" :key="indexSwiper">
					<firstPageBuySell :ref="el => setFirstPageBuySellRef(el, indexSwiper)" :selfTabIndex="indexSwiper" />
				</swiper-item>
			</swiper>
		</z-paging>
		<oneQueryPrice v-if="ifOneQuery" @close="ifOneQuery=false" />
		<confirmPassword v-if="ifPassword" @close="ifPassword=false" @callSuccess="clickJumpJsPan" />
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance } from "vue";
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getSearchTimes } from '@/api/product/productTemp.js';
	import { toast } from '@/utils/common';
	import { getNoticeTop, getAudit } from '@/api/system/user.js';
	import { classify } from '@/api/file/file.js';
	import { uploadToCloud } from '@/utils/uploadHelper';
	import store from '@/store';
	import imageList from '@/pages/publish/store/components/imageList.vue';
	import { myPublishList, getPurchaseOrderList, getHotList, getConsignClosedDay, grailConsignShow } from '@/api/publish/publish.js';
	import DealList from '@/pages/order/components/DealList.vue';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import firstPageBuySell from '@/components/firstPageBuySell/firstPageBuySell.vue';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import oneQueryPrice from '@/components/firstIndex/oneQueryPrice.vue'

	const instance = getCurrentInstance().proxy;
	const query = uni.createSelectorQuery().in(instance);

	//用户参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const userId = computed(() => store.state.user.userId);

	//系统参数
	const platform = ref('');
	const screenWidth = ref('');

	//问候语
	const helloStr = ref('');

	//寄售仓库
	const ifPassword = ref(false);
	const consignDayKList = ref([]);
	const openPassword = () => {
		if (!ifLogin.value) {
			uni.showToast({
				title: '请先登录',
				icon: 'none'
			})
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
	const oneKeyTimes = ref(0);
	const ifOneQuery = ref(false);
	const jingangList = ref([
		{ name: '一键查价', imageUrl: '/static/images/firstIndex/yjcj.png' },
		{ name: '一键配号', imageUrl: '/static/images/firstIndex/yjph.png' },
		{ name: '一键寻号', imageUrl: '/static/images/firstIndex/yjxh.png' },
		{ name: '纪念钞大盘', imageUrl: '/static/images/firstIndex/jncdp.png' },
	])

	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const subSecondTabMenu = ref(['发布成交', '配号成交'])
	const tabList = ref(['出售', '求购', '发布成交', '配号成交'])
	const currentTabIndex = ref(0)
	const currentSecondTabIndex = ref(0)
	const currentSwiperIndex = ref(0)
	const selectStyle = ref({});
	const selectSecondStyle = ref({});
	const ifClickCheck = ref(false);
	const firstPageBuySellRefs = ref([]);
	const topValue = ref(0);
	const canScroll = ref(false);
	const setFirstPageBuySellRef = (el, index) => {
		if (el) {
			firstPageBuySellRefs.value[index] = el
		}
	}
	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i
		if (i == 0 || i == 1) {
			currentSwiperIndex.value = i;
		} else if (i == 2) {
			if (currentSecondTabIndex.value == 0) {
				currentSwiperIndex.value = 2;
			} else if (currentSecondTabIndex.value == 1) {
				currentSwiperIndex.value = 3;
			}
		}
	}
	const secondTabChange = (i) => {
		ifClickCheck.value = true;
		currentSecondTabIndex.value = i
		if (i == 0) {
			currentSwiperIndex.value = 2
		} else if (i == 1) {
			currentSwiperIndex.value = 3
		}
	}
	const transitionMethd = (e) => {
		if (ifClickCheck.value) return;

		let dx = e.detail.dx;
		let per = Math.abs(dx) / screenWidth.value * 100;

		if (dx > 0) {
			if (currentTabIndex.value == 0 || currentTabIndex.value == 1) {
				selectStyle.value = {
					left: `calc((100% - 68rpx)/2 + ${per}%)`
				}
			}
			if (currentTabIndex.value == 2 && currentSecondTabIndex.value == 0) {
				selectSecondStyle.value = {
					left: `calc((100% - 68rpx)/2 + ${per}%)`
				}
			}
		}
		if (dx < 0) {
			if (currentTabIndex.value == 0) {
				return
			}
			if (currentTabIndex.value == 1 || (currentTabIndex.value == 2 && currentSecondTabIndex.value == 0)) {
				selectStyle.value = {
					right: `calc((100% - 68rpx)/2 + ${per}%)`
				}
			}
			if (currentTabIndex.value == 2 && currentSecondTabIndex.value == 1) {
				selectSecondStyle.value = {
					right: `calc((100% - 68rpx)/2 + ${per}%)`
				}
			}
		}
	}
	const animationfinishMethod = (e) => {
		selectStyle.value = {};
		selectSecondStyle.value = {};
		let index = e.detail.current;
		currentSwiperIndex.value = index;
		if (index == 0 || index == 1) {
			currentTabIndex.value = index;
		} else if (index == 2) {
			currentTabIndex.value = 2;
			currentSecondTabIndex.value = 0;
		} else if (index == 3) {
			currentTabIndex.value = 2;
			currentSecondTabIndex.value = 1;
		}
		if (ifClickCheck.value) {
			ifClickCheck.value = false;
		}
	}

	const scrollMethod = (e) => {
		if (e.detail.scrollTop >= topValue.value && !canScroll.value) {
			canScroll.value = true;
			uni.$emit('setToScroll', true)
		}
		if (e.detail.scrollTop < topValue.value && canScroll.value) {
			canScroll.value = false;
			uni.$emit('setToScroll', false)
		}
	}


	//热点相关参数
	const banknoteCategoryVOList = ref([]);
	const souvenirCategoryVOList = ref([]);



	// 资讯数据
	const newsList = ref([]);
	const jumpZixun = () => {
		uni.navigateTo({
			url: '/pages/first/noticeList/index'
		});
	}

	//下拉刷新
	const pagindexRef = ref(null);
	const queryList = () => {
		pagindexRef.value.complete(true);
	};
	const pullMethod = () => {
		// console.log('下拉刷新');
		firstPageBuySellRefs.value[currentSwiperIndex.value].setPull();
		firstPageBuySellRefs.value[currentSwiperIndex.value].setReload();
	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};
	const oneTouchFindJump = () => {
		uni.navigateTo({
			url: '/pages/first/searchNumber/searchNumber'
		});
	};
	const clickJgButton = (index) => {
		if (index == 0) {
			ifOneQuery.value = true;
		}
		if (index == 2) {
			oneTouchFindJump();
		}
	}

	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {}).finally(() => {});
	};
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
		// console.log('-------------helloStr.value: ', helloStr.value);
	};
	const initData = () => {
		getHello();
		if (ifLogin.value) {
			loginSuccess();
		}
		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				platform.value = res.platform;
				screenWidth.value = res.screenWidth;
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					searchTimes.value = res.data.times;
					searchLoginTimes.value = res.data.loginTimes;
					oneKeyTimes.value = res.data.oneKeyTimes;
				})
			},
		});
		getNoticeTop().then(res => {
			newsList.value = res.data;
		});
		getHotList().then(res => {
			banknoteCategoryVOList.value = res.data.banknoteCategoryVOList || [];
			let tempList = res.data.souvenirCategoryVOList || [];

			souvenirCategoryVOList.value = tempList.reverse();
		});
		getConsignClosedDay({}).then(res => {
			consignDayKList.value = res.data;
		});
	}
	onLoad(() => {
		initData();
	});
	onShow(() => {
		initData();
	});
	onMounted(() => {
		query
			.select("#tabId")
			.boundingClientRect((data) => {
				// console.log("------------------------------data: " + JSON.stringify(data));
				topValue.value = data.top;
			})
			.exec();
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
		width: 100%;
		height: 100rpx;
		display: flex;
		align-items: center;
		padding: 0 28rpx;
		justify-content: space-between;
		background: rgb(0, 0, 0, 0.5);
		position: fixed;
		bottom: 150rpx;
		// bottom: 0;
		left: 0;
		z-index: 100;
		font-family: PingFangSC, PingFang SC;

		.login-label {
			color: #FFFFFF;
			font-weight: 500;
			background: #FFC400;
			width: 150rpx;
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 12rpx;
		}

		.title-name {
			font-weight: 500;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
		}
	}


	.paging-style {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;
		// padding-top: 88rpx;
		position: relative;

		.view-zw {
			width: 100vw;
			height: 88rpx;
			background: #FFFFFF;
			position: fixed;
			top: 0;
			left: 0;
		}


		.view-header {
			width: 100vw;
			padding: 112rpx 28rpx 0;
			display: flex;
			flex-direction: column;
			background: #FFFFFF;
			// border: 1rpx solid red;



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
				border-radius: 20rpx 200rpx 200rpx 0rpx;
				border: 2rpx solid #F3F3F3;
				display: flex;
				align-items: center;

				.image-redian {
					width: 154rpx;
					height: 64rpx;
					margin-right: 12rpx;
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
					}

					.title {
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 36rpx;
						margin-top: 16rpx;
					}

					.more-qidai {
						font-weight: 400;
						font-size: 28rpx;
						color: #ABABAB;
						line-height: 28rpx;
						margin-top: 16rpx;
					}
				}
			}
		}


		.sticky-box {
			display: flex;
			flex-direction: column;
			position: sticky;
			top: 0rpx;
			z-index: 10;
			width: 100vw;
			overflow-x: hidden;



			.deal-info-header {
				display: flex;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				padding: 20rpx 0;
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

			.menu-panel {
				background: linear-gradient(180deg, #fff 0%, #F9F8F7 100%);
				width: 100%;
				padding-top: 60rpx;

				.sub-tab-menu {
					display: flex;

					.menu {
						flex: 1;
						font-weight: 600;
						font-size: 30rpx;
						line-height: 76rpx;
						height: 100%;
						display: inline-flex;
						color: #ABABAB;
						padding: 0 40rpx;
						position: relative;
						justify-content: center;

						&.active {
							font-weight: 600;
							font-size: 32rpx;
							color: #2C2E3A;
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

					&.small {
						.menu {
							font-weight: 400;
							font-size: 28rpx;
						}
					}
				}
			}

		}

	}
</style>