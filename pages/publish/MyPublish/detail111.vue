<template>
	<view class="container-sell">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">发布出售</text>
		</view>
	</view>
</template>

<script setup>
	import { ref, reactive, computed, nextTick } from 'vue';
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app";
	import store from '@/store';
	import { getPublishPackageDetails, getPurchaseDetail, savePublishPackage, gePublishDetail, updatePublishPackage, saveNormalPublishPackage, updateNormalPublishPackage, savePurchaseOrder, getPublishSouvenirCoinOrderDetails, queryCacheCityAndProvince } from '@/api/publish/publish.js';
	import { getPublishPackageItemDTOList, goToNameAuth, getUnitByNumType, deepCopy } from '@/utils/common.js';
	const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel));
	
	const orderType = ref(-1);
	const ifEdit = ref(false);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	onLoad((e) => {
		orderType.value = e.orderType * 1 || -1;
	})
</script>
<style scoped lang="scss">
	@import "../MyPublish/scss/publishSell.scss";
</style>