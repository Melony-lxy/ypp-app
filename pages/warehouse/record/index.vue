<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">记录</text>
			</view>
		</view>
		<view class="view-page-record">
		<Pagination  :noMoreData="noMoreData" @onRefresh="handleRefresh"
			@onLoadMore="handleLoadMore" >
			<view class="foot1">
				<view class="view-little" @click="cilckRecordDetail(item.id,item.opType)" v-for="(item,index) in items">
					<image class="record-image" :src="item.imageUrls[0]"></image>
					<view class="view-text">
						<text class="text1">{{item.productName}}</text>
						<text class="text-beizhu">备注：{{item.remark?item.remark:'暂无备注'}}</text>
						<text class="text2">实际入库数量{{item.count}}</text>
						<text class="text2">{{item.opDateTime}}</text>
					</view>
					<image v-if="item.opType==1" class="delete-image" src="/static/images/warehouse/record/delete.png">
					</image>
				</view>
			</view>
		</Pagination>
		</view>
	</view>

</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		productWarehousingRecordPageList
	} from '@/api/product/productTemp.js';
	import Pagination from '@/components/page/Pagination.vue';
	const productCategoryId = ref('');

	//分页相关参数
	const items = ref([]);
	const pageSize = 15; // 每页数据条数
	const noMoreData = ref(false); // 无更多数据标志
	// const pageLoading = ref(false); // 无更多数据标志
	// const pageHeight = ref(0); // 无更多数据标志

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const cilckRecordDetail = (id,opType) => {
		uni.navigateTo({
			url: '/pages/warehouse/recordDetail/index?id='+id+'&opType='+opType
		});
	};

	const fetchItems = (pageNum) => {
		return new Promise((resolve) => {
			productWarehousingRecordPageList(pageNum, pageSize).then(res => {
				// console.log('res:', JSON.stringify(res));
				console.log('接口调用了');
				if (res.code == 200) {
					const newItems = res.data.rows||[];
					noMoreData.value = !res.data.hasNext;
					
					resolve(newItems);
				}
			})
		});
	};
	// 下拉刷新操作
	const handleRefresh = async (pageNum) => {
		// console.log('刷新页码:', pageNum);
		const newItems = await fetchItems(pageNum);
		items.value = newItems;
		// console.log('调用完成');
		// if (items.value.length > 0) {
		// 	isRuku.value = true;
		// }
	};

	// 上拉加载更多操作
	const handleLoadMore = async (pageNum) => {
		// console.log('加载页码:', pageNum);
		const newItems = await fetchItems(pageNum);
		items.value = [...items.value, ...newItems]; // 追加新数据
	};


	onLoad((options) => {
		// uni.getSystemInfo({
		// 	success: (res) => {
		// 		const windowHeight = res.windowHeight * (750 / res.windowWidth);
		// 		pageHeight.value = windowHeight - 206;
		// 	},
		// });
		if (options) {
			productCategoryId.value = options.productCategoryId || "";
			productCategoryId.value = 'dc2456b4c0c246eeadfa8161e394f93a';
		}
		if (productCategoryId.value != undefined && productCategoryId.value != "") {
			handleRefresh();
		}
	});
</script>

<style lang="scss" scoped>
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;
			

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
				}

				.title-text {
					width: 136rpx;
					height: 34rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					margin-left: 278rpx;
				}
			}
		}

		.view-page-record{
			flex: 1;
			width: 750rpx;
			display: flex;
			overflow-y: hidden;
			// border: 1rpx solid; 
			// padding-bottom: 20rpx;
		}

		.foot1 {
			width: 750rpx;
			// position: absolute;
			// z-index: 1;
			// top: 206rpx;
			// border-style: solid;
			// height: 1000rpx;

			.view-little {
				width: 694rpx;
				height: 216rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 58, 0.05);
				border-radius: 12rpx;
				margin-top: 20rpx;
				margin-left: 28rpx;

				display: flex;
				// justify-content: center;
				align-items: center;
				flex-direction: row;

				.record-image {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					margin-left: 20rpx;
				}

				.view-text {
					width: 480rpx;
					height: 160rpx;
					margin-left: 16rpx;

					// border-style: dotted;
					.text1 {
						display: block;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 30rpx;
						color: #2C2E3A;
						line-height: 30rpx;
						text-align: left;
						font-style: normal;
					}

					.text2 {
						display: block;
						margin-top: 16rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.text-beizhu {
						display: block;
						margin-top: 20rpx;
						// border-style: solid;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						color: #656565;
						line-height: 26rpx;
						text-align: left;
						font-style: normal;
					}

				}

				.delete-image {
					width: 136rpx;
					height: 118rpx;
					display: block;
					margin-left: -150rpx;
				}
			}
		}
	}
</style>