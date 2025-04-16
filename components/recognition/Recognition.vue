<template>
	<view>
		<uni-popup ref="addPopRef" type="bottom" :safe-area="false" :mask-click="false">
			<view class="view-add-pop">
				<view class="view-head">
					<image @click="clickCloseAdd()" src="/static/images/head/back_image.png" class="back-image"></image>
					<view class="view-name">{{titleName}}</view>
				</view>
				<view class="view-body">
					<view class="view-border-border" v-if="props.recognitionType == '1'">
						<image class="image-shibie-iamge" :src="shibie_image"></image>
						<image class="image-scan" :class="{ 'paused': isPaused }" src="/static/images/warehouse/addWarehouse/scan.png"></image>
					</view>
					<view class="classification-view-name">{{props.productName}}</view>
					<view class="view-biaoti" v-if="props.recognitionType == '2'">输入号码识别</view>
					<view class="view-jieshi" v-if="props.recognitionType == '2'">*下面输入框内输入后8位冠号即可</view>
					<!-- <textarea v-if="props.recognitionType == '2'" v-model="textNt" @input="onInputChange" class="textarea-shuru" maxlength="-1" placeholder="请输入要识别的冠号" placeholder-style="font-weight: 400;font-size: 28rpx;color: #ABABAB;line-height: 28rpx;margin-left:10rpx;"></textarea> -->
					<view v-if="props.recognitionType == '2'" class="view-input-list">
						<input class="input-number" v-model="item.textValue" :focus="focusIndex===index" placeholder="输入后8位" type="number" @input="(event)=>onInputChangeNum(event,index)" maxlength="8" v-for="(item,index) in numInputList" placeholder-style="font-weight: 400;font-size: 24rpx;color: #ABABAB;line-height: 24rpx; ;margin-left:10rpx;" />
					</view>
					<view class="view-biaoti">选择号码规格</view>
					<view class="view-banknote-type">
						<view class="view-tag">
							<view class="view-select-box" @click="clickSelect(index)" v-for="(item,index) in banknoteTypeList">
								<view v-if="index != selectIndex" class="view-select-quan">
								</view>
								<image v-if="index == selectIndex" class="image-selected" src="/static/images/first/selected.png"></image>
								<text class="text-type">{{item}}</text>
							</view>
						</view>
						<view class="view-tag2">
							<view class="view-select-box" @click="clickSelect(8)">
								<view v-if="8 != selectIndex" class="view-select-quan"></view>
								<image v-if="8 == selectIndex" class="image-selected" src="/static/images/first/selected.png"></image>
								<text class="text-type">连号</text>
							</view>
							<input v-model="joinNum" :disabled="selectIndex!==8" placeholder="输入数量" type="number" class="input-text" placeholder-style="font-weight: 400;font-size: 28rpx;color: #ABABAB;line-height: 28rpx;margin-left:10rpx;" />
						</view>
					</view>
				</view>
				<view class="view-foot">
					<label class="label-button" @click="clickResetNum()">{{buttonName}}</label>
					<label class="label-button" @click="clickRecognition()">识别号码</label>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="listPopRef" type="bottom" :safe-area="false" :mask-click="false">
			<view class="view-add-pop">
				<view class="view-head">
					<image @click="clickCloseList()" src="/static/images/head/close.png" class="image-cha"></image>
					<view class="view-name">{{titleName}}</view>
				</view>
				<view class="view-body">
					<view class="view-biaoti">已识别冠号</view>
					<view class="view-list-box" v-for="(item,index) in resultList">
						<image v-if="props.recognitionType == '1'" class="image-haoma" :src="item.url"></image>
						<view class="view-zhang">共识别到{{item.count}}张</view>
						<view class="view-delete" @click="closeOpenDelete(index,item.count)">
							<image class="image-delete" src="/static/images/head/yellow_delete.png"></image>
							<text class="text-delete">删除</text>
						</view>
						<view class="view-num-box">
							<text v-for="(num,numIndex) in item.list">{{num}}</text>
						</view>
					</view>
				</view>
				<view class="view-foot">
					<label class="label-button" @click="clickGoonAdd()">继续添加</label>
					<label class="label-button" @click="clickMergeNum()">合并号码</label>
				</view>
			</view>
		</uni-popup>
		<uni-popup ref="popupDeleteNum" type="center">
			<view class="view-popup-out">
				<text class="view-title">确认要删除这{{deleteCount}}张号码吗？</text>
				<view class="view-button">
					<label @click="closeCloseDelete()" class="view-button-text">取消</label>
					<label @click="clickDelete()" class="view-button-text">确定</label>
				</view>
			</view>
		</uni-popup>
	</view>

</template>

<script setup>
	import { ref, onMounted, watch } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { textRecognitionText, imageRecognitionText } from '@/api/product/productTemp.js';
	import { uploadToCloud } from '@/utils/uploadHelper';
	import { ConsecutiveNumTypeEnum } from "/enum/ConsecutiveNumTypeEnum";

	const addPopRef = ref(null);
	const listPopRef = ref(null);
	const stageNum = ref(1);
	const titleName = ref('');
	const buttonName = ref('');
	const shibie_image = ref('');
	const isPaused = ref(true);
	const platform = ref('');
	const addImageLoading = ref(false);

	const imageUrl = ref('');
	const resultList = ref([]);

	const banknoteTypeList = ref(['散钞', '标十', '标二十', '标百', '十连', '二十连', '百连', '捆货']);
	const selectIndex = ref(0);
	const joinNum = ref('');
	const crownType = ref('1');
	const apiJoinNum = ref('');

	const popupDeleteNum = ref(null);
	const deleteIndex = ref(null);
	const deleteCount = ref(null);

	const numInputList = ref([{ textValue: '' }]);
	const focusIndex = ref(0);

	const textNt = ref('');
	const BANKNOTE_TYPE_MAP = {
		0: { type: ConsecutiveNumTypeEnum.LOOSE.code, apiNum: '' },
		1: { type: ConsecutiveNumTypeEnum.SHI_LIAN.code, apiNum: '' },
		2: { type: ConsecutiveNumTypeEnum.ER_SHI_LIAN.code, apiNum: '' },
		3: { type: ConsecutiveNumTypeEnum.BAI_LIAN.code, apiNum: '' },
		4: { type: ConsecutiveNumTypeEnum.CUSTOM.code, apiNum: '10' },
		5: { type: ConsecutiveNumTypeEnum.CUSTOM.code, apiNum: '20' },
		6: { type: ConsecutiveNumTypeEnum.CUSTOM.code, apiNum: '100' },
		7: { type: ConsecutiveNumTypeEnum.BUNDLE.code, apiNum: '' },
		8: { type: ConsecutiveNumTypeEnum.CUSTOM.code, apiNum: '' }
	};
	watch(selectIndex, (newIndex) => {
		crownType.value = BANKNOTE_TYPE_MAP[newIndex].type;
		joinNum.value = '';
		apiJoinNum.value = BANKNOTE_TYPE_MAP[selectIndex.value].apiNum;
	});

	watch(joinNum, (newJoinNum) => {
		if (selectIndex.value === 8) {
			apiJoinNum.value = joinNum.value;
		}
	});

	const props = defineProps({
		classificationId: {
			type: String,
			default: '',
		},
		productName: {
			type: String,
			default: '',
		},
		//识别类型  1图片识别  2文本识别
		recognitionType: {
			type: String,
			default: '',
		},
	});
	const emit = defineEmits(['updateNumbers', 'close']);


	const onInputChangeNum = (e, index) => {
		// console.log("e------: " + JSON.stringify(e));
		if (e.detail.value && e.detail.value.length === 8) {
			if (index === numInputList.value.length - 1) {
				numInputList.value.push({ textValue: '' });
				focusIndex.value = numInputList.value.length - 1
			}
		}
		if (!e.detail.value || e.detail.value.length === 0) {
			focusIndex.value = index - 1;
			if (index < numInputList.value.length - 1) {
				numInputList.value.splice(index, 1);
			}
		}
	}



	const clickSelect = (index) => {
		if (selectIndex.value == index) return;
		selectIndex.value = index;
	};
	const closeOpenDelete = (index, count) => {
		deleteIndex.value = index;
		deleteCount.value = count;
		popupDeleteNum.value.open();
	};
	const closeCloseDelete = () => {
		popupDeleteNum.value.close();
	};
	const clickDelete = () => {
		resultList.value.splice(deleteIndex.value, 1);
		popupDeleteNum.value.close();
	};
	const clickRecognition = () => {
		stageNum.value = 2;
		if (!isPaused.value) return;
		if (props.recognitionType == '1') {
			recognitionImage();
		} else if (props.recognitionType == '2') {
			for (const item of numInputList.value) {
				if (item.textValue && item.textValue.length < 8) {
					uni.showToast({
						title: item.textValue + '格式错误',
						icon: 'none'
					});
					return false;
				}
			}
			textNt.value = numInputList.value.filter(item => item.textValue && item.textValue.length === 8)
				.map(item => 'J0' + item.textValue)
				.join('、');
			recognitionText();
		} else {

		}
	};
	const recognitionText = () => {

		isPaused.value = false;
		let imageForm = {
			crownNumbers: textNt.value,
			crownType: crownType.value,
			banknoteType: props.classificationId,
			joinNum: apiJoinNum.value
		};
		textRecognitionText(imageForm).then(res => {
			// console.log("res: " + JSON.stringify(res));
			const mergedList = res.data.numberGroupList.flatMap(group => group.numberList);
			let objImageVo = { url: '', list: mergedList, count: mergedList.length };
			resultList.value.push(objImageVo);
			addPopRef.value.close();
			listPopRef.value.open();
		}).catch(error => {
			console.log("error: " + JSON.stringify(error));
		}).finally(() => {
			isPaused.value = true;
		})
	};
	const recognitionImage = () => {
		isPaused.value = false;
		let imageForm = {
			url: imageUrl.value,
			crownType: crownType.value,
			banknoteType: props.classificationId,
			joinNum: apiJoinNum.value
		};
		imageRecognitionText(imageForm).then(res => {
			const mergedList = res.data.numberGroupList.flatMap(group => group.numberList);
			let upUrl = imageUrl.value;
			let objImageVo = { url: upUrl, list: mergedList, count: mergedList.length };
			resultList.value.push(objImageVo);
			addPopRef.value.close();
			listPopRef.value.open();
		}).catch(error => {
			console.log("error: " + JSON.stringify(error));
		}).finally(() => {
			isPaused.value = true;
		})

	};
	const clickResetNum = () => {
		selectIndex.value = 0;
		joinNum.value = '';
		crownType.value = '1';
		apiJoinNum.value = '';
		if (props.recognitionType == '1') {
			imageUrl.value = '';
			clickAddImage();
		} else if (props.recognitionType == '2') {
			textNt.value = '';
		} else {

		}
	};

	const clickCloseAdd = () => {
		addPopRef.value.close();
		if (stageNum.value == 1) {
			emit('close');
		} else {
			listPopRef.value.open();
		}
	};
	const clickCloseList = () => {
		listPopRef.value.close();
		emit('close');
	};
	const clickGoonAdd = () => {
		selectIndex.value = 0;
		joinNum.value = '';
		crownType.value = '1';
		apiJoinNum.value = '';
		if (props.recognitionType == '1') {
			clickAddImage();
		} else if (props.recognitionType == '2') {
			addPopRef.value.open();
			listPopRef.value.close();
		} else {

		}
	};
	const clickMergeNum = () => {
		const mergedNumList = resultList.value.flatMap(group => group.list);
		emit('updateNumbers', mergedNumList);
		emit('close');
	};
	const clickAddImage = async () => {
		try {
			if (addImageLoading.value) return
			addImageLoading.value = true;
			// 选择图片
			const chooseRes = await uni.chooseImage({
				count: 1,
				sourceType: ['album', 'camera'],
				sizeType: ['original']
			});
			console.log(JSON.stringify(chooseRes));
			let tempChoosePic = chooseRes.tempFilePaths[0];
			if (tempChoosePic.startsWith('_doc/')) {
				uni.saveImageToPhotosAlbum({
					filePath: tempChoosePic
				});
			}
			// 显示加载提示
			uni.showLoading({ title: '上传中...' });
			// 根据平台判断是否需要压缩
			let finalImagePath;
			if (platform.value === 'ios') {
				// iOS 平台进行压缩
				const compressRes = await uni.compressImage({
					src: tempChoosePic,
					quality: 60
				});
				finalImagePath = compressRes.tempFilePath;
				// console.log(JSON.stringify(compressRes));
			} else {
				// 安卓平台使用原图
				finalImagePath = tempChoosePic;
			}
			// 更新界面显示
			shibie_image.value = finalImagePath;

			// 上传图片
			const url = await uploadToCloud(finalImagePath);
			imageUrl.value = url;
			console.log('url: ', url);

			if (stageNum.value == 1) {
				addPopRef.value.open();
			} else if (stageNum.value == 2) {
				addPopRef.value.open();
				listPopRef.value.close();
			}


		} catch (error) {
			console.error('处理图片失败：', error);
			if (stageNum.value == 1) {
				emit('close');
			}
		} finally {
			uni.hideLoading();
			addImageLoading.value = false;
		}
	};

	onLoad(() => {
		uni.getSystemInfo({
			success: function(res) {
				platform.value = res.platform; // 平台（iOS 或 Android）
			}
		});
		if (props.recognitionType == '1') {
			uni.setStorageSync('productType', props.classificationId);
			titleName.value = '添加图片识别号码';
			buttonName.value = '重新上传';
			clickAddImage();
		} else if (props.recognitionType == '2') {
			titleName.value = '号码输入识别';
			buttonName.value = '重置号码';
		} else {
			titleName.value = '未知';
			buttonName.value = '未知';
		}
	});

	onMounted(() => {
		if (props.recognitionType == '2') {
			addPopRef.value.open();
		}
	});
</script>

<style scoped lang="scss">
	@keyframes scan-animation {
		0% {
			top: 0%;
		}

		100% {
			top: 85%;
		}
	}

	// .input-number ::v-deep  .uni-input-input { font-size: 24rpx !important;}

	.view-add-pop {
		width: 750rpx;
		height: 80vh;
		background: #F8F8F8;
		font-family: PingFangSC, PingFang SC;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;

		.view-head {
			width: 750rpx;
			height: 48rpx;
			margin-top: 28rpx;
			display: flex;
			flex-direction: row;
			align-items: center;

			.back-image {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				margin-left: 26rpx;
			}

			.view-name {
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				margin-left: 16rpx;
			}
		}

		.view-body {
			flex: 1;
			overflow-y: auto;
			padding: 24rpx 28rpx 0;

			.view-biaoti {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-top: 28rpx;
			}

			.view-border-border {
				width: 138rpx;
				height: 138rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				background-image: url('../../../static/images/warehouse/addWarehouse/border_image.png');
				background-size: cover;
				background-position: center;
				background-repeat: no-repeat;
				position: relative;
				overflow: hidden;
				display: flex;
				align-items: center;
				justify-content: center;
				margin-bottom: 20rpx;

				.image-shibie-iamge {
					width: 114rpx;
					height: 114rpx;
				}

				.image-scan {
					width: 140rpx;
					height: 48rpx;
					position: absolute;
					animation: scan-animation 1s infinite alternate;
					left: 0;

					&.paused {
						animation-play-state: paused;
					}
				}
			}

			.view-jieshi {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 28rpx;
				margin-top: 16rpx;
			}

			.textarea-shuru {
				width: 694rpx;
				height: 100rpx;
				background: #FFFFFF;
				border-radius: 10rpx;
				border: 1rpx solid #DFE0E3;
				margin-top: 20rpx;
				padding: 28rpx 20rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				text-justify: center;
			}

			.view-input-list {
				width: 694rpx;
				height: 336rpx;
				background: #FFFFFF;
				border-radius: 10rpx;
				border: 1rpx solid #DFE0E3;
				margin-top: 20rpx;
				padding: 36rpx 20rpx;
				gap: 20rpx;

				display: flex;
				flex-direction: row;
				flex-wrap: wrap;
				align-content: flex-start;
				overflow-y: auto;

				.input-number {
					width: 202rpx;
					height: 66rpx;
					background: #F8F8F8;
					box-shadow: inset 2rpx 2rpx 2rpx 0rpx rgba(0, 0, 0, 0.06), inset -2rpx -2rpx 2rpx 0rpx rgba(0, 0, 0, 0.02);
					border-radius: 12rpx;

					padding-left: 50rpx;
					position: relative;
					display: flex;
					align-items: center;

					::v-deep .uni-input-input {
						font-size: 26rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						color: #2C2E3A;
					}

					&:before {
						content: 'J0';
						position: absolute;
						left: 16rpx;
						font-weight: 600;
						font-size: 26rpx;
						color: #ABABAB;
						line-height: 26rpx;
					}

					&:only-child {
						width: 398rpx;
					}
				}
			}

			.classification-view-name {
				width: 694rpx;
				height: 100rpx;
				padding-left: 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				font-weight: 400;
				font-size: 28rpx;
				color: #ABABAB;
				line-height: 28rpx;
				display: flex;
				align-items: center;
			}

			.view-banknote-type {
				width: 694rpx;
				// border: 1rpx solid;
				margin-top: 20rpx;
				background: #F8F8F8;
				display: flex;
				flex-direction: column;


				.view-tag {
					width: 694rpx;
					height: 188rpx;
					background: #FFFFFF;
					border-radius: 12rpx;
					display: flex;
					flex-wrap: wrap;
					align-content: space-around;

					.view-select-box {
						display: inline-flex;
						margin: 25rpx 25rpx;
						width: 120rpx;

						.view-select-quan {
							width: 28rpx;
							height: 28rpx;
							border: 2rpx solid #ABABAB;
							border-radius: 100%;

						}

						.text-type {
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
					border-radius: 12rpx;
					margin-top: 20rpx;
					display: flex;
					flex-wrap: wrap;
					flex-direction: column;

					.view-select-box {
						display: inline-flex;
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
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
					}
				}
			}

			.view-list-box {
				width: 694rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				padding: 24rpx 20rpx;
				margin-top: 20rpx;
				display: flex;
				flex-direction: column;
				position: relative;

				.image-haoma {
					width: 114rpx;
					height: 114rpx;
					border-radius: 12rpx;
					margin-bottom: 20rpx;
				}

				.view-zhang {
					font-weight: 600;
					font-size: 26rpx;
					color: #BF7D00;
					line-height: 26rpx;
				}

				.view-delete {
					display: flex;
					align-items: center;
					position: absolute;
					right: 20rpx;
					top: 24rpx;

					.image-delete {
						width: 24rpx;
						height: 32rpx;
					}

					.text-delete {
						font-weight: 600;
						font-size: 28rpx;
						color: #FFC400;
						line-height: 28rpx;
						margin-left: 4rpx;
					}
				}


				.view-num-box {
					font-weight: 400;
					font-size: 28rpx;
					color: #2C2E3A;
					line-height: 40rpx;
					margin-top: 20rpx;
					display: flex;
					flex-direction: row;
					flex-wrap: wrap;
					max-height: 240rpx;
					overflow-y: auto;

					text:not(:last-child)::after {
						content: '、';
					}
				}
			}

		}

		.view-foot {
			width: 750rpx;
			height: 160rpx;
			background: #FFFFFF;
			box-shadow: 0rpx -2rpx 0rpx 0rpx #F8F8F8;
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-around;
			font-weight: 400;
			font-size: 30rpx;
			line-height: 30rpx;

			.label-button {
				width: 320rpx;
				height: 84rpx;
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;


				&:first-child {
					border-radius: 42rpx;
					border: 2rpx solid #D8D8D8;
					color: #2C2E3A;
				}

				&:last-child {
					background: #FFC400;
					border-radius: 42rpx;
					color: #FFFFFF;
				}
			}
		}
	}

	.view-popup-out {
		width: 654rpx;
		background: #FFFFFF;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;

		.view-title {
			flex-grow: 0;
			flex-shrink: 0;
			width: 654rpx;
			height: 200rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-weight: 600;
			font-size: 32rpx;
			color: #2C2E3A;
			line-height: 32rpx;
		}

		.view-button {
			flex-grow: 0;
			flex-shrink: 0;
			width: 654rpx;
			height: 106rpx;
			border-top: 1rpx solid #EAEAEA;
			font-weight: 600;
			font-size: 34rpx;
			line-height: 48rpx;
			display: flex;
			flex-direction: row;

			.view-button-text {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 326rpx;

				&:nth-child(1) {
					color: #2C2E3A;
					border-right: 1rpx solid #EAEAEA;
				}

				&:nth-child(2) {
					color: #FFC400;
				}
			}
		}
	}
</style>