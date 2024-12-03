<template>
	<view>
		<uni-popup ref="popupArea" type="bottom" @change="changePop">
			<view class="view-popup-area">
				<view class="view-popup-area-head">
					<text class="text-xz-diqu">选择银行卡所在地区</text>
					<image class="image-cha" src="/static/images/head/close_grey.png" @click="clickAreaClose">
					</image>
				</view>
				<view class="view-xuanze-zhan">
					<text class="text-zuanze-zhan" @click="areaTab=0">{{shengName||'省份'}}</text>
					<image class="image-kuozhan" src="/static/images/head/yellow_kuozhan.png"></image>
					<text class="text-zuanze-zhan" @click="areaTab=1">{{shiName||'城市'}}</text>
					<image class="image-kuozhan" src="/static/images/head/yellow_kuozhan.png"></image>
					<text class="text-zuanze-zhan" @click="areaTab=2">{{quName||'地区'}}</text>
				</view>
				<text class="text-little-mz" v-show="areaTab==0">选择省份</text>
				<view class="view-select-box" v-show="areaTab==0">
					<view class="view-select-little-box" v-for="(item,index) in shengList" :key="index"
						@click="clickXzdq(index,item.name)">
						<text class="text-select-little"
							:class="index==shengIndex?'text-select-little-selected':''">{{item.name}}</text>
						<image class="image-select-little" src="/static/images/user/enter.png" />
					</view>
				</view>
				<text class="text-little-mz" v-show="areaTab==1">选择城市</text>
				<view class="view-select-box" v-show="areaTab==1">
					<view class="view-select-little-box" v-for="(item,index) in shiList" :key="index"
						@click="clickXzdq(index,item.name)">
						<text class="text-select-little"
							:class="index==shiIndex?'text-select-little-selected':''">{{item.name}}</text>
						<image class="image-select-little" src="/static/images/user/enter.png" />
					</view>
				</view>
				<text class="text-little-mz" v-show="areaTab==2">选择地区</text>
				<view class="view-select-box" v-show="areaTab==2">
					<view class="view-select-little-box" v-for="(item,index) in quList" :key="index"
						@click="clickXzdq(index,item.name)">
						<text class="text-select-little"
							:class="index==quIndex?'text-select-little-selected':''">{{item.name}}</text>
						<image class="image-select-little" src="/static/images/user/enter.png" />
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import {
		ref,
		computed,
		onMounted
	} from 'vue';
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import {
		regionsList
	} from '/enum/regionsEnum.js'

	const props = defineProps({
		sheng: {
			type: Number,
			default: null,
		},
		shi: {
			type: Number,
			default: null,
		},
		qu: {
			type: Number,
			default: null,
		}
	});
	const emit = defineEmits(['close', 'optionSelected']);

	const shengList = ref([]);
	const shiList = ref([]);
	const quList = ref([]);
	const popupArea = ref(null);
	const regions = ref(regionsList);
	const shengName = ref('');
	const shiName = ref('');
	const quName = ref('');
	const shengIndex = ref(null);
	const shiIndex = ref(null);
	const quIndex = ref(null);
	const areaAll = ref('');
	const areaTab = ref(0);

	const clickAreaOpen = () => {
		popupArea.value.open()
	};
	const clickAreaClose = () => {
		popupArea.value.close()
	}
	const clickXzdq = (index, name) => {
		if (areaTab.value == 0) {
			shengName.value = name;
			shengIndex.value = index;
			shiList.value = shengList.value[index].items;
			shiName.value = '';
			shiIndex.value = null;
			quName.value = '';
			quIndex.value = null;
			areaTab.value = 1;
		} else if (areaTab.value == 1) {
			shiName.value = name;
			shiIndex.value = index;
			quList.value = shiList.value[index].items;
			quName.value = '';
			quIndex.value = null;
			areaTab.value = 2;
		} else if (areaTab.value == 2) {
			quName.value = name;
			quIndex.value = index;
			areaAll.value = '';
			areaAll.value = shengName.value + ',' + shiName.value + ',' + quName.value;
			popupArea.value.close();
			areaTab.value = 0;
			emit('optionSelected', shengIndex.value, shiIndex.value, quIndex.value, areaAll.value);
		} else {}
	};

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	// 选择选项后，触发事件返回给父组件
	const selectOption = (option) => {
		isPopupVisible.value = false;
		emit('optionSelected', option); // 通过 $emit 返回选中的选项
	};

	onLoad(() => {
		shengList.value = regions.value;
		if (props.sheng || props.sheng == 0) {
			shengIndex.value = props.sheng;
			shiList.value = shengList.value[shengIndex.value].items;
			shengName.value = shengList.value[shengIndex.value].name;
		} else {
			shiList.value = shengList.value[0].items;
		}
		if (props.shi || props.shi == 0) {
			shiIndex.value = props.shi;
			quList.value = shiList.value[shiIndex.value].items;
			shiName.value = shiList.value[shiIndex.value].name;
		} else {
			quList.value = shiList.value[0].items;
		}
		if (props.qu || props.qu == 0) {
			quIndex.value = props.qu;
			quName.value = quList.value[quIndex.value].name;
		}


	});
	onMounted(() => {
		clickAreaOpen();
	});
</script>

<style scoped lang="scss">
	.view-popup-area {
		width: 750rpx;
		height: 80vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;

		.view-popup-area-head {
			width: 750rpx;
			height: 106rpx;
			position: relative;

			display: flex;
			align-items: center;
			justify-content: center;

			.text-xz-diqu {
				font-weight: 600;
				font-size: 30rpx;
				color: #656565;
				line-height: 30rpx;
			}

			.image-cha {
				width: 34rpx;
				height: 34rpx;
				position: absolute;
				right: 24rpx;
			}
		}


		.view-xuanze-zhan {
			font-weight: 600;
			font-size: 30rpx;
			color: #FFC400;
			line-height: 30rpx;
			padding-left: 28rpx;
			display: flex;
			align-items: center;
			width: 750rpx;
			overflow-x: scroll;

			.text-zuanze-zhan {
				white-space: nowrap;
			}

			.image-kuozhan {
				// width: 68rpx;
				height: 10rpx;
				flex: 0 0 68rpx;
				padding-left: 12rpx;
				padding-right: 12rpx;
			}
		}

		.text-little-mz {
			font-weight: 600;
			font-size: 28rpx;
			color: #ABABAB;
			line-height: 28rpx;
			margin-top: 40rpx;
			margin-left: 28rpx;
		}

		.view-select-box {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 28rpx;
			overflow-y: scroll;

			.view-select-little-box {
				width: 694rpx;
				flex: 0 0 94rpx;
				border-bottom: 2rpx solid #F3F3F3;
				display: flex;
				align-items: center;
				justify-content: space-between;

				.text-select-little {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3B;
					line-height: 30rpx;
				}

				.text-select-little-selected {
					color: #FFC400;
				}


				.image-select-little {
					width: 16rpx;
					height: 24rpx;
				}
			}
		}
	}
</style>