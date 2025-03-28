<template>
	<view>
		<z-paging class="view-mine" ref="pagingMine" v-model="dataList" :default-page-no="0" :default-page-size="10" @query="queryList" @scroll="scrollMethod" :auto-clean-list-when-reload="false" :auto-scroll-to-top-when-reload="false">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>

			<view class="mine-header">

			</view>
			<view class="mine-body">
				<view style="width: 750rpx; height: 300rpx; border: 1rpx solid; margin-top: 20rpx;" v-for="(item,index) in dataList">{{item}}</view>
			</view>
		</z-paging>

	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { bargainingCount2 } from '@/api/trade/trade.js';
	import { queryOrderCount } from '@/api/order/order.js';


	//用户参数
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const ifSpecial = computed(() => store.state.user.ifSpecial);
	const ifMember = computed(() => store.state.user.ifMember);
	const memberNumber = computed(() => store.state.user.memberNumber);
	const inviterCount = computed(() => store.state.user.inviterCount);

	//交易个数统计
	const buyCount = ref(0);
	const sellCount = ref(0);
	const discussCount = ref(0);

	//分页相关参数
	const dataList = ref([]);
	const pagingMine = ref(null);

	//接口调用
	const queryList = (pageNo, pageSize) => {
		const newItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
		pagingMine.value.completeByNoMore(newItems, false);
	};
	const scrollMethod = (e) => {
		console.log("e: " + JSON.stringify(e));
	};

	const initData = () => {
		store.dispatch('GetIOSInfo');
		bargainingCount2().then(res => {
			discussCount.value = res.data[0];
		});
		queryOrderCount().then(res => {
			buyCount.value = res.data.buyerTotalCount;
			sellCount.value = res.data.sellerTotalCount;
		});
	};
	onShow(() => {
		initData();
	});
	onLoad(() => {
		
	});
</script>

<style lang="scss" scoped>
	.view-mine {
		width: 750rpx;
		height: 100vh;
		margin-left: calc((100vw - 750rpx)/2);
		background: #f8f8f8;
		background-image: url('/static/images/mine/head-background.png');
		background-repeat: no-repeat;
		background-size: contain;

		.mine-header {
			width: 750rpx;
			border: 1rpx solid;
		}

		.mine-body {}
	}
</style>