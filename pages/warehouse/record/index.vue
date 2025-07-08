<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-text">记录</text>
				<view class="view-pp-box" @click="clickPipei">
					<text class="text-ppcg">查询</text>
					<image class="xiala_sanjiao" src="/static/images/warehouse/record/sanjiao_xia.png"></image>
				</view>
			</view>
		</view>
		<view class="view-page-record">
			<z-paging ref="paging" @query="queryList" :fixed="false" :default-page-no="0" :default-page-size="10" :use-virtual-list="true" :force-close-inner-list="true" @virtualListChange="virtualListChange">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="foot1">
					<view class="view-little" @click="cilckRecordDetail(item.id,item.opType)" :key="item.zp_index" :id="`zp-id-${item.zp_index}`" v-for="(item,index) in virtualList">
						<image class="record-image" :src="item.imageUrls && item.imageUrls[0] ? item.imageUrls[0] : ''">
						</image>
						<!-- <view>第：{{item.zp_index}}</view> -->
						<view class="view-text">
							<text class="text1">{{item.productName}}</text>
							<text class="text-beizhu">备注：{{item.remark?item.remark:'暂无备注'}}</text>
							<text class="text2" v-if="item.opType==0">
								实际入库数量{{item.count}}({{item.numbers && item.numbers.length > 0 ? item.numbers.length : '0'}}){{item.repeatNumbers && item.repeatNumbers.length > 0 ? '/重复数量'+item.repeatNumbers.length : ''}}
							</text>
							<text class="text2" v-if="item.opType==2">待入库数量{{item.count}}</text>
							<text class="text2" v-if="item.opType==1">
								实际删除数量{{item.count}}({{item.numbers && item.numbers.length > 0 ? item.numbers.length : '0'}}){{item.repeatNumbers && item.repeatNumbers.length > 0 ? '/重复数量'+item.repeatNumbers.length : ''}}
							</text>
							<text class="text2">{{item.opDateTime}}</text>
						</view>
						<image v-if="item.opType==1" class="delete-image" src="/static/images/warehouse/record/delete.png">
						</image>
						<label class="label-shenhe" v-if="item.opType==2">审核中…</label>
						<image v-if="item.newlyAddedTail8SameList&&item.newlyAddedTail8SameList.length>0" class="delete-image" style="width: 160rpx; margin-left: -194rpx;" src="/static/images/warehouse/record/pei8tong.png" />
						<image v-else-if="item.newlyAddedTag100List&&item.newlyAddedTag100List.length>0" class="delete-image" style="width: 160rpx; margin-left: -194rpx;" src="/static/images/warehouse/record/bbzxz.png" />
						<image v-else-if="item.matchSuccessList&&item.matchSuccessList.length>0" class="delete-image" src="/static/images/warehouse/record/ppcg.png" />
					</view>
				</view>
			</z-paging>
		</view>
		<view>
			<uni-popup ref="popShaixuan" type="right" mask-background-color="rgba(248, 248, 248, 0)">
				<view class="pop-chaxun">
					<image class="image-heijian" src="/static/images/warehouse/record/hei_jian22.png"></image>
					<view class="view-box">
						<text class="text-xuanze-zi" :class="selectIndex==0?'text-xuanze-zi-select':''" @click="clickShaixuan(0)">全部</text>
						<text class="text-xuanze-zi" :class="selectIndex==1?'text-xuanze-zi-select':''" @click="clickShaixuan(1)">匹配成功</text>
						<text class="text-xuanze-zi" :class="selectIndex==2?'text-xuanze-zi-select':''" @click="clickShaixuan(2)">标百组新增</text>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>

</template>

<script setup>
	import { ref, onMounted } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { productWarehousingRecordPageList } from '@/api/product/productTemp.js';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	const productCategoryId = ref('');

	//分页相关参数
	const items = ref([]);
	const paging = ref(null); // 无更多数据标志
	const virtualList = ref([]);

	const match = ref(0);
	const newlyAddedTag100 = ref(0);
	const selectIndex = ref(0);
	const popShaixuan = ref(null);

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
			url: '/pages/warehouse/recordDetail/index?id=' + id + '&opType=' + opType + '&productCategoryId=' + productCategoryId.value
		});
	};

	const clickPipei = () => {
		popShaixuan.value.open();
	}
	const clickShaixuan = (selectType) => {
		selectIndex.value = selectType;
		if (selectType == 0) {
			match.value = 0;
			newlyAddedTag100.value = 0;
		} else if (selectType == 1) {
			match.value = 1;
			newlyAddedTag100.value = 0;
		} else if (selectType == 2) {
			match.value = 0;
			newlyAddedTag100.value = 1;
		} else {}

		paging.value.reload();
		popShaixuan.value.close();
	}

	const queryList = (pageNo, pageSize) => {
		let params = { pageNum: pageNo, pageSize, match: match.value, newlyAddedTag100: newlyAddedTag100.value };
		productWarehousingRecordPageList(params, productCategoryId.value).then(res => {
			if (res.code == 200) {
				const newItems = res.data.rows || [];
				if (res.data.hasNext) {
					paging.value.completeByNoMore(newItems, false);
				} else {
					paging.value.completeByNoMore(newItems, true);
				}
			}
		}).catch(res => {
			paging.value.complete(false);
		})

	};


	onMounted(() => {
		// paging.value.reload(true);
		// popShaixuan.value.open();
	})
	onLoad((options) => {
		productCategoryId.value = options.productCategoryId;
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
					margin-left: 180rpx;
				}

				// .image-ppcg {
				// 	width: 30rpx;
				// 	height: 30rpx;
				// }

				// .quan-ppcg {
				// 	width: 30rpx;
				// 	height: 30rpx;
				// 	border: 2rpx solid #FFC400;
				// 	border-radius: 50%;
				// }

				.text-ppcg {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.xiala_sanjiao {
					width: 16rpx;
					height: 12rpx;
					margin-left: 8rpx;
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
				position: relative;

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
					// display: block;
					// margin-left: -150rpx;
					position: absolute;
					right: 28rpx;
				}

				.label-shenhe {
					width: 164rpx;
					height: 56rpx;
					background: #FFC400;
					border-radius: 0rpx 12rpx 0rpx 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					position: absolute;
					top: 0;
					right: 0rpx;
				}
			}
		}


		.pop-chaxun {
			width: 200rpx;
			// height: 184rpx;
			// border: 1rpx solid;
			display: flex;
			flex-direction: column;

			margin-right: 28rpx;
			margin-top: 176rpx;

			.view-box {
				background: #2C2E3A;
				border-radius: 8rpx;
				display: flex;
				flex-direction: column;
				padding-top: 20rpx;
				padding-bottom: 30rpx;
				margin-top: -2rpx;

			}

			.image-heijian {
				width: 20rpx;
				height: 14rpx;
				margin-left: 128rpx;
				// margin-right: 28rpx;
				// margin-top: 176rpx;
			}

			.text-xuanze-zi-select {
				background: #3B3E4D;
			}

			.text-xuanze-zi {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				// width: 180rpx;
				height: 50rpx;
				padding-left: 20rpx;
				margin-top: 5rpx;
				display: flex;
				align-items: center;
			}
		}
	}
</style>