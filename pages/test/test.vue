<template>
	<view>
		<scroll-view scroll-y :refresher-enabled="true" class="scroll-style" @scroll="onScroll">
			<view class="view-gnq"></view>
			<view class="sticky-box" :class="['sticky-box', isFixed ? 'fixed' : '']">
				<view class="view-menu-little" v-for="(item, i) in subTabMenu" @click="tabChange(i)">
					<text :class="currentTabIndex === i?'menu-select':'menu-unselect'">{{ item }}</text>
					<view v-if="currentTabIndex === i" class="view-select-yellow" :style="selectStyle"></view>
				</view>
			</view>
			<view class="view-content">
				<view v-for="(item,index) in 250" :key="index">
					{{item}}
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue'
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import { myPublishList, getPurchaseOrderList } from '@/api/publish/publish.js';
	import { finishedOrderDetail } from '@/api/order/order.js';
	import { getMoneyImgUrl, getPublishPackageItemDTOList, toast } from '@/utils/common';

	const isFixed = ref(false);
	const scrollTop = ref(0);

	const onScroll = (e) => {
		const scrollTop = e.detail.scrollTop;
		console.log('scrollTop: ',scrollTop);
		const threshold = 250
		isFixed.value = scrollTop >= threshold;
	}

	//tab切换
	const subTabMenu = ref(['出售', '求购', '成交'])
	const currentTabIndex = ref(0)
	const selectStyle = ref({});

	const tabChange = (i) => {
		currentTabIndex.value = i
		queryList();
	}

	const queryList = async (pageNo, pageSize) => {
		try {
			const params = { pageNum: 1, pageSize: 1 }
			if (currentTabIndex.value == 0) params.orderStatus = 0
			if (currentTabIndex.value == 2) {
				params.orderSourceIds = ["001", "002", "003", "004"]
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

				if (currentTabIndex.value == 0 || currentTabIndex.value == 1) {

				}
			}
		} catch (error) {
			console.error('查询列表失败:', error);
		}
	}

	onLoad(() => {
		queryList();
	})
</script>
<style scoped lang="scss">
	.scroll-style {
		width: 100vw;
		height: 100vh;
		background: red;
		overflow-y: auto;

		.view-gnq {
			width: 100vw;
			height: 500rpx;
			background: green;
		}

		.sticky-box {
			display: flex;
			align-items: end;
			width: 100vw;
			height: 138rpx;
			padding: 0 28rpx 0;
			overflow-x: auto;
			background: #FFFFFF;

			&.fixed {
				position: fixed;
				top: 0;
				left: 0;
				z-index: 999;
			}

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

		.view-content {
			width: 100vw;
			height: 9999rpx;
			background: #FFC400;
		}
	}
</style>