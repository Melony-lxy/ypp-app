<template>
	<z-paging-swiper>
		<template #top>
			<view class="view-tab">
				<view class="view-ge" @click="tabsChange" v-for="(item,index) in tabList">{{item}}</view>
			</view>
		</template>
		<swiper class="swiper" :current="current" @transition="swiperTransition" @animationfinish="swiperAnimationfinish">
			<swiper-item class="swiper-item" v-for="(item, index) in tabList" :key="index">
				{{current}}
			</swiper-item>
		</swiper>
	</z-paging-swiper>
</template>

<script setup>
	import { ref } from 'vue';

	const tabList = ref(['测试1', '测试2', '测试3', '测试4']);
	const current = ref(0);

	const tabs = ref(null);
	const listItem = ref([]);

	// tabs通知swiper切换
	const tabsChange = (index) => {
		current.value = index;
	};

	// swiper滑动中
	const swiperTransition = (e) => {
		// tabs.value && tabs.value.setDx(e.detail.dx);
		console.log("swiper滑动中----e: " + JSON.stringify(e));
	};

	// swiper滑动结束
	const swiperAnimationfinish = (e) => {
		current.value = e.detail.current;
		// tabs.value && tabs.value.unlockDx();
		console.log("swiper滑动结束-----e: " + JSON.stringify(e));
	};

	// 刷新当前列表
	const reloadCurrentList = () => {
		if (listItem.value && listItem.value[current.value]) {
			listItem.value[current.value].reload();
		}
	};
</script>

<style lang="scss" scoped>
	.view-tab {
		width: 100vw;
		height: 100rpx;
		display: flex;
		flex-direction: row;
	}

	.swiper {
		height: 100%;

		.swiper-item {
			background: yellow;
		}
	}
</style>