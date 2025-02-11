<template>
	<view style="zIndex:2000;">
		<uni-popup ref="popup" type="top" @change="listenerShaiPop">
			<view class="view-popup">
				<view class="pop-header">
					<image @click="closePopup" class="pop-back-image" src="/static/images/head/back_image.png" />
					<text class="pop-title-xq">全部筛选</text>
				</view>
				<view class="pop-view-body">
					<view class="pop-tab-view">
						<text @click="checkTab(1)" :class="tabLeft">号码</text>
						<text @click="checkTab(2)" :class="tabRight">更多</text>
					</view>
					<view v-if="selectTab==1" class="view-tag-1">
						<text class="text-title">类型</text>
						<view class="view-tag-box">
							<text @click="checkTag(1)" :class="selectCPTag ==1 ?'text-tag-select':'text-tag-unselect'">散钞</text>
							<text @click="checkTag(2)" :class="selectCPTag ==2 ?'text-tag-select':'text-tag-unselect'">标十</text>
							<text @click="checkTag(3)" :class="selectCPTag ==3 ?'text-tag-select':'text-tag-unselect'">标百</text>
						</view>
						<view v-for="(item,index) in hmTagList">
							<text class="text-title">{{item.name}}</text>
							<view class="view-tag-box">
								<text v-for="(tag,indexTag) in item.list" :class="tag.ifSelect?'text-tag-select':'text-tag-unselect'" @click="clickHMXZ(tag.id,index)">{{tag.name}}</text>
							</view>
						</view>
					</view>
					<view v-if="selectTab==1" class="view-tag-lab">
						<label class="label-cz" @click="clickCZ">重置</label>
						<label class="label-wc" @click="clickWC">完成</label>
					</view>
					<view v-if="selectTab==2" class="view-tag-2">
						<text @click="clickMoreQD(tag.id,tag.name)" v-for="(tag,index) in hmTagList[0].list" class="text-tag-unselect">{{tag.name}}</text>
					</view>
				</view>
			</view>
		</uni-popup>

	</view>
</template>

<script setup>
	import { ref, onMounted,reactive } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { getLoongBanknoteTags } from '@/api/product/select.js';
	const tagObj = ref([]);
	const hmTagList = ref([]);
	const popup = ref(null);
	const crownType = ref('1');
	const tagIds = ref([]);
	const tagNames = ref([]);
	const tagMapList = ref([]);
	const tagMap = ref(new Map());
	const more = ref('0');
	const tabLeft = ref(['text-tab-select', 'text-tab-select-left']);
	const tabRight = ref(['text-tab-unselect', 'text-tab-unselect-right']);
	const selectTab = ref(1);
	const selectCPTag = ref(1);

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
		tagMap.value.clear();
		deepCopy(tagObj.value.san);
	};
	const clickWC = () => {
		popup.value.close()
		let objVo = {
			tagIds: tagIds.value,
			tagNames: tagNames.value,
			crownType: crownType.value,
			tagMapList: tagMapList.value,
			tagMap: tagMap.value,
			more: more.value
		}
		emit('updateTag', objVo);
	};
	const clickMoreQD = (tagId, tagName) => {
		tagIds.value.push(tagId);
		tagNames.value.push(tagName);
		tagMapList.value.push({ type: hmTagList.value[0].type, tagId: tagId });
		tagMap.value.set(hmTagList.value[0].type, tagId);
		popup.value.close();
		let objVo = {
			tagIds: tagIds.value,
			tagNames: tagNames.value,
			crownType: crownType.value,
			tagMapList: tagMapList.value,
			tagMap: tagMap.value,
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
				tagMap.value.set(hmTagList.value[0].type, tagId);
				p.ifSelect = true;
			}
		})
	};
	const checkTab = (num) => {
		if (selectTab.value == num) return
		selectTab.value = num;
		if (num == 1) {
			deepCopy(tagObj.value.san);
			tabLeft.value = ['text-tab-select', 'text-tab-select-left'];
			tabRight.value = ['text-tab-unselect', 'text-tab-unselect-right'];
			more.value = '0';
		} else {
			deepCopy(tagObj.value.more);
			tabLeft.value = ['text-tab-unselect', 'text-tab-unselect-left'];
			tabRight.value = ['text-tab-select', 'text-tab-select-right'];
			more.value = '1';
		}
		selectCPTag.value = 1;
		crownType.value = '1';
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
		tagMap.value.clear();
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
		tagMap.value.clear();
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
		getLoongBanknoteTags().then(res => {
			// console.log('res: ' + JSON.stringify(res))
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
		height: 1102rpx;
		background: #F8F8F8;
		border-radius: 0rpx 0rpx 20rpx 20rpx;
		display: flex;
		flex-direction: column;

		.pop-header {
			width: 750rpx;
			height: 50rpx;
			margin-top: 118rpx;
			// border-style: solid;
			display: flex;
			align-items: center;

			.pop-back-image {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.pop-title-xq {
				margin-left: 244rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}

		.pop-view-body {
			width: 694rpx;
			height: 864rpx;
			background: #FFFFFF;
			margin-left: 28rpx;
			margin-top: 46rpx;
			border-radius: 12rpx 12rpx 12rpx 12rpx;

			.pop-tab-view {
				width: 694rpx;
				height: 96rpx;
				background: #F8F8F8;
				display: flex;

				.text-tab-select {
					background-size: cover;
					background-position: center;
					display: flex;
					width: 368rpx;
					height: 94rpx;
					align-items: center;
					justify-content: center;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 32rpx;
					color: #2C2E3A;
					line-height: 32rpx;
				}

				.text-tab-select-right {
					background-image: url('/static/images/warehouse/numberDetail/right-check.png');
					z-index: 1;
					margin-left: -18rpx;
				}

				.text-tab-select-left {
					background-image: url('/static/images/warehouse/numberDetail/left-check.png');
				}

				.text-tab-unselect {
					display: flex;
					margin-top: 14rpx;
					width: 344rpx;
					height: 80rpx;
					align-items: center;
					justify-content: center;
					background: linear-gradient(180deg, #E0E0E0 0%, #F3F3F3 100%);
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}

				.text-tab-unselect-left {
					z-index: 2;
					border-radius: 12rpx 0rpx 12rpx 0rpx;
				}

				.text-tab-unselect-right {
					margin-left: -18rpx;
					border-radius: 0rpx 12rpx 0rpx 12rpx;
				}
			}

			.view-tag-1 {
				width: 694rpx;
				height: 644rpx;
				// border: 1rpx solid red;
				overflow-y: scroll;
			}

			.view-tag-lab {
				margin-top: 20rpx;
				display: flex;
				justify-content: space-around;

				.label-cz {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					width: 308rpx;
					height: 84rpx;
					border-radius: 42rpx;
					border: 2rpx solid #FFC400;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 42rpx;
				}

				.label-wc {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					width: 308rpx;
					height: 84rpx;
					border-radius: 42rpx;
					background: #FFC400;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFFFFF;
					line-height: 42rpx;
				}
			}

			.view-tag-2 {
				// padding-top: 400rpx;
				width: 694rpx;
				height: 770rpx;
				// border: 1rpx solid red;
				display: flex;
				flex-wrap: wrap;
				// justify-content: space-between;
				align-content: flex-start;
				overflow-y: scroll;
			}

			.text-tag-unselect {
				padding: 12rpx 28rpx;
				margin: 10rpx 20rpx 10rpx 20rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
			}

			.text-title {
				display: flex;
				align-items: center;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-left: 20rpx;
				margin-top: 18rpx;
			}

			.view-tag-box {
				display: flex;
				flex-wrap: wrap;
				// justify-content: space-between;
				align-content: space-around;

				.text-tag-select {
					padding: 12rpx 28rpx;
					margin: 10rpx 20rpx 10rpx 20rpx;
					background: #FDF1DE;
					border-radius: 12rpx;

					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 26rpx;
					color: #B6802B;
					line-height: 26rpx;
				}

			}

		}
	}
</style>