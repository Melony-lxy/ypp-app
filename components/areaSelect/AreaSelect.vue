<template>
	<view>
		<uni-popup ref="popupArea" type="bottom" @change="changePop" :safeArea="false">
			<view class="view-popup-area">
				<view class="view-popup-area-head">
					<text class="text-xz-diqu">选择所在地区</text>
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
					<view class="view-select-little-box" v-for="(item,index) in shengList" :key="index" @click="clickXzdq(index,item.name,item.val)">
						<text class="text-select-little" :class="shengCode==item.val?'text-select-little-selected':''">{{item.name}}</text>
						<image class="image-select-little" src="/static/images/user/enter.png" />
					</view>
				</view>
				<text class="text-little-mz" v-show="areaTab==1">选择城市</text>
				<view class="view-select-box" v-show="areaTab==1">
					<view class="view-select-little-box" v-for="(item,index) in shiList" :key="index" @click="clickXzdq(index,item.name,item.val)">
						<text class="text-select-little" :class="shiCode==item.val?'text-select-little-selected':''">{{item.name}}</text>
						<image class="image-select-little" src="/static/images/user/enter.png" />
					</view>
				</view>
				<text class="text-little-mz" v-show="areaTab==2">选择地区</text>
				<view class="view-select-box" v-show="areaTab==2">
					<view class="view-select-little-box" v-for="(item,index) in quList" :key="index" @click="clickXzdq(index,item.name,item.val)">
						<text class="text-select-little" :class="quCode==item.val?'text-select-little-selected':''">{{item.name}}</text>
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
		shengCode: {
			type: String,
			default: '',
		},
		shiCode: {
			type: String,
			default: '',
		},
		quCode: {
			type: String,
			default: '',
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
	const shengCode = ref('');
	const shiCode = ref('');
	const quCode = ref('');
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
	const clickXzdq = (index, name, val) => {
		if (areaTab.value == 0) {
			shengName.value = name;
			shengCode.value = val;
			shengIndex.value = index;
			shiList.value = shengList.value[index].items;
			shiName.value = '';
			shiIndex.value = null;
			quName.value = '';
			quIndex.value = null;
			areaTab.value = 1;
		} else if (areaTab.value == 1) {
			shiName.value = name;
			shiCode.value = val;
			shiIndex.value = index;
			quList.value = shiList.value[index].items;
			quName.value = '';
			quIndex.value = null;
			areaTab.value = 2;
		} else if (areaTab.value == 2) {
			quName.value = name;
			quCode.value = val;
			quIndex.value = index;
			areaAll.value = '';
			areaAll.value = shengName.value + ',' + shiName.value + ',' + quName.value;
			
			areaTab.value = 0;
			let obj = {
				shengCode: shengCode.value,
				shengName: shengName.value,
				shiCode: shiCode.value,
				shiName: shiName.value,
				quCode: quCode.value,
				quName: quName.value,
				areaAll: areaAll.value
			}
			emit('optionSelected', obj);
			popupArea.value.close();
		} else {}
	};

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}


	onLoad(() => {
		shengList.value = regions.value;
		if (props.shengCode) {
			shengList.value.forEach(p => {
				if (props.shengCode == p.val) {
					shengCode.value = p.val;
					shiList.value = p.items;
					shengName.value = p.name;
				}
			})
		} else {
			shiList.value = shengList.value[0].items;
		}
		if (props.shiCode) {
			shiList.value.forEach(p => {
				if (props.shiCode == p.val) {
					shiCode.value = p.val;
					quList.value = p.items;
					shiName.value = p.name;
				}
			})
		} else {
			quList.value = shiList.value[0].items;
		}
		if (props.quCode) {
			quList.value.forEach(p => {
				if (props.quCode == p.val) {
					quName.value = p.name;
					quCode.value = p.val;
				}
			})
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