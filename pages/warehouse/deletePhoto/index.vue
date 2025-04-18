<template>
	<view class="normal-login-container">
		<view class="view-head">
			<image @click="backClick" class="image-cha" src="../../../static/images/head/close.png">
			</image>
			<text class="text-head-add">拍照删除</text>
			<label class="button-confirm">
				<text class="text-confirm" @click="clickOpenPoupSc">删除</text>
			</label>
		</view>
		<view class="view-select">
			<text class="text-add-image">添加图片</text>
			<view class="view-image-litle-box">
				<image class="image-add" @click="clickAddImage" :src="addImage"></image>
				<image @click="closeShibie" class="quan-cha" v-if="isSHibie==true" src="/static/images/head/quan_cha.png"></image>
			</view>
		</view>

		<view v-if="isSHibie==true" class="view-foot-before">
			<text class="text-shibie-num">识别号码</text>
			<view v-if="isFirstClick==true" class="view-shibie-grey">
				<view class="view-border-border">
					<image class="image-shibie-iamge" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }" src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
				<label @click="shibieClick" class="lable-shibie-text">识别号码</label>
			</view>
			<view v-if="isFirstClick==false" class="view-shibie-grey" style="display: flex; flex-direction: row;">
				<view class="view-border-border" style="left: 24rpx;">
					<image class="image-shibie-iamge" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }" src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
				<image @click="shibieClick" class="re-identify-image" src="../../../static/images/warehouse/addWarehouse/re_identify.png"></image>
				<text @click="shibieClick" class="re-identify-text">重新识别</text>
			</view>
			<view v-if="isFirstClick==false" class="view-number">
				<label class="lianhao-type">{{xianshType}}</label>
				<view class="view-for-number">
					<text v-for="item in numberList" :key="item.id" class="text-number">{{item}}</text>
				</view>
			</view>
		</view>
		<view>
			<uni-popup ref="popup" type="bottom" :safeArea="false">
				<view class="view-popup">
					<view class="popup-header">
						<text class="text-title">选择冠号类型</text>
						<image @click="closePopup" class="image-cha" src="/static/images/head/close_grey.png"></image>
					</view>
					<view class="view-tag">
						<view class="view-select-box" v-for="(item,index) in banknoteTypeList">
							<view @click="clickSelect(index)" v-if="index != selectIndex" class="view-select-quan">
							</view>
							<image @click="clickSelect(index)" v-if="index == selectIndex" class="image-selected" src="/static/images/first/selected.png"></image>
							<text class="text-type">{{item}}</text>
						</view>
					</view>
					<view class="view-tag2">
						<view class="view-select-box">
							<view @click="clickSelect(8)" v-if="8 != selectIndex" class="view-select-quan"></view>
							<image @click="clickSelect(8)" v-if="8 == selectIndex" class="image-selected" src="/static/images/first/selected.png"></image>
							<text class="text-type">连号</text>
						</view>
						<input v-model="joinNum" placeholder="输入数量" type="number" class="input-text" />
					</view>
					<label @click="imageTextClick" class="label-queren">确认</label>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupDelete" type="center">
				<view class="view-popup-sc">
					<view class="view-tishi-kuang">确定删除{{tishiText}}的纪念钞吗？</view>
					<view class="view-qx" @click="clickClosePoupSc">取消</view>
					<view class="view-qd" @click="clickWarehousing">确定</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import { ref, watch } from "vue";
	import { onLoad, } from "@dcloudio/uni-app";
	import { deleteStock, imageRecognitionText } from '@/api/product/productTemp.js';
	import { uploadToCloud } from '@/utils/uploadHelper';
	import { ConsecutiveNumTypeEnum } from "../../../enum/ConsecutiveNumTypeEnum";
	const isSHibie = ref(false);
	const isFirstClick = ref(true);
	const addImage = ref('../../../static/images/warehouse/addWarehouse/add_image.png');
	const shibie_image = ref('../../../static/images/warehouse/loonge_example.png');
	const productTempId = ref('');
	const productCategoryId = ref('');
	const platform = ref('');
	const isPaused = ref(true);
	const popupShow = ref(true);
	const popup = ref(null);
	const popupDelete = ref(null);
	const selectIndex = ref(0);
	const xianshType = ref('');
	const tishiText = ref('');
	const banknoteTypeList = ref(['散钞', '标十', '标二十', '标百', '十连', '二十连', '百连', '捆货'])
	const addForm = ref({
		productCategoryId: "",
		productTempId: "",
		imageUrls: [],
		numbers: []
	});
	const imageForm = ref({
		url: '',
		crownType: '1',
		banknoteType: '',
		joinNum: ''
	});
	const joinNum = ref('');
	const numberList = ref([]);

	// 使用 watch 监听属性的变化
	watch(joinNum, (newValue, oldValue) => {
		imageForm.value.joinNum = newValue;
	});
	const backClick = () => {
		// 在C页面内 navigateBack，将返回A页面
		uni.navigateBack({
			delta: 1
		});
	};

	const clickWarehousing = () => {
		// console.log('addForm.value: ' + JSON.stringify(addForm.value))

		deleteStock(addForm.value, productCategoryId.value).then(res => {
			console.log('res: ' + JSON.stringify(res));
			if (res.code == 200) {
				// uni.reLaunch({
				// 	url: '/pages/warehouse/myWarehouse/index?msg=' + res.msg
				// });
				uni.navigateBack({
					delta: 1
				});
				const obj = {
					msg: res.msg
				};
				uni.$emit('reloadMyWarehouse', obj);
			}
		})
	};
	const clickSelect = (index) => {
		selectIndex.value = index;

	};
	const closeShibie = () => {
		isSHibie.value = false;
		isFirstClick.value = true;
		selectIndex.value = 0;
		joinNum.value = '';
		addImage.value = '../../../static/images/warehouse/addWarehouse/add_image.png';

		addForm.value = {
			productCategoryId: "",
			productTempId: "",
			imageUrls: [],
			numbers: []
		};
		addForm.value.productTempId = productTempId.value;
		imageForm.value = {
			url: '',
			crownType: '1',
			banknoteType: '',
			joinNum: ''
		};
		addForm.value.productCategoryId = productCategoryId.value;
		imageForm.value.banknoteType = productCategoryId.value;
	};
	// const clickAddImage = () => {
	// 	uni.chooseImage({
	// 		count: 1, //默认9
	// 		sizeType: ['original'], //可以指定是原图还是压缩图，默认二者都有
	// 		sourceType: ['album', 'camera'], //从相册选择
	// 		success: function(res) {
	// 			// console.log(JSON.stringify(res));
	// 			addImage.value = res.tempFilePaths[0];
	// 			shibie_image.value = res.tempFilePaths[0];
	// 			isSHibie.value = true;
	// 			console.log('开始上传-----------------------------------------------')
	// 			uni.showLoading({ title: '上传中...' })
	// 			uploadToCloud(res.tempFilePaths[0])
	// 				.then(url => {
	// 					imageForm.value.url = url
	// 					addForm.value.imageUrls[0] = url;
	// 				}).finally(() => {
	// 					uni.hideLoading()
	// 				})
	// 		}
	// 	});

	// };
	const clickAddImage = async () => {
		try {
			// 选择图片
			const chooseRes = await uni.chooseImage({
				count: 1,
				sourceType: ['album', 'camera'],
				sizeType: ['original']
			});
			// console.log(JSON.stringify(chooseRes));
			// 显示加载提示
			uni.showLoading({ title: '上传中...' });
			// 根据平台判断是否需要压缩
			let finalImagePath;
			if (platform.value === 'ios') {
				// iOS 平台进行压缩
				const compressRes = await uni.compressImage({
					src: chooseRes.tempFilePaths[0],
					quality: 60
				});
				finalImagePath = compressRes.tempFilePath;
				// console.log(JSON.stringify(compressRes));
			} else {
				// 安卓平台使用原图
				finalImagePath = chooseRes.tempFilePaths[0];
			}
			// 更新界面显示
			addImage.value = finalImagePath;
			shibie_image.value = finalImagePath;
			isSHibie.value = true;

			// 上传图片
			const url = await uploadToCloud(finalImagePath);
			imageForm.value.url = url;
			addForm.value.imageUrls[0] = url;

		} catch (error) {
			// console.error('处理图片失败：', error);
		} finally {
			uni.hideLoading();
		}
	};
	const clickOpenPoupSc = () => {
		popupDelete.value.open()
	}
	const clickClosePoupSc = () => {
		popupDelete.value.close()
	}
	const closePopup = () => {
		popup.value.close()
	}
	const confirm = (value) => {
		// console.log(value)
		popup.value.close()
	}
	const shibieClick = () => {
		if (!isPaused.value) return;
		popup.value.open();
	};

	//号码识别接口
	const imageTextClick = () => {
		popup.value.close();
		isPaused.value = false;
		switch (selectIndex.value) {
			case 0:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.LOOSE.code;
				imageForm.value.joinNum = '';
				break;
			case 1:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.SHI_LIAN.code;
				imageForm.value.joinNum = '';
				break;
			case 2:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.ER_SHI_LIAN.code;
				imageForm.value.joinNum = '';
				break;
			case 3:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.BAI_LIAN.code;
				imageForm.value.joinNum = '';
				break;
			case 4:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 10;
				break;
			case 5:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 20;
				break;
			case 6:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 100;
				break;
			case 7:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.BUNDLE.code;
				imageForm.value.joinNum = joinNum.value;
				break;
			case 8:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				break;
			default:
				break;
		}


		// let imageData = {
		// 	name: 'file',
		// 	filePath: addImage.value,
		// 	formData: imageForm.value
		// };
		// console.log('imageData: ' + JSON.stringify(imageData))
		imageRecognitionText(imageForm.value, productCategoryId.value).then(res => {
			// console.log(JSON.stringify(res));
			isFirstClick.value = false;
			let backObj = res.data;
			let numberGroupList = backObj.numberGroupList;
			xianshType.value = backObj.typeDesc + '：';
			tishiText.value = backObj.typeDesc;
			numberList.value = [];
			addForm.value.numbers = [];
			numberGroupList.map(item => addForm.value.numbers.push(...item.numberList));

			switch (backObj.type) {
				case ConsecutiveNumTypeEnum.LOOSE.code:
					numberGroupList.map(item => numberList.value.push(...item.numberList));
					xianshType.value = xianshType.value + numberList.value.length + '张';
					tishiText.value = numberList.value.length + '张' + tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.SHI_LIAN.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '组';
					tishiText.value = numberList.value.length + '组' + tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.ER_SHI_LIAN.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '组';
					tishiText.value = numberList.value.length + '组' + tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.BAI_LIAN.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '刀';
					tishiText.value = numberList.value.length + '刀' + tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.BUNDLE.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '捆';
					tishiText.value = numberList.value.length + '捆' + tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.CUSTOM.code:
					numberGroupList.map(item => numberList.value.push(...item.numberList));
					xianshType.value = xianshType.value + numberList.value.length + '连';
					tishiText.value = numberList.value.length + '连' + tishiText.value;
					break;
				default:
					break;
			}

		}).finally(() => {
			isPaused.value = true;
		})
	};



	onLoad((options) => {
		uni.getSystemInfo({
			success: function(res) {
				// console.log(res)
				platform.value = res.platform; // 平台（iOS 或 Android）
			}
		});
		if (options) {
			addForm.value.productTempId = options.productTempId;
			productTempId.value = options.productTemp
			productCategoryId.value = options.productCategoryId;
			addForm.value.productCategoryId = options.productCategoryId;
			imageForm.value.banknoteType = options.productCategoryId;
		}
	});
</script>

<style lang="scss" scoped>
	@keyframes scan-animation {
		0% {
			top: 0%;
		}

		100% {
			top: 85%;
		}
	}




	page {
		background-color: #F8F8F8;
	}

	.normal-login-container {
		width: 100%;
		display: flex;
		flex-direction: column;

		.view-head {
			position: fixed;
			top: 0;
			left: 0;
			right: 0;
			z-index: 1000;

			width: 750rpx;
			height: 228rpx;
			background: #FFFFFF;
			display: flex;
			flex-wrap: nowrap;

			.image-cha {
				width: 36rpx;
				height: 36rpx;
				margin-top: 152rpx;
				margin-left: 28rpx;
			}

			.text-head-add {
				// width: 136rpx;
				height: 34rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				margin-top: 152rpx;
				margin-left: 28rpx;
			}

			.button-confirm {
				width: 140rpx;
				height: 56rpx;
				background: #FFC400;
				border-radius: 28rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				margin-top: 142rpx;
				margin-left: 350rpx;

				.text-confirm {
					width: 60rpx;
					height: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 25rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					text-align: center;
					font-style: normal;
				}
			}

		}

		.view-select {
			width: 694rpx;
			height: auto;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin-left: 28rpx;
			margin-top: 248rpx;
			padding-bottom: 92rpx;

			display: flex;
			flex-direction: column;

			.text-add-image {
				width: 112rpx;
				height: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
				margin-top: 32rpx;
				margin-left: 24rpx;
			}

			.view-image-litle-box {
				// border-style: solid;
				display: flex;
				flex-direction: row;
			}

			.image-add {
				display: block;
				width: 200rpx;
				height: 200rpx;
				margin-top: 32rpx;
				margin-left: 24rpx;
			}

			.quan-cha {
				display: block;
				width: 32rpx;
				height: 32rpx;
				margin-top: 30rpx;
				margin-left: -30rpx;
			}


		}

		.view-foot-before {
			width: 694rpx;
			// height: 416rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			margin-bottom: 20rpx;
			padding-bottom: 28rpx;

			.text-shibie-num {
				width: 112rpx;
				height: 28rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
				display: block;
				margin-top: 28rpx;
				margin-left: 24rpx;
			}

			.view-shibie-grey {
				width: 646rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				margin-left: 24rpx;
				margin-top: 24rpx;
				padding-top: 22rpx;
				padding-bottom: 24rpx;

				.view-border-border {
					width: 188rpx;
					height: 188rpx;
					left: 230rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					background-image: url('../../../static/images/warehouse/addWarehouse/border_image.png');
					background-size: cover;
					background-position: center;
					background-repeat: no-repeat;
					position: relative;
					overflow: hidden;

					.image-shibie-iamge {
						width: 152rpx;
						height: 152rpx;
						margin: 18rpx;
					}

					.image-scan {
						width: 188rpx;
						height: 70rpx;
						position: absolute;
						animation: scan-animation 1s infinite alternate;
						left: 0;

						&.paused {
							animation-play-state: paused;
						}
					}
				}

				.re-identify-image {
					width: 28rpx;
					height: 32rpx;
					margin-left: 50rpx;
					margin-top: 150rpx;
				}

				.re-identify-text {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFC400;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
					margin-left: 4rpx;
					margin-top: 154rpx;
				}


				.lable-shibie-text {
					margin-top: 18rpx;
					margin-left: 220rpx;
					width: 208rpx;
					height: 56rpx;
					background: #FFC400;
					border-radius: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 28rpx;
					font-style: normal;
					display: flex;
					justify-content: center;
					align-items: center;
				}
			}

			.view-number {
				width: 646rpx;
				margin-left: 24rpx;
				margin-top: 24rpx;
				margin-bottom: 20rpx;

				.lianhao-type {
					width: 200rpx;
					height: 50rpx;
					margin-bottom: 20rpx;
					background: #FDF1DE;
					border-radius: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 26rpx;
					color: #B6802B;
					line-height: 26rpx;
					font-style: normal;
					display: inline-flex;
					align-items: center;
					justify-content: center;
				}

				.view-for-number {
					width: 646rpx;
					display: flex;
					flex-wrap: wrap;

					.text-number {
						// width: 154rpx;
						// height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
						margin: 12rpx 25rpx;
					}
				}

			}
		}

		.view-popup {
			width: 750rpx;
			height: 778rpx;
			background: #F8F8F8;
			border-radius: 20rpx 20rpx 0rpx 0rpx;
			display: flex;
			flex-direction: column;

			.popup-header {
				display: flex;
				align-items: center;
				margin-top: 34rpx;
				// border-style: dotted;

				.text-title {
					margin-left: 292rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 28rpx;
					color: #656565;
					line-height: 28rpx;
					text-align: left;
					font-style: normal;
				}

				.image-cha {
					width: 34rpx;
					height: 34rpx;
					margin-left: 210rpx;
					// margin-right: 26rpx;
				}
			}

			.view-tag {
				width: 694rpx;
				height: 188rpx;
				background: #FFFFFF;
				// border-style: dotted;
				margin-left: 28rpx;
				margin-top: 36rpx;
				display: flex;
				flex-wrap: wrap;
				align-content: space-around;

				.view-select-box {
					display: inline-flex;
					// border-style: dotted;
					margin: 25rpx 25rpx;
					width: 120rpx;

					.view-select-quan {
						width: 28rpx;
						height: 28rpx;
						border: 2rpx solid #ABABAB;
						border-radius: 100%;

					}

					.text-type {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
						margin-left: 8rpx;
					}

					.image-selected {
						width: 28rpx;
						height: 28rpx;
					}
				}
			}

			.view-tag2 {
				width: 694rpx;
				height: 208rpx;
				background: #FFFFFF;
				// border-style: dotted;
				margin-left: 28rpx;
				margin-top: 20rpx;
				display: flex;
				flex-wrap: wrap;
				flex-direction: column;
				// align-content: space-around;

				.view-select-box {
					display: inline-flex;
					// border-style: dotted;
					// margin: 25rpx 25rpx;
					margin-left: 25rpx;
					margin-top: 36rpx;
					margin-bottom: 28rpx;
					width: 120rpx;

					.view-select-quan {
						width: 28rpx;
						height: 28rpx;
						border: 2rpx solid #ABABAB;
						border-radius: 100%;

					}

					.text-type {
						font-family: PingFangSC, PingFang SC;
						font-weight: 600;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
						margin-left: 8rpx;
					}

					.image-selected {
						width: 28rpx;
						height: 28rpx;
					}
				}

				.input-text {
					width: 654rpx;
					height: 80rpx;
					background: #F8F8F8;
					border-radius: 12rpx;
					margin-left: 20rpx;
					padding: 26rpx 20rpx;


					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 28rpx;
					line-height: 28rpx;
				}

			}

			.label-queren {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				width: 694rpx;
				height: 84rpx;
				background: #FFC400;
				border-radius: 42rpx;
				margin-left: 28rpx;
				margin-top: 88rpx;
				margin-bottom: 100rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				text-align: center;
				font-style: normal;
			}


		}

		.view-popup-sc {
			width: 654rpx;
			height: 292rpx;
			background: #FFFFFF;
			border-radius: 12rpx;
			backdrop-filter: blur(10px);

			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.view-tishi-kuang {
				flex: 0 0 654rpx;
				height: 182rpx;
				// border: 1rpx solid;
				border-bottom: 1rpx solid #EAEAEA;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.view-qx {
				flex: 0 0 325rpx;
				height: 110rpx;
				border-right: 1rpx solid #EAEAEA;
				display: flex;
				align-items: center;
				justify-content: center;
				// border: 1rpx solid;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 48rpx;
			}

			.view-qd {
				flex: 0 0 325rpx;
				height: 110rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				// border: 1rpx solid;
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 34rpx;
				color: #F4BC62;
				line-height: 48rpx;
			}
		}




	}
</style>