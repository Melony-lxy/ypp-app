<template>
	<view>

	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import store from '@/store';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import FilterTag from '@/components/filterTag/FilterTag222.vue';
	import { hotspotQuery } from '@/api/information/publish.js';
</script>

<style scoped lang="scss">

</style>