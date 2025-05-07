<template>
	<view style="zIndex:2000;">
		<uni-popup ref="popup" type="top" @change="changePop">
			<view class="view-popup">
				<view class="pop-header">
					<image @click="closePopup" class="pop-back-image" src="/static/images/head/back_image.png" />
					<text class="pop-title-xq">全部筛选</text>
				</view>
				<view class="pop-tab-view">
					<view :class="['tab-item', selectTab === 1 ? 'selected-left-right' : 'unselected-left']" @click="checkTab(1)">
						<text>号码</text>
					</view>
					<view :class="['tab-item', selectTab === 2 ? 'selected-left-right' : 'unselected-right']" @click="checkTab(2)">
						<text>更多</text>
					</view>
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
	const tagMapPublishList = ref([]);
	const more = ref('0');
	const selectTab = ref(1);
	const selectCPTag = ref(null);

	const props = defineProps({
		productCategoryId: {
			type: String,
			default: '',
		},
		crownType: {
			type: String,
			default: '',
		},
		more: {
			type: String,
			default: '',
		},
		tagIds: {
			type: Array,
			default: () => [],
			required: true
		},
		tagMapList: {
			type: Array,
			default: () => [],
			required: true
		},
		tagMapPublishList: {
			type: Array,
			default: () => [],
			required: true
		},
		tagNames: {
			type: Array,
			default: () => [],
			required: true
		},
	});

	const emit = defineEmits(['updateTag']);

	const closePopup = () => {
		popup.value.close()
	}
	const changePop = (e) => {
		if (!e.show) {
			clickCZ();
		}

	}

	const clickCZ = () => {
		selectCPTag.value = null;
		selectTab.value = 1;
		crownType.value = '';
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
		tagMapPublishList.value = [];
		hmTagList.value = [];
		clearSelect();
	};
	const clickWC = () => {
		let objVo = {
			tagIds: tagIds.value,
			tagNames: tagNames.value,
			crownType: crownType.value,
			tagMapList: tagMapList.value,
			tagMapPublishList: tagMapPublishList.value,
			more: more.value
		}
		// 根据 crownType 在 tagNames 开头添加对应文字
		if (crownType.value === '1') {
			if (!objVo.tagNames.includes('散钞')) {
				objVo.tagNames.unshift('散钞');
			}
		} else if (crownType.value === '2') {
			if (!objVo.tagNames.includes('标十')) {
				objVo.tagNames.unshift('标十');
			}
		} else if (crownType.value === '3') {
			if (!objVo.tagNames.includes('标百')) {
				objVo.tagNames.unshift('标百');
			}
		}
		emit('updateTag', objVo);
		popup.value.close()
	};
	const clickMoreQD = (tagId, tagName) => {
		tagIds.value.push(tagId);
		tagNames.value.push(tagName);
		tagMapList.value.push({ type: hmTagList.value[0].type, tagId: tagId });
		tagMapPublishList.value.push({ id: tagId, name: tagName });
		let objVo = {
			tagIds: tagIds.value,
			tagNames: tagNames.value,
			crownType: crownType.value,
			tagMapList: tagMapList.value,
			tagMapPublishList: tagMapPublishList.value,
			more: more.value
		}
		emit('updateTag', objVo);
		popup.value.close();
	};
	const clickHMXZ = (tagId, index) => {
		let hmTag = hmTagList.value[index];
		let tagList = hmTag.list;
		tagList.forEach(p => {
			if (tagId != p.id && p.ifSelect) {
				tagIds.value = tagIds.value.filter(item => item != p.id);
				tagNames.value = tagNames.value.filter(item => item != p.name);
				tagMapList.value = tagMapList.value.filter(item => item.tagId != p.id);
				tagMapPublishList.value = tagMapPublishList.value.filter(item => item.id != p.id);
				p.ifSelect = false;
			}
			if (tagId == p.id && !p.ifSelect) {
				tagIds.value.push(tagId);
				tagNames.value.push(p.name);
				tagMapList.value.push({ type: hmTag.type, tagId: tagId });
				tagMapPublishList.value.push({ id: tagId, name: p.name, category: p.category });
				p.ifSelect = true;
			}
		})
	};
	const checkTab = (num) => {
		if (selectTab.value == num) return
		selectTab.value = num;
		hmTagList.value = [];
		clearSelect();
		if (num == 1) {
			selectCPTag.value = null;
			crownType.value = '';
			more.value = '0';
		} else {
			hmTagList.value = tagObj.value.more;
			selectCPTag.value = null;
			crownType.value = '';
			more.value = '1';
		}
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
		tagMapPublishList.value = [];
	};
	const checkTag = (num) => {
		if (selectCPTag.value == num) return
		selectCPTag.value = num;
		hmTagList.value = [];
		clearSelect();
		if (num == 1) {
			hmTagList.value = tagObj.value.san;
			crownType.value = '1';
		} else if (num == 2) {
			hmTagList.value = tagObj.value.shi;
			crownType.value = '2';
		} else if (num == 3) {
			hmTagList.value = tagObj.value.bai;
			crownType.value = '3';
		} else {

		}
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
		tagMapPublishList.value = [];
	};

	const clearSelect = () => {
		tagObj.value.san.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.shi.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.bai.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
		tagObj.value.more.forEach(m => {
			m.list.forEach(n => {
				n.ifSelect = false;
			})
		});
	};

	onLoad(() => {
		getLoongBanknoteTags(props.productCategoryId).then(res => {
			tagObj.value = res.data;
		})
	});
	const openFilter = () => {
		tagIds.value = props.tagIds;
		tagNames.value = props.tagNames;
		tagMapList.value = props.tagMapList;
		tagMapPublishList.value = props.tagMapPublishList;
		crownType.value = props.crownType;
		more.value = props.more;
		hmTagList.value = [];

		if (crownType.value == '1') {
			hmTagList.value = tagObj.value.san;
			selectCPTag.value = 1;
			selectTab.value = 1;
		} else if (crownType.value == '2') {
			hmTagList.value = tagObj.value.shi;
			selectCPTag.value = 2;
			selectTab.value = 1;
		} else if (crownType.value == '3') {
			hmTagList.value = tagObj.value.bai;
			selectCPTag.value = 3;
			selectTab.value = 1;
		} else if (more.value == '1') {
			selectTab.value = 2;
			hmTagList.value = tagObj.value.more;
			selectCPTag.value = null;
			crownType.value = '';
			more.value = '1';
			tagIds.value = [];
			tagNames.value = [];
			tagMapList.value = [];
			tagMapPublishList.value = [];
		} else {}
		if (crownType.value == '1' || crownType.value == '2' || crownType.value == '3') {
			hmTagList.value.forEach(w => {
				w.list.forEach(p => {
					if (tagIds.value.includes(p.id) && !p.ifSelect) {
						// tagIds.value.push(p.id);
						// tagNames.value.push(p.name);
						// tagMapList.value.push({ type: w.type, tagId: p.id });
						p.ifSelect = true;
					}
				})
			})
		}
		popup.value.open();
	}

	defineExpose({
		openFilter
	});
</script>

<style scoped lang="scss">
	.view-popup {
		width: 100vw;
		height: 1104rpx;
		background: #F8F8F8;
		border-radius: 0rpx 0rpx 20rpx 20rpx;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.pop-header {
			width: 100vw;
			height: 50rpx;
			margin-top: 118rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;

			.pop-back-image {
				width: 48rpx;
				height: 48rpx;
				position: absolute;
				left: 16rpx;
			}

			.pop-title-xq {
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
			display: flex;
			height: 84rpx;
			margin: 45rpx 28rpx 0;
			background: #F8F8F8;
			align-items: flex-end;

			.tab-item {
				width: calc(50vw - 28rpx);
				display: flex;
				justify-content: center;
				position: relative;
				background: #FFFFFF;
				overflow-x: hidden;

				text {
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

			.selected-left-right {
				height: 84rpx;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 32rpx;
				border-radius: 12rpx 12rpx 0 0;
			}

			.unselected-left {
				height: 70rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				border-radius: 12rpx 0 0 0;

				text {
					flex: 1;
					background: linear-gradient(180deg, #E0E0E0 0%, #F3F3F3 100%);
					border-bottom-right-radius: 20rpx;
				}
			}

			.unselected-right {
				height: 70rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				border-radius: 0 12rpx 0 0;

				text {
					flex: 1;
					background: linear-gradient(180deg, #E0E0E0 0%, #F3F3F3 100%);
					border-bottom-left-radius: 20rpx;
				}
			}
		}

		.pop-view-body {
			// width: 694rpx;
			height: 784rpx;
			background: #FFFFFF;
			margin: -1rpx 28rpx 0;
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