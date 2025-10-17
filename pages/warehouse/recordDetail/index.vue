<template>
	<view class="container">
		<image @click="clickBack" class="back-button" src="/static/images/head/product_back.png" />
		<view class="header">
			<image class="image-image" :src="imageSrc" mode="aspectFit"/>
		</view>
		<view class="middle">
			<view class="middle-text-name">{{recordObj.productName}}</view>
			<text v-if="opType==2" class="middle-shz">审核中…</text>
			<text v-if="opType==0||opType==2" class="middle-text-num">实际入库数量 {{recordObj.count}}</text>
			<text v-if="opType==1" class="middle-text-num">实际删除数量 {{recordObj.count}}</text>
			<text class="middle-text-time">{{recordObj.opDateTime}}</text>
			<view v-if="opType!=2" class="middle-text-bz">备注：{{recordObj.remark}}</view>
			<view v-if="recordObj.repeatDesc" class="text-repeat-desc">{{recordObj.repeatDesc||''}}</view>
		</view>
		<view class="view-ppcg" v-if="recordObj.matchSuccessList&&recordObj.matchSuccessList.length>0">
			<text class="text-ppcg-mc">匹配成功冠号</text>
			<view class="view-ph-list-box">
				<view class="view-ph-list" v-for="item in recordObj.matchSuccessList">
					<text class="text-aa">{{item.type=='2'?'标十':'标百'}}</text>
					<text class="text-bb">{{item.firstNumber}}…{{item.lastNumber}}</text>
				</view>
			</view>
			<image class="image-ppcg" src="/static/images/warehouse/record/ppcg.png"></image>
		</view>
		<text class="leg-text-name">冠号详情</text>
		<view class="leg" v-if="recordObj.opType==0&&recordObj.repeatNumbers.length>0">
			<text class="leg-text-num">重复号码：{{recordObj.repeatNumbers.length}}张</text>
			<text class="leg-text-more">更多</text>
			<image @click="showAll" class="image-fold" src="/static/images/warehouse/record/fold.png" />
			<view class="view-repeat">
				<text class="repeat-text-number" v-for="item in displayedNumbers">{{item}}</text>
			</view>
		</view>
		<view class="foot1" v-if="banknoteNumberGroupVoList&&banknoteNumberGroupVoList.length>0">
			<view class="bai-box" v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
				<view class="view-bai-group" :class="bai.viewBaiGroup" @click="jumpDetailPop('3',bai.firstNumber,bai.lastNumber,true)">
					<text class="text-bai-name" :class="bai.textBaiName">{{bai.firstNumber}}</text>
					<text class="text-bai-num">{{bai.banknoteQuantities}}张</text>
					<view class="view-select-box">
						<view class="view-select-quan"></view>
						<text class="text-select">{{bai.selectCount}}张</text>
					</view>
					<!-- <text class="text-bai-price">{{formatLittleNumber(bai.price)}}</text>
					<text class="text-bai-num">总计价格</text> -->
				</view>
				<view class="shi-scroll">
					<view class="shi-box" v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList" :key="indexShi">
						<view class="view-shi-group" @click="jumpDetailPop('2',shi.firstNumber,shi.lastNumber,shi.banknoteQuantities>0)">
							<text class="text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
						</view>
						<view class="ge-box" :class="shi.geBox">
							<view class="view-ge" @click="jumpDetailPop('1',ge.number,'',ge.ifExist)" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
								<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="view-lie-real" v-if="templateDataList&&templateDataList.length>0">
			<view class="view-bg" style="background: #F8F8F8;position: sticky;top:0;font-weight: 400;font-size: 24rpx;color: #ABABAB;line-height: 24rpx;">
				<view class="view-flex">行号</view>
				<view class="view-flex">龙钞/蛇钞</view>
				<view class="view-flex">起始号</view>
				<view class="view-flex">数量</view>
				<view class="view-flex">购买价格(可不填)</view>
			</view>
			<view class="view-bg" :style="{ background: index % 2 === 0 ? '#FFFFFF' : '#FFFBE9' }" v-for="(item, index) in templateDataList" :key="index">
				<view class="view-flex">{{ index + 1 }}</view>
				<view class="view-flex">{{item.productName}}</view>
				<view class="view-flex">{{item.startNo}}</view>
				<view class="view-flex">{{item.count}}</view>
				<view class="view-flex"></view>
			</view>
		</view>
		<NumberDetailPop v-if="numberDetailPop==true" @close="closePopNumberDetail" :productName="recordObj.productName" :productCategoryId="productCategoryId" :crownType="numberCrownType" :numberFirst="numberFirst" :numberLast="numberLast" :ifBeizhu="ifBeizhu"></NumberDetailPop>
	</view>
	<view class="container-huabu">
		<canvas canvas-id="myCanvas" style="width: 750rpx; height: 750rpx;" @touchstart="handleCanvasTouchStart"></canvas>
		<!-- <image v-if="imagePath" :src="imagePath" style="width: 200rpx; height: 200rpx; border: 1rpx solid red; background: red;" /> -->
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { productWarehousingRecordDetailById } from '@/api/product/productTemp.js';
	import NumberDetailPop from '@/components/numberDetailPop/NumberDetailPop.vue';
	const recordDetailId = ref('');
	const opType = ref('');
	const productCategoryId = ref('');
	const recordObj = ref({
		imageUrls: [],
		repeatNumbers: [],
		matchSuccessList: []
	});
	const imageSrc = ref('');
	const numTemList = ref([]);
	const showAllFlag = ref(false);

	const numberDetailPop = ref(false);
	const numberCrownType = ref('');
	const numberFirst = ref('');
	const numberLast = ref('');
	const ifBeizhu = ref(false);

	const jumpDetailPop = (crownType, first, last, ifbz) => {
		numberCrownType.value = crownType;
		numberFirst.value = first;
		numberLast.value = last;
		ifBeizhu.value = ifbz;
		// console.log('进来了跳转:'+ifbz)
		numberDetailPop.value = true;
	};
	const closePopNumberDetail = () => {
		// console.log('进来了跳转222')
		numberDetailPop.value = false;
	};
	const handleCanvasTouchStart = () => {

	};

	// 计算显示的数字数量
	const displayedNumbers = computed(() => {
		const numbers = recordObj.value.repeatNumbers || [];
		return showAllFlag.value ? numbers : numbers.slice(0, 9);
	});
	const banknoteNumberGroupVoList = ref([]);
	const templateDataList = ref([]);
	// 格式化函数：固定位数，补0
	const formatNumber = (wei, num) => {
		return num.toString().padStart(wei, '0');
	};
	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	// 点击按钮时切换显示状态
	const showAll = () => {
		// console.log('进来了');
		showAllFlag.value = !showAllFlag.value;
		// console.log('displayedNumbers:' + JSON.stringify(displayedNumbers.value))
	};

	// 生成图片
	const generateImage = () => {
		const ctx = uni.createCanvasContext('myCanvas');
		// 设置背景颜色为白色
		ctx.setFillStyle('#F8F8F8');
		ctx.fillRect(0, 0, 750, 750);
		// 绘制文字
		ctx.setFillStyle('#2C2E3A'); // 文字颜色
		ctx.setFontSize(14); // 字体大小

		const maxNumbersPerRow = 4; // 每行绘制 10 个号码
		const margin = 1; // 每个号码之间的间距
		const numberWidth = 90; // 假设每个号码的宽度为 50rpx
		const numberHeight = 14; // 假设每个号码的高度为 30rpx

		let x = 10; // 文字的起始 x 坐标
		let y = numberHeight; // 文字的起始 y 坐标

		for (let i = 0; i < numTemList.value.length; i++) {
			let str = numTemList.value[i];
			if (i < (numTemList.value.length - 1)) {
				str += '、'
			} else {
				str += '...'
			}
			ctx.fillText(str, x, y); // 绘制每个号码

			x += numberWidth; // 计算下一个号码的 x 坐标

			// 如果当前行已满，换行
			if ((i + 1) % maxNumbersPerRow === 0) {
				x = 10; // 重置 x 坐标
				y += numberHeight + margin; // 增加 y 坐标，换到下一行
			}
		}


		// 完成绘制后，导出图片
		ctx.draw(false, () => {
			uni.canvasToTempFilePath({
				canvasId: 'myCanvas',
				success: (res) => {

					// console.log(JSON.stringify(res.tempFilePath))
					imageSrc.value = res.tempFilePath;

				},
				fail: (err) => {
					// console.log('生成图片失败', err);
				}
			});
		});


	};


	onLoad((options) => {
		// console.log('options:' + JSON.stringify(options))
		if (options) {
			recordDetailId.value = options.id || "";
			opType.value = options.opType || "";
			productCategoryId.value = options.productCategoryId || "";
		}

		productWarehousingRecordDetailById(recordDetailId.value, opType.value, productCategoryId.value).then(res => {
			if (res.code == 200) {
				dealObj(res);
				numTemList.value = res.data.numbers.slice(0, 100);
				templateDataList.value = res.data.templateData;
				// console.log("templateDataList.value: " + JSON.stringify(templateDataList.value));
				if (res.data.imageUrls && res.data.imageUrls.length > 0) {
					imageSrc.value = res.data.imageUrls[0] || '';
				} else {

					generateImage();
				}


			}
		})


	});

	const dealObj = (res) => {
		recordObj.value = res.data;
		let banknoteNumberGroupList = res.data.banknoteNumberGroupList || [];
		const selectSet = new Set(res.data.numbers);
		banknoteNumberGroupList.forEach((group) => {
			let firstNumber = group.firstNumber;
			let banknoteQuantities = group.banknoteQuantities;
			let sliceNum1 = parseInt(firstNumber.slice(1, -1), 10);
			const ownerSet = new Set(group.numberList);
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

			const banknoteNumberGroupVo = {
				"firstNumber": firstNumber,
				"lastNumber": group.lastNumber,
				"eightTop": group.eightTop,
				"banknoteQuantities": banknoteQuantities,
				"price": group.price || 0,
				"viewBaiGroup": viewBaiGroup,
				"textBaiName": textBaiName,
				"selectCount": 0,
				"banknoteNumberTenGroupList": []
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
					"numberList": []
				};
				banknoteNumberGroupVo.banknoteNumberTenGroupList.push(banknoteNumberTen);

				for (let ge = 0; ge < 10; ge++) {
					let twoLast = formatNumber(2, ten * 10 + ge + 1);
					if (twoLast == '100') {
						twoLast = '00';
					}
					let number = 'J' + formatNumber(9, sliceNum2 * 10 + 1 + ge);
					const ifExist = ownerSet.has(number);
					if (ifExist) {
						banknoteNumberTen.banknoteQuantities++;
					}
					const ifSelect = selectSet.has(number);
					if (ifSelect) {
						banknoteNumberGroupVo.selectCount++;
					}
					const numberVo = {
						"number": number,
						"oneLast": ge + 1,
						"twoLast": twoLast,
						"ifExist": ifExist,
						"ifSelect": ifSelect,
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
				} else if (banknoteNumberTen.banknoteQuantities > 0 && banknoteNumberTen.banknoteQuantities <
					10) {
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

			}
			banknoteNumberGroupVoList.value.push(banknoteNumberGroupVo);
		});
	};
</script>

<style lang="scss" scoped>
	.text-common {
		display: inline-block;
		margin-top: 20rpx;
		font-family: PingFangSC, PingFang SC;
		font-weight: 400;
		font-size: 28rpx;
		color: #ABABAB;
		line-height: 28rpx;
		text-align: left;
		font-style: normal;
	}

	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		background: #F8F8F8;

		.back-button {
			width: 56rpx;
			height: 56rpx;
			margin-left: 28rpx;
			margin-top: 108rpx;
			position: fixed;
			z-index: 9999;
		}

		.header {
			width: 750rpx;
			height: 762rpx;
			background: #FFFFFF;

			.image-image {
				width: 750rpx;
				height: 762rpx;
				background: #FFF7DE;
			}
		}

		.middle {
			width: 750rpx;
			// height: 200rpx;
			background: #FFFFFF;
			// border: 1rpx solid;
			position: relative;
			padding-bottom: 28rpx;

			.middle-text-name {
				display: block;
				// width: 270rpx;
				height: 44rpx;
				margin-left: 28rpx;
				margin-top: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #2C2E3A;
				line-height: 44rpx;
				text-align: left;
				font-style: normal;
			}

			.middle-shz {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFC400;
				line-height: 44rpx;
				position: absolute;
				right: 28rpx;
				top: 28rpx;
			}

			.middle-text-num {
				@extend .text-common;
				margin-left: 28rpx;
				width: 400rpx;
			}

			.middle-text-time {
				@extend .text-common;
			}

			.middle-text-bz {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				display: block;
				margin: 28rpx 0 0 28rpx;
			}
			
			.text-repeat-desc{
				font-weight: 400;
				font-size: 26rpx;
				color: #BF7D2B;
				line-height: 36rpx;
				margin: 18rpx 0 0 28rpx;
			}
		}

		.view-ppcg {
			margin-top: 20rpx;
			padding-bottom: 20rpx;
			width: 750rpx;
			min-height: 142rpx;
			height: auto;
			position: relative;
			display: flex;
			flex-direction: column;
			background: #FFFFFF;

			.text-ppcg-mc {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFC400;
				line-height: 28rpx;
				margin-left: 28rpx;
				margin-top: 24rpx;
			}

			.view-ph-list-box {
				width: 500rpx;
				margin-left: 28rpx;
				// border: 1rpx solid;

				.view-ph-list {
					margin-top: 20rpx;
					height: 40rpx;
					display: flex;
					align-items: center;
					// justify-content: center;

					.text-aa {
						background: rgba(196, 98, 0, 0.12);
						border-radius: 8rpx;
						padding: 8rpx 16rpx;

						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #C46200;
						line-height: 24rpx;
					}

					.text-bb {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 40rpx;
						margin-left: 10rpx;
					}
				}
			}


			.image-ppcg {
				width: 136rpx;
				height: 118rpx;
				position: absolute;
				top: 24rpx;
				right: 28rpx;
			}
		}



		.leg-text-name {
			display: block;
			width: 112rpx;
			height: 28rpx;
			padding-left: 28rpx;
			margin-top: 20rpx;
			padding-bottom: 24rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 28rpx;
			color: #ABABAB;
			line-height: 28rpx;
			text-align: left;
			font-style: normal;

			padding-top: 24rpx;
			width: 750rpx;
			background: #FFFFFF;
		}


		.leg {
			width: 750rpx;
			padding-bottom: 20rpx;
			background: #FFFFFF;

			.leg-text-num {
				width: 620rpx;
				height: 28rpx;
				margin-left: 24rpx;
				display: inline-block;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
			}

			.leg-text-more {
				width: 48rpx;
				height: 24rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 24rpx;
				color: #2C2E3A;
				line-height: 24rpx;
				text-align: left;
				font-style: normal;
			}

			.image-fold {
				width: 24rpx;
				height: 16rpx;
			}

			.view-repeat {
				width: 694rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				margin-left: 28rpx;
				margin-top: 16rpx;

				display: flex;
				flex-wrap: wrap;
				justify-content: space-between;
				align-content: flex-end;

				.repeat-text-number {
					display: inline-block;
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
					margin: 15rpx 20rpx;
				}
			}
		}

		.foot1 {
			width: 750rpx;
			// padding-bottom: 50rpx;
			border-top: 1rpx solid #D8D8D8;
			margin-bottom: 200rpx;

			// border: 1rpx solid;

			.bai-box {
				width: 750rpx;
				height: 412rpx;
				margin-bottom: 22rpx;
				background: #FFFFFF;
				display: flex;
				flex-direction: row;

				.view-bai-group {
					flex: 0 0 202rpx;
					height: 410rpx;
					border-right: 1rpx solid #D8D8D8;

					.text-bai-name {
						display: block;
						margin-top: 140rpx;
						margin-left: 24rpx;
						width: 156rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-num {
						display: block;
						width: 156rpx;
						margin-left: 24rpx;
						margin-top: 12rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
					}

					.text-bai-price {
						display: block;
						margin-left: 24rpx;
						margin-top: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 34rpx;
						color: #EA3752;
						line-height: 24rpx;
						text-align: left;
					}

					.view-select-box {
						margin-top: 28rpx;
						display: flex;
						flex-direction: row;
						align-items: center;

						.view-select-quan {
							margin-left: 24rpx;
							width: 44rpx;
							height: 24rpx;
							border: 4rpx solid #FFC400;
							border-radius: 50%;
						}

						.text-select {
							display: block;
							margin-left: 12rpx;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
						}
					}

				}

				.shi-scroll {
					height: 412rpx;
					overflow-x: scroll;
					flex: 0 0 546rpx;
					display: flex;


					.shi-box {
						height: 410rpx;
						flex: 0 0 182rpx;

						.view-shi-group {
							width: 182rpx;
							height: 85rpx;
							border-bottom: 1rpx solid #D8D8D8;
							border-right: 1rpx solid #D8D8D8;
							display: flex;
							align-items: center;
							justify-content: center;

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
							border-right: 1rpx solid #D8D8D8;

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

			//十全满选择
			.text-ge1-select {
				color: #2C2E3A;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

			//十1到9
			.text-ge2 {
				background: #FFFFFF;
				color: #2C2E3A;
			}

			//十1到9选择
			.text-ge2-select {
				background: #FFFFFF;
				color: #2C2E3A;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}

			//十0
			.text-ge3 {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
			}

			//十0选择
			.text-ge3-select {
				background: rgba(31, 173, 243, 0.05);
				color: #1FADF3;
				border: 4rpx solid #FFC400;
				border-radius: 50%;
			}
		}

		.view-lie-real {
			width: 750rpx;
			display: flex;
			flex-direction: column;
			border-radius: 12rpx 12rpx 0 0;
			// overflow-x: hidden;
			background: #FFFFFF;
			position: relative;
			border-top: 1rpx solid #D8D8D8;
			margin-bottom: 100rpx;
			// border: 1rpx solid red;

			.view-bg {
				width: 750rpx;
				height: 92rpx;
				border-bottom: 1rpx solid #D8D8D8;
				display: flex;
				flex-direction: row;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3A;
				line-height: 26rpx;
				flex-shrink: 0;
				flex-grow: 0;
			}

			.view-flex {
				display: flex;
				justify-content: center;
				align-items: center;

				&:nth-child(1) {
					width: 80rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(2) {
					width: 132rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(3) {
					width: 198rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(4) {
					width: 108rpx;
					border-right: 1rpx solid #D8D8D8;
				}

				&:nth-child(5) {
					width: 224rpx;
				}
			}
		}
	}

	.container-huabu {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		// padding: 20rpx;
		border: 1rpx solid;
		position: fixed;
		z-index: -999;
		top: -9999px;
	}
</style>