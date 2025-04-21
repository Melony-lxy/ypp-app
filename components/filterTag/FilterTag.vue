<template>
	<view style="zIndex:2000;">
		<uni-popup ref="popup" type="top" @change="listenerShaiPop">
			<view class="view-popup">
				<view class="pop-header">
					<image @click="closePopup" class="pop-back-image" src="/static/images/head/back_image.png" />
					<text class="pop-title-xq">全部筛选</text>
				</view>
				<view class="pop-tab-view">
					<text @click="checkTab(1)" class="text-tab-postion" :class="selectTab==1?'text-tab-select-left':'text-tab-unselect-left'">号码</text>
					<text @click="checkTab(2)" class="text-tab-postion" :class="selectTab==2?'text-tab-select-right':'text-tab-unselect-right'">更多</text>
				</view>
				<view class="pop-view-body">
					<view v-if="selectTab==1" class="view-tag-box-haoma">
						<text class="text-title">类型</text>
						<view class="view-tag-box">
							<text @click="checkTag(1)" :class="selectCPTag ==1 ?'text-tag-select':'text-tag-unselect'">散钞</text>
							<text @click="checkTag(2)" :class="selectCPTag ==2 ?'text-tag-select':'text-tag-unselect'">标十</text>
							<text @click="checkTag(3)" :class="selectCPTag ==3 ?'text-tag-select':'text-tag-unselect'">标百</text>
						</view>
						<view v-for="(item,index) in hmTagList">
							<view class="text-title">{{item.name}}</view>
							<view class="view-tag-box">
								<text v-for="(tag,indexTag) in item.list" :class="tag.ifSelect?'text-tag-select':'text-tag-unselect'" @click="clickHMXZ(tag.id,index)">{{tag.name}}</text>
							</view>
						</view>
					</view>
					<view v-if="selectTab==2" class="view-tag-box-more">
						<text @click="clickMoreQD(tag.id,tag.name)" v-for="(tag,index) in hmTagList[0].list" class="text-tag-unselect">{{tag.name}}</text>
					</view>
					<view v-if="selectTab==1" class="view-tag-label">
						<label class="label-cz" @click="clickCZ">重置</label>
						<label class="label-wc" @click="clickWC">完成</label>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, onMounted, reactive } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { getLoongBanknoteTags } from '@/api/product/select.js';
	const tagObj = ref([]);
	const hmTagList = ref([]);
	const popup = ref(null);
	const crownType = ref('1');
	const tagIds = ref([]);
	const tagNames = ref([]);
	const tagMapList = ref([]);
	const more = ref('0');
	const selectTab = ref(1);
	const selectCPTag = ref(1);

	const props = defineProps({
		productCategoryId: {
			type: String,
			default: '',
		}
	});

	const emit = defineEmits(['close', 'updateTag']);

	const closePopup = () => {
		popup.value.close()
	}

	const listenerShaiPop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}
	const clickCZ = () => {
		selectCPTag.value = 1;
		crownType.value = '1';
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
		deepCopy(tagObj.value.san);
	};
	const clickWC = () => {
		popup.value.close()
		let objVo = {
			tagIds: tagIds.value,
			tagNames: tagNames.value,
			crownType: crownType.value,
			tagMapList: tagMapList.value,
			more: more.value
		}
		emit('updateTag', objVo);
	};
	const clickMoreQD = (tagId, tagName) => {
		tagIds.value.push(tagId);
		tagNames.value.push(tagName);
		tagMapList.value.push({ type: hmTagList.value[0].type, tagId: tagId });
		popup.value.close();
		let objVo = {
			tagIds: tagIds.value,
			tagNames: tagNames.value,
			crownType: crownType.value,
			tagMapList: tagMapList.value,
			more: more.value
		}
		emit('updateTag', objVo);
	};
	const clickHMXZ = (tagId, index) => {
		let hmTag = hmTagList.value[index];
		let tagList = hmTag.list;
		tagList.forEach(p => {
			if (tagId != p.id && p.ifSelect) {
				tagIds.value = tagIds.value.filter(item => item != p.id);
				tagNames.value = tagNames.value.filter(item => item != p.name);
				tagMapList.value = tagMapList.value.filter(item => item.tagId != p.id);
				p.ifSelect = false;
			}
			if (tagId == p.id && !p.ifSelect) {
				tagIds.value.push(tagId);
				tagNames.value.push(p.name);
				tagMapList.value.push({ type: hmTag.type, tagId: tagId });
				p.ifSelect = true;
			}
		})
	};
	const checkTab = (num) => {
		if (selectTab.value == num) return
		selectTab.value = num;
		if (num == 1) {
			deepCopy(tagObj.value.san);
			more.value = '0';
		} else {
			deepCopy(tagObj.value.more);
			more.value = '1';
		}
		selectCPTag.value = 1;
		crownType.value = '1';
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
	};
	const checkTag = (num) => {
		if (selectCPTag.value == num) return
		selectCPTag.value = num;
		if (num == 1) {
			deepCopy(tagObj.value.san);
			crownType.value = '1';
		} else if (num == 2) {
			deepCopy(tagObj.value.shi);
			crownType.value = '2';
		} else if (num == 3) {
			deepCopy(tagObj.value.bai);
			crownType.value = '3';
		} else {

		}
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
	};

	const deepCopy = (listParam) => {
		listParam.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		hmTagList.value = listParam;
	}

	onLoad(() => {
		getLoongBanknoteTags(props.productCategoryId).then(res => {
			tagObj.value = res.data;
			deepCopy(tagObj.value.san);
		})
	});
	onMounted(() => {
		popup.value.open();
	})
</script>

<style scoped lang="scss">
	.view-popup {
		width: 750rpx;
		height: 1104rpx;
		background: #F8F8F8;
		border-radius: 0rpx 0rpx 20rpx 20rpx;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.pop-header {
			width: 750rpx;
			height: 50rpx;
			margin-top: 118rpx;
			display: flex;
			align-items: center;

			.pop-back-image {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.pop-title-xq {
				margin-left: 244rpx;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}

		.text-tag-unselect {
			padding: 12rpx 28rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			line-height: 26rpx;
		}

		.text-tag-select {
			padding: 12rpx 28rpx;
			background: #FDF1DE;
			border-radius: 12rpx;
			font-weight: 600;
			font-size: 26rpx;
			color: #B6802B;
			line-height: 26rpx;
		}

		.pop-tab-view {
			width: 694rpx;
			height: 84rpx;
			margin-left: 28rpx;
			margin-top: 45rpx;
			background: #F8F8F8;
			display: flex;
			flex-direction: row;
			align-items: flex-end;

			.text-tab-postion {
				display: flex;
				justify-content: center;
				align-items: center;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.text-tab-unselect-left {
				width: 344rpx;
				height: 70rpx;
				background: linear-gradient(180deg, #E0E0E0 0%, #F3F3F3 100%);
				border-radius: 12rpx 0rpx 0rpx 0rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}

			.text-tab-select-left {
				width: 368rpx;
				height: 84rpx;
				background-image: url('/static/images/warehouse/numberDetail/left-check.png');
				background-size: contain;
				background-repeat: no-repeat;
				z-index: 99;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.text-tab-select-right {
				width: 368rpx;
				height: 84rpx;
				background-image: url('/static/images/warehouse/numberDetail/right-check.png');
				background-size: contain;
				background-repeat: no-repeat;
				margin-left: -18rpx;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
			}

			.text-tab-unselect-right {
				width: 344rpx;
				height: 70rpx;
				background: linear-gradient(180deg, #E0E0E0 0%, #F3F3F3 100%);
				border-radius: 0rpx 12rpx 0rpx 0rpx;
				margin-left: -18rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
			}
		}



		.pop-view-body {
			width: 694rpx;
			height: 784rpx;
			background: #FFFFFF;
			margin-left: 28rpx;
			margin-top: -1rpx;
			border-radius: 0 0 12rpx 12rpx;
			display: flex;
			flex-direction: column;

			.view-tag-box-haoma {
				flex: 1;
				overflow-y: auto;
				display: flex;
				flex-direction: column;
				padding: 8rpx 20rpx;

				.text-title {
					font-weight: 600;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
					margin-top: 28rpx;
					margin-bottom: 12rpx;
				}

				.view-tag-box {
					display: flex;
					flex-direction: row;
					// justify-content: space-between;
					flex-wrap: wrap;
					row-gap: 24rpx;
					column-gap: 44rpx;
				}
			}

			.view-tag-box-more {
				flex: 1;
				overflow-y: auto;
				padding: 34rpx 20rpx;
				display: flex;
				flex-direction: row;
				// justify-content: space-between;
				flex-wrap: wrap;
				row-gap: 24rpx;
				column-gap: 44rpx;
			}

			.view-tag-label {
				margin-top: 20rpx;
				margin-bottom: 20rpx;
				// border: 1rpx solid;
				display: flex;
				justify-content: space-around;

				.label-cz {
					display: flex;
					align-items: center;
					justify-content: center;
					width: 308rpx;
					height: 84rpx;
					border-radius: 42rpx;
					border: 2rpx solid #FFC400;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 42rpx;
				}

				.label-wc {
					display: flex;
					align-items: center;
					justify-content: center;
					width: 308rpx;
					height: 84rpx;
					border-radius: 42rpx;
					background: #FFC400;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFFFFF;
					line-height: 42rpx;
				}
			}

		}
	}
</style>