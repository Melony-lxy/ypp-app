<template>
	<view style="zIndex:2000;">
		<uni-popup ref="popup" type="bottom" :safe-area="false">
			<view class="view-popup">
				<view class="pop-header">
					<image @click="closePopup" class="pop-back-image" src="/static/images/hotTopic/sha_grey.png" />
					<text class="pop-title-xq">添加标签</text>
				</view>
				<view class="view-tm-hei" style="margin-top: 32rpx;">常用标签
					<text class="text-zd">(最多10个)</text>
				</view>
				<view class="view-cy-list-box">
					<view v-for="(item,index) in cyTagList">
						<view v-if="!(!ifExtend&&index>=5)" class="view-cy-box" :style="{color: item.isSelf ? '#2C2E3A' : '#ABABAB'}">{{item.tagName}}
							<image @click="clickDeleteCy(index)" v-if="item.isSelf" src="/static/images/hotTopic/sha_grey.png" />
						</view>
					</view>
				</view>
				<view class="view-zkgd" @click="clickExtend()">
					{{ifExtend?'收起':'展开更多'}}
					<image :class="['image-zkgd', ifExtend ? 'rotate-180' : '']" src="/static/images/hotTopic/extend_more.png"></image>
				</view>
				<view class="view-tm-hei" style="margin-top: 20rpx;">添加常用标签</view>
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
					<view class="view-tag-label">
						<label class="label-cz" @click="clickCZ">重置</label>
						<label class="label-wc" @click="clickWC">添加为常用标签</label>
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
	import { addUserHotTag, getUserHotTag, delUserHotTag } from '@/api/information/publish.js';
	const tagObj = ref([]);
	const hmTagList = ref([]);
	const popup = ref(null);
	const crownType = ref('1');
	const tagIds = ref([]);
	const tagNames = ref([]);
	const tagMapList = ref([]);
	const more = ref('0');
	const selectTab = ref(1);
	const selectCPTag = ref(null);

	const ifExtend = ref(false);
	const cyTagList = ref([{
			"isSelf": false,
			"tagId": "ST001",
			"tagName": "豹子号"
		},
		{
			"isSelf": false,
			"tagId": "UT001",
			"tagName": "我的幸运数字"
		},
		{
			"isSelf": false,
			"tagId": "ST002",
			"tagName": "顺子号"
		},
		{
			"isSelf": true,
			"tagId": "ST003",
			"tagName": "双胞胎号"
		},
		{
			"isSelf": true,
			"tagId": "UT002",
			"tagName": "生日纪念"
		},
		{
			"isSelf": true,
			"tagId": "ST004",
			"tagName": "钻石号"
		},
		{
			"isSelf": true,
			"tagId": "UT003",
			"tagName": "特殊收藏"
		},
		{
			"isSelf": true,
			"tagId": "ST005",
			"tagName": "对子号"
		},
		{
			"isSelf": true,
			"tagId": "ST006",
			"tagName": "520号"
		},
		{
			"isSelf": true,
			"tagId": "UT004",
			"tagName": "重要日期"
		}
	]);
	const cyTagZsList = ref([]);

	const emit = defineEmits(['updateTag']);

	const closePopup = () => {
		popup.value.close()
	}
	const clickExtend = () => {
		ifExtend.value = !ifExtend.value;
	}
	const clickDeleteCy = (index) => {
		cyTagList.value.splice(index, 1);
	}

	const clickCZ = () => {
		selectCPTag.value = null;
		crownType.value = '';
		tagIds.value = [];
		tagNames.value = [];
		tagMapList.value = [];
		hmTagList.value = [];
		clearSelect();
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
		// 根据 crownType 在 tagNames 开头添加对应文字
		if (crownType.value === '1') {
			objVo.tagNames.unshift('散钞');
		} else if (crownType.value === '2') {
			objVo.tagNames.unshift('标十');
		} else if (crownType.value === '3') {
			objVo.tagNames.unshift('标百');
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
		getLoongBanknoteTags().then(res => {
			tagObj.value = res.data;
		})
	});
	const openFilter = () => {
		clickCZ();
		if (selectTab.value == 2) {
			hmTagList.value = tagObj.value.more;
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
		height: 90vh;
		background: #F8F8F8;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.pop-header {
			width: 100vw;
			height: 50rpx;
			margin-top: 32rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative;

			.pop-back-image {
				width: 34rpx;
				height: 34rpx;
				position: absolute;
				right: 38rpx;
			}

			.pop-title-xq {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}

		.view-tm-hei {
			font-weight: 600;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 30rpx;
			margin-left: 28rpx;

			.text-zd {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}
		}

		.view-cy-list-box {
			margin: 32rpx 28rpx 0;
			// border: 1rpx solid;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			gap: 24rpx;

			.view-cy-box {
				// width: 254rpx;
				height: 50rpx;
				padding: 12rpx 14rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				// border: 1rpx solid;
				display: flex;
				justify-content: center;
				align-items: center;

				font-weight: 400;
				font-size: 26rpx;
				line-height: 26rpx;

				image {
					width: 20rpx;
					height: 20rpx;
					margin-left: 26rpx;
				}
			}
		}

		.view-zkgd {
			font-weight: 400;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 34rpx;
			margin-top: 12rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			.image-zkgd {
				width: 24rpx;
				height: 16rpx;
				transition: transform 0.3s ease;

				&.rotate-180 {
					transform: rotate(180deg);
				}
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
			margin: 24rpx 28rpx 0;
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
			// height: 784rpx;
			flex: 1;
			background: #FFFFFF;
			margin: -1rpx 28rpx 0;
			border-radius: 0 0 12rpx 12rpx;
			display: flex;
			flex-direction: column;
			overflow-y: auto;
			margin-bottom: 60rpx;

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
				flex-wrap: wrap;
				row-gap: 24rpx;
				column-gap: 44rpx;
			}

			.view-tag-label {
				margin-top: 20rpx;
				margin-bottom: 20rpx;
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