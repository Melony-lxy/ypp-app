<template>
	<view class="container">
		<view class="header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="title-xq">查询结果</text>
			</view>
			<view class="all-jieshao">
				<text class="text-ck">{{headTitle}}</text>
				<text class="text-sbd">识别到{{headShuliang}}</text>
				<view>
					<text class="text-jg-mz">总计价格：</text>
					<text class="text-jg-sz" style="font-size: 25rpx;">¥</text>
					<text class="text-jg-sz">{{headPrice}}</text>
				</view>
			</view>
		</view>
		<view class="middle-view">
			<text class="text-gh">冠号</text>
			<text class="text-mc">名称</text>
		</view>
		<view class="view-page-peihao">
			<z-paging ref="pagingMatch" v-model="banknoteNumberGroupVoList" @query="queryList" :fixed="false"
				:default-page-no="0" :default-page-size="10">
				<template #refresher="{refresherStatus}">
					<customRefresher :status="refresherStatus" />
				</template>
				<template #loadingMoreNoMore>
					<customNomore />
				</template>

				<view class="foot1">
					<view v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
						<view class="view-little-box"
							:class="bai.numberType=='1'?'view-little-box1':'view-little-box2'">
							<view class="view-title-box">
								<text class="text-hao1">{{bai.firstNumberWai}}</text>
								<text class="text-hao1" v-if="bai.lastNumberWai">...</text>
								<text class="text-hao1">{{bai.lastNumberWai}}</text>
								<text class="text-ckjg">参考价格</text>
								<text class="text-jiage">¥{{bai.price}}</text>
								<view @click="bai.ifzk=!bai.ifzk" class="view-ckpp">查看匹配
									<image class="image-zk" :src="bai.ifzk?'/static/images/first/suoqi.png':'/static/images/first/zhankai.png'">
									</image>
								</view>
							</view>
							<view class="view-tag-box">
								<text class="text-tag-aa" @click="clickTag(tag.name,tag.introduction)"
									v-for="(tag,index) in bai.tagList">{{tag.name}}</text>
							</view>
						</view>
						<view class="bai-box" v-if="bai.ifzk">
							<view class="view-bai-group view-bai-group-height-1" :class="bai.viewBaiGroup"
								@click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber)">
								<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
								<text class="text-bai-num">共{{bai.banknoteQuantities}}张</text>
								<view class="view-select-box">
									<view class="view-select-quan"></view>
									<text class="text-select">{{bai.selectCount}}张</text>
								</view>
								<text class="text-bai-price">¥{{formatLittleNumber(bai.price)}}</text>
								<text class="text-bai-num">总计价格</text>
							</view>
							<scroll-view class="shi-scroll-view" scroll-x="true" scroll-y="false">
								<view class="shi-scroll">
									<view class="shi-box" v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList"
										:key="indexShi">
										<view class="view-shi-group"
											@click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber)">
											<text class=" text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
										</view>
										<view class="ge-box" :class="shi.geBox">
											<view class="view-ge" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
												<text @click="jumpDetailPop('1',ge.number,'')" class="text-ge"
													:class="ge.textGe">{{ge.twoLast}}</text>
											</view>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>
					</view>
				</view>
			</z-paging>
		</view>
		<view>
			<uni-popup ref="popupTag" type="center">
				<view class="view-popup-tag">
					<text class="text-tag-name">
						{{tagName}}
					</text>
					<text class="text-hanyi">号码含义</text>
					<view class="view-tag-js">{{tagIntroduction}}</view>
					<label class="label-hd" @click="closePopupTag">好的</label>
				</view>
				<image @click="closePopupTag" class="image-guanbi-white" src="/static/images/first/guanbi_white.png">
				</image>
			</uni-popup>
		</view>
		<NumberDetailPop v-if="numberDetailPop==true" @close="closePopNumberDetail" :crownType="numberCrownType"
			:numberFirst="numberFirst" :numberLast="numberLast"></NumberDetailPop>
	</view>
</template>

<script setup>
	import {
		onMounted,
		ref,
		computed
	} from 'vue';
	import store from '@/store';
	// import Pagination from '@/components/page/Pagination.vue';
	import customRefresher from '@/components/custom-refresher/custom-refresher.vue';
	import customNomore from '@/components/custom-nomore/custom-nomore.vue';
	import NumberDetailPop from '@/components/numberDetailPop/NumberDetailPop.vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		matchNumber
	} from '@/api/product/productTemp.js';

	const pagingMatch = ref(null);

	const headTitle = ref('');
	const headShuliang = ref('');
	const headPrice = ref(0);
	const popupTag = ref(null);
	const tagName = ref('');
	const tagIntroduction = ref('');
	const numberDetailPop = ref(false);
	const numberCrownType = ref('');
	const numberFirst = ref('');
	const numberLast = ref('');
	const banknoteNumberGroupVoList = ref([]);
	const searchForm = ref({
		ifFirst: '1',
		keyStr: '',
		crownType: '',
		consecutiveCount: 0,
		numberList: []
	});
	const ifLogin = computed(() => store.state.user.ifLogin);


	// const fetchItems = (pageNum) => {
	// 	// console.log('ifLogin111:' + ifLogin.value);
	// 	return new Promise((resolve) => {
	// 		matchNumber({
	// 			pageNum: pageNum,
	// 			pageSize: pageSize
	// 		}, searchForm.value, ifLogin.value).then(res => {
	// 			// console.log('res: ' + JSON.stringify(res))
	// 			if (res.code == 200) {
	// 				// console.log('进来了！！！')
	// 				const newItems = res.data.rows;
	// 				const otherData = res.data.otherData;
	// 				headShuliang.value = '';
	// 				let count = otherData.count || 0;
	// 				let count10 = otherData.count10 || 0;
	// 				let count100 = otherData.count100 || 0
	// 				if (count > 0) {
	// 					headShuliang.value += (count + '张散钞、');
	// 				}
	// 				if (count10 > 0) {
	// 					headShuliang.value += (count10 + '组标十、');
	// 				}
	// 				if (count100 > 0) {
	// 					headShuliang.value += (count100 + '刀标百、');
	// 				}
	// 				headShuliang.value = headShuliang.value.slice(0, -1);
	// 				headPrice.value = otherData.sumPrice;
	// 				noMoreData.value = !res.data.hasNext;
	// 				resolve(newItems);
	// 			}
	// 		})
	// 	});
	// };

	const queryList = (pageNo, pageSize) => {
		// console.log('pageNo:' + (pageNo));
		// console.log('pageSize:' + pageSize);
		matchNumber({
			pageNum: pageNo,
			pageSize: pageSize
		}, searchForm.value, ifLogin.value).then(res => {
			// console.log('res: ' + JSON.stringify(res))
			if (res.code == 200) {
				const newItems = res.data.rows;
				searchForm.value.ifFirst = '0';

				const otherData = res.data.otherData;
				headShuliang.value = '';
				let count = otherData.count || 0;
				let count10 = otherData.count10 || 0;
				let count100 = otherData.count100 || 0
				if (count > 0) {
					headShuliang.value += (count + '张散钞、');
				}
				if (count10 > 0) {
					headShuliang.value += (count10 + '组标十、');
				}
				if (count100 > 0) {
					headShuliang.value += (count100 + '刀标百、');
				}
				headShuliang.value = headShuliang.value.slice(0, -1);
				headPrice.value = otherData.sumPrice;

				if (res.data.hasNext) {
					pagingMatch.value.completeByNoMore(dealObj(newItems), false);
				} else {
					pagingMatch.value.completeByNoMore(dealObj(newItems), true);
				}
			}
		}).catch(res => {
			pagingMatch.value.complete(false);
		})
	};


	// 格式化函数：固定位数，补0
	// 格式化函数：固定位数，补0
	const formatNumber = (wei, num) => {
		return num.toString().padStart(wei, '0');
	};
	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};
	const jumpDetailPop = (crownType, first, last) => {
		numberCrownType.value = crownType;
		numberFirst.value = first;
		numberLast.value = last;
		// console.log('进来了跳转')
		numberDetailPop.value = true;
	};
	const closePopNumberDetail = () => {
		// console.log('进来了跳转222')
		numberDetailPop.value = false;
	};
	const clickTag = (name, introduction) => {
		popupTag.value.open();
		tagName.value = name;
		tagIntroduction.value = introduction;
	};
	const closePopupTag = () => {
		popupTag.value.close()
	}



	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	onLoad((options) => {

		uni.getSystemInfo({
			success: (res) => {
				searchForm.value.keyStr = res.deviceId;;
			},
		});

		if (options) {
			let obj = JSON.parse(decodeURIComponent(options.objStr));
			searchForm.value.crownType = obj.crownType;
			searchForm.value.consecutiveCount = obj.joinNum;
			searchForm.value.numberList = obj.numberList;
			headTitle.value = obj.typeName;
		}

	});

	const dealObj = (obj) => {
		let banknoteNumberGroupList = obj;
		let tempList = [];
		banknoteNumberGroupList.forEach((group) => {
			let groupVo = group.loongBanknoteNumberVo;
			const selectSet = new Set(group.selectedNumberList);
			let firstNumber = groupVo.firstNumber;
			let numberList = groupVo.numberList || [];
			let banknoteQuantities = numberList.length || 0;
			let sliceNum1 = parseInt(firstNumber.slice(1, -1), 10);
			const ownerSet = new Set(numberList);
			let viewBaiGroup = '';
			let textBaiName = '';
			if (banknoteQuantities == 0) {
				viewBaiGroup = 'view-bai-group2';
				textBaiName = 'text-bai-name3';
			} else if (banknoteQuantities > 0 && banknoteQuantities < 100) {
				viewBaiGroup = 'view-bai-group2';
				textBaiName = 'text-bai-name2';
			} else if (banknoteQuantities == 100) {
				viewBaiGroup = 'view-bai-group1';
				textBaiName = 'text-bai-name1';
			} else {

			}
			// console.log('gruop.selectedNumberList.length:'+gruop.selectedNumberList.length)
			const banknoteNumberGroupVo = {
				"firstNumberWai": group.firstNumber,
				"lastNumberWai": group.lastNumber,
				"numberType": group.numberType,
				"tagList": group.tagList,
				"firstNumber": firstNumber,
				"lastNumber": groupVo.lastNumber,
				"banknoteQuantities": banknoteQuantities,
				"price": group.price || 0,
				"viewBaiGroup": viewBaiGroup,
				"textBaiName": textBaiName,
				"ifzk": false,
				"selectCount": group.selectedNumberList.length,
				"banknoteNumberTenGroupList": [],
				"banknoteTenBoxGroupList": [],
			};
			for (let ten = 0; ten < 10; ten++) {
				let sliceNum2 = sliceNum1 + ten;
				let nineTop = 'J' + formatNumber(8, sliceNum2);
				let tenStr = (ten * 10 + 1) + '-' + ((ten + 1) * 10)
				const banknoteNumberTen = {
					"tenNumber": tenStr,
					"firstNumber": 'J' + formatNumber(9, sliceNum2 * 10 + 1),
					"lastNumber": 'J' + formatNumber(9, sliceNum2 * 10 + 10),
					"nineTop": nineTop,
					"banknoteQuantities": 0,
					"textShi": '',
					"geBox": '',
					"viewGe": '',
					"ifSelectShi": false,
					"numberList": []
				};


				for (let ge = 0; ge < 10; ge++) {
					let twoLast = formatNumber(2, ten * 10 + ge + 1);
					if (twoLast == '100') {
						twoLast = '00';
					}
					let number = 'J' + formatNumber(9, sliceNum2 * 10 + 1 + ge);
					const ifExist = ownerSet.has(number);
					const ifSelect = selectSet.has(number);
					if (ifExist) {
						banknoteNumberTen.banknoteQuantities++;
					}
					// }
					const numberVo = {
						"number": number,
						"oneLast": ge + 1,
						"twoLast": twoLast,
						"ifExist": ifExist,
						"ifSelect": ifSelect,
						"ifSelectGe": false,
						"textGe": ''
					}
					banknoteNumberTen.numberList.push(numberVo);
				}
				let textShi = '';
				let geBox = '';
				let ifFull = 0;
				if (banknoteNumberTen.banknoteQuantities == 0) {
					textShi = 'text-shi3';
					geBox = 'ge-box2';
					ifFull = 3;
				} else if (banknoteNumberTen.banknoteQuantities > 0 &&
					banknoteNumberTen.banknoteQuantities < 10) {
					textShi = 'text-shi2';
					geBox = 'ge-box2';
					ifFull = 2;
				} else if (banknoteNumberTen.banknoteQuantities == 10) {
					textShi = 'text-shi1';
					geBox = 'ge-box1';
					ifFull = 1;
				} else {

				}
				banknoteNumberTen.textShi = textShi;
				banknoteNumberTen.geBox = geBox;

				banknoteNumberTen.numberList.forEach((numberVo) => {
					if (ifFull == 1) {
						if (numberVo.ifSelect) {
							numberVo.textGe = 'text-ge1-select';
						} else {
							numberVo.textGe = 'text-ge1';
						}
					} else if (ifFull == 3) {
						if (numberVo.ifSelect) {
							numberVo.textGe = 'text-ge3-select';
						} else {
							numberVo.textGe = 'text-ge3';
						}
					} else if (ifFull == 2) {
						if (numberVo.ifExist && numberVo.ifSelect) {
							numberVo.textGe = 'text-ge2-select';
						} else if (numberVo.ifExist && !numberVo.ifSelect) {
							numberVo.textGe = 'text-ge2';
						} else if (!numberVo.ifExist && numberVo.ifSelect) {
							numberVo.textGe = 'text-ge3-select';
						} else if (!numberVo.ifExist && !numberVo.ifSelect) {
							numberVo.textGe = 'text-ge3';
						} else {

						}
					} else {

					}


				});
				banknoteNumberGroupVo.banknoteNumberTenGroupList.push(banknoteNumberTen);
				if (banknoteNumberTen.banknoteQuantities > 0) {
					banknoteNumberGroupVo.banknoteTenBoxGroupList.push(banknoteNumberTen);
				}
			}
			tempList.push(banknoteNumberGroupVo);
		});

		return tempList;

	};

</script>


<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;


		.header {
			width: 750rpx;
			height: 376rpx;
			background: #FFFFFF;
			// border: 1rpx solid green;

			.header-little {
				width: 750rpx;
				height: 60rpx;
				margin-top: 118rpx;
				display: flex;
				align-items: center;
				// justify-content: space-between;
				// border: 1rpx solid red;
				padding-left: 16rpx;
				padding-right: 28rpx;

				.back-button {
					width: 48rpx;
					height: 48rpx;
					// margin-left: 16rpx;
				}

				.title-xq {
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					width: 100%;
					position: absolute;
					left: 0;
					text-align: center;
					pointer-events: none;
				}

			}

			.all-jieshao {
				width: 750rpx;
				height: 178rpx;
				background: linear-gradient(180deg, #FAECB8 0%, #FEFBEF 100%);
				border-radius: 12rpx 12rpx 0rpx 0rpx;
				margin-top: 17rpx;
				padding-left: 28rpx;
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				justify-content: center;

				.text-ck {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
				}

				.text-sbd {
					display: block;
					margin-top: 16rpx;
					margin-bottom: 20rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
				}

				.text-jg-mz {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
				}

				.text-jg-sz {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #EA3752;
					line-height: 24rpx;
				}
			}

		}

		.middle-view {
			width: 750rpx;
			height: 72rpx;
			background: #F8F8F8;
			display: flex;
			align-items: center;

			.text-gh {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-left: 28rpx;
			}

			.text-mc {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-left: 156rpx;
			}
		}

		.view-page-peihao {
			flex: 1;
			width: 750rpx;
			display: flex;
			overflow-y: hidden;
			overflow-x: hidden;
		}

		.foot1 {
			width: 750rpx;
			padding-bottom: 50rpx;
			// border-top: 1rpx solid #D8D8D8;
			overflow-x: hidden;
			.view-little-box1 {
				height: 266rpx;
			}

			.view-little-box2 {
				height: 332rpx;
			}

			.view-little-box {
				width: 750rpx;
				background: #FFFFFF;
				border-bottom: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;

				.view-title-box {
					width: 203rpx;
					// flex: 0 0 203rpx;
					height: 100%;
					padding-left: 24rpx;
					border-right: 1rpx solid #D8D8D8;
					display: flex;
					flex-direction: column;
					align-items: flex-start;
					justify-content: center;

					.text-hao1 {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						display: flex;
						// border: 1rpx solid green;
						// height: 40rpx;
						justify-content: center;
						align-items: center;
					}

					.text-ckjg {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 24rpx;
					}

					.text-jiage {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 34rpx;
						color: #EA3342;
						line-height: 34rpx;
						margin-top: 8rpx;
					}

					.view-ckpp {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #FFC400;
						line-height: 28rpx;
						margin-top: 20rpx;

						.image-zk {
							height: 16rpx;
							width: 24rpx;
						}
					}


				}

				.view-tag-box {
					// flex: 0 0 546rpx;
					width: 546rpx;
					height: 100%;
					// border: 1rpx solid green;
					display: flex;
					flex-wrap: wrap;
					align-content: flex-start;
					// justify-content: flex-start;
					// padding: 50rpx 36rpx;

					.text-tag-aa {
						// margin-left: 32rpx;
						height: 50rpx;
						display: flex;
						flex-wrap: nowrap;
						align-items: center;
						justify-content: center;
						background: #F8F8F8;
						border-radius: 12rpx;
						padding: 5rpx 20rpx;
						margin-top: 10rpx;
						margin-left: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3B;
						line-height: 26rpx;
					}
				}
			}



			.bai-box {
				height: 412rpx;
				width: 750rpx;

				margin-bottom: 22rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;
				overflow-x: hidden;

				.view-bai-group-height-1 {
					height: 410rpx;
				}


				.view-bai-group {
					flex: 0 0 202rpx;

					// height: 145rpx;
					// border-right: 1rpx solid #D8D8D8;
					display: flex;
					flex-direction: column;
					justify-content: center;
					// align-items: center;
					padding-left: 24rpx;
					align-items: flex-start;

					.text-bai-name {
						display: block;
						// margin-top: 100rpx;
						// margin-left: 24rpx;
						width: 156rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: center;
						font-style: normal;
					}

					.text-bai-num {
						display: block;
						// width: 156rpx;
						// margin-left: 24rpx;
						margin-top: 12rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: center;
						font-style: normal;
					}

					.text-bai-price {
						display: block;
						// margin-left: 24rpx;
						margin-top: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 34rpx;
						color: #EA3752;
						line-height: 24rpx;
						text-align: center;
					}

					.view-select-box {
						margin-top: 28rpx;
						display: flex;
						flex-direction: row;
						align-items: center;
						// justify-content: center;
						// border-style: solid;

						.view-select-quan {
							// margin-left: 24rpx;
							width: 44rpx;
							height: 24rpx;
							border: 4rpx solid #FFC400;
							border-radius: 50%;
						}

						.text-select {
							display: block;
							margin-left: 5rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
						}
					}

				}

				.shi-scroll-view {
					width: 546rpx;
					// height: 100%;
					white-space: nowrap;
					overflow-x: scroll;
					overflow-y: hidden;
				}

				.shi-scroll {
					height: 412rpx;
					overflow-x: scroll;
					// flex: 0 0 546rpx;
					width: 546rpx;
					display: flex;
					

					.shi-box {
						height: 410rpx;
						flex: 0 0 182rpx;

						// .view-shi-group1 {
						// 	height: 85rpx;
						// 	border-bottom: 1rpx solid #D8D8D8;
						// }

						// .view-shi-group2 {
						// 	height: 142rpx;
						// }

						.view-shi-group {
							width: 182rpx;
							height: 85rpx;
							border-bottom: 1rpx solid #D8D8D8;

							border-left: 1rpx solid #D8D8D8;
							display: flex;
							align-items: center;
							justify-content: space-around;

							.text-shi {
								display: flex;
								align-items: center;
								justify-content: center;
								width: 122rpx;
								height: 56rpx;
								border-radius: 8rpx;
							}
						}

						.ge-box {
							width: 182rpx;
							height: 325rpx;
							display: flex;
							flex-direction: column;
							flex-wrap: wrap;
							border-left: 1rpx solid #D8D8D8;

							.view-ge {
								width: 90rpx;
								height: 65rpx;
								display: flex;
								align-items: center;
								justify-content: center;

								.text-ge {
									display: flex;
									align-items: center;
									justify-content: center;
									width: 66rpx;
									height: 36rpx;
									font-family: PingFangSC, PingFang SC;
									font-weight: 500;
									font-size: 28rpx;
								}
							}
						}
					}
				}
			}

			//百盒子全满
			.view-bai-group1 {
				background: rgba(255, 196, 0, 0.06)
			}

			//百盒子0到99
			.view-bai-group2 {
				background: #FFFFFF;
			}

			//十全满
			.text-shi1 {
				background: rgba(255, 196, 0, 0.06);
				color: #C8882F;
			}

			//十1到9
			.text-shi2 {
				background: #F8F8F8;
				color: #2C2E3A;
			}

			//十0
			.text-shi3 {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
			}

			//个盒子全满
			.ge-box1 {
				background: rgba(255, 196, 0, 0.06)
			}

			//个盒子0到99
			.ge-box2 {
				background: #FFFFFF;
			}

			//百全满文字
			.text-bai-name1 {
				color: #C8882F;
			}

			//百1到99文字
			.text-bai-name2 {
				color: #2C2E3A;
			}

			//百0文字
			.text-bai-name3 {
				color: #1FADF3;
			}


			//十全满
			.text-ge1 {
				color: #2C2E3A;
			}

			//十1到9
			.text-ge2 {
				background: #FFFFFF;
				color: #2C2E3A;
			}

			//十0
			.text-ge3 {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
			}

			//十全满选择
			.text-ge1-select {
				color: #2C2E3A;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

			//十1到9选择
			.text-ge2-select {
				background: #FFFFFF;
				color: #2C2E3A;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

			//十0选择
			.text-ge3-select {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

		}

		.image-guanbi-white {
			height: 56rpx;
			width: 56rpx;
			margin-left: 300rpx;
			margin-top: 56rpx;
		}

		.view-popup-tag {
			width: 674rpx;
			height: 848rpx;
			// border-style: solid;
			background-image: url('/static/images/first/bottom_iamge.png');
			background-size: cover;
			background-position: center;
			display: flex;
			flex-direction: column;
			align-items: center;

			// .image-zs{
			// 	width: 254rpx;
			// 	height: 18rpx;
			// }
			.text-tag-name {
				height: 40rpx;
				width: auto;
				margin-top: 56rpx;
				padding-left: 66rpx;
				padding-right: 66rpx;
				// border: 1rpx solid red;
				background-image: url('/static/images/first/zhuangshi.png');
				background-size: 100% 18rpx;
				background-position: center;
				background-repeat: no-repeat;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 40rpx;
				color: #B6802B;
				line-height: 40rpx;

				display: flex;
				// align-items: center;
				// justify-content: center;
			}

			.text-hanyi {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 24rpx;
				color: #B6802B;
				line-height: 24rpx;
				margin-top: 36rpx;
				margin-bottom: 10rpx;
				margin-left: -440rpx;
			}

			.view-tag-js {
				width: 538rpx;
				height: 352rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 44rpx;
				text-align: justify;
				font-style: normal;
				// border: 1rpx solid red;

			}

			.label-hd {
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 112rpx;
				padding-bottom: 10rpx;
				background-image: url('/static/images/first/good_image.png');
				background-size: cover;
				background-position: center;
				width: 446rpx;
				height: 208rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #B6802B;
				line-height: 34rpx;
			}

		}
	
	}
</style>