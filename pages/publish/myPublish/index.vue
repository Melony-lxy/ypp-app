<template>
	<view class="container">
		<!-- custom-nav-bar -->
		<custom-nav-bar>我的发布</custom-nav-bar>
		<view class="view-hsy" @click="goIndexPage">
			<image class="image-sy" src="/static/images/tabbar/home.png"></image>
			<view class="text-hsy">去首页</view>
		</view>
		<view class="scroll-tab-menu">
			<view class="menu-item" v-for="(item, i) in tabMenuList" :class="current === item.id && 'active'" @click="tabClick(item.id)" :key='`menu-${i}`'>
				<text class="name">{{ item.name }}</text>
			</view>
		</view>
		<view class="drop-menu">
			<view class="second-menu">
				<view v-for="(sub, i) in menuMap[current].second" class="menu" @click="subMenuChange(i)" :class="currentPurchaseMenu === i && 'active'">
					<text>{{ sub }} </text>
				</view>
			</view>

			<template v-if="currentPurchaseMenu == 1">
				<view class="sub-menu">
					<view class="sub-pur-menu" v-for="tMenu in menuMap[current].third" @click="tMenuChange(tMenu.id)" :class="thirdPurchaseValue === tMenu.id && 'active'">{{ tMenu.name }}</view>
				</view>
			</template>
		</view>
		<!-- current:{{ current}}
	currentPurchaseMenu {{ currentPurchaseMenu }},
	thirdPurchaseValue{{ thirdPurchaseValue}} -->
		<view class="view-body">
			<z-paging ref="paging" v-model="dataList" :default-page-no="0" :fixed="false" @query="queryList">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view class="section-card" v-for="(item, i) in dataList" :key="`list-${i}`">
					<!-- 下架 -->
					<template v-if="current == 1">
						<template v-if="item.purchaseOrderInfoVO">
							<navigator :url="`/pages/publish/goodsDetail/purchaseIndex?id=${item.id}`">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" v-if="item.purchaseOrderInfoVO.productCategoryType === 'gold_coin'" :src="item.purchaseOrderInfoVO.specItemList[0].imageUrl" mode="aspectFit"></image>
										<image class="img" v-else :src="moneyImgType[item.purchaseOrderInfoVO.productCategoryId]" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title">{{ item.purchaseOrderInfoVO.productName }}<text v-if="currentPurchaseMenu == 1" class="purchase-icon">求</text></view>
										<view class="desc" v-if="item.purchaseOrderInfoVO.descriptionDetails">
											{{ item.purchaseOrderInfoVO.descriptionDetails }}
										</view>
										<view class="price-q">
											<view>单价:¥{{ item.purchaseOrderInfoVO.transactionUnitPrice }}</view>
											<view>数量:{{ item.purchaseOrderInfoVO.identifyQuantity }}{{ item.purchaseOrderInfoVO.unit ?item.purchaseOrderInfoVO.unit : '张' }}</view>
										</view>
										<view class="price-row">
											<view class="price">¥<text class="big-font">{{ item.purchaseOrderInfoVO.totalPrice }}</text>
											</view>
										</view>
									</view>
								</view>
							</navigator>
							<view class="action-row">
								<button class="btn" @tap="deleteItem(item)">删除</button>
								<button class="btn btn-confirm" @tap="editPurPage(item)">重新上架</button>
							</view>
						</template>
						<template v-if="item.getPublishPackageOrderPageRespDTO">
							<navigator :url="`/pages/publish/goodsDetail/index?id=${item.id}`">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" :src="item.getPublishPackageOrderPageRespDTO.firstItemImageUrl || (item.getPublishPackageOrderPageRespDTO.pictureDetails && item.getPublishPackageOrderPageRespDTO.pictureDetails.split(',')[0])" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title">{{ item.getPublishPackageOrderPageRespDTO.productName }}<text class="sales-icon" v-if="currentPurchaseMenu == 1">售</text></view>
										<view class="desc" v-if="item.getPublishPackageOrderPageRespDTO.descriptionDetails">
											{{ item.getPublishPackageOrderPageRespDTO.descriptionDetails }}
										</view>
										<view class="price-q">
											<view>均价:¥{{ (item.getPublishPackageOrderPageRespDTO.totalSellingPrice / item.getPublishPackageOrderPageRespDTO.souvenirCoinNumber).toFixed(2)}}
											</view>
											<view>数量:{{ item.getPublishPackageOrderPageRespDTO.souvenirCoinNumber }}
												{{ item.getPublishPackageOrderPageRespDTO.unit ? item.getPublishPackageOrderPageRespDTO.unit : '张' }}
											</view>
										</view>
										<view class="price-row">
											<view class="price">¥<text class="big-font">{{ item.getPublishPackageOrderPageRespDTO.totalSellingPrice }}</text></view>
										</view>
									</view>
								</view>
							</navigator>
							<view class="action-row">
								<button class="btn" @tap="deleteItem(item)">删除</button>
								<button class="btn btn-confirm" @tap="editPage(item, item.getPublishPackageOrderPageRespDTO.orderType)">重新上架</button>
							</view>
						</template>

						<!-- 大盘撤单 -->
						<template v-if="currentPurchaseMenu==1">
							<navigator :url="getDetailUrl(item)">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" :src="item.firstItemImageUrl" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title">
											{{ item.productName }}
											<text v-if="item.orderType==16" class="purchase-icon">求</text>
											<text v-if="item.orderType==8" class="sales-icon">售</text>
										</view>
										<view class="desc">{{ dealLabelInfos(item.labelInfos) }}</view>
										<view class="price-q">
											<view>单价:¥{{ (item.totalSellingPrice / item.souvenirCoinNumber).toFixed(2) }}</view>
											<view>数量:{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</view>
										</view>
										<view class="price-row" style="display: flex; align-items: center;justify-content: space-between;">
											<view class="price">¥<text class="big-font">{{ item.totalSellingPrice }}</text></view>
											<view style="font-size: 24rpx;">保证金:¥{{ item.tradingMarginAmount }}</view>
										</view>
									</view>
								</view>
							</navigator>
							<view class="action-row">
								<view>
									<button class="btn" @tap="deleteItem(item)">删除</button>
									<button v-if="item.orderType==8" class="btn btn-confirm" @tap="editPage(item, item.orderType)">重新发布</button>
									<button v-if="item.orderType==16" class="btn btn-confirm" @tap="editPanQiuPage(item)">重新发布</button>
								</view>
							</view>
						</template>
					</template>
					<!-- 求购 -->
					<template v-if="current == 2">
						<template v-if="currentPurchaseMenu == 0">
							<navigator :url="`/pages/publish/goodsDetail/purchaseIndex?id=${item.id}`">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" v-if="item.productCategoryType === 'gold_coin'" :src="item.specItemList[0].imageUrl" mode="aspectFit"></image>
										<image class="img" v-else :src="moneyImgType[item.productCategoryId]" mode="aspectFit"></image>

									</view>
									<view class="right-info">
										<view class="title">{{ item.productName }}</view>
										<view class="desc" v-if="item.descriptionDetails">{{ item.descriptionDetails }}</view>
										<view class="price-q">
											<view>单价:¥{{ item.transactionUnitPrice }}</view>
											<view>数量:{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</view>
										</view>
										<view class="price-row">
											<view class="price">¥<text class="big-font">{{ item.totalPrice }}</text></view>
										</view>
									</view>
								</view>
							</navigator>
							<view class="action-row">
								<button class="btn" @click="confirmXJ(item.id)">下架</button>
								<button class="btn btn-confirm" @tap="editPurPage(item)">编辑</button>
							</view>
						</template>
						<template v-else>
							<navigator :url="`/pages/publish/goodsDetail/purchaseIndex?id=${item.id}&orderType=16`">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" :src="item.firstItemImageUrl" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title">{{ item.productName }}</view>
										<view class="desc">{{ dealLabelInfos(item.labelInfos) }}</view>
										<view class="price-q">
											<view>单价:¥{{ (item.totalSellingPrice / item.souvenirCoinNumber).toFixed(2) }}</view>
											<view>数量:{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</view>
										</view>
										<view class="price-row" style="display: flex; align-items: center;justify-content: space-between;">
											<view class="price">¥<text class="big-font">{{ item.totalSellingPrice }}</text></view>
											<view style="font-size: 24rpx;">保证金:¥{{ item.tradingMarginAmount }}</view>
										</view>
									</view>
								</view>
							</navigator>
							<!-- 求购待支付 -->
							<view v-if="thirdPurchaseValue == 4" class="action-row" style="display: flex; align-items: center;justify-content: space-between;">
								<view class="time">支付剩余时间:
									<uni-countdown v-if="diffTime(item.nowTimeStamp, item.payExpireTimeStamp)" :show-day="!!diffTime(item.nowTimeStamp, item.payExpireTimeStamp).d" :hour="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).h" :minute="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).m" :second="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).s" />
									<text v-else>已超时</text>
								</view>
								<view>
									<button class="btn" @click="confirmXJ(item.id)">撤单</button>
									<button class="btn btn-confirm" @click="goPay(item.id)">去支付</button>
								</view>
							</view>
							<!-- 求购已支付 -->
							<view v-else class="action-row">
								<view>
									<button class="btn btn-confirm" @click="confirmXJ(item.id)">撤单</button>
								</view>
							</view>
						</template>
					</template>
					<!-- 出售 -->
					<template v-if="current == 0">
						<template v-if="currentPurchaseMenu ==0">
							<navigator :url="`/pages/publish/goodsDetail/index?id=${item.id}`">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" :src="item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0])" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title">{{ item.productName }}</view>
										<view class="desc" v-if="item.descriptionDetails">{{ item.descriptionDetails }}</view>
										<view class="price-q">
											<view>均价:¥{{ (item.totalSellingPrice / item.souvenirCoinNumber).toFixed(2) }}</view>
											<view>数量:{{ item.souvenirCoinNumber }}{{ item.unit ? item.unit : '张' }}</view>
										</view>
										<view class="price-row">
											<view class="price">¥<text class="big-font">{{ item.totalSellingPrice }}</text></view>
										</view>
									</view>
								</view>
							</navigator>
							<view class="action-row">
								<button class="btn" @click="confirmXJ(item.id)">下架</button>
								<button class="btn btn-confirm" @tap="editPage(item, item.orderType)">编辑</button>
							</view>
						</template>
						<template v-else>
							<navigator :url="`/pages/publish/goodsDetail/index?id=${item.id}`">
								<view class="pro-info">
									<view class="img-box">
										<image class="img" :src="item.firstItemImageUrl" mode="aspectFit"></image>
									</view>
									<view class="right-info">
										<view class="title">{{ item.productName }}</view>
										<view class="desc">{{ dealLabelInfos(item.labelInfos) }}</view>
										<view class="price-q">
											<view>单价:¥{{ (item.totalSellingPrice / item.souvenirCoinNumber).toFixed(2) }}</view>
											<view>数量:{{ item.identifyQuantity }}{{ item.unit ? item.unit : '张' }}</view>
										</view>
										<view class="price-row" style="display: flex; align-items: center;justify-content: space-between;">
											<view class="price">¥<text class="big-font">{{ item.totalSellingPrice }}</text></view>
											<view style="font-size: 24rpx;">保证金:¥{{ item.tradingMarginAmount }}</view>
										</view>
									</view>
								</view>
							</navigator>
							<!-- 出售待支付 -->
							<view v-if="thirdPurchaseValue == 4" class="action-row" style="display: flex; align-items: center;justify-content: space-between;">
								<view class="time">支付剩余时间:
									<uni-countdown v-if="diffTime(item.nowTimeStamp, item.payExpireTimeStamp)" :show-day="!!diffTime(item.nowTimeStamp, item.payExpireTimeStamp).d" :hour="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).h" :minute="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).m" :second="diffTime(item.nowTimeStamp, item.payExpireTimeStamp).s" />
									<text v-else>已超时</text>
								</view>
								<view>
									<button class="btn" @click="confirmXJ(item.id)">撤单</button>
									<button class="btn btn-confirm" @click="goPay(item.id)">去支付</button>
								</view>
							</view>
							<!-- 出售已支付 -->
							<view v-else class="action-row">
								<view>
									<button class="btn btn-confirm" @click="confirmXJ(item.id)">撤单</button>
								</view>
							</view>
						</template>
					</template>
				</view>
			</z-paging>
		</view>
		<!-- 编辑价格 -->
		<uni-popup ref="editPricePop" class="custom-popup" type="bottom" :safeArea="false">
			<view class="pop-header">
				<view></view>
				<view class="title">编辑价格</view>
				<view class="icon-cell">
					<uni-icons @click="editPricePop.close" class="close-btn" custom-prefix="custom-icon" color="#ABABAB" type="closeempty" size="22"></uni-icons>
				</view>
			</view>

			<view class="pop-body">
				<view class="section-card mini">
					<view class="pro-info">
						<view class="img-box">
							<image class="img" src="/static/images/information/hsc.png"></image>
						</view>
						<view class="right-info">
							<view class="title">2024年贺岁纪念钞</view>
							<view class="desc">详细描述信息吧啦吧啦吧啦显示一行详细描述信息吧啦吧啦吧啦显示一行</view>
							<view class="price-row">
								<view class="price">¥<text class="big-font">2888.</text>00</view>
								<text class="unit">/张</text>
							</view>
						</view>
					</view>
					<view class="edit-action">
						<view class="edit-title">修改价格</view>
						<view class="price-out-box">
							<view class="input-wrapper">
								<text class="unit">¥</text>
								<!-- <input v-model="currentPrice" type="number" class="input" @input="handleInput" :style="{ width: inputWidth + 'rpx' }" /> -->
								<image class="editIcon" src="/static/images/information/edit_price.png"></image>
							</view>
						</view>
					</view>
					<button class="subimt-btn">确定修改</button>
				</view>
			</view>
		</uni-popup>
		<!-- 下架 确认-->
		<custom-confirm ref="confirmPopDom" title="下架" @sumitEvent="offShelfHandle">
			<view style="text-align: center;">是否确定下架该产品？</view>
		</custom-confirm>
		<!-- 删除 确认-->
		<custom-confirm ref="deletePopDom" title="删除" @sumitEvent="deleteShelfHandle">
			<view style="text-align: center;">是否确定删除该产品？</view>
		</custom-confirm>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue'
	import { getOffShelfList, myPublishList, purchaseOrderPage, republish, offShelf, publishOrderMe, deleteShelf, getPurchaseOrderList, grailPage, purchaseOrderList, getOffShelfGrailPage, salesGrailPage } from '@/api/publish/publish.js'
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app"
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue'
	import customNomore from '@/components/custom-nomore/custom-nomore.vue'
	import { getUnitByNumType, diffTime } from '@/utils/common.js'
	import store from '@/store';
	const userId = computed(() => store.state.user.userId);

	const paging = ref(null)
	const tabMenuList = ref([
		{ name: '在售', id: 0 },
		{ name: '求购', id: 2 },
		{ name: '已下架', id: 1 }
	])
	const moneyImgType = ref({
		'dc2456b4c0c246eeadfa8161e394f93a': '/static/images/information/long-s.png',
		'dc2456b4c0c246eeadfa8161e394f94a': '/static/images/information/she-s.png'
	})

	const current = ref(0)
	const editPricePop = ref(null)
	const inputWidth = ref(200)
	const confirmPopDom = ref(null)
	const deletePopDom = ref(null)
	const dataList = ref([])
	const currentId = ref('')
	const currentPurchaseMenu = ref(0)
	const thirdPurchaseValue = ref('')
	// const secondMenuList = ['普通求购','大盘求购']
	// const thirdMenuList = [{name: '已发布', id: 0 },{name:'已撤单', id:1 }]

	const menuMap = ref({
		0: { second: ['普通出售', '大盘出售'], third: [{ name: '全部', id: '' }, { name: '已发布', id: 0 }, { name: '待支付', id: 4 }] },
		2: { second: ['普通求购', '大盘求购'], third: [{ name: '全部', id: '' }, { name: '已发布', id: 0 }, { name: '待支付', id: 4 }] },
		1: { second: ['普通下架', '大盘撤单'], third: [{ name: '全部', id: '' }, { name: '出售撤单', id: 8 }, { name: '求购撤单', id: 16 }] }
	})

	const goIndexPage = () => {
		uni.switchTab({
			url: '/pages/index'
		})
	}

	const togglePop = (e) => {
		e.stopPropagation()
		currentPurchaseMenu.value = 1
	}
	const subMenuChange = (i) => {
		thirdPurchaseValue.value = ''
		currentPurchaseMenu.value = i
		paging.value.reload()
	}
	const tMenuChange = (id) => {
		thirdPurchaseValue.value = id
		paging.value.reload()
	}
	// orderType 0 打包 1:纸币普通发布 4:金币的普通发布
	const editPrice = () => {
		editPricePop.value.open()
	}
	const handleInput = (event) => {
		const value = event.detail.value
		inputWidth.value = value.length * 20 + 100;
	}
	const confirmXJ = (id) => {
		currentId.value = id
		confirmPopDom.value.open()
	}

	const deleteItem = (item) => {
		currentId.value = item.id
		deletePopDom.value.open()
	}

	const tabClick = (id) => {
		currentPurchaseMenu.value = 0
		if (current.value != id) {
			current.value = id
		}
		paging.value.reload()
	}
	const goPay = (id) => {
		uni.navigateTo({
			url: `/pages/publish/goodsDetail/grailConfirm?id=${id}`
		})
	}

	const editPage = (item, orderType) => {
		const { id } = item
		uni.navigateTo({
			url: `/pages/publish2/detailNew/detailNew?id=${id}&orderType=${orderType}`
		})
	}
	const editPurPage = (item) => {
		const { id, orderType } = item
		uni.navigateTo({
			url: `/pages/publish2/purchaseDetailNew/purchaseDetailNew?id=${id}`
		})
	}
	const editPanQiuPage = (item) => {
		const { id, orderType } = item
		uni.navigateTo({
			url: `/pages/publish2/purchaseDetailNew/purchaseDetailNew?id=${id}&orderType=16`
		})
	}
	// script 部分
	const getDetailUrl = (item) => {
		if (item.orderType === 8) {
			return `/pages/publish/goodsDetail/index?id=${item.id}`;
		} else if (item.orderType === 16) {
			return `/pages/publish/goodsDetail/purchaseIndex?id=${item.id}&orderType=16`;
		}
		return '';
	};
	const dealLabelInfos = (labelInfos) => {
		if (!labelInfos) return '';
		let labelInfoVo = labelInfos;
		try {
			if (typeof labelInfos === 'string') {
				labelInfoVo = JSON.parse(labelInfos);
			}
			if (typeof labelInfoVo === 'object' && labelInfoVo !== null) {
				return `${ labelInfoVo.tagName || labelInfoVo.name || ''}、${labelInfoVo.spec || ''}`;
			}
			if (Array.isArray(labelInfoVo) && labelInfoVo.length > 0) {
				return labelInfo.map(info => info.tagName || info.name || '').filter(name => name);;
			}

		} catch (error) {
			return '';
		}
	}
	//下架
	const offShelfHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await offShelf(currentId.value)
		confirmPopDom.value.close()
		if (res.code !== 200) return
		uni.showToast({
			title: '下架成功',
			duration: 2000
		})
		setTimeout(() => {
			paging.value.reload()
		}, 700)
	}

	//删除
	const deleteShelfHandle = async () => {
		uni.showLoading({ title: '', mask: true })
		const res = await deleteShelf(currentId.value)
		deletePopDom.value.close()
		if (res.code !== 200) return
		uni.showToast({
			title: '删除成功',
			duration: 2000
		})
		setTimeout(() => {
			paging.value.reload()
		}, 700)
	}
	//getPurchaseOrderList
	const queryList = async (pageNo, pageSize) => {

		//  const _map = {
		// 0: publishOrderMe, //在售
		// 2: purchaseOrderPage, //求购
		// 1: getOffShelfList //下架
		//  }

		let params = {
			pageNum: pageNo,
			pageSize: 15
		}

		let _ajaxUrl = ''
		if (current.value == 0) {
			if (currentPurchaseMenu.value == 0) { //普通在售
				params.orderStatus = 0
				_ajaxUrl = publishOrderMe
			} else { //大盘在售
				params.publishOrderStatus = thirdPurchaseValue.value
				params.userId = userId.value
				_ajaxUrl = salesGrailPage
			}
		} else if (current.value == 2) { //求购
			if (currentPurchaseMenu.value == 0) {
				_ajaxUrl = purchaseOrderPage
			} else {
				params.publishOrderStatus = thirdPurchaseValue.value
				params.userId = userId.value
				_ajaxUrl = grailPage
			}
		} else if (current.value == 1) { //下架
			if (currentPurchaseMenu.value == 0) {
				params.userId = userId.value
				_ajaxUrl = getOffShelfList
			} else {
				params.orderType = thirdPurchaseValue.value
				params.userId = userId.value
				_ajaxUrl = getOffShelfGrailPage
			}
		}
		// console.log(params)
		// if(current.value == 0) params.orderStatus = 0
		// if(current.value == 1) params.userId = userId.value
		// const ajaxUrl = _map[current.value]
		if (!_ajaxUrl) return
		uni.showLoading({ title: '' })
		const res = await _ajaxUrl(params)

		paging.value.complete(res.data.rows || [])
		uni.hideLoading()
	}

	onLoad((e) => {
		current.value = e.tabId * 1 || 0
		currentPurchaseMenu.value = e.tabSecondId * 1 || 0
	})
</script>
<style scoped lang="scss">
	@import "@/static/scss/orderCommon.scss";

	// <view class="view-hsy">
	// 	<image class="image-sy" src="/static/images/tabbar/home.png"></image>
	// 	<view class="text-hsy">回首页</view>
	// </view>

	.view-hsy {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: fixed;
		right: 28rpx;
		top: 108rpx;
		z-index: 999;

		.image-sy {
			width: 40rpx;
			height: 40rpx;
		}

		.text-hsy {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 22rpx;
			color: #ABABAB;
			line-height: 22rpx;
		}
	}


	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;

		.drop-menu {
			background: #fff;
			padding-bottom: 8rpx;
			border-bottom: 2rpx solid #F3F3F3;
		}

		.uni-countdown {
			display: inline-block;

			::v-deep {

				.uni-countdown__number,
				.uni-countdown__splitor {
					color: #bf7d2b !important;
					font-size: 26rpx !important;
				}
			}
		}

		.time {
			color: #bf7d2b;
			font-size: 24rpx;
			padding-left: 26rpx;
			background: url('/static/images/order/clock.png') no-repeat left center;
			background-size: 24rpx 24rpx;
		}

		.purchase-icon,
		.sales-icon {
			background: #43a3f3;
			color: #fff;
			font-size: 20rpx;
			display: inline-block;
			width: 42rpx;
			height: 30rpx;
			line-height: 30rpx;
			border-radius: 6rpx;
			text-align: center;
			vertical-align: middle;
			margin: -4rpx 0 0 6rpx;
		}

		.sales-icon {
			background: #FF5500;
		}

		.second-menu {
			.menu {
				display: inline-block;
				font-weight: 600;
				font-size: 28rpx;
				color: #ABABAB;
				padding: 10rpx 32rpx;
				position: relative;

				&.active {
					color: #2C2E3A;
				}

				&.active:after {
					content: '';
					position: absolute;
					bottom: 0;
					left: 50%;
					margin-left: -26rpx;
					width: 52rpx;
					height: 8rpx;
					background: linear-gradient(270deg, #fff8e2 0%, #ffc400 100%);
					border-radius: 4rpx;
					display: block;
				}
			}
		}

		.sub-menu {
			padding: 14rpx 15rpx 0;
			background: #fff;

			.toggle-arrow {
				display: inline-block;
				margin-left: 5rpx;

				&.active {
					transform: rotate(180deg);
				}
			}

			.sub-pur-menu {
				display: inline-block;
				height: 50rpx;
				line-height: 50rpx;
				background: #F8F8F8;
				border-radius: 8rpx;
				padding: 0 28rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				margin-right: 32rpx;

				.uni-icons {
					transform: rotate(90deg);
					display: inline-block;
				}

				&.active {
					background: #FFF0DC;
					color: #BF7D2B;

					.uni-icons:before {
						color: #BF7D2B;
					}
				}
			}
		}

		.pop-panel {

			.third-menu {
				background: #fff;
				padding: 0 28rpx;
				border-top: 2rpx solid #F3F3F3;
				overflow: hidden;

				.row {
					padding: 32rpx 0;
					position: relative;
					color: #2C2E3A;
					font-size: 28rpx;
					margin-bottom: -2rpx;

					&:before {
						content: '';
						position: absolute;
						left: 0;
						width: 90%;
						bottom: 0;
						height: 1rpx;
						background: #F3F3F3;
					}

					&.active {
						color: #BF7D2B;

						&:after {
							content: '';
							position: absolute;
							right: 10rpx;
							top: 50rpx;
							background: url(/static/images/information/checked-icon.png);
							width: 24rpx;
							height: 23rpx;
							display: block;
							background-size: 100% 100%;
						}
					}
				}
			}
		}

		.scroll-tab-menu {
			display: flex;
		}

		.menu-item {
			// width: 50% !important;
			flex: 1;
			text-align: center;
		}

		.subimt-btn {
			height: 90rpx;
			line-height: 90rpx;
			background: #ffc400;
			border-radius: 52rpx;
			text-align: center;
			font-weight: 600;
			font-size: 32rpx;
			color: #fff;
			margin: 0 28rpx;
			display: block;
			letter-spacing: 3rpx;
			margin-top: 45rpx;

			&:after {
				display: none;
			}

			&:active {
				opacity: 0.9;
			}
		}
	}

	.view-body {
		flex: 1;
		padding: 20rpx 28rpx;
		overflow-y: scroll;
		-webkit-overflow-scrolling: touch;
	}

	.custom-popup {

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
			padding: 0 28rpx 30rpx 28rpx;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			padding-bottom: 290rpx;

			.edit-action {
				margin-top: 40rpx;
				text-align: center;
				background: #FFFFFF;
				box-shadow: 6rpx 10rpx 20rpx 0rpx rgba(44, 46, 58, 0.1);
				border-radius: 32rpx;
				padding: 64rpx 42rpx 64rpx;
				margin-bottom: 100rpx;

				.edit-title {
					font-size: 30rpx;
					color: #ABABAB;
					line-height: 30rpx;
					text-align: center;
					margin-bottom: 50rpx;
				}
			}

			.price-out-box {
				border-bottom: 2rpx solid #D8D8D8;
			}

			.input-wrapper {
				width: fit-content;
				text-align: center;
				display: inline-block;
				margin: 0 auto;
				color: #FF5500;
				font-weight: 600;

				.unit {
					font-size: 28rpx;
				}

				.editIcon {
					width: 24rpx;
					height: 28rpx;
					display: inline-block;
					vertical-align: middle;
					margin-top: -4rpx;
				}
			}

			.input {
				min-width: 180rpx;
				/* 最小宽度 */
				outline: none;
				display: inline-block;
				font-weight: 600;
				font-size: 42rpx;
				color: #FF5500;
				vertical-align: middle;
				margin: -6rpx 0 0;
			}
		}

		::v-deep {
			.uni-popup__wrapper {
				background: #fff !important;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
			}
		}
	}

	.section-card {
		background: #FFFFFF;
		border-radius: 12rpx;
		padding: 26rpx;
		margin-bottom: 20rpx;

		.action-row {
			// display: flex;
			// justify-content: space-between;
			// align-items: center;
			padding-top: 6rpx;
			text-align: right;

			.btn {
				height: 56rpx;
				line-height: 56rpx;
				min-width: 112rpx !important;
			}

			.more {
				font-size: 26rpx;
				color: #ABABAB;
				padding: 12rpx 12pr 12rpx 0;
			}
		}

		.pro-info {
			display: flex;
			justify-content: space-between;

			.img-box {
				width: 156rpx;
				height: 156rpx;
				background: #FFF7DE;
				border-radius: 12rpx;
				margin-right: 16rpx;
				display: flex;
				justify-content: center;

				::v-deep {
					uni-image {
						max-width: 100%;
						max-height: 100%;
					}
				}
			}

			.right-info {
				flex: 1;

				.title {
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					margin-bottom: 6rpx;
				}

				.price-q {
					font-size: 24rpx;
					color: #ABABAB;
					display: flex;
					justify-content: space-between;
				}

				.desc {
					height: 28rpx;
					line-height: 28rpx;
					margin-bottom: 10rpx;
					color: #656565;
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 1;
					-webkit-box-orient: vertical;
				}

				.price-row {
					.price {
						color: #FF5500;
						display: inline-block;
						font-size: 24rpx;
						font-weight: 600;
						margin-right: 24rpx;
					}

					.unit {
						font-size: 24rpx;
						color: #ABABAB;
					}

					.big-font {
						font-size: 34rpx !important;
					}

					.edit {
						font-size: 26rpx;
						color: #935223;

						image {
							width: 24rpx;
							height: 28rpx;
							vertical-align: middle;
							margin: -4rpx 6rpx 0 0;
						}
					}
				}
			}
		}

		&.mini {
			.pro-info {
				.img-box {
					width: 118rpx;
					height: 118rpx;
				}

				.title {
					font-size: 28rpx;
				}

				.desc {
					font-size: 26rpx;
				}

				.price-row {
					.price {
						color: #2C2E3A;
						margin-right: 0;
					}

					.big-font {
						font-size: 28rpx !important;
					}
				}
			}
		}
	}
</style>