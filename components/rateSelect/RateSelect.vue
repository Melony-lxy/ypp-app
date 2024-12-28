<template>
	<view class="view-rate">
		<view class="view-rate-big">
			<view class="label-common-big-box" @click="getElementAttributes(index)" v-for="(item, index) in rate"
				:key="index">
				<label class="label-common-big"
					:class="selectedLabelRateIndex === index ? 'label-rate-selected' : 'label-rate'">{{ item.name }}</label>
				<image v-if="selectedLabelRateIndex === index" class="image-select"
					src="/static/images/warehouse/addWarehouse/select.png"></image>
			</view>
		</view>

		<view class="view-rate-little" v-if="rateLittle.length>0">
			<label class="label-common"
				:class="selectedLabelRateIndex2 === index ? 'label-rate-little-selected' : 'label-rate-little'"
				@click="clickRate2(index, item.id)" v-for="(item, index) in rateLittle" :key="index">
				{{ item.name }}
			</label>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		watch,
		onMounted
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";
	import {
		getBanknoteRateList
	} from '@/api/product/select.js';

	const rate = ref([]);
	const rateLittle = ref([]);
	const selectedLabelRateIndex = ref(null);
	const selectedLabelRateIndex2 = ref(null);

	const props = defineProps({
		selectedLabelRateIndex: {
			type: Number,
			default: null,
		},
		selectedLabelRateIndex2: {
			type: Number,
			default: null,
		},
		rateId: {
			type: String,
			default: '',
		}
	});
	const emit = defineEmits(['updateRate']);

	// 同时监听多个值
	watch(
		() => [props.selectedLabelRateIndex, props.selectedLabelRateIndex2],
		([newVal1, newVal2], [oldVal1, oldVal2]) => {
			console.log(`value1 从 ${oldVal1} 变为 ${newVal1}`);
			console.log(`value2 从 ${oldVal2} 变为 ${newVal2}`);

			selectedLabelRateIndex.value = newVal1;
			selectedLabelRateIndex2.value = newVal2;

			if (props.selectedLabelRateIndex || props.selectedLabelRateIndex == 0) {
				rateLittle.value = rate.value[selectedLabelRateIndex.value].list || [];
				if (props.selectedLabelRateIndex2 || props.selectedLabelRateIndex2 == 0) {
					emit('updateRate', rateLittle.value[selectedLabelRateIndex2.value].id,
						selectedLabelRateIndex.value, selectedLabelRateIndex2.value, rateLittle.value[
							selectedLabelRateIndex2.value].name);
				}
			} else {
				rateLittle.value = [];
			}
		}
	);

	const getElementAttributes = (index) => {
		selectedLabelRateIndex.value = index;
		selectedLabelRateIndex2.value = null;
		rateLittle.value = rate.value[index].list || [];
		emit('updateRate', '', selectedLabelRateIndex.value, null, '');
	};

	const clickRate2 = (index, id) => {
		selectedLabelRateIndex2.value = index;
		emit('updateRate', id, selectedLabelRateIndex.value, selectedLabelRateIndex2.value, rateLittle.value[
			selectedLabelRateIndex2.value].name);
	};

	onLoad(() => {
		getBanknoteRateList().then(res => {
			rate.value = res.data || [];
			console.log(JSON.stringify(res))
			if (props.rateId) {
				// 使用两层 for 循环遍历
				for (let i = 0; i < rate.value.length; i++) {
					const rateLittleFor = rate.value[i].list;
					for (let j = 0; j < rateLittleFor.length; j++) {
						if (rateLittleFor[j].id == props.rateId) {
							selectedLabelRateIndex.value = i;
							selectedLabelRateIndex2.value = j;
						}
					}
				}
			} else {
				selectedLabelRateIndex.value = props.selectedLabelRateIndex;
				selectedLabelRateIndex2.value = props.selectedLabelRateIndex2;
			}

			if (selectedLabelRateIndex.value || selectedLabelRateIndex.value == 0) {
				rateLittle.value = rate.value[selectedLabelRateIndex.value].list || [];
				if (selectedLabelRateIndex2.value || selectedLabelRateIndex2.value == 0) {
					emit('updateRate', rateLittle.value[selectedLabelRateIndex2.value].id,
						selectedLabelRateIndex.value, selectedLabelRateIndex2.value, rateLittle.value[
							selectedLabelRateIndex2.value].name);
				}
			} else {
				rateLittle.value = [];
			}
		});
	});
</script>

<style scoped lang="scss">
	.view-rate {
		// height: 200rpx;
		width: 100%;
		font-family: PingFangSC, PingFang SC;
		font-weight: 400;
		font-size: 26rpx;
		line-height: 26rpx;

		.view-rate-big {
			// height: 66rpx;
			width: 100%;
			display: flex;
			flex-direction: row;
			// align-items: center;
			overflow-x: scroll;
			// border: 1rpx solid;

			.label-common-big-box {
				display: flex;
				flex-direction: column;
				align-items: center;
				margin-right: 20rpx;

				.label-common-big {
					padding: 12rpx 28rpx;
					height: 50rpx;
					border-radius: 12rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					flex-wrap: nowrap;
					flex-shrink: 0
				}

				.label-rate {
					background: #F8F8F8;
					color: #2C2E3A;
				}


				.label-rate-selected {
					background: #FDF1DE;
					color: #B6802B;
				}

				.image-select {
					display: block;
					width: 38rpx;
					height: 16rpx;
					margin-top: 10rpx;
				}
			}
		}

		.view-rate-little {
			height: 134rpx;
			width: 100%;
			background: #F8F8F8;
			display: flex;
			flex-direction: row;
			align-items: center;
			overflow-x: scroll;
			border-radius: 12rpx;
			// border: 1rpx solid;

			.label-common {
				height: 50rpx;
				padding: 12rpx 28rpx;
				margin-left: 10rpx;
				margin-right: 10rpx;
				border-radius: 12rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-wrap: nowrap;
				white-space: nowrap;
			}

			.label-rate-little {
				background: #FFFFFF;
				color: #2C2E3A;
			}

			.label-rate-little-selected {
				background: #FDF1DE;
				color: #B6802B;
			}
		}
	}
</style>