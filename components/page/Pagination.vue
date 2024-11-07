<template>
  <scroll-view
    :scroll-y="true"
    @scrolltolower="loadMore"
    @refresherrefresh="refresh"
    :refresher-enabled="true"
    :refresher-threshold="70"
    :refresher-default-style="'black'"
    :refresher-triggered="isRefreshing"
    :style="{ height: height + 'rpx', width: width + 'rpx' }"
	lower-threshold="30"
    class="pagination-scroll"
  >
    <!-- 插槽区域，父组件可以传入内容 -->
    <slot></slot>

    <!-- 加载中提示 -->
    <view v-if="loading" class="loading-text">加载中...</view>

    <!-- 底部无更多数据提示 -->
    <view v-if="noMoreData" class="no-more-text">没有更多数据了</view>
  </scroll-view>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  height: {
    type: Number,
    default: 600,
  },
  width: {
    type: Number,
    default: 400,
  },
  noMoreData: { // 接收父组件传递的无更多数据状态
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['onRefresh', 'onLoadMore']);
const isRefreshing = ref(false);
const loading = ref(false);
const currentPage = ref(0);

// 下拉刷新
const refresh = () => {
  isRefreshing.value = true;
  currentPage.value = 0;
  emit('onRefresh', currentPage.value);
  setTimeout(() => {
    isRefreshing.value = false;
  }, 1500);
};

// 上拉加载更多
const loadMore = () => {
	// console.log(loading.value );
	// console.log(props.noMoreData );
  if (loading.value || props.noMoreData) return;
  loading.value = true;
  currentPage.value += 1;
  emit('onLoadMore', currentPage.value);
  setTimeout(() => {
    loading.value = false;
  }, 1500);
};
</script>

<style scoped>
	.pagination-scroll {
		display: flex;
		flex-direction: column;
		/* border: 1rpx solid red; */
	}

	.loading-text,
	.no-more-text {
		text-align: center;
		margin: 10px 0;
		color: #888;
	}
</style>