<template>
	<view class="container-xunhao">
		<view class="view-header-box">
			<view class="view-header1">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<view class="title-xq">一键寻号</view>
			</view>
			<view class="view-header2">
				<view class="view-pp" @click="clickPipei">
					<view class="text-kpp">{{matchSelectList[selectIndex].productName}}
						<image class="image-kpp" src="/static/images/warehouse/numberDetail/up_down_blue.png"></image>
					</view>
				</view>
				<view class="view-input">
					<image class="image-search" src="/static/images/warehouse/numberDetail/search.png"></image>
					<input v-model="fuzzyStr" type="text" maxlength="10" class="number-serach-input" confirm-type="search" @confirm="clickSearch" placeholder="输入至少3位号码" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 500;font-size: 26rpx;color: #C2C2C2;line-height: 26rpx; margin-left: 15rpx;" />
					<image v-if="fuzzyStr" @click="clickClearNum" class="image-clear" src="/static/images/warehouse/numberDetail/num-clear.png"></image>
					<image class="image-split-line" src="/static/images/warehouse/numberDetail/split-line.png"></image>
					<text class="text-search" @click="clickSearch">搜索</text>
				</view>
			</view>
			<view class="view-header3">
				<view class="wei-tag" :class="item.ifSelect?'wei-tag-select':'wei-tag-unselect'" v-for="(item,index) in weiList" :key="index" @click="clickWeiList(index)">
					{{item.name}}
				</view>
			</view>
		</view>
		<view class="view-body-box">
			<z-paging ref="paging" v-model="dataList" :default-page-no="0" :default-page-size="10" :fixed="false" @query="queryList">
				<template #refresher="{ refresherStatus }">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>
				<view class="view-num-box" v-for="(item,index) in dataList" :key="index">
					<!-- 第一行：号码和价格 -->
					<view class="num-price-row">
						<view class="number">J012345678</view>
						<view class="price-box">
							<text class="price-label">参考价</text>
							<text class="price-value">¥600000</text>
						</view>
					</view>

					<!-- 第二行：品相 -->
					<view class="quality-row">无评级全品</view>

					<!-- 第三行：标签标题 -->
					<view class="label-title">冠号标签</view>

					<!-- 第四行：标签列表 -->
					<view class="label-list">
						<view class="label-item" v-for="i in 10" :key="i">带4</view>
					</view>

					<!-- 第五行：操作区域 -->
					<view class="operation-row">
						<view class="operation-buttons">
							<image class="operation-avatar" src="/static/images/profile.png"></image>
							<text class="operation-text">无坚不摧的连长82</text>
							<image class="operation-enter" src="/static/images/user/enter.png"></image>
						</view>
						<label class="operation-label">去确认商品信息</label>
					</view>
				</view>
			</z-paging>
		</view>
		<view>
			<uni-popup ref="popChaxun" type="left" mask-background-color="rgba(248, 248, 248, 0)">
				<view class="pop-chaxun">
					<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
					<view class="view-box">
						<text class="text-xuanze-zi" @click="clickXuanze(index)" v-for="(item,index) in matchSelectList" :key="index">{{item.productName}}</text>
					</view>
				</view>
			</uni-popup>
		</view>
		<sliderQRcode />
	</view>
</template>

<script setup>
	import { ref, reactive, computed } from 'vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';

	const fuzzyStr = ref('');
	const matchSelectList = ref([{ productCategoryId: BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code, productName: BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.xunhaoName },
		{ productCategoryId: BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code, productName: BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.xunhaoName }
	]);
	const weiList = ref([{ name: '全部', code: 0, ifSelect: true }, { name: '头号', code: 1, ifSelect: false }, { name: '尾号', code: 2, ifSelect: false }]);
	const selectIndex = ref(0);
	const popChaxun = ref(null);

	const paging = ref(null);
	const dataList = ref([]);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickSearch = () => {
		if (fuzzyStr.value.length < 3) {
			uni.showToast({
				title: '号码位数至少3位',
				icon: 'none'
			})
			return;
		}
	};
	const clickWeiList = (index) => {
		for (let i = 0; i < weiList.value.length; i++) {
			if (index == i) {
				weiList.value[i].ifSelect = true;
			} else {
				weiList.value[i].ifSelect = false;
			}
		}
	}

	const clickClearNum = () => {
		fuzzyStr.value = '';
	};
	const clickPipei = () => {
		popChaxun.value.open();
	}
	const clickXuanze = (index) => {
		selectIndex.value = index;
		popChaxun.value.close();
	}

	const queryList = async (pageNo, pageSize) => {

		// let objData = {
		// 	productCategoryId: productCategoryId.value,
		// 	type: selectTab.value,
		// 	crownType: crownType.value,
		// 	tagCategoryList: tagMapList.value,
		// 	priceSort: selectSortIndex.value,
		// 	pageNo: pageNo,
		// 	pageSize: pageSize
		// }
		// // console.log(JSON.stringify(objData))
		// hotspotQuery(objData).then(res => {
		// 	// console.log(JSON.stringify(res))
		// 	if (res.data.hasNext) {
		// 		paging.value.completeByNoMore(res.data.rows, false);
		// 	} else {
		// 		paging.value.completeByNoMore(res.data.rows, true);
		// 	}
		// }).catch(res => {
		// 	paging.value.complete(false);
		// })
		paging.value.completeByNoMore([1, 2, 3, 4, 5, 6, 7, 8, 9, 0], false);

	}
</script>

<style scoped lang="scss">
	.container-xunhao {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow-y: hidden;

		.view-header-box {
			width: 750rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;

			.view-header1 {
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

				.title-xq {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					margin-left: 244rpx;
				}
			}

			.view-header2 {
				width: 694rpx;
				height: 72rpx;
				margin-top: 35rpx;
				margin-left: 28rpx;
				display: flex;
				flex-direction: row;
				align-items: center;

				.view-pp {
					display: flex;
					align-items: center;
					left: 28rpx;

					.image-kpp {
						width: 20rpx;
						height: 24rpx;
						margin-left: 4rpx;
					}

					.text-kpp {
						margin-left: 2rpx;
						font-weight: 600;
						font-size: 30rpx;
						color: #1FADF3;
						line-height: 30rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}
				}


				.view-input {
					position: relative;
					flex: 1;
					display: flex;
					flex-direction: row;
					align-items: center;
					background: #F8F8F8;
					border-radius: 12rpx;
					margin-left: 22rpx;
					// border: 1rpx solid red;

					.image-search {
						width: 28rpx;
						height: 28rpx;
						position: absolute;
						left: 20rpx;
					}

					.image-clear {
						width: 84rpx;
						height: 72rpx;
						padding: 22rpx 28rpx;
					}

					.image-split-line {
						width: 2rpx;
						height: 68rpx;
						margin-top: 2rpx;
						margin-bottom: 2rpx;
					}

					.number-serach-input {
						height: 72rpx;
						padding-left: 64rpx;
						flex: 1;
						font-weight: 500;
						font-size: 26rpx;
						line-height: 26rpx;
					}

					.text-search {
						font-weight: 500;
						font-size: 30rpx;
						color: #FFC400;
						line-height: 30rpx;
						width: 108rpx;
						height: 72rpx;
						display: flex;
						align-items: center;
						justify-content: center;
					}
				}



			}

			.view-header3 {
				width: 750rpx;
				// height: 56rpx;
				padding-top: 24rpx;
				padding-bottom: 24rpx;
				display: flex;
				flex-direction: row;
				overflow-x: scroll;
				background: #FFFFFF;

				.wei-tag {
					flex-grow: 0;
					flex-shrink: 0;
					height: 54rpx;
					margin-left: 28rpx;
					padding-left: 20rpx;
					padding-right: 20rpx;

					border-radius: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 26rpx;

					line-height: 26rpx;
					display: flex;
					justify-content: center;
					align-items: center;
				}

				.wei-tag-select {
					background: #FFF0DC;
					color: #BF7D2B;
				}

				.wei-tag-unselect {
					background: #F8F8F8;
					color: #2C2E3A;
				}
			}
		}

		.view-body-box {
			flex-grow: 0;
			flex-shrink: 0;
			flex: 1;
			overflow-y: auto;
			display: flex;
			flex-direction: column;
			background: #F8F8F8;

			.view-num-box {
				margin-top: 20rpx;
				margin-left: 28rpx;
				width: 694rpx;
				// height: 372rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);
				border-radius: 12rpx;
				padding: 28rpx 20rpx 0;


				// 号码和价格行
				.num-price-row {
					display: flex;
					justify-content: space-between;
					align-items: center;


					.number {
						font-weight: 600;
						font-size: 32rpx;
						color: #2C2E3A;
						line-height: 32rpx;
					}

					.price-box {
						display: flex;
						align-items: center;

						.price-label {
							font-weight: 600;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
						}

						.price-value {
							font-weight: 600;
							font-size: 34rpx;
							color: #FF5500;
							line-height: 28rpx;
						}
					}
				}

				// 品相行
				.quality-row {
					display: inline-flex;
					justify-content: center;
					align-items: center;
					margin-top: 18rpx;
					padding: 4rpx 14rpx;
					background: #FFF0DC;
					border-radius: 16rpx;
					font-weight: 400;
					font-size: 22rpx;
					color: #BF7D2B;
					line-height: 22rpx;
					width: auto;
				}

				// 标签标题
				.label-title {
					margin-top: 16rpx;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				// 标签列表
				.label-list {
					margin-top: 12rpx;
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					// gap: 8rpx;

					.label-item {
						padding: 12rpx 14rpx;
						border-radius: 12rpx;
						margin-left: 20rpx;
						margin-top: 12rpx;

						height: 50rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						display: inline-flex;
						justify-content: center;
						align-items: center;
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 26rpx;
					}
				}
				
				
				
				
				// 操作区域
				.operation-row {
					margin-top: 16rpx;
					margin-left: -20rpx;
					padding: 12rpx 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;

					width: 694rpx;
					height: 76rpx;
					background:rgba(255, 196, 0, 0.08);
					border-radius: 0rpx 0rpx 12rpx 12rpx;

					.operation-buttons {
						display: flex;
						align-items: center;

						.operation-avatar{
							width: 44rpx;
							height: 44rpx;
						}
						.operation-text{
							font-weight: 400;
							font-size: 24rpx;
							color: #2C2E3A;
							line-height: 24rpx;
							margin-left: 12rpx;
						}
						.operation-enter{
							width: 16rpx;
							height: 24rpx;
							margin-left: 6rpx;
						}
					}
					.operation-label{
						width: 228rpx;
						height: 52rpx;
						background: #FFC400;
						border-radius: 28rpx;
						font-weight: 600;
						font-size: 28rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						display: flex;
						justify-content: center;
						align-items: center;
					}
				}
			}
		}

		.pop-chaxun {
			// width: 220rpx;
			display: flex;
			flex-direction: column;

			margin-left: 28rpx;
			margin-top: 270rpx;

			.view-box {
				background: #F8F8F8;
				box-shadow: 0rpx 10rpx 16rpx 0rpx rgba(44, 46, 59, 0.16);
				border-radius: 8rpx;
				display: flex;
				flex-direction: column;
				padding-top: 20rpx;
				padding-bottom: 20rpx;
				margin-top: -2rpx;

			}

			.image-heijian {
				width: 20rpx;
				height: 14rpx;
				margin-left: 50rpx;
			}

			.text-xuanze-zi {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				height: 50rpx;
				padding-left: 20rpx;
				padding-right: 20rpx;
				margin-top: 5rpx;
				display: flex;
				align-items: center;

				// 点击时的样式
				&:active {
					background: #EEEEEE;
				}
			}
		}


	}
</style>