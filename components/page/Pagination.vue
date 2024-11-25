<template>
	<scroll-view :scroll-y="true" @scrolltolower="loadMore" 
	@refresherrefresh="refresh" :refresher-enabled="true"
		:refresher-threshold="70" :lower-threshold="400" :refresher-default-style="'black'" 
		:refresher-triggered="isRefreshing" :style="{height:height+'px'}"
		 @scroll="scrollEve" class="pagination-scroll">
		<!-- 插槽区域，父组件可以传入内容 -->
		<slot></slot>


		<!-- <view v-if="loading" class="loading-text">加载中...</view> -->

		<!-- 底部无更多数据提示 -->
		<!-- <view v-if="noMoreData" class="no-more-text">没有更多数据了</view> -->
	</scroll-view>
</template>

<script setup>
	import {
		ref
	} from 'vue';

	const props = defineProps({
		height: {
			type: Number,
			default: 600,
		},
		width: {
			type: Number,
			default: 400,
		},
		noMoreData: {
			type: Boolean,
			default: false,
		},
		pageLoading: {
			type: Boolean,
			default: false,
		},
	});

	const emit = defineEmits(['onRefresh', 'onLoadMore']);
	const isRefreshing = ref(false);
	const loading = ref(false);
	const currentPage = ref(0);

	const scrollTop = ref(0);
	const scrollHeight = ref(0);

	// 下拉刷新
	const scrollEve = (e) => {
		scrollTop.value = e.detail.scrollTop;
		scrollHeight.value = e.detail.scrollHeight;
		// console.log('e.detail.scrollTop:'+e.detail.scrollTop)
		// console.log('e.detail.scrollHeight:'+e.detail.scrollHeight)
		// console.log('差值:'+(e.detail.scrollHeight-e.detail.scrollTop))
	};

	// 下拉刷新
	const refresh = () => {
		// console.log('下拉进行！！！')
		isRefreshing.value = true;
		currentPage.value = 0;
		emit('onRefresh', currentPage.value);
		setTimeout(() => {
			isRefreshing.value = false;
			scrollTop.value += 100;
		}, 1500);
	};

	// 上拉加载更多
	const loadMore = () => {
		// console.log(loading.value || props.noMoreData);
		if (loading.value || props.noMoreData) return;
		loading.value = true;
		currentPage.value += 1;
		// emit('onLoadMore', currentPage.value);
		setTimeout(() => {
			// console.log('设置loading.value = false;')
			loading.value = false;
			// if (scrollHeight.value - scrollTop.value < 1000) {
			// 	scrollTop.value = scrollHeight.value - 1000;
			// }
		}, 1500);
	};
</script>

<style scoped>
	.pagination-scroll {
		display: flex;
		flex-direction: column;
		width: 100%;
		overflow-y: scroll;
		/* height: 100%; */
		
		

		/* border: 1rpx solid red; */
		/* margin-top: 20px;
		margin-bottom: 20rpx; */
		/* padding-bottom: 20px;
		padding-top: 20px; */
	}

	.loading-text,
	.no-more-text {
		text-align: center;
		margin: 10px 0;
		color: #888;
	}
</style>