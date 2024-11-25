<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">记录</text>
				<view class="view-pp-box" @click="clickPipei">
					<image v-if="match==1" class="image-ppcg" src="/static/images/login/xieyi_.png"></image>
					<view v-if="match==0" class="quan-ppcg"></view>
					<text class="text-ppcg">匹配成功</text>
				</view>
			</view>
		</view>
		<view class="view-page-record">
			<z-paging ref="paging" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="10"
				:use-virtual-list="true" :force-close-inner-list="true" @virtualListChange="virtualListChange">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="foot1">
					<view class="view-little" @click="cilckRecordDetail(item.id,item.opType)" :key="item.zp_index"
						:id="`zp-id-${item.zp_index}`" v-for="(item,index) in virtualList">
						<image class="record-image" :src="item.imageUrls && item.imageUrls[0] ? item.imageUrls[0] : ''">
						</image>
						<!-- <view>第：{{item.zp_index}}</view> -->
						<view class="view-text">
							<text class="text1">{{item.productName}}</text>
							<text class="text-beizhu">备注：{{item.remark?item.remark:'暂无备注'}}</text>
							<text class="text2">实际入库数量{{item.count}}</text>
							<text class="text2">{{item.opDateTime}}</text>
						</view>
						<image v-if="item.opType==1" class="delete-image"
							src="/static/images/warehouse/record/delete.png">
						</image>
					</view>
				</view>
			</z-paging>
		</view>
	</view>

</template>

<script setup>
	import {
		ref,
		onMounted
	} from 'vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		productWarehousingRecordPageList
	} from '@/api/product/productTemp.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const productCategoryId = ref('');

	//分页相关参数
	const items = ref([]);
	const paging = ref(null); // 无更多数据标志
	const virtualList = ref([]);

	const match = ref(0);

	const virtualListChange = (vList) => {
		// console.log('Jinaliele!!!:'+JSON.stringify(vList))
		virtualList.value = vList;
		// console.log('virtualList长度为:' + virtualList.value.length)
		// virtualList.value = vList;
	}

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const cilckRecordDetail = (id, opType) => {
		uni.navigateTo({
			url: '/pages/warehouse/recordDetail/index?id=' + id + '&opType=' + opType
		});
	};
	
	const clickPipei = () => {
		if (match.value == 0) {
			match.value = 1;
		} else if (match.value == 1) {
			match.value = 0;
		} else {}
		paging.value.reload();
	}

	const queryList = (pageNo, pageSize) => {

		// console.log('pageNo:' + (pageNo));
		// console.log('pageSize:' + pageSize);

		productWarehousingRecordPageList(pageNo, pageSize, match.value).then(res => {
			// console.log('res:', JSON.stringify(res));
			// console.log('接口调用了');
			if (res.code == 200) {
				const newItems = res.data.rows || [];
				// noMoreData.value = !res.data.hasNext;
				// items.value = [...items.value, ...newItems];
				if (res.data.hasNext) {
					paging.value.completeByNoMore(newItems, false);
				} else {
					paging.value.completeByNoMore(newItems, true);
				}
				// console.log('pading:'+paging.value)
			}
		}).catch(res => {
			paging.value.complete(false);
		})

	};


	onMounted(() => {
		// paging.value.reload(true);
	})
	onLoad((options) => {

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
					margin-left: 250rpx;
				}

				.view-pp-box {
					display: flex;
					align-items: center;
					margin-left: 100rpx;
				}

				.image-ppcg {
					width: 30rpx;
					height: 30rpx;
				}

				.quan-ppcg {
					width: 30rpx;
					height: 30rpx;
					border: 2rpx solid #FFC400;
					border-radius: 50%;
				}

				.text-ppcg {
					margin-left: 2rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFC400;
					line-height: 30rpx;
				}
			}
		}

		.view-page-record {
			flex: 1;
			width: 750rpx;
			display: flex;
			overflow-y: hidden;
			// border: 1rpx solid; 
			// padding-bottom: 20rpx;
		}

		.foot1 {
			width: 750rpx;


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