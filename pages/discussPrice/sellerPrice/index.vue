<template>
	<view class="seller-quotation">
		<!-- 顶部导航 -->
		<view class="nav-header">
			<view class="back-icon">
				<uni-icons type="left" size="20" @click="goBack" />
			</view>
			<text class="title">我的报价</text>
		</view>

		<!-- Tab栏 -->
		<view class="tab-bar">
			<scroll-view scroll-x class="tab-scroll" :scroll-left="scrollLeft">
				<view class="tab-list">
					<view v-for="(tab, index) in tabs" :key="index" class="tab-item"
						:class="{ active: currentTab === index }" @click="handleTabChange(index)">
						{{ tab.name }}
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 列表内容 -->
		<scroll-view scroll-y class="quotation-list" @scrolltolower="loadMore" refresher-enabled
			@refresherrefresh="onRefresh" :refresher-triggered="isRefreshing">
			<view v-for="(item, index) in listData" :key="index" class="quotation-item">
				<!-- 商品信息 -->
				<view class="item-header">
					<view class="user-info">
						<image class="avatar" :src="item.avatar" mode="aspectFill" />
						<text class="nickname">{{ item.nickname }}</text>
					</view>
					<text class="status">{{ item.statusText }}</text>
				</view>

				<view class="item-content">
					<view class="product-info">
						<text class="name">商品名称：{{ item.productName }}</text>
						<text class="code">{{ item.productCode }}</text>
					</view>
					<view class="price">
						<text class="amount">¥{{ item.price }}</text>
					</view>
				</view>

				<!-- 底部操作区 -->
				<view class="item-footer">
					<text class="total-price">参考总价：¥{{ item.totalPrice }}</text>
					<view class="action-buttons" v-if="item.showActions">
						<button class="btn outline" v-if="item.canReject" @click="handleReject(item)">拒绝</button>
						<button class="btn primary" v-if="item.canAccept" @click="handleAccept(item)">同意</button>
					</view>
				</view>
			</view>

			<!-- 空状态 -->
			<view class="empty-state" v-if="listData.length === 0">
				<image src="/static/images/empty.png" mode="aspectFit" />
				<text>暂无相关数据</text>
			</view>
		</scroll-view>

		<!-- 操作确认弹窗 -->
		<uni-popup ref="popup" type="dialog">
			<uni-popup-dialog :type="dialogType" :title="dialogTitle" :content="dialogContent"
				@confirm="handleDialogConfirm" @close="handleDialogClose" />
		</uni-popup>
	</view>
</template>

<script setup lang="ts">
	import { ref, onMounted } from 'vue'

	// Tab数据
	const tabs = ref([
		{ name: '全部', status: 0 },
		{ name: '待处理', status: 1 },
		{ name: '已同意', status: 2 },
		{ name: '已拒绝', status: 3 },
		{ name: '已完成', status: 4 }
	])

	const currentTab = ref(0)
	const scrollLeft = ref(0)
	const listData = ref([])
	const isRefreshing = ref(false)
	const popup = ref(null)
	const dialogType = ref('info')
	const dialogTitle = ref('')
	const dialogContent = ref('')
	const currentOperationItem = ref(null)

	// 切换Tab
	const handleTabChange = (index : number) => {
		currentTab.value = index
		getListData()
	}

	// 获取列表数据
	const getListData = async () => {
		// 模拟数据，实际项目中需要调用API
		listData.value = [
			{
				avatar: '/static/avatar.png',
				nickname: '买家昵称',
				statusText: '待处理',
				productName: '2024年春季纪念钞',
				productCode: 'J012345608',
				price: '1990.00',
				totalPrice: '280000.00',
				showActions: true,
				canAccept: true,
				canReject: true
			}
			// ... 更多数据
		]
	}

	// 处理同意
	const handleAccept = (item : any) => {
		currentOperationItem.value = item
		dialogType.value = 'success'
		dialogTitle.value = '确认同意'
		dialogContent.value = '是否确认同意该议价请求？'
		popup.value.open()
	}

	// 处理拒绝
	const handleReject = (item : any) => {
		currentOperationItem.value = item
		dialogType.value = 'warning'
		dialogTitle.value = '确认拒绝'
		dialogContent.value = '是否确认拒绝该议价请求？'
		popup.value.open()
	}

	// 弹窗确认
	const handleDialogConfirm = () => {
		// 处理确认逻辑
		uni.showToast({
			title: '操作成功',
			icon: 'success'
		})
		popup.value.close()
		getListData()
	}

	// 弹窗关闭
	const handleDialogClose = () => {
		currentOperationItem.value = null
		popup.value.close()
	}

	// 下拉刷新
	const onRefresh = async () => {
		isRefreshing.value = true
		await getListData()
		isRefreshing.value = false
	}

	// 加载更多
	const loadMore = () => {
		// 实现加载更多逻辑
	}

	// 返回上一页
	const goBack = () => {
		uni.navigateBack()
	}

	onMounted(() => {
		getListData()
	})
</script>

<style lang="scss" scoped>
	.seller-quotation {
		min-height: 100vh;
		background: #f5f5f5;

		.nav-header {
			position: fixed;
			top: 0;
			left: 0;
			right: 0;
			height: 88rpx;
			background: #fff;
			display: flex;
			align-items: center;
			padding: 0 30rpx;
			z-index: 100;

			.title {
				flex: 1;
				text-align: center;
				font-size: 32rpx;
				font-weight: 500;
			}
		}

		.tab-bar {
			position: fixed;
			top: 88rpx;
			left: 0;
			right: 0;
			height: 88rpx;
			background: #fff;
			border-bottom: 1rpx solid #eee;
			z-index: 99;

			.tab-scroll {
				white-space: nowrap;

				.tab-list {
					display: flex;
					padding: 0 20rpx;

					.tab-item {
						padding: 0 30rpx;
						line-height: 88rpx;
						font-size: 28rpx;
						color: #333;
						position: relative;

						&.active {
							color: #ff9500;
							font-weight: 500;

							&::after {
								content: '';
								position: absolute;
								left: 30rpx;
								right: 30rpx;
								bottom: 0;
								height: 4rpx;
								background: #ff9500;
							}
						}
					}
				}
			}
		}

		.quotation-list {
			margin-top: 176rpx;
			height: calc(100vh - 176rpx);
			padding: 20rpx;

			.quotation-item {
				background: #fff;
				border-radius: 12rpx;
				padding: 20rpx;
				margin-bottom: 20rpx;

				.item-header {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 20rpx;

					.user-info {
						display: flex;
						align-items: center;

						.avatar {
							width: 60rpx;
							height: 60rpx;
							border-radius: 50%;
							margin-right: 16rpx;
						}

						.nickname {
							font-size: 28rpx;
							color: #333;
						}
					}

					.status {
						font-size: 26rpx;
						color: #ff9500;
					}
				}

				.item-content {
					display: flex;
					justify-content: space-between;
					align-items: center;
					margin-bottom: 20rpx;

					.product-info {
						.name {
							font-size: 28rpx;
							color: #333;
							margin-bottom: 8rpx;
							display: block;
						}

						.code {
							font-size: 24rpx;
							color: #999;
						}
					}

					.price {
						.amount {
							font-size: 32rpx;
							color: #ff9500;
							font-weight: 500;
						}
					}
				}

				.item-footer {
					display: flex;
					justify-content: space-between;
					align-items: center;

					.total-price {
						font-size: 26rpx;
						color: #666;
					}

					.action-buttons {
						display: flex;
						gap: 20rpx;

						.btn {
							font-size: 24rpx;
							padding: 10rpx 30rpx;
							border-radius: 30rpx;
							border: none;

							&.outline {
								color: #666;
								background: #fff;
								border: 1rpx solid #ddd;
							}

							&.primary {
								color: #fff;
								background: #ff9500;
							}
						}
					}
				}
			}

			.empty-state {
				padding: 100rpx 0;
				text-align: center;

				image {
					width: 200rpx;
					height: 200rpx;
					margin-bottom: 20rpx;
				}

				text {
					font-size: 28rpx;
					color: #999;
				}
			}
		}
	}
</style>