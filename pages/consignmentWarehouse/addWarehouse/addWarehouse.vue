<template>
	<view class="page-add">
		<view class="view-head">
			<view class="between-style">
				<image @click="backClick" class="image-close" src="/static/images/head/close.png"></image>
				<view class="text-tjrk">添加入库</view>
			</view>
			<button @tap="tapNext">下一步</button>
		</view>
		<view class="view-body">
			<view class="card-box">
				<view class="between-style">
					<view class="name-h1">添加寄售品种</view>
					<!-- <view class="text-little-grey">*目前仅支持这一个品种，更多品种请敬请期</view> -->
				</view>
				<view class="view-rate">
					<view class="view-rate-big">
						<view class="label-common-big-box" @click="getElementAttributes(index)" v-for="(item, index) in bigCategoryList" :key="index">
							<label class="label-common-big" :class="oneIndex === index ? 'label-rate-selected' : 'label-rate'">{{ item.category }}</label>
							<image v-if="oneIndex === index" class="image-select" src="/static/images/warehouse/addWarehouse/select.png"></image>
						</view>
					</view>
					<view class="view-rate-little" v-if="littleCategoryList.length>0">
						<label class="label-common" :class="secondIndex === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickRate2(index,item.productName)" v-for="(item, index) in littleCategoryList" :key="index">
							{{ item.productName }}
						</label>
					</view>
				</view>
			</view>
			<view class="card-box" style="padding-bottom: 38rpx; margin-bottom: 30rpx;">
				<view class="name-h1">添加参数</view>
				<view class="between-style little-hang">
					<view class="between-style">
						<view class="text-black">单位</view>
						<view class="text-little-grey" style="margin-left: 8rpx;">{{remark}}</view>
					</view>
					<view class="text-grey">{{unit}}</view>
				</view>
				<view class="between-style" style="margin-top: 34rpx;">
					<view class="text-black">标签/数量</view>
				</view>
				<view class="between-style big-hang" v-for="(item,index) in tagList">
					<view v-if="item.enabled" class="center-style" :class="item.ifSelect?'view-bq':'view-bq-no'">{{item.tagName}}</view>
					<view v-if="!item.enabled" class="center-style view-bq-no" style="color: #ABABAB;">{{item.tagName}}</view>
					<view class="view-shu-add" v-if="item.enabled">
						<image :src="`/static/images/consignmentWarehouse/subtract${item.quantity==0?'-none':''}.png`" @click="clickSubtract(item)"></image>
						<view @click="clickOpenInput(index)">{{item.quantity}}{{item.consecutiveType==2&&item.quantity>0?'0':''}}</view>
						<image src="/static/images/consignmentWarehouse/add.png" @click="clickAdd(item)"></image>
					</view>
					<view v-if="!item.enabled" style="font-size: 22rpx;">*当前标签未开通入库</view>
				</view>
			</view>
		</view>
		<addQuantityPop v-if="ifAddQuantityPop" @close="ifAddQuantityPop=false" @quantityCallback="dealQuantityCallback" :min="Number(1)" :max="Number(9999)" :identifyQuantity="Number(tagList[currentTagIndex].quantity)" />
	</view>
</template>

<script setup>
	import { ref } from "vue";
	import { onLoad } from "@dcloudio/uni-app";
	import addQuantityPop from '@/components/addQuantityPop/addQuantityPop.vue';
	import { getCategory2, getConsignCategory } from '@/api/publish/publish.js';

	const quantity = ref(0);
	const tagList = ref([]);
	const oneIndex = ref(null);
	const secondIndex = ref(null);
	const productName = ref('');
	const countLimit = ref(0);
	const remark = ref('');
	const unit = ref('');

	const bigCategoryList = ref([]);
	const littleCategoryList = ref([]);

	const backClick = () => {
		uni.navigateBack({ delta: 1 })
	};

	const getElementAttributes = (index) => {
		if (oneIndex.value == index) return
		oneIndex.value = index;
		secondIndex.value = null;
		littleCategoryList.value = bigCategoryList.value[index].consignContentDTOList || [];
	};

	const clickRate2 = async (index, name) => {
		if (secondIndex.value == index) return
		secondIndex.value = index;
		productName.value = name;

		try {
			uni.showLoading({ title: '加载中...' });
			const category2Res = await getCategory2({ productName: productName.value });
			category2Res.data.forEach(p => {
				p.quantity = 0;
				p.ifSelect = false;
			})
			tagList.value = category2Res.data;
			let firstTagVo = tagList.value[0];
			remark.value = firstTagVo.remark || '';
			unit.value = firstTagVo.unit || '';
			countLimit.value = firstTagVo.count || '';
		} catch (error) {
			console.error("加载分类数据失败:", error);
		} finally {
			uni.hideLoading();
		}
	};

	const tapNext = () => {
		let jumpList = [];
		tagList.value.forEach(p => {
			if (p.ifSelect) {
				jumpList.push({
					productName: p.productName,
					consignCategoryId: p.id,
					productCategoryId: p.productCategoryId,
					consecutiveType: p.consecutiveType,
					tagName: p.tagName,
					count: p.quantity,
					unit: p.unit
				})
			}
		});
		if (jumpList.length === 0) {
			uni.showToast({ icon: 'none', title: '请至少选择一个标签' })
			return
		};
		let objStr = encodeURIComponent(JSON.stringify(jumpList))
		uni.redirectTo({
			url: `/pages/consignmentWarehouse/deliverGoodsDetail/deliverGoodsDetail?objStr=${objStr}`
		})
	};


	const ifAddQuantityPop = ref(false)
	const currentTagIndex = ref(0);
	const clickOpenInput = (index) => {
		currentTagIndex.value = index;
		ifAddQuantityPop.value = true;
	}
	const dealQuantityCallback = (count) => {
		tagList.value[currentTagIndex.value].quantity = count
		tagList.value[currentTagIndex.value].ifSelect = true
	}
	const clickAdd = (item) => {
		item.quantity += countLimit.value;
		item.ifSelect = true;
	};
	const clickSubtract = (item) => {
		if (item.quantity <= 0) {
			return
		} else {
			item.quantity -= countLimit.value;
			if (item.quantity === 0) {
				item.ifSelect = false;
			}
		}
	};

	const dealCsh = async () => {
		try {
			uni.showLoading({ title: '加载中...' });
			const categoryRes = await getConsignCategory();
			bigCategoryList.value = categoryRes.data;

			for (let i = 0; i < bigCategoryList.value.length; i++) {
				let element = bigCategoryList.value[i];
				let consignContentDTOList = element.consignContentDTOList;
				for (let j = 0; j < consignContentDTOList.length; j++) {
					let element2 = consignContentDTOList[j];
					if (element2.selectTag) {
						oneIndex.value = i;
						secondIndex.value = j;
						littleCategoryList.value = consignContentDTOList || [];
						productName.value = element2.productName;
					}
				}
			}
			if (!productName.value) return
			const category2Res = await getCategory2({ productName: productName.value });
			category2Res.data.forEach(p => {
				p.quantity = 0;
				p.ifSelect = false;
			})
			tagList.value = category2Res.data;
			let firstTagVo = tagList.value[0];
			remark.value = firstTagVo.remark || '';
			unit.value = firstTagVo.unit || '';
			countLimit.value = firstTagVo.count || '';
		} catch (error) {
			console.error("加载分类数据失败:", error);
		} finally {
			uni.hideLoading();
		}
	};

	onLoad(() => {
		dealCsh();
	})
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
		justify-content: center;
	}


	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.page-add {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		background: #F8F8F8;

		.view-head {
			width: 100vw;
			height: 228rpx;
			background: #FFFFFF;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 100rpx 28rpx 0;

			.image-close {
				width: 36rpx;
				height: 36rpx;
			}

			.text-tjrk {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				margin-left: 28rpx;
			}

			button {
				// width: 140rpx;
				height: 56rpx;
				background: #FFC400;
				border-radius: 28rpx;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 28rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				margin: 0;

				&:after {
					display: none;
				}
			}

		}

		.view-body {
			width: 100vw;
			display: flex;
			flex-direction: column;
			flex: 1;
			overflow-y: auto;

			.card-box {
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 32rpx 20rpx 0;
				margin: 20rpx 28rpx 0;
				flex-grow: 0;
				flex-shrink: 0;

				.name-h1 {
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}


				.little-hang {
					height: 100rpx;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.big-hang {
					height: 110rpx;
					border-bottom: 1rpx solid #F3F3F3;
				}

				.text-black {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
				}


				.text-grey {
					font-weight: 400;
					font-size: 28rpx;
					color: #ABABAB;
					line-height: 28rpx;
				}

				.text-little-grey {
					font-weight: 400;
					font-size: 22rpx;
					color: #ABABAB;
					line-height: 22rpx;
				}


				.view-bq {
					padding: 16rpx 20rpx;
					background: #FFF0DC;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #BF7D2B;
					line-height: 26rpx;
				}

				.view-bq-no {
					padding: 16rpx 20rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					font-weight: 400;
					font-size: 26rpx;
					color: #2C2E3A;
					line-height: 26rpx;
				}

				.view-shu-add {
					display: flex;
					align-items: center;
					justify-content: space-between;
					width: 214rpx;
					height: 60rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					padding: 0 8rpx;
					font-weight: 600;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;

					image {
						width: 40rpx;
						height: 40rpx;
					}
				}

				.view-rate {
					width: 100%;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					line-height: 26rpx;
					margin-top: 22rpx;
					margin-bottom: 32rpx;

					.view-rate-big {
						width: 100%;
						display: flex;
						flex-direction: row;
						overflow-x: scroll;

						.label-common-big-box {
							display: flex;
							flex-direction: column;
							align-items: center;
							margin-right: 20rpx;
							flex-grow: 0;
							flex-shrink: 0;

							.label-common-big {
								padding: 12rpx 28rpx;
								height: 50rpx;
								border-radius: 12rpx;
								display: flex;
								align-items: center;
								justify-content: center;
								flex-wrap: nowrap;
								flex-shrink: 0
							}

							.label-rate {
								background: #F8F8F8;
								color: #2C2E3A;
							}


							.label-rate-selected {
								background: #FDF1DE;
								color: #B6802B;
							}

							.image-select {
								display: block;
								width: 38rpx;
								height: 16rpx;
								margin-top: 10rpx;
							}
						}
					}

					.view-rate-little {
						height: 110rpx;
						width: 100%;
						background: #F8F8F8;
						display: flex;
						flex-direction: row;
						align-items: center;
						overflow-x: scroll;
						border-radius: 12rpx;

						.label-common {
							height: 50rpx;
							padding: 12rpx 28rpx;
							margin-left: 10rpx;
							margin-right: 10rpx;
							border-radius: 12rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							flex-wrap: nowrap;
							white-space: nowrap;
						}

						.label-rate-little {
							background: #FFFFFF;
							color: #2C2E3A;
						}

						.label-rate-little-selected {
							background: #FDF1DE;
							color: #B6802B;
						}
					}
				}
			}
		}

	}
</style>