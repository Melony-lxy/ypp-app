<!-- 选择标签 -->
<template>
	<uni-popup ref="popup" class="custom-popup" type="top" :animation="false">
		<view class="pop-body">
			<view class="pop-header">
				<image @click="closePop" class="pop-back-image" src="/static/images/head/back_image.png" />
				<text class="pop-title-xq">全部筛选</text>
			</view>
			<view class="pop-content">
				<view class="pop-tab-view">
					<view :class="['tab-item', tabValue == 0 ? 'selected-left-right' : 'unselected-left']" @click="tabChange(0)">
						<text>号码</text>
					</view>
					<view :class="['tab-item', tabValue == 1 ? 'selected-left-right' : 'unselected-right']" @click="tabChange(1)">
						<text>更多</text>
					</view>
				</view>
				<view class="content-body">
					<!-- 号码 -->
					<template v-if="tabValue==0">
						<view class="h3-title">类型</view>
						<view class="mark-list">
							<view v-for="(item, _i) in typeList" class="mark-cell" :class="(currentTagType == item.value) && 'active'" @tap="tabIndex = _i, isSetNew = true, currentTagType = item.value, consecutiveNumType=item.consecutiveNumType">{{ item.name }}</view>
						</view>
						<view v-if="noteTagsMap" v-for="(item, i) in noteTagsMap[currentTagType]" :key="`${item.type}-${i}`">
							<view class="h3-title">{{ item.name }}</view>
							<view class="mark-list">
								<view v-for="tag in item.list" :key="item.id" :class="selectTagsId.includes(tag.id) && 'active'" class="mark-cell" @click="setTags(tag, i)">{{ tag.name }}</view>
							</view>
						</view>
					</template>
					<!-- 更多 -->
					<template v-if="tabValue==1">
						<view v-if="noteTagsMap" v-for="(item, i) in noteTagsMap['more']" :key="`${item.type}-${i}`">
							<view class="h3-title">{{ item.name }}</view>
							<view class="mark-list">
								<view v-for="tag in item.list" :key="item.id" :class="selectTagsId.includes(tag.id) && 'active'" class="mark-cell" @click="setTags(tag, i)">{{ tag.name }}</view>
							</view>
						</view>
					</template>
				</view>
			</view>

			<view class="action-row">
				<button class="btn" @click="init">重置</button>
				<button class="btn btn-confirm" @click="submitHandle($parent)">去确认价格</button>
			</view>

		</view>
	</uni-popup>
</template>


<script setup>
	import { computed, ref, reactive } from "vue"
	import { getLoongBanknoteTags } from '@/api/product/select.js'
	import { deepCopy } from '@/utils/common.js'
	const emits = defineEmits(['callBack'])
	const popup = ref(null)
	const data = ref(null)
	const tabValue = ref(0)
	const tabMenu = ref(['号码', '更多'])
	const noteTagsMap = ref(null)
	const isSetNew = ref(false)
	const typeList = ref([
		{ name: '散钞', value: 'san', consecutiveNumType: 1 },
		{ name: '标十', value: 'shi', consecutiveNumType: 2 },
		{ name: '标百', value: 'bai', consecutiveNumType: 3 }
	])
	const tabIndex = ref(0)
	const currentTagType = ref('san')
	const consecutiveNumType = ref(1)

	const props = defineProps({
		componentType: {
			type: Number,
			default: 0 // 0: 出售 1:求购
		}
	})

	const moreList = ref([])
	const selectTagsList = ref([])
	const selectTagsId = ref([])

	const tabChange = (index) => {
		tabValue.value = index
		if (index === 1) {
			consecutiveNumType.value = -1
		} else {
			consecutiveNumType.value = typeList.value[tabIndex.value].consecutiveNumType
		}
	}

	const setTags = (tag, i) => {
		console.log("tag: " + JSON.stringify(tag));
		const { id, name, category } = tag
		if (tabValue.value == 1) { //更多只有一个
			selectTagsList.value = [{ id, name }]
			selectTagsId.value = [id]
		} else {
			if (isSetNew.value) selectTagsList.value = []
			selectTagsList.value[i] = { id, name, category }
			selectTagsId.value[i] = id
			isSetNew.value = false
		}

	}

	const init = () => {
		selectTagsList.value = []
		selectTagsId.value = []
	}
	const openPop = (v, productCategoryId) => {
		tabValue.value = 0
		selectTagsList.value = v
		selectTagsId.value = v.map(item => item.id)
		popup.value.open()
		if (data.value) return
		getLoongBanknoteTagsHandle(productCategoryId)
		data.value = v
	}


	const closePop = () => {
		init()
		popup.value.close()
	}

	const getLoongBanknoteTagsHandle = async (productCategoryId) => {
		const res = await getLoongBanknoteTags(productCategoryId)
		noteTagsMap.value = res.data
	}

	const submitHandle = (parent) => {
		let params = []
		if (tabValue.value == 0) {
			params = selectTagsList.value.filter(item => !!item)
			const isHaveContain = selectTagsList.value.some(item => item.category === 'contain')
			if (!isHaveContain) {
				uni.showToast({
					title: '请选择规格',
					duration: 2000,
					icon: "none"
				})
				return
			}
		} else {
			params = [selectTagsList.value[0]]
		}
		emits('callBack', params, currentTagType.value, consecutiveNumType.value)
		closePop()
	}
	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.custom-popup {

		.pop-body {
			overflow-y: auto;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			background: #F8F8F8;
			border-radius: 0rpx 0rpx 20rpx 20rpx;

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

			.pop-content {
				background: #FFFFFF;
				margin: 45rpx 28rpx 0;
			}

			.pop-tab-view {
				display: flex;
				height: 84rpx;
				// margin: 45rpx 28rpx 0;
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


			.content-body {
				padding: 20rpx;
				height: 50vh;
				overflow-y: auto;
			}

			.h3-title {
				font-weight: 600;
				font-size: 24rpx;
				color: #ABABAB;
				margin-bottom: 12rpx;
			}

			.mark-list {
				.mark-cell {
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					display: inline-block;
					padding: 0 24rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					height: 50rpx;
					line-height: 50rpx;
					margin: 0 24rpx 18rpx 0;

					&.active {
						color: #BF7D00;
						background: #FFF0DC;
					}
				}
			}

			.action-row {
				display: flex;
				padding: 24rpx 0;

				.btn {
					flex: 1;
					height: 84rpx;
					line-height: 84rpx;
					padding: 0;
					border-radius: 42rpx;
					border: 2rpx solid #FFC400;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFC400;
					background: #fff;
					margin: 0 16rpx;
					box-sizing: border-box;

					&:after {
						display: none;
					}

					&.btn-confirm {
						background: #FFC400;
						color: #fff;
					}
				}
			}
		}
	}
</style>