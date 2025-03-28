<template>
	<view class="view-mine">
		<view class="mine-header">

		</view>
		<view class="mine-body">
			<z-paging ref="pagingMine" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList" :auto-clean-list-when-reload="false" :auto-scroll-to-top-when-reload="false">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
			</z-paging>
		</view>

	</view>
</template>

<script setup>
	import { ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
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

	//交易个数
	const buyCount = ref(0);
	const sellCount = ref(0);
	const discussCount = ref(0);

	//分页相关参数
	const dataList = ref([]);
	const pagingMine = ref(null);


	onShow(() => {
		store.dispatch('GetIOSInfo');
		bargainingCount2().then(res => {
			discussCount.value = res.data[0];
		});
		queryOrderCount().then(res => {
			buyCount.value = res.data.buyerTotalCount;
			sellCount.value = res.data.sellerTotalCount;
		});
	});
</script>

<style lang="scss" scoped>
	.view-mine {
		width: 750rpx;
		height: 100vh;
		margin-left: calc((100vw - 750rpx)/2);
		background: #F8F8F8;

		.mine-header {}

		.mine-body {}
	}
</style>