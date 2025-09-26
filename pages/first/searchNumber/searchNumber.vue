<template>
	<view class="container-xunhao">
		<view class="view-header-box">
			<view class="view-header1">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<view class="title-xq">一键寻号</view>
				<view class="view-jrsy">今日剩余{{oneKeyTimes}}次</view>
			</view>
			<view class="view-header2">
				<view class="view-pp" @click="clickPipei">
					<view class="text-kpp">{{productName}}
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
				<view class="center-style">
					<view class="wei-tag" :class="item.ifSelect?'wei-tag-select':'wei-tag-unselect'" v-for="(item,index) in weiList" :key="index" @click="clickWeiListOpera(index)">
						{{item.name}}
					</view>
				</view>
				<view class="center-style" @click="popScRef.open()">
					<view class="text-scqb">{{sanTypeList[selectSanIndex]}}</view>
					<image class="image-select" :style="{ transform: ifDown ? 'rotate(0deg)' : 'rotate(180deg)' }" src="/static/images/warehouse/numberDetail/brown-expand.png" />
				</view>
			</view>
		</view>
		<z-paging class="view-body-box" ref="paging" v-model="dataList" :default-page-no="0" :auto="false" :fixed="false" @query="queryList" :refresher-enabled="Boolean(ifFirst)">
			<template #refresher="{ refresherStatus }">
				<customRefresher :status="refresherStatus" />
			</template>
			<template #loadingMoreNoMore>
				<customNomore />
			</template>
			<view class="view-num-box" v-for="(item,index) in dataList" :key="index">
				<view class="num-price-row">
					<view class="number">{{item.number}}</view>
					<view class="price-box">
						<text class="price-label">参考价</text>
						<text class="price-value">¥{{item.referencePrice}}</text>
					</view>
				</view>
				<view class="quality-row">{{item.rateName}}</view>
				<view class="label-title">冠号标签</view>
				<view class="label-list">
					<view class="label-item" v-for="(tag,tagIndex) in item.tagNames" :key="tagIndex">{{tag}}</view>
				</view>
				<view class="operation-row">
					<view class="operation-buttons" @click="clickLxmj(item)">
						<image class="operation-avatar" :src="item?.userInfo?.avatar||'/static/images/profile.png'"></image>
						<text class="operation-text">{{item?.userInfo?.userName}}</text>
						<image class="operation-enter" src="/static/images/user/enter.png"></image>
					</view>
					<label class="operation-label" @click="openPopDiscussNumberDetail(item)">去议价</label>
				</view>
			</view>
		</z-paging>
		<uni-popup ref="popChaxun" type="left" mask-background-color="rgba(248, 248, 248, 0)">
			<view class="pop-chaxun">
				<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
				<view class="view-box">
					<text class="text-xuanze-zi" @click="clickXuanze(index)" v-for="(item,index) in matchSelectList" :key="index">{{item.productName}}</text>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="popScRef" type="right" mask-background-color="rgba(248, 248, 248, 0)" @change="changeMethod">
			<view class="pop-chaxun-sc">
				<image class="image-heijian" src="/static/images/warehouse/numberDetail/white_jian.png"></image>
				<view class="view-box">
					<text class="text-xuanze-zi" @click="clickOperateSc(index)" v-for="(item,index) in sanTypeList" :key="index">{{item}}</text>
				</view>
			</view>
		</uni-popup>
		<NumberDiscussPrice v-if="numberDiscussDetailPop" :numberFirst="numberFirst" @close="closePopDiscussNumberDetail" :productName="productName" :productCategoryId="productCategoryId" />
		<sliderQRcode />
	</view>
</template>

<script setup>
	import { ref, reactive, computed } from 'vue';
	import store from '@/store';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import NumberDiscussPrice from '@/components/numberDetailPop/NumberDiscussPrice.vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';
	import { oneKeySearchNumber, getSearchTimes } from '@/api/product/productTemp.js';
	import { createChatChannel } from '/api/chat/chat.js';

	const userId = computed(() => store.state.user.userId);
	const ifLogin = computed(() => store.state.user.ifLogin);

	const productName = ref('');
	const numberFirst = ref('');
	const productCategoryId = ref('');
	const fuzzyStr = ref('');
	const fuzzyLocation = ref('');
	const keyStr = ref('');
	const ifFirst = ref('');
	const numberDiscussDetailPop = ref(false);

	const oneKeyTimes = ref(0);

	const matchSelectList = ref([{ productCategoryId: BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code, productName: BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.xunhaoName },
		{ productCategoryId: BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.code, productName: BanknoteCaregoryEnum.LOONG_2024_BANKNOTE.xunhaoName }
	]);
	const selectIndex = ref(0);
	const popChaxun = ref(null);

	const weiList = ref([{ name: '全部', code: 0, ifSelect: false }, { name: '头号', code: 1, ifSelect: false }, { name: '尾号', code: 2, ifSelect: false }]);
	const sanTypeList = ref(['综合', '散钞', '散钞带4', '散钞不带4']);
	const ifDown = ref(true);
	const selectSanIndex = ref(0);
	const popScRef = ref(null);

	const paging = ref(null);
	const dataList = ref([]);

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const closePopDiscussNumberDetail = () => {
		numberDiscussDetailPop.value = false;
	};
	const openPopDiscussNumberDetail = (item) => {
		let oppositeUserId = item.userInfo.userId;
		if (oppositeUserId == userId.value) {
			uni.showToast({ icon: 'none', title: '不能向自己发起议价' })
			return;
		}
		numberFirst.value = item.number;
		numberDiscussDetailPop.value = true;
	};
	const clickSearch = () => {
		if (fuzzyStr.value.length < 3) {
			uni.showToast({ title: '号码位数至少3位', icon: 'none' })
			return;
		}
		ifFirst.value = '1';
		paging.value.reload();
	};
	const clickWeiList = (index) => {
		for (let i = 0; i < weiList.value.length; i++) {
			if (index == i) {
				weiList.value[i].ifSelect = true;
				fuzzyLocation.value = weiList.value[i].code;
			} else {
				weiList.value[i].ifSelect = false;
			}
		}
	}
	const clickWeiListOpera = (index) => {
		if (weiList.value[index].ifSelect) {
			return;
		}
		clickWeiList(index);
		if (ifFirst.value == '0') {
			paging.value.reload();
		}
	}

	const clickOperateSc = (index) => {
		selectSanIndex.value = index;
		if (ifFirst.value == '0') {
			paging.value.reload();
		}
		popScRef.value.close();
	}
	const changeMethod = (e) => {
		if (e.show) {
			ifDown.value = false;
		} else {
			ifDown.value = true;
		}
	}

	const clickClearNum = () => {
		fuzzyStr.value = '';
	};
	const clickPipei = () => {
		popChaxun.value.open();
	}
	const clickXuanze = (index) => {
		dealXuanze(index);
		popChaxun.value.close();
	}
	const dealXuanze = (index) => {
		selectIndex.value = index;
		productCategoryId.value = matchSelectList.value[index].productCategoryId;
		productName.value = matchSelectList.value[index].productName;
		dataList.value = [];
	}

	const queryList = async (pageNo, pageSize) => {
		let objBody = {
			productCategoryId: productCategoryId.value,
			fuzzyStr: fuzzyStr.value,
			fuzzyLocation: fuzzyLocation.value,
			keyStr: keyStr.value,
			ifFirst: ifFirst.value
		};
		if (selectSanIndex.value == 0) {
			objBody.onlyLoose = false
		} else {
			objBody.onlyLoose = true
			objBody.tagFilter = selectSanIndex.value - 1;
		}
		oneKeySearchNumber({ pageNum: pageNo, pageSize: pageSize }, objBody).then(res => {
			ifFirst.value = '0';
			getSearchTimes({ keyStr: keyStr.value }, ifLogin.value).then(res => {
				oneKeyTimes.value = res.data.oneKeyTimes;
			})
			if (res.data.hasNext) {
				paging.value.completeByNoMore(res.data.rows, false);
			} else {
				paging.value.completeByNoMore(res.data.rows, true);
			}
		}).catch(res => {
			paging.value.complete(false);
		})
	}

	const clickLxmj = (item) => {
		let oppositeUserId = item.userInfo.userId;
		if (oppositeUserId == userId.value) {
			uni.showToast({
				icon: 'none',
				title: '不能向自己发起聊天'
			})
			return;
		}
		let publishProInfo = {
			"productName": item.productName,
			"totalSellingPrice": item.referencePrice,
			"numStrs": item.number,
			"type": "discuss"
		};
		uni.setStorageSync('publish_pro_info', publishProInfo)
		createChatChannel({ oppositeUserId: item.userInfo.userId }).then(res => {
			const conversationID = 'C2C' + res.data.oppositeChatId;
			uni.navigateTo({
				url: `/TUIKit/components/TUIChat/index?conversationID=${conversationID}`
			});
		})
	};

	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		keyStr.value = systemInfo.deviceId;
		getSearchTimes({ keyStr: keyStr.value }, ifLogin.value).then(res => {
			oneKeyTimes.value = res.data.oneKeyTimes;
		});
		dealXuanze(0);
		clickWeiList(0);
	});
</script>

<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.container-xunhao {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow-y: hidden;

		.view-header-box {
			width: 100vw;
			background: #FFFFFF;
			display: flex;
			flex-direction: column;


			.view-header1 {
				width: 100vw;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				position: relative;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					position: absolute;
					left: 16rpx;
				}

				.title-xq {
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
				}

				.view-jrsy {
					position: absolute;
					right: 28rpx;
					height: 54rpx;
					display: flex;
					align-items: center;
					font-weight: 600;
					font-size: 26rpx;
					color: #ABABAB;

				}
			}

			.view-header2 {
				height: 72rpx;
				margin: 35rpx 28rpx 0;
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
				width: 100vw;
				padding-top: 24rpx;
				padding-bottom: 24rpx;
				display: flex;
				justify-content: space-between;
				background: #FFFFFF;

				.wei-tag {
					flex-grow: 0;
					flex-shrink: 0;
					height: 54rpx;
					margin-left: 28rpx;
					padding-left: 20rpx;
					padding-right: 20rpx;

					border-radius: 28rpx;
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

				.image-select {
					width: 16rpx;
					height: 10rpx;
					margin-right: 28rpx;
					margin-left: 8rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.text-scqb {
					font-weight: 600;
					font-size: 28rpx;
					color: #BF7D2B;
					line-height: 28rpx;
					// margin-right: 28rpx;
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
				margin: 20rpx 28rpx 0;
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
					column-gap: 20rpx;
					row-gap: 12rpx;

					.label-item {
						padding: 12rpx 14rpx;
						border-radius: 12rpx;

						height: 50rpx;
						background: #F8F8F8;
						border-radius: 12rpx;
						display: inline-flex;
						justify-content: center;
						align-items: center;
						font-weight: 400;
						font-size: 24rpx;
						color: #656565;
						line-height: 24rpx;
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
					width: calc(100% + 40rpx);
					height: 76rpx;
					background: rgba(255, 196, 0, 0.08);
					border-radius: 0rpx 0rpx 12rpx 12rpx;

					.operation-buttons {
						display: flex;
						align-items: center;

						.operation-avatar {
							width: 44rpx;
							height: 44rpx;
							border-radius: 100%;
						}

						.operation-text {
							font-weight: 400;
							font-size: 24rpx;
							color: #2C2E3A;
							line-height: 24rpx;
							margin-left: 12rpx;
						}

						.operation-enter {
							width: 16rpx;
							height: 24rpx;
							margin-left: 6rpx;
						}
					}

					.operation-label {
						width: 164rpx;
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
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				height: 50rpx;
				padding-left: 50rpx;
				// padding-right: 20rpx;
				margin-top: 5rpx;
				display: flex;
				align-items: center;
				width: 200rpx;

				// 点击时的样式
				&:active {
					background: #EEEEEE;
				}
			}
		}

		.pop-chaxun-sc {
			display: flex;
			flex-direction: column;

			margin-right: 28rpx;
			margin-top: 358rpx;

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
				margin-left: 180rpx;
			}

			.text-xuanze-zi {
				flex-grow: 0;
				flex-shrink: 0;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				height: 52rpx;
				padding-left: 28rpx;
				margin-top: 5rpx;
				display: flex;
				align-items: center;
				width: 200rpx;

				// 点击时的样式
				&:active {
					background: #EEEEEE;
				}
			}
		}

	}
</style>