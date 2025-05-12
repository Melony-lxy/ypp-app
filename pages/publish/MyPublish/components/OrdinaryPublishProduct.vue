<template>
	<view class="view-classification">
		<view class="view-rate-big">
			<view class="label-common-big-box" @click="checkCategory(item.code)" v-for="(item, index) in categoryList" :key="index">
				<label class="label-common-big" :class="currentCode === item.code ? 'label-rate-selected' : 'label-rate'">{{ item.name }}</label>
				<image v-if="currentCode === item.code" class="image-select" src="/static/images/warehouse/addWarehouse/select.png"></image>
			</view>
		</view>
		<view class="view-content-zhi" v-if="currentCode === 'paper_money'">
			<view v-if="biaoqian2&&biaoqian2.length>0" class="view-rate-little" style="padding-top: 36rpx; padding-bottom: 36rpx; border-radius: 12rpx 12rpx 0 0;">
				<label class="label-common" :class="selectedLabelIndex2 === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickClass2(index)" v-for="(item, index) in biaoqian2" :key="index">
					{{ item.name }}
				</label>
			</view>
			<view v-if="biaoqian3&&biaoqian3.length>0" class="view-rate-little" style=" padding-bottom: 36rpx; border-radius: 0 0 12rpx 12rpx ;">
				<label class="label-common" :class="selectedLabelIndex3 === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickClass3(index,item.id,item.name)" v-for="(item, index) in biaoqian3" :key="index">
					{{ item.name }}
				</label>
			</view>
		</view>
		<view class="view-content-jin" v-if="currentCode === 'coins_money'">
			
		</view>
	</view>
</template>

<script setup>
	import { ref, watch } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { getMoneyItemList } from '@/api/product/select.js';

	const props = defineProps({
		classificationId: {
			type: String,
			default: '',
		},
		operateType: {
			type: String,
			default: 'add',
		},
		tabCategoryType: {
			type: String,
			default: 'all',
		}
	});

	const categoryList = ref([{ name: '纸币', code: 'paper_money' }, { name: '贵金属纪念币', code: 'coins_money' }]);
	const currentCode = ref('');

	const biaoqian2 = ref([]);
	const biaoqian3 = ref([]);
	const selectedLabelIndex2 = ref(null);
	const selectedLabelIndex3 = ref(null);

	const checkCategory = (code) => {
		if (props.operateType == 'update') return;
		if (currentCode.value == code) return;
		currentCode.value = code;
		if(code==''){
			
		}
	};

	const clickClass2 = (index) => {
		selectedLabelIndex2.value = index;
		selectedLabelIndex3.value = null;
		biaoqian3.value = biaoqian2.value[index].childList;
	};
	const clickClass3 = (index, id, name) => {
		selectedLabelIndex3.value = index;
	};

	onLoad(() => {
		if (props.tabCategoryType == 'paper_money') {
			categoryList.value = [{ name: '纸币', code: 'paper_money' }];
			currentCode.value = 'paper_money';
		} else if (props.tabCategoryType == 'coins_money') {
			categoryList.value = [{ name: '贵金属纪念币', code: 'coins_money' }];
			currentCode.value = 'coins_money';
		} else {};


		if (props.tabCategoryType == 'paper_money' || props.tabCategoryType == 'all') {
			getMoneyItemList().then(res => {
				console.log("res: " + JSON.stringify(res));
				biaoqian2.value = res.data[0].childList;
			});
		};

	});
</script>

<style scoped lang="scss">
	.view-classification {
		width: 100%;
		font-family: PingFangSC, PingFang SC;

		.view-rate-big {
			width: 100%;
			display: flex;
			flex-direction: row;
			overflow-x: scroll;

			.label-common-big-box {
				display: flex;
				flex-direction: column;
				align-items: center;
				margin-right: 20rpx;
				flex-shrink: 0;
				flex-grow: 0;


				.label-common-big {
					padding: 12rpx 28rpx;
					height: 50rpx;
					border-radius: 12rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					flex-wrap: nowrap;
					flex-shrink: 0;
					flex-grow: 0;
					font-size: 26rpx;
				}

				.label-rate {
					background: #F8F8F8;
					color: #2C2E3A;
					font-weight: 400;
				}


				.label-rate-selected {
					background: #FDF1DE;
					color: #B6802B;
					font-weight: 600;
				}

				.image-select {
					width: 38rpx;
					height: 16rpx;
					margin-top: 10rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}
			}
		}

		.view-content-zhi {
			width: 100%;
			// height: 100rpx;
			display: flex;
			background: #F8F8F8;
			flex-direction: column;
			padding: 0 20rpx;
			border-radius: 12rpx;
			

			.view-rate-little {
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
					font-size: 26rpx;
				}

				.label-rate-little {
					background: #FFFFFF;
					color: #2C2E3A;
					font-weight: 400;
				}

				.label-rate-little-selected {
					background: #FDF1DE;
					color: #B6802B;
					font-weight: 600;
				}
			}
		}

		.view-content-jin {
			width: 100%;
			height: 300rpx;
			display: flex;
			background: #F8F8F8;
			flex-direction: column;
			padding: 40rpx 20rpx 24rpx;
		}
	}
</style>