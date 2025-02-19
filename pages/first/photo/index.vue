<template>
	<view class="container">
		<view class="header-header">
			<view class="header-little">
				<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
				<text class="text-head">搜索号码</text>
			</view>

		</view>

		<view class="view-foot-before">
			<text class="text-shibie-num">识别号码</text>
			<view class="view-shibie-grey">
				<view class="view-border-border">
					<image class="image-shibie-iamge" @click="clickAddImage" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }" src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
			</view>
		</view>
		<view class="view-select-div-box">
			<text class="text-add-image">分类</text>
			<ClassificationSelect style="width: 646rpx; margin-left: 24rpx; margin-top: 24rpx;" :classificationId="productCategoryId" @updateClassification="updateClassificationId" />
		</view>
		<view class="view-tag">
			<view class="view-select-box" @click="clickSelect(index,item)" v-for="(item,index) in banknoteTypeList">
				<view class="view-select" v-if="index != selectIndex"></view>
				<image class="image-selected" v-if="index == selectIndex" src="/static/images/first/selected.png">
				</image>
				<text class="text-type">{{item}}</text>
			</view>
			<view class="view-select-box" @click="clickSelect(6,'连号')" style="width: 340rpx;">
				<image class="image-selected" v-if="6 == selectIndex" src="/static/images/first/selected.png"></image>
				<view class="view-select" v-if="6 != selectIndex"></view>
				<text class="text-type">连号</text>
				<text class="text-type2">*最多输入100张连号</text>
			</view>
		</view>
		<view class="view-input" v-if="6 == selectIndex">
			<input class="input-aaa" maxlength="3" v-model="imageForm.joinNum" type="number" placeholder="请输入连号数量"></input>
		</view>

		<view class="view-button">
			<label class="label-shibie" @click="shibieClick">识别</label>
		</view>
	</view>
</template>
<script setup>
	import { onMounted, ref } from 'vue';
	import { onLoad } from "@dcloudio/uni-app";
	import { ConsecutiveNumTypeEnum } from "../../../enum/ConsecutiveNumTypeEnum";
	import { BanknoteCaregoryEnum } from "../../../enum/BanknoteCaregoryEnum";
	import { imageRecognitionTextSearch, uploadClassify } from '@/api/product/productTemp.js';
	import ClassificationSelect from '@/components/classificationSelect2/ClassificationSelect2.vue';
	const banknoteTypeList = ref(['散钞', '标十', '标百', '十连', '二十连', '百连']);
	const selectIndex = ref(0);
	const shibie_image = ref('');
	const isPaused = ref(true);
	const numberList = ref([]);
	const imageForm = ref({
		crownType: '1',
		banknoteType: '',
		joinNum: '',
		typeName: '散钞',
		numberList: [],
		productName: ''
	});

	const productCategoryId = ref('');
	const productName = ref('');
	const updateClassificationId = (objVo) => {
		productCategoryId.value = objVo.classificationId;
		uni.setStorageSync('productType', productCategoryId.value);
		imageForm.value.banknoteType = productCategoryId.value;
		imageForm.value.productName = objVo.classificationName;
	};
	const shibieClick = () => {
		if (!isPaused.value) return;

		if (selectIndex.value == 6) {
			if (!imageForm.value.joinNum || imageForm.value.joinNum > 100 || imageForm.value.joinNum == 0) {
				uni.showToast({
					title: '连号长度需要在1到100',
					icon: 'none'
				})
				return;
			}

		}

		isPaused.value = false;
		let imageData = {
			name: 'file',
			filePath: shibie_image.value,
			formData: imageForm.value
		};
		// console.log('imageData: ' + JSON.stringify(imageData))
		imageRecognitionTextSearch(imageData).then(res => {
			// console.log(JSON.stringify(res));
			imageForm.value.numberList = res.data;
			let objStr = encodeURIComponent(JSON.stringify(imageForm.value))
			uni.navigateTo({
				url: '/pages/first/matchNumber/index?objStr=' + objStr
			});
		}).finally(() => {
			isPaused.value = true;
		})

	};
	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickAddImage = () => {
		//过渡代码，接入大模型后要修改
		// productCategoryId.value = BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.code;
		// uni.setStorageSync('productType', productCategoryId.value);
		// imageForm.value.banknoteType = productCategoryId.value;
		// imageForm.value.productName = BanknoteCaregoryEnum.SNAKE_2025_BANKNOTE.info;
		uni.chooseImage({
			count: 1, //默认9
			sizeType: ['original'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //从相册选择
			success: function(res) {
				// console.log(JSON.stringify(res));
				// console.log(JSON.stringify(res.tempFilePaths[0]));
				shibie_image.value = res.tempFilePaths[0];
				uni.showLoading({
					title:'加载中'
				})
				uploadClassify({
					name: 'file',
					filePath: shibie_image.value
				}).then(res => {
					console.log(JSON.stringify(res));
					console.log(res.data.level3Id)
					productCategoryId.value = res.data.level3Id;
					uni.setStorageSync('productType', productCategoryId.value);
					imageForm.value.banknoteType = productCategoryId.value;
					imageForm.value.productName = res.data.level3;
				}).finally(res=>{
					uni.hideLoading();
				});

			}
		});
	};

	const clickSelect = (index, typeName) => {
		selectIndex.value = index;
		imageForm.value.typeName = typeName;
		switch (index) {
			case 0:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.LOOSE.code;
				break;
			case 1:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.SHI_LIAN.code;
				break;
			case 2:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.BAI_LIAN.code;
				break;
			case 3:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 10;
				break;
			case 4:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 20;
				break;
			case 5:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
				imageForm.value.joinNum = 100;
				break;
			case 6:
				imageForm.value.crownType = ConsecutiveNumTypeEnum.CUSTOM.code;
			default:
				break;
		}
	};
	onLoad((options) => {

		if (options) {
			let obj = JSON.parse(decodeURIComponent(options.objStr));
			// console.log('obj:' + JSON.stringify(obj));
			// console.log(JSON.stringify(obj.tempFilePaths[0]));
			shibie_image.value = obj.tempFilePaths[0];

			//过渡代码，接入大模型后要修改
			productCategoryId.value = options.productCategoryId;
			uni.setStorageSync('productType', productCategoryId.value);
			imageForm.value.banknoteType = productCategoryId.value;
			imageForm.value.productName = options.productName;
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

	.page {
		background: #F8F8F8;
	}

	.container {
		width: 750rpx;
		display: flex;
		flex-direction: column;

		.header-header {
			width: 750rpx;
			height: 206rpx;
			background: #FFFFFF;

			.header-little {
				width: 750rpx;
				height: 48rpx;
				margin-top: 122rpx;
				display: flex;
				align-items: center;

				// border-style: dotted;
				.back-button {
					width: 48rpx;
					height: 48rpx;
					margin-left: 16rpx;
					// margin-top: 118rpx;
				}

				.text-head {
					display: inline-block;
					// border-style: dotted;
					width: 136rpx;
					height: 34rpx;
					margin-left: 28rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 34rpx;
					color: #2C2E3A;
					line-height: 34rpx;
					text-align: left;
					font-style: normal;
				}
			}

		}

		.view-foot-before {
			width: 694rpx;
			// height: 416rpx;
			background: #FFFFFF;
			border-radius: 12rpx 12rpx 0rpx 0rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			// margin-bottom: 20rpx;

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


		}

		.view-select-div-box {
			// border-style: solid;
			display: flex;
			flex-direction: column;
			width: 694rpx;
			margin-left: 28rpx;
			background: #FFFFFF;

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
		}

		.view-tag {
			width: 694rpx;
			background: #FFFFFF;
			// border-style: dotted;
			margin-left: 28rpx;
			display: flex;
			flex-wrap: wrap;
			align-content: space-around;

			.view-select-box {
				display: inline-flex;
				// border-style: dotted;
				margin: 25rpx 25rpx;
				width: 120rpx;

				.view-select {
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

				.text-type2 {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 24rpx;
					color: #ABABAB;
					line-height: 24rpx;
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

		.view-input {
			width: 694rpx;
			margin-left: 28rpx;

			background: #FFFFFF;

			.input-aaa {
				width: 338rpx;
				height: 82rpx;
				// margin: 20rpx 15rpx;
				margin-top: 10rpx;
				margin-left: 24rpx;
				background-image: url('/static/images/first/input_border_338_82.png');
				background-size: cover;
				background-position: center;

				padding-left: 18rpx;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				color: rgba(44, 46, 58, 1);
				line-height: 26rpx;
				text-align: left;
				font-style: normal;
			}
		}

		.view-button {
			width: 694rpx;
			background: #FFFFFF;
			border-radius: 0rpx 0rpx 12rpx 12rpx;
			// border-style: dotted;
			margin-left: 28rpx;
			background: #FFFFFF;

			.label-shibie {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				width: 646rpx;
				height: 84rpx;
				background: #FFC400;
				border-radius: 42rpx;
				margin-left: 24rpx;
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

	}
</style>