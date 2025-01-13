<template>
	<view class="view-classification">
		<view class="view-rate-big">
			<view class="label-common-big-box" @click="getElementAttributes(index)" v-for="(item, index) in biaoqian" :key="index">
				<label class="label-common-big" :class="selectedLabelIndex === index ? 'label-rate-selected' : 'label-rate'">{{ item.name }}</label>
				<image v-if="selectedLabelIndex === index" class="image-select" src="/static/images/warehouse/addWarehouse/select.png"></image>
			</view>
		</view>
		<view v-if="selectedLabelIndex2||selectedLabelIndex2==0" class="view-rate-little" style="padding-top: 36rpx; border-radius: 12rpx 12rpx 0 0;">
			<label class="label-common" :class="selectedLabelIndex2 === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickClass2(index)" v-for="(item, index) in biaoqian2" :key="index">
				{{ item.name }}
			</label>
		</view>
		<view v-if="selectedLabelIndex3||selectedLabelIndex3==0" class="view-rate-little" style="padding-top: 36rpx; padding-bottom: 36rpx; border-radius: 0 0 12rpx 12rpx ;">
			<label class="label-common" :class="selectedLabelIndex3 === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickClass3(index,item.id,item.name)" v-for="(item, index) in biaoqian3" :key="index">
				{{ item.name }}
			</label>
		</view>
	</view>

</template>

<script setup>
	import {
		ref,
		watch
	} from 'vue';
	import {
		onLoad
	} from "@dcloudio/uni-app";
	import {
		getMoneyItemList
	} from '@/api/product/select.js';
	const biaoqian = ref([]);
	const biaoqian2 = ref([]);
	const biaoqian3 = ref([]);
	const selectedLabelIndex = ref(null);
	const selectedLabelIndex2 = ref(null);
	const selectedLabelIndex3 = ref(null);

	const props = defineProps({
		selectedLabelIndex: {
			type: Number,
			default: null,
		},
		selectedLabelIndex2: {
			type: Number,
			default: null,
		},
		selectedLabelIndex3: {
			type: Number,
			default: null,
		},
		classificationId: {
			type: String,
			default: '',
		}
	});
	const emit = defineEmits(['updateClassification']);

	// 同时监听多个值
	watch(
		() => [props.selectedLabelIndex, props.selectedLabelIndex2, props.selectedLabelIndex3],
		([newVal1, newVal2, newVal3], [oldVal1, oldVal2, oldVal3]) => {
			console.log(`value1 从 ${oldVal1} 变为 ${newVal1}`);
			console.log(`value2 从 ${oldVal2} 变为 ${newVal2}`);
			console.log(`value3 从 ${oldVal3} 变为 ${newVal3}`);

			selectedLabelIndex.value = newVal1;
			selectedLabelIndex2.value = newVal2;
			selectedLabelIndex3.value = newVal3;
			biaoqian2.value = biaoqian.value[newVal1].childList;
			biaoqian3.value = biaoqian2.value[newVal2].childList;

			emit('updateClassification', biaoqian3.value[selectedLabelIndex3.value].id, biaoqian3.value[selectedLabelIndex3.value].name,
				selectedLabelIndex.value, selectedLabelIndex2.value, selectedLabelIndex3.value);
		}
	);

	const getElementAttributes = (index) => {
		selectedLabelIndex.value = index;
		selectedLabelIndex2.value = 0;
		selectedLabelIndex3.value = 0;
		biaoqian2.value = biaoqian.value[index].childList;
		biaoqian3.value = biaoqian2.value[0].childList;
		emit('updateClassification', biaoqian3.value[0].id, biaoqian3.value[0].name, selectedLabelIndex.value, selectedLabelIndex2.value,
			selectedLabelIndex3.value);
	};
	const clickClass2 = (index) => {
		selectedLabelIndex2.value = index;
		selectedLabelIndex3.value = 0;
		biaoqian3.value = biaoqian2.value[index].childList;
		emit('updateClassification', biaoqian3.value[0].id, biaoqian3.value[0].name, selectedLabelIndex.value, selectedLabelIndex2.value,
			selectedLabelIndex3.value);
	};
	const clickClass3 = (index, id, name) => {
		selectedLabelIndex3.value = index;
		emit('updateClassification', id, name, selectedLabelIndex.value, selectedLabelIndex2.value, selectedLabelIndex3
			.value);
	};
	onLoad(() => {
		getMoneyItemList().then(res => {
			console.log(JSON.stringify(res))
			biaoqian.value = res.data;

			if (props.classificationId) {
				for (let i = 0; i < biaoqian.value.length; i++) {
					const biaoqianLittleFor2 = biaoqian.value[i].childList;
					for (let j = 0; j < biaoqianLittleFor2.length; j++) {
						const biaoqianLittleFor3 = biaoqianLittleFor2[j].childList;
						for (let k = 0; k < biaoqianLittleFor3.length; k++) {
							let thirdVo = biaoqianLittleFor3[k];
							if (thirdVo.id == props.classificationId) {
								selectedLabelIndex.value = i;
								selectedLabelIndex2.value = j;
								selectedLabelIndex3.value = k;
								biaoqian2.value = biaoqian.value[selectedLabelIndex.value].childList;
								biaoqian3.value = biaoqian2.value[selectedLabelIndex2.value].childList;
							}
						}
					}
				}
			} else {
				// selectedLabelIndex.value = props.selectedLabelIndex;
				// selectedLabelIndex2.value = props.selectedLabelIndex2;
				// selectedLabelIndex3.value = props.selectedLabelIndex3;
				// biaoqian2.value = biaoqian.value[selectedLabelIndex.value].childList;
				// biaoqian3.value = biaoqian2.value[selectedLabelIndex2.value].childList;
				// emit('updateClassification', biaoqian3.value[selectedLabelIndex3.value].id, biaoqian3.value[selectedLabelIndex3.value].name,
				// 	selectedLabelIndex.value, selectedLabelIndex2.value, selectedLabelIndex3.value);
			}

		})
	});
</script>

<style scoped lang="scss">
	.view-classification {
		// height: 260rpx;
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
					width: 38rpx;
					height: 16rpx;
					margin-top: 10rpx;
				}
			}
		}

		.view-rate-little {
			// height: 50rpx;
			width: 100%;
			background: #F8F8F8;
			display: flex;
			flex-direction: row;
			align-items: flex-start;
			overflow-x: scroll;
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