<!-- 纪念币 -->
<template>
	<!-- <uni-popup ref="popup" class="souvenir-coin-popup" type="right"> -->
	<view class="souvenir-coin-popup">
		<custom-nav-bar :isShowBack="false">
			<template #left>
				<view class="back-navi" @click="reBack">
					<image class="back-button" src="/static/images/head/back_image.png"></image>
				</view>
			</template>
			<text>纪念币选择</text>
			<template #right>
				<view @click="submitCoin" class="btn-ok">确定</view>
			</template>
		</custom-nav-bar>

		<view class="pop-body">
			<uni-section>
				<uni-collapse ref="collapse" accordion v-model="accordionVal" @change="accordionChange" title-border="none" :border="false">
					<uni-collapse-item titleBorder="none">
						<template v-slot:title>
							<view class="header-title" style="margin-top: 10rpx; margin-bottom: 10rpx;">
								<view class="title">年份</view>
								<view class="sub-desc">
									<text v-if="yearValue" class="select-v">{{ yearValue }}</text>
									<text v-else>请选择年份</text>
								</view>
							</view>
						</template>
						<view class="content">
							<view class="years-list">
								<view v-for="_year in _YEAR_LIST" :class="(yearValue === _year) && 'active'" @click="yearChange(_year)" class="year-cell" :key="`y-${_year}`">{{ _year }}</view>
							</view>
						</view>
					</uni-collapse-item>
					<uni-collapse-item titleBorder="none" :disabled="!yearValue">
						<template v-slot:title>
							<view class="header-title" style="margin-bottom: 10rpx;">
								<view class="title">品种</view>
								<view class="sub-desc">
									<text v-if="varietyName" class="select-v">{{ varietyName }}</text>
									<text v-else>{{ accordionVal === '1' ? '请选择品种' : '' }}</text>
								</view>
							</view>
						</template>
						<view class="content">
							<view class="variety-list">
								<view class="variety-cell" :class="(varietyValue === item.id) && 'active'" v-for="(item, i) in _VARIETY_LIST_" @click="varietyChange(item)" :key="`var-${i}`">{{ item.name }}</view>
							</view>
						</view>
					</uni-collapse-item>
					<uni-collapse-item titleBorder="none" :disabled="!varietyValue">
						<template v-slot:title>
							<view class="header-title">
								<view class="title">规格</view>
								<view class="sub-desc">
									<text v-if="selectedList.length" class="select-v">已选 {{ selectedList.length  }} {{ selectedList[0].coinSet ? '套币' : '单币' }}</text>
									<text v-else>{{ accordionVal === '2' ? '请选规格' : '' }}</text>
								</view>
							</view>
						</template>
						<view class="content">
							<view class="specification-box">
								<view class="left-menu">
									<view v-for="(spe, i) in specificationList" :key="`spe0-${i}`" class="menu" :class="(currentMenuIndex === i) && `active${i}`" @click="setSpecification(spe, i)">
										{{ spe.name }}
									</view>
								</view>
								<view class="spe-con" ref="scrollBody">
									<scroll-view style="height: 100%" scroll-y="true" @scroll="handleScroll" :scroll-into-view="toView" scroll-with-animation>
										<view class="specification-row" v-for="(spe, i) in specificationList" ref="boxItem" :id="`specification${i}`" :key="`spe1-${i}`">
											<view class="h-title">{{ spe.name }}<text v-if="spe.id == 1">（可多选）</text></view>
											<view class="coin-item" v-for="(_item, _i) in spe.chilren" :key="`spe2-${_i}`" @click="setCurrent(_item, i)" :class="_item.selected && 'active'">
												<view class="img-box">
													<image :src="_item.imageUrl" mode="aspectFit" @click="previewImage(_item.imageUrl, spe.id == 1 ? [_item.imageUrl] : _item.specificationsImageUrls)"></image>
												</view>
												<view class="coin-name">{{ _item.specificationsName }}</view>
											</view>
											<view v-if="!spe.chilren || spe.chilren.length === 0" class="no-coin">
												<image class="img-pic" src="/static/images/information/noCoin.png"></image>
												<view class="desc">{{ spe.id == 1 ? '没有找到想卖的单币' : '没有找到想卖的套币？可通过多选单币卖出商品哟～'}}</view>
											</view>
										</view>
									</scroll-view>
								</view>
							</view>
						</view>
					</uni-collapse-item>
				</uni-collapse>
			</uni-section>
		</view>
	</view>
	<!-- </uni-popup> -->
</template>


<script setup>
	import { computed, ref, reactive, getCurrentInstance, nextTick } from "vue"
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import { goldcoinYears, goldCoinCategory, commonGoldCoinCategory } from '@/api/publish/publish.js'
	const emits = defineEmits(['callBack', '_changeNavi'])
	const { proxy } = getCurrentInstance()
	const coinType = ref('gold_coin');
	const popup = ref(null)
	const data = ref(null)
	const boxItem = ref(null)
	const _YEAR_LIST = ref([])
	const selectSpeValue = ref([])
	const originl_specsFlatList1 = ref('')
	const originl_specsFlatList2 = ref('')

	const toView = ref('')
	const _VARIETY_LIST_ = ref([])

	const specificationList = ref([{
			id: 1,
			name: '单币',
			coinSet: false,
			chilren: []
		},
		{
			id: 2,
			name: '套币',
			coinSet: true, // 套币
			chilren: []
		}
	])
	const collapse = ref(null)
	const yearValue = ref('') //已选年
	const varietyValue = ref('') //已选品种value
	const varietyName = ref('') // 已选品种name
	const selectedList = ref([]) //已选规格list
	const accordionVal = ref('0') //当前展开index
	const currentObj = ref(null)
	const currentMenuIndex = ref(0)

	function $(selecter, proxy) {
		return new Promise((resolve) => {
			uni
				.createSelectorQuery()
				.in(proxy)
				.selectAll(selecter)
				.boundingClientRect()
				.exec((res) => {
					resolve(res[0])
				})
		})
	}

	//预览
	const previewImage = (current, urls = null) => {
		// console.log(urls)
		uni.previewImage({
			current,
			urls: urls ? urls : [current]
		})
	}

	const reBack = () => {
		uni.navigateBack({ delta: 0 })
	}

	const submitCoin = () => {
		if (!yearValue.value) {
			uni.showToast({ icon: 'none', title: '请选择年份' })
			return
		}
		if (!varietyValue.value) {
			uni.showToast({ icon: 'none', title: '请选择品种' })
			return
		}
		if (!selectedList.value || selectedList.value.length == 0) {
			uni.showToast({ icon: 'none', title: '请选择规格' })
			return
		}
		const _specItemList = selectedList.value.map(item => {
			const { coinSet, imageUrl, selected, specificationsName } = item
			return {
				categoryId: varietyValue.value,
				coinSet,
				imageUrl,
				selected,
				specificationsName
			}
		})
		const params = {
			year: yearValue.value,
			categoryId: varietyValue.value,
			category: varietyName.value,
			specItemList: [..._specItemList],
			name: `${yearValue.value}年${varietyName.value}`,
			// id: 'dc2456b4c0c246eeadfa8161e394f96a',
			// type: 'gold_coin'
		}

		// console.log(params)
		// return
		uni.$emit('getCoinInfo', params)
		uni.navigateBack({ delta: 0 })
		emits('callBack', params)

		// popup.value.close()
	}
	const getYear = () => {
		const myDate = new Date()
		const fullYear = myDate.getFullYear()
		let arr = []
		for (let i = 1979; i <= fullYear; i++) {
			arr.push(i)
		}
		return arr.reverse()
	}

	const imageTotal = computed(() => {
		return uploadImg.value?._tempFiles.length || 0
	})

	const setSpecification = (obj, i) => {
		toView.value = `specification${i}`

		setTimeout(() => {
			currentMenuIndex.value = i
		}, 500)
		// currentObj.value = obj
	}

	function debounce(func, wait) {
		let timeout
		return function() {
			const context = this
			const args = arguments
			clearTimeout(timeout)
			timeout = setTimeout(function() {
				func.apply(context, args)
			}, wait)
		}
	}

	const handleScroll = debounce((e) => {
		const _scrollTop = e.detail.scrollTop
		let h = 0
		$('.specification-row', proxy).then((columItems) => {
			if (_scrollTop === 0) {
				currentMenuIndex.value = 0
				return
			}
			columItems.forEach((item, index) => {
				h += item.height
				item.offTop = h
				// console.log(item)
				// console.log(_scrollTop, item.offTop, index)
				if (_scrollTop > item.offTop - item.height) {
					currentMenuIndex.value = index
				}
			})
		})
	}, 50)

	const accordionChange = (v) => {}
	const openPop = (v) => {
		popup.value.open()
		data.value = v
	}
	const yearChange = (_v) => {
		goldCoinCategoryHandle(_v * 1)
		yearValue.value = _v
		varietyValue.value = ''
		varietyName.value = ''
		selectedList.value = []
	}

	// toggle
	const setCurrent = (item, i) => {
		const { coinSet } = item
		if (selectedList.value.length) {
			if ((selectedList.value[0].coinSet !== coinSet || coinSet)) {
				specificationList.value[0].chilren.forEach((_row) => {
					if (_row.specificationsName !== item.specificationsName) _row.selected = false
				})
				specificationList.value[1].chilren.forEach((_row) => {
					if (_row.specificationsName !== item.specificationsName) _row.selected = false
				})
				selectedList.value = []
			}
		}
		nextTick(() => {
			item.selected = !item.selected
			if (item.coinSet) { //套币
				selectedList.value = item.selected ? [item] : []
				//item.selected = item.selected ? false : true
			} else { //单币
				if (item.selected) {
					selectedList.value.push(item)
					//item.selected = true
				} else {
					const index = selectedList.value.findIndex(row => row.specificationsName === item.specificationsName)
					selectedList.value.splice(index, 1)
					//item.selected = false
				}
			}
			// console.log(selectedList.value)
		})
	}

	const specificationsNameList = computed(() => selectedList.value.map(item => item.specificationsName))

	const varietyChange = (item) => {
		const { id, name, specsFlatList1, specsFlatList2 } = item
		varietyValue.value = id
		varietyName.value = name
		originl_specsFlatList1.value = JSON.stringify(specsFlatList1)
		originl_specsFlatList2.value = JSON.stringify(specsFlatList2)
		specificationList.value[0].chilren = specsFlatList1
		specificationList.value[1].chilren = specsFlatList2
		selectedList.value = []
		nextTick(() => {
			accordionVal.value = '2'
			collapse.value.childrens[0].isOpen = false
			collapse.value.childrens[1].isOpen = false
		})
	}
	const closePop = () => {
		popup.value.close()
		emits('updateTopNavi', true)
	}

	const goldcoinYearsHandle = async () => {
		uni.showLoading({ title: '' })
		const res = await goldcoinYears()
		uni.hideLoading()
		if (res.data.length) _YEAR_LIST.value = res.data
	}

	const goldCoinCategoryHandle = async (year) => {
		uni.showLoading({ title: '' })
		let res = null;
		if (coinType.value == 'gold_coin') {
			res = await goldCoinCategory({ year })
		} else if (coinType.value == 'common_coin') {
			res = await commonGoldCoinCategory({ year })
		}
		uni.hideLoading()
		_VARIETY_LIST_.value = res.data
		nextTick(() => {
			accordionVal.value = '1'
			collapse.value.childrens[0].isOpen = false
		})
	}

	onLoad((options) => {
		coinType.value = options.coinType || ''
		goldcoinYearsHandle()
		currentObj.value = specificationList.value[0]
		_YEAR_LIST.value = getYear()
	})
	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.souvenir-coin-popup {
		::v-deep .btn-ok {
			width: 112rpx;
			height: 52rpx;
			line-height: 52rpx;
			text-align: center;
			background: #FFC400;
			border-radius: 28rpx;
			font-weight: 600;
			font-size: 28rpx;
			color: #fff;
		}

		.no-coin {
			border-radius: 12rpx;
			border: 2rpx dashed #D8D8D8;
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 20rpx 10rpx;

			.img-pic {
				width: 116rpx;
				height: 116rpx;
				display: block;
				margin-right: 20rpx;
			}

			.desc {
				flex: 1;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
			}
		}

		.specification-box {
			border-top: 2rpx solid #F8F8F8;
			height: calc(100vh - 442rpx);
			overflow: hidden;
			background: #2C2E3A;
			display: flex;

			.left-menu {
				background: #F8F8F8;
				width: 148rpx;
				height: 100%;

				.menu {
					padding: 42rpx 0 42rpx 32rpx;
					width: 100%;
					display: block;
					font-weight: 600;
					font-size: 28rpx;
					color: #ABABAB;
					position: relative;

					&.active0,
					&.active1 {
						color: #FFC400;
						background: #fff;
						border-radius: 0;
						background: #fff url('/static/images/information/selectedBg.png') no-repeat right center;
						background-size: 100% 100%;

						&:before {
							content: '';
							width: 10rpx;
							height: 50rpx;
							position: absolute;
							left: 0;
							top: 33rpx;
							display: inline-block;
							background: linear-gradient(to bottom, #FFC400, #fff);
							border-radius: 8rpx;
						}
					}

					&.active0 {
						background: url('/static/images/information/select1.png') no-repeat right center;
						background-size: 100% 100%;
					}
				}
			}

			.spe-con {
				flex: 1;
				background: #fff;
				padding: 0 24px 40rpx;
				height: 100%;
				overflow-y: auto;

				.specification-row {
					margin-bottom: 14rpx;
				}

				.h-title {
					font-weight: 400;
					font-size: 26rpx;
					color: #ABABAB;
					padding-top: 20rpx;
					margin: 0 28rpx 16rpx 0;
				}

				.coin-item {
					display: flex;
					align-items: center;
					justify-content: space-between;
					padding: 16rpx 10rpx;
					border-radius: 12rpx;
					background: #F8F8F8;
					margin-bottom: 20rpx;

					&.active {
						background: #FFF0DC;

						.coin-name {
							color: #BF7D00;
						}
					}


					.img-box {
						width: 124rpx;
						height: 124rpx;
						border-radius: 12rpx;
						margin-right: 16rpx;

						image {
							margin: 0 auto;
							max-height: 100%;
							max-width: 100%;
						}
					}

					.coin-name {
						flex: 1;
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 38rpx;
					}
				}
			}
		}

		::v-deep {
			.uni-section-header {
				display: none;
			}

			.uni-collapse-item__wrap-content.uni-collapse-item--border {
				border: none;
			}

			.uni-collapse-item__title-arrow {
				margin-top: 0;
			}

			.uni-collapse-item__title-arrow-active {
				margin-top: -5rpx;
			}
		}

		.header-title {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 16rpx 0;
			margin: 0 28rpx;

			.title {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
			}

			.sub-desc {
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;

				.select-v {
					font-size: 26rpx;
					color: #2C2E3A;
					max-width: 460rpx;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
					-webkit-box-orient: vertical;
				}

				.arr-img {
					display: inline-block;
					width: 30rpx;
					height: 16rpx;
					padding-left: 6rpx;
				}
			}
		}

		.years-list {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			background: #fff;
			margin: 0 0 0 28rpx;

			.year-cell {
				width: 148rpx;
				margin: 0 0 30rpx 0;
				height: 60rpx;
				line-height: 60rpx;
				text-align: center;
				background: #F8F8F8;
				border-radius: 12rpx;
				display: inline-block;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;

				&.active {
					background: #FFF0DC;
					color: #BF7D00;
				}
			}
		}

		.variety-list {
			margin: 0 28rpx;

			.variety-cell {
				padding: 32rpx 20rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				margin-bottom: 24rpx;

				&.active {
					background: #FFF0DC;
					color: #BF7D00;
				}
			}
		}

		.back-button {
			width: 48rpx;
			height: 48rpx;
		}

		.pop-header {
			height: 88rpx;
			line-height: 88rpx;
			position: relative;
			text-align: center;
			font-weight: 600;
			font-size: 32rpx;
			padding: 0 26rpx;
			color: #656565;
			display: flex;
			align-items: center;
			justify-content: space-between;

			.title {
				flex: 1;
				text-align: center;
			}

			.close-btn {
				line-height: 50rpx;
			}
		}

		.pop-body {
			overflow-y: auto;
			overflow-x: hidden;
			height: calc(100vh - 206rpx);
			width: 100vw;
			box-sizing: border-box;
			overflow-y: auto;
			background: #fff;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
		}
	}
</style>