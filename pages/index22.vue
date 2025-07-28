<template>
	<div class="page-root" ref="outerRef" @scroll.passive="onScroll">
		<!-- 顶部模块 -->
		<div class="header">
			<img class="avatar" src="https://via.placeholder.com/100" />
			<h2>小红书用户</h2>
		</div>

		<!-- 吸顶 Tabs -->
		<StickyTabs ref="tabsRef" :tabs="tabs" :active-tab="activeTab" @change-tab="onTabChange" />

		<!-- 标签页内容 -->
		<div class="tabs-content">
			<div v-for="tab in tabs" :key="tab" class="tab-panel" :class="{ active: tab === activeTab }" :ref="el => setTabRef(tab, el)">
				<FeedList :tab="tab" />
			</div>
		</div>
	</div>
</template>

<script setup>
	import { ref, reactive, onMounted, nextTick } from 'vue'
	import StickyTabs from '@/components/pbtest/StickyTabs.vue'
	import FeedList from '@/components/pbtest/FeedList.vue'

	const tabs = ['笔记', '收藏', '赞过']
	const activeTab = ref('笔记')

	const outerRef = ref(null)
	const tabsRef = ref(null)
	const tabsOffsetTop = ref(0)
	const scrollMap = reactive({})
	const tabRefs = reactive({})

	const isSticky = ref(false) // 当前是否处于吸顶状态

	// 绑定每个 tab 的内容容器引用
	const setTabRef = (tab, el) => {
		if (el) tabRefs[tab] = el
	}

	// 滚动时记录当前 tab 的 scrollTop
	const onScroll = () => {
		const top = outerRef.value.scrollTop
		isSticky.value = top >= tabsOffsetTop.value
		scrollMap[activeTab.value] = top
	}


	const onTabChange = (tab) => {
		scrollMap[activeTab.value] = outerRef.value.scrollTop
		activeTab.value = tab

		nextTick(() => {
			const storedTop = scrollMap[tab] ?? 0

			if (!isSticky.value) {
				// 当前非吸顶：保持

			} else {
				// 当前为吸顶状态
				if (storedTop >= tabsOffsetTop.value) {
					outerRef.value.scrollTop = storedTop
				} else {
					outerRef.value.scrollTop = tabsOffsetTop.value
				}
			}
		})
	}


	// 页面加载后获取 Tabs 的吸顶位置
	onMounted(() => {
		nextTick(() => {
			const tabsEl = tabsRef.value?.$el
			if (tabsEl) {
				tabsOffsetTop.value = tabsEl.offsetTop
			}
		})
	})
</script>

<style scoped>
	.page-root {
		height: 100vh;
		overflow-y: auto;
		scroll-behavior: auto;
		background: #f5f5f5;
	}

	.header {
		background: white;
		padding: 20px;
		text-align: center;
		border-bottom: 1px solid #eee;
	}

	.avatar {
		width: 80px;
		height: 80px;
		border-radius: 50%;
	}

	.tabs-content {
		padding: 10px;
	}

	.tab-panel {
		display: none;
	}

	.tab-panel.active {
		display: block;
	}
</style>