<template>
	<!-- <view class="paging-style" id="pageId"> -->
	<z-paging class="paging-style" ref="pagingFirst" :hide-empty-view="true" @query="queryList" @scroll="scrollMethod" @onRefresh="pullMethod" @scrolltolower="loadingStatusChangeMethod" id="pageId">
		<template #refresher="{ refresherStatus }">
			<customRefresher :status="refresherStatus" />
		</template>
		<view style="width: 100vw; height: 500rpx; background: red;" id="header"></view>
		<view class="sticky-box" id="tabId">
			<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
				<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
				<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
			</view>
		</view>
		<swiper class="swiper-view" duration="300" @transition="transitionMethd" @animationfinish="animationfinishMethod" :current="currentTabIndex" :style="{height: swiperHeight+'px'}">
			<swiper-item v-for="(itemSwiper,indexSwiper) in subTabMenu" :key="indexSwiper">
				<firstPageBuySell :ref="el => setIndexWaterRef(el, indexSwiper)" :selfTabIndex="indexSwiper" :currentTabIndex="currentTabIndex" @setParentHeight="setParentHeight" />
			</swiper-item>
		</swiper>
	</z-paging>
	<!-- </view> -->
</template>

<script setup>
	import { ref, computed, nextTick, getCurrentInstance, onMounted } from "vue";
	import { onLoad, onShow, onHide } from "@dcloudio/uni-app";
	import { toast } from '@/utils/common';
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import firstPageBuySell from '@/components/firstPageBuySell/firstPageBuySell222.vue';
	const instance = getCurrentInstance().proxy;
	const ifShowLogin = ref(true);


	//用户参数
	const ifLogin = computed(() => store.state.user.ifLogin);

	//系统参数
	const platform = ref('');
	const screenWidth = ref('');
	const screenHeight = ref('');
	const bottomHeight = ref('0');
	const deviceId = ref('');

	const indexWaterRefs = ref([]);
	const setIndexWaterRef = (el, index) => {
		if (el) {
			indexWaterRefs.value[index] = el
		}
	}

	const swiperHeight = ref(0);
	const pageHeight = ref(0);
	const headerHeight = ref(0);
	const tabIdHeight = ref(0);
	const scrollTopList = ref([0, 0, 0]);

	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});
	const ifClickCheck = ref(false);

	const tabChange = (i) => {
		ifClickCheck.value = true;
		currentTabIndex.value = i

		console.log("-------aaa: " + JSON.stringify(scrollTopList.value[currentTabIndex.value]));
		pagingFirst.value.scrollToY(scrollTopList.value[currentTabIndex.value])

		indexWaterRefs.value[currentTabIndex.value].setCanTop();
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
		console.log("e: " + JSON.stringify(e));
		if(e.detail.current==currentTabIndex.value) return
		selectStyle.value = {};
		let index = e.detail.current;
		currentTabIndex.value = index;

		console.log("------aaa: " + JSON.stringify(scrollTopList.value[currentTabIndex.value]));
		pagingFirst.value.scrollToY(scrollTopList.value[currentTabIndex.value])

		ifClickCheck.value = false;
		indexWaterRefs.value[currentTabIndex.value].setCanTop();
	}


	const pagingFirst = ref(null);
	const scrollMethod = (e) => {
		console.log("e: " + JSON.stringify(e.detail.scrollTop));
		if (e.detail.scrollTop >= headerHeight.value) {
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
			for (var index = 0; index < scrollTopList.value.length; index++) {
				if (scrollTopList.value[index] <= e.detail.scrollTop) {
					scrollTopList.value[index] = e.detail.scrollTop;
				}

			}
		}
		console.log("scrollTopList.value: " + scrollTopList.value);
	}
	const queryList = () => {
		pagingFirst.value.complete(true);
	};
	const pullMethod = () => {
		indexWaterRefs.value[currentTabIndex.value].setReload();
	}
	const loadingStatusChangeMethod = () => {
		console.log('触发到底部了');
		indexWaterRefs.value[currentTabIndex.value].setLoadmore();
	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?jumpType=self'
		});
	};
	const setParentHeight = (height) => {
		if (height > swiperHeight.value) {
			swiperHeight.value = height
		}

	}
	onMounted(() => {
		const query = uni.createSelectorQuery().in(instance);
		query
			.selectAll("#pageId,#header,#tabId")
			.boundingClientRect((data) => {
				// console.log("data: " + JSON.stringify(data, null, 2));
				pageHeight.value = data[0].height;
				headerHeight.value = data[1].height;
				tabIdHeight.value = data[2].height;
				swiperHeight.value = pageHeight.value - tabIdHeight.value;
			})
			.exec();
	});

	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		deviceId.value = systemInfo.deviceId;
		platform.value = systemInfo.platform;
		screenWidth.value = systemInfo.screenWidth;
		screenHeight.value = systemInfo.screenHeight;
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

		.sticky-box {
			display: flex;
			align-items: end;
			width: 100vw;
			height: 138rpx;
			padding: 0 28rpx 0;
			overflow-x: auto;
			background: #FFFFFF;

			position: sticky;
			top: 0;
			z-index: 999;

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
					bottom: 8rpx;
				}
			}
		}

		.swiper-view {
			width: 100vw;
			// height: calc(100vh - 138rpx);
			overflow: hidden;
			background: #F8F8F8;
		}

	}
</style>