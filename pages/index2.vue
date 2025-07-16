<template>
	<view class="container-index">
		<view v-if="!ifLogin" class="view-login">
			<text class="title-name">智能生肖钞号码管理</text>
			<label @click="jmupToLogin" class="login-label">立即登录</label>
		</view>
		<z-paging class="paging-style" ref="pagindexRef" :hide-empty-view="true" @query="queryList" @scrolltolower="scrolltolowerMethod">
			<template #refresher="{refresherStatus}">
				<custom-refresher :status="refresherStatus" />
			</template>
			<view class="view-zixun" @click="jumpZixun">
				<image class="image-redian" src="/static/images/home/redian_zixun.png" />
				<view class="view-box-zixun">
					<swiper class="swiper-class" vertical :autoplay="true" :interval="3000" :duration="1000" circular>
						<swiper-item class="swiper-item-class" v-for="item in newsList">
							<text class="text-redian-ming">{{item.noticeTitle}}</text>
							<text class="text-redian-shijian">{{item.createTime}}</text>
						</swiper-item>
					</swiper>
				</view>
				<image class="image-enter" src="/static/images/user/enter.png" />
			</view>

			<view class="search-match-panel between-style">
				<view class="left-search">
					<view class="times"><text class="cell">今日剩余{{ ifLogin?searchLoginTimes:searchTimes }}次</text></view>
					<view class="head-title">
						<image src="/static/images/home/cj-icon.png" />一键查价
					</view>
					<view class="sub-desc">识别号码/精准报价</view>
				</view>

				<view class="right-match">
					<view class="match-top">
						<view class="head-title">
							<image src="/static/images/home/ph-icon.png" />一键配号
						</view>
						<view class="sub-desc">生肖钞配号/价值翻倍</view>
					</view>

					<view class="findNumber-bottom">
						<view class="times"><text class="cell">今日剩余{{oneKeyTimes}}次</text></view>
						<view class="head-title">
							<image src="/static/images/home/xh-icon.png" />一键寻号
						</view>
						<view class="sub-desc">心仪号码/快速匹配</view>
					</view>
				</view>
			</view>

			<view class="view-pan" v-if="ifShowPan">
				<view class="view-pan-select">
					<view :class="showPanType==0?'text-pan-yes':'text-pan-no'" @click="showPanType=0">龙蛇纪念钞大盘</view>
					<view :class="showPanType==1?'text-pan-yes':'text-pan-no'" @click="showPanType=1">寄售商城</view>
					<image class="image-jsqp" src="/static/images/first/js-qp.png"></image>
				</view>
				<view class="between-style" v-if="showPanType==0">
					<view class="view-no-js-pan-box" @click="clickJumpPan(1,'2024龙年贺岁纪念钞')">
						<view class="view-pan-name">
							2024龙年贺岁纪念钞
						</view>
						<view class="between-style" style="margin-top: 12rpx;">
							<view>
								<view class="text-grey-dl">龙跃云津掌市脉</view>
								<view class="text-grey-dl">首轮生肖掀金潮</view>
							</view>
							<image class="image-pan" src="/static/images/first/loong_pan.png"></image>
						</view>
						<label class="label-pan-btn">点击查看</label>
					</view>
					<view class="view-no-js-pan-box" @click="clickJumpPan(2,'2025蛇年贺岁纪念钞')">
						<view class="view-pan-name">
							2025蛇年贺岁纪念钞
						</view>
						<view class="between-style" style="margin-top: 12rpx;">
							<view>
								<view class="text-grey-dl">灵蛇盘金开财窦</view>
								<view class="text-grey-dl">蜕纹暗合市道玄</view>
							</view>
							<image class="image-pan" src="/static/images/first/snake_pan.png"></image>
						</view>
						<label class="label-pan-btn">点击查看</label>
					</view>
				</view>
				<view v-if="showPanType==1" class="view-js-pan-box" @click="clickJumpJsPan">
					<view class="between-style">
						<image class="image-pan-js" src="/static/images/first/l-s-hun.png"></image>
						<view class="shu-center" style="flex: 1; margin-left: 12rpx; display;">
							<view class="view-pan-name">
								龙蛇全同号
							</view>
							<view class="text-grey-dl center-style" style="margin-top: 22rpx;">龙驭天时｜蛇盘地利｜一脉同号定坤仪
								<image style="width: 16rpx; height: 24rpx; margin-left: 12rpx;" src="/static/images/mine/extend-light-grey.png"></image>
							</view>
						</view>
					</view>
					<view class="between-style">
						<view class="view-pan-bq center-style" v-for="(item,index) in consignDayKList">
							<view class="text-bq-tou">{{item.tagName}}&nbsp;&nbsp;</view>
							<image class="image-trend" :src="`/static/images/consignmentWarehouse/${item.dayK.f5>=0?'up':'down'}.png`"></image>
							<view :class="item.dayK.f5>=0?'text-big-red':'text-big-green'">{{item.dayK.f0}}&nbsp;</view>
							<text :class="item.dayK.f5>=0?'text-little-red':'text-little-green'">{{item.dayK.f5>=0?'+':''}}{{item.dayK.f6}} {{item.dayK.f5>=0?'+':''}}{{item.dayK.f5}}%</text>
						</view>
					</view>
				</view>
			</view>
			<image class="image-rdzj" src="/static/images/home/hot-title.png"></image>
			<view class="hot-info">
				<view class="hot-cell" @tap="goToHot(item,'banknote')" v-for="(item,index) in banknoteCategoryVOList">
					<image class="img" :src="item.categoryUrl" mode="heightFix"></image>
					<view class="top-rank" v-if="index === 0"><text class="top-txt">TOP</text><text class="view-amount">25万+人浏览</text></view>
					<view v-else class="top-rank"></view>
					<view class="title">{{item.categoryName}}
						<uni-icons custom-prefix="custom-icon" color="#ABABAB" type="right" size="14"></uni-icons>
					</view>
				</view>
				<view class="hot-cell" @tap="goToHot(item,'coin')" v-for="(item,index) in souvenirCategoryVOList">
					<image class="img2" :src="item.categoryUrl" mode="heightFix"></image>
					<view style="height: 32rpx;">&nbsp;</view>
					<view class="title">{{item.categoryName}}
						<uni-icons custom-prefix="custom-icon" color="#ABABAB" type="right" size="14"></uni-icons>
					</view>
				</view>
				<view class="hot-cell">
					<image class="img" src="/static/images/home/more-hot.png" mode="heightFix"></image>
					<view style="height: 32rpx;">&nbsp;</view>
					<view class="more-qidai">期待更多热点...</view>
				</view>
			</view>

			<!-- 出售成交 -->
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

			<swiper style="width: calc(100vw - 56rpx);margin: 0 28rpx; height: calc(100vh - 106rpx); overflow: hidden;" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="currentTabIndex">
				<swiper-item class="swiper-item" v-for="(itemSwiper,indexSwiper) in tabList" :key="indexSwiper">
					<firstPageBuySell :ref="el => setFirstPageBuySellRef(el, indexSwiper)" :selfTabIndex="indexSwiper" />
				</swiper-item>
			</swiper>
		</z-paging>

	</view>
</template>

<script setup>
	import { ref, computed } from "vue";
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

	//用户参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const userId = computed(() => store.state.user.userId);

	//系统参数
	const platform = ref('');
	const screenWidth = ref('');

	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const subSecondTabMenu = ref(['发布成交', '配号成交'])
	const tabList = ref(['出售', '求购', '发布成交', '配号成交'])
	const currentTabIndex = ref(0)
	const currentSecondTabIndex = ref(0)
	const selectStyle = ref({});
	const selectSecondStyle = ref({});
	const ifClickCheck = ref(false);
	const firstPageBuySellRefs = ref([]);
	const setFirstPageBuySellRef = (el, index) => {
		if (el) {
			firstPageBuySellRefs.value[index] = el
		}
	}
	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i
		// pagindexRef.value.reload()
	}
	const secondTabChange = (i) => {
		ifClickCheck.value = true;
		currentSecondTabIndex.value = i
		// pagindexRef.value.reload()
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

	const scrolltolowerMethod = (e) => {
		console.log("结束滑动");
		firstPageBuySellRefs.value[currentTabIndex.value].setToScroll(true);
	}
	//寻号配号相关参数
	const searchTimes = ref(0);
	const searchLoginTimes = ref(0);
	const oneKeyTimes = ref(0);

	//热点相关参数
	const banknoteCategoryVOList = ref([]);
	const souvenirCategoryVOList = ref([]);
	const ifExpectMore = ref(false);

	//大盘相关参数
	const ifShowPan = ref(false);
	const ifShowJsPan = ref(true);
	const showPanType = ref(0);
	const consignDayKList = ref([]);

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
	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};


	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			grailConsignShow().then(res => {
				ifShowJsPan.value = res.data || false;
			})
		}).finally(() => {});
	}
	const initData = () => {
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
		getAudit().then(res => {
			ifShowPan.value = res.data;
			// #ifdef APP-HARMONY
			ifShowPan.value = true;
			// #endif
			console.log("ifShowPan.value: " + JSON.stringify(ifShowPan.value));
		});
		getHotList().then(res => {
			banknoteCategoryVOList.value = res.data.banknoteCategoryVOList || [];
			souvenirCategoryVOList.value = res.data.souvenirCategoryVOList || [];
			ifExpectMore.value = (banknoteCategoryVOList.value.length + souvenirCategoryVOList.value.length) % 2 !== 0
		});
		getConsignClosedDay({}).then(res => {
			consignDayKList.value = res.data;
		});
	}
	onLoad(() => {
		initData();
	});
	onShow(() => {
		if (ifLogin.value) {
			loginSuccess();
		}
		initData();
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
		left: 0;
		font-family: PingFangSC, PingFang SC;

		.login-label {
			font-family: PingFangSC, PingFang SC;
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
		padding: 106rpx 0 0;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8 url('/static/images/home/home-bg.png') no-repeat left top;
		background-size: 100% auto;
		position: relative;

		.view-zixun {
			// width: 100%;
			height: 124rpx;
			padding: 0 28rpx;
			margin: 0 28rpx;
			flex-grow: 0;
			flex-shrink: 0;
			background: linear-gradient(180deg, #FFFDF4 0%, #FFFFFF 100%);
			border-radius: 12rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;

			.image-redian {
				width: 68rpx;
				height: 68rpx;
				margin-right: 12rpx;
			}

			.view-box-zixun {
				flex: 1;

				.swiper-class {
					width: 100%;
					height: 68rpx;

					.swiper-item-class {
						width: 100%;
						height: 68rpx;
						display: flex;
						flex-direction: column;

						.text-redian-ming {
							font-weight: 400;
							font-size: 28rpx;
							color: #2C2E3A;
							line-height: 28rpx;
							overflow-x: hidden;
							text-overflow: ellipsis;
							white-space: nowrap;
						}

						.text-redian-shijian {
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-top: 16rpx;
						}
					}
				}
			}

			.image-enter {
				width: 16rpx;
				height: 24rpx;
				margin-left: 12rpx;
			}
		}

		.search-match-panel {
			margin: 20rpx auto;
			width: 694rpx;

			.left-search {
				width: 336rpx;
				height: 299rpx;
				background: url('/static/images/home/yjcj-bg.png') no-repeat;
				background-size: 100% 100%;
				margin-right: 22rpx;

				&:active {
					opacity: 0.9;
				}
			}

			.times {
				text-align: right;

				.cell {
					width: 176rpx;
					height: 40rpx;
					background: url('/static/images/home/times-bg1.png') no-repeat;
					background-size: 100 100%;
					display: inline-block;
					font-weight: 600;
					font-size: 20rpx;
					color: #FFF300;
					text-align: center;
					line-height: 40rpx;
					vertical-align: top;
					padding-left: 16rpx;
					box-sizing: border-box;
				}
			}

			.head-title {
				font-weight: 600;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 40rpx;
				margin-left: 16rpx;
				margin-bottom: 12rpx;

				image {
					width: 30rpx;
					height: 32rpx;
					display: inline-block;
					margin-right: 6rpx;
					vertical-align: middle;
					margin-top: -6rpx;
				}
			}

			.sub-desc {
				background: rgba(255, 171, 0, 0.21);
				border-radius: 4rpx;
				width: 232rpx;
				height: 36rpx;
				padding-left: 8rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #FFFFFF;
				line-height: 36rpx;
				margin-left: 12rpx;
			}

			.right-match {
				flex: 1;

				.head-title {
					margin: 0;
				}

				.sub-desc {
					padding: 0;
					background: none;
					margin: 0;
					font-size: 22rpx;
				}

				.match-top,
				.findNumber-bottom {
					height: 140rpx;
					box-sizing: border-box;
					padding-left: 18rpx;

					&:active {
						opacity: 0.9;
					}
				}

				.match-top {
					background: url('/static/images/home/yjph-bg.png') no-repeat;
					background-size: 100% 100%;
					margin-bottom: 20rpx;
					padding-top: 24rpx;

					.head-title image {
						width: 32rpx;
						height: 30rpx;
					}
				}

				.findNumber-bottom {
					background: url('/static/images/home/yjxh-bg.png') no-repeat;
					background-size: 100% 100%;

					.times {
						.cell {
							color: #FF5500;
							background: url('/static/images/home/times-bg2.png') no-repeat;
							background-size: 100% 100%;
						}
					}

					.head-title {
						color: #2C2E3A;
						margin-top: -12rpx;

						image {
							width: 38rpx;
							height: 26rpx;
						}
					}

					.sub-desc {
						color: #2C2E3A;
					}
				}
			}
		}

		.view-pan {
			width: 694rpx;
			height: 392rpx;
			margin: 20rpx auto 0;
			padding: 76rpx 16rpx 0;
			background: url('/static/images/first/big_pan_di.png');
			background-repeat: no-repeat;
			background-size: contain;
			display: flex;
			flex-direction: column;

			.view-pan-select {
				width: 662rpx;
				height: 70rpx;
				padding: 0 6rpx;
				margin-bottom: 16rpx;
				background: #FFF8EF;
				border-radius: 36rpx;
				display: flex;
				align-items: center;
				justify-content: space-between;
				position: relative;

				.text-pan-yes {
					width: 308rpx;
					height: 58rpx;
					background: #FFDAAD;
					border-radius: 28rpx;
					font-weight: 600;
					font-size: 26rpx;
					color: #B16908;
					line-height: 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.text-pan-no {
					width: 308rpx;
					height: 58rpx;
					border-radius: 28rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					line-height: 26rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.image-jsqp {
					width: 96rpx;
					height: 42rpx;
					position: absolute;
					right: 22rpx;
					top: -22rpx;
				}
			}




			.view-no-js-pan-box {
				width: 320rpx;
				height: 214rpx;
				background: url('/static/images/first/pan_little_di.png');
				background-repeat: no-repeat;
				background-size: contain;
				padding: 26rpx 20rpx 20rpx;
			}

			.view-js-pan-box {
				width: 662rpx;
				height: 214rpx;
				background: url('/static/images/first/js-pan-background.png');
				background-size: contain;
				padding: 16rpx;
			}

			.image-pan {
				width: 86rpx;
				height: 86rpx;
			}

			.image-pan-js {
				width: 94rpx;
				height: 94rpx;
			}

			.view-pan-name {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				position: relative;
				z-index: 1;

				&::before {
					content: '';
					width: 80rpx;
					height: 10rpx;
					background: linear-gradient(270deg, #FFF8DF 0%, #FFC400 100%);
					border-radius: 6rpx;
					position: absolute;
					bottom: 0;
					left: 0;
					z-index: -1;
				}
			}

			.text-grey-dl {
				font-weight: 400;
				font-size: 22rpx;
				color: #ABABAB;
				line-height: 22rpx;
				margin-bottom: 13rpx;
			}

			.label-pan-btn {
				width: 136rpx;
				height: 44rpx;
				background: #FACF9A;
				box-shadow: 0rpx 8rpx 8rpx 0rpx #F6EADC;
				border-radius: 24rpx;
				font-weight: 400;
				font-size: 24rpx;
				color: #774400;
				line-height: 24rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-pan-bq {
				width: 100%;
				height: 72rpx;
				border-radius: 12rpx;
				background: #F8F8F8;
				padding: 16rpx 10rpx;
				margin-top: 12rpx;

				.text-bq-tou {
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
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

		.image-rdzj {
			width: 170rpx;
			height: 36rpx;
			margin: 20rpx 20rpx 10rpx;
			display: flex;
			flex-grow: 0;
			flex-shrink: 0;
		}

		.hot-info {
			// width: 100%;
			margin: 0 28rpx 20rpx;
			background: #fff;
			border-radius: 12rpx;
			display: flex;
			overflow-x: auto;
			flex-grow: 0;
			flex-shrink: 0;

			.hot-cell {
				width: 346rpx;
				// height: 380rpx;
				flex-grow: 0;
				flex-shrink: 0;
				padding-bottom: 34rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				padding: 36rpx 0 28rpx 0;
				border-right: 1rpx solid #D8D8D8;

				&:active {
					background: #fafafa;
				}

				&:last-child {
					border-right: none;
				}


				.img {
					height: 232rpx;
					width: 232rpx;
					display: block;
					margin: 0 auto;
				}

				.img2 {
					height: 232rpx;
					width: 300rpx;
					display: block;
					margin: 0 auto;
				}


				.top-rank {
					background: #f7f5ef;
					display: inline-block;
					height: 32rpx;
					line-height: 32rpx;
					border-radius: 6rpx;
					font-size: 24rpx;
					margin: 20rpx 24rpx 14rpx;
					margin-right: auto;

					.top-txt {
						display: inline-block;
						background: #272932;
						color: #f3b34c;
						padding: 0 14rpx;
						border-radius: 6rpx 0 0 6rpx;

					}

					.view-amount {
						color: #333;
						padding: 0 18rpx;
					}
				}

				.title {
					margin: 0 24rpx;
					font-size: 28rpx;
					color: #2C2E3A;
				}

				.more-qidai {
					margin: 0 24rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
					margin-right: auto;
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
			border-radius: 24rpx 24rpx 0rpx 0rpx;
			overflow-x: hidden;


			.deal-info-header {
				display: flex;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				padding: 20rpx 66rpx 20rpx 48rpx;
				background: #F8F8F8;

				.name-col {
					width: calc(50% + 40rpx);
				}

				.count-col {
					flex: 1;
				}

				.price-col {}
			}

			.menu-panel {
				background: linear-gradient(180deg, #fff 0%, #F9F8F7 100%);
				width: 100%;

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
						// text-align: center;
						// border: 1rpx solid;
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