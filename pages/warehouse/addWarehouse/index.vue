<template>
	<view class="normal-login-container">
		<view class="view-head">
			<image @click="backClick" class="image-cha" src="../../../static/images/head/close.png">
			</image>
			<text class="text-head-add">添加入库</text>
			<label class="button-confirm">
				<text class="text-confirm" @click="clickWarehousing">确定</text>
			</label>
		</view>
		<view class="view-select">
			<text class="text-add-image">添加图片</text>
			<image class="image-add" @click="clickAddImage" :src="addImage"></image>
			<text class="text-add-image">分类</text>
			<view class="view-classification-big">
				<label :class="selectedLabelIndex === index ? 'label-classification-selected' : 'label-classification'"
					@click="getElementAttributes(index,'.label-classification')" v-for="(item, index) in biaoqian"
					:key="index">
					{{ item.name }}
				</label>
			</view>
			<image class="image-select" :style="{ marginLeft: classificationLeft }"
				src="../../../static/images/warehouse/addWarehouse/select.png"></image>
			<view class="view-classification-little">
				<view class="view-class-little1">
					<label class="label-class-little"
						:class="selectedLabelIndex2 === index ? 'label-class-little-selected' : 'label-class-little'"
						@click="clickClass2(index)" v-for="(item, index) in biaoqian2" :key="index">
						{{ item.name }}
					</label>
				</view>
				<view class="view-class-little2">
					<label :class="selectedLabelIndex3 === index ? 'label-class-little-selected' : 'label-class-little'"
						@click="clickClass3(index,item.id)" v-for="(item, index) in biaoqian3" :key="index">
						{{ item.name }}
					</label>
				</view>
			</view>
			<text class="text-add-image">评级</text>
			<view class="view-classification-big">
				<label class="label-rate"
					:class="selectedLabelRateIndex === index ? 'label-rate-selected' : 'label-rate'"
					@click="getElementAttributes(index,'.label-rate')" v-for="(item, index) in rate" :key="index">
					{{ item.name }}
				</label>
			</view>
			<image class="image-select" :style="{ marginLeft: rateLeft }"
				src="../../../static/images/warehouse/addWarehouse/select.png"></image>
			<view class="view-rate-little">
				<label class="label-rate-little"
					:class="selectedLabelRateIndex2 === index ? 'label-rate-little-selected' : 'label-rate-little'"
					@click="clickRate2(index,item.id)" v-for="(item, index) in rateLittle" :key="index">
					{{ item.name }}
				</label>
			</view>
		</view>
		<view v-if="isSHibie==false" class="view-foot-before">
			<text class="text-shibie-num">识别号码</text>
			<view v-if="isFirstClick==true" class="view-shibie-grey">
				<view class="view-border-border">
					<image class="image-shibie-iamge" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }"
						src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
				<label @click="shibieClick" class="lable-shibie-text">识别号码</label>
			</view>
			<view v-if="isFirstClick==false" class="view-shibie-grey" style="display: flex; flex-direction: row;">
				<view class="view-border-border" style="left: 24rpx;">
					<image class="image-shibie-iamge" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }"
						src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
				<image @click="shibieClick" class="re-identify-image"
					src="../../../static/images/warehouse/addWarehouse/re_identify.png"></image>
				<text @click="shibieClick" class="re-identify-text">重新识别</text>
			</view>
			<view v-if="isFirstClick==false" class="view-number">
				<label class="lianhao-type">散钞</label>
				<view class="view-for-number">
					<text v-for="item in numberList" :key="item.id" class="text-number">{{item.number}}</text>
				</view>
			</view>
		</view>
		<view>
			<button @click="open">打开弹窗</button>
			<uni-popup ref="popup" type="center" :animation="false">中间弹出 Popup</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from "vue";
	import {
		getMoneyItemList,
		getBanknoteRateList
	} from '@/api/product/select.js';
	import {
		warehousing
	} from '@/api/product/productTemp.js';
	const isSHibie = ref(false);
	const isFirstClick = ref(false);
	const addImage = ref('../../../static/images/warehouse/addWarehouse/add_image.png');
	const shibie_image = ref('../../../static/images/warehouse/loonge_example.png');
	const isPaused = ref(true);
	const classificationLeft = ref('70rpx');
	const rateLeft = ref('70rpx');
	const biaoqian = ref([]);
	const biaoqian2 = ref([]);
	const biaoqian3 = ref([]);
	const rate = ref([]);
	const rateLittle = ref([]);
	const selectedLabelIndex = ref(0);
	const selectedLabelIndex2 = ref(0);
	const selectedLabelIndex3 = ref(0);
	const selectedLabelRateIndex = ref(0);
	const selectedLabelRateIndex2 = ref(null);
	const addForm = ref({
		productCategoryId: "",
		rateId: "",
		imageUrls: '',
		numbers: '',
		storageType: '1'
	});
	const numberList = ref([{
			number: 'J012345671'
		},
		{
			number: 'J012345672'
		},
		{
			number: 'J012345673'
		},
		{
			number: 'J012345674'
		},
		{
			number: 'J012345675'
		},
		{
			number: 'J012345676'
		},
		{
			number: 'J012345677'
		},
		{
			number: 'J012345678'
		},
		{
			number: 'J012345679'
		},
	]);
	const backClick = () => {
		// 在C页面内 navigateBack，将返回A页面
		uni.navigateBack({
			delta: 1
		});
	};
	const clickWarehousing = () => {
		console.log(addForm.value)
	};
	const clickAddImage = () => {
		uni.chooseImage({
			count: 1, //默认9
			sizeType: [ 'compressed'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album','camera'], //从相册选择
			success: function (res) {
				console.log(JSON.stringify(res));
				addImage.value=res.tempFilePaths[0];
			}
		});

	};
	const shibieClick = () => {
		isPaused.value = !isPaused.value;
	};
	
	const clickClass2 = (index) => {
		selectedLabelIndex2.value = index;
		selectedLabelIndex3.value = 0;
	};
	const clickClass3 = (index,id) => {
		selectedLabelIndex3.value = index;
		addForm.value.productCategoryId = id;
	};
	const clickRate2 = (index,id) => {
		selectedLabelRateIndex2.value = index;
		addForm.value.rateId = id;
	};

	const getElementAttributes = (index, className) => {
		const systemInfo = uni.getSystemInfoSync();
		const windowWidth = systemInfo.windowWidth;
		const aa = 750 / windowWidth;
		uni.createSelectorQuery()
			.selectAll(className) // 选择所有元素
			.boundingClientRect((data) => {
				if (data && data[index]) {
					let marginLeft = (data[index].left + data[index].width / 2) * aa - 45;
					if (marginLeft <= 30) {
						marginLeft = 30.0;
					} else if (marginLeft >= 625) {
						marginLeft = 625;
					} else {}
					if (className == '.label-classification') {
						classificationLeft.value = marginLeft + 'rpx';
					} else if (className == '.label-rate') {
						rateLeft.value = marginLeft + 'rpx';
					} else {}
				}
			})
			.exec();


		if (className == '.label-classification') {
			selectedLabelIndex.value = index;
			selectedLabelIndex2.value = 0;
			selectedLabelIndex3.value = 0;
			biaoqian2.value = biaoqian.value[0].childList;
			biaoqian3.value = biaoqian.value[0].childList[0].childList;
			addForm.value.productCategoryId = biaoqian3.value.id;
		} else if (className == '.label-rate') {
			selectedLabelRateIndex.value = index;
			selectedLabelRateIndex2.value = null;
			rateLittle.value = rate.value[0].list;
			addForm.value.productCategoryId = "";
		} else {}
	};


	const onLoad = () => {
		// console.log('进来了，大兄弟')
		getBanknoteRateList().then(res => {
			rate.value = res.data;
			rateLittle.value = res.data[0].list;
			getElementAttributes(0, '.label-classification');
			// console.log(res)
		})

		getMoneyItemList().then(res => {
			biaoqian.value = res.data;
			biaoqian2.value = res.data[0].childList;
			biaoqian3.value = res.data[0].childList[0].childList;
			getElementAttributes(0, '.label-rate');
			// console.log(res)
		})
	};


	onLoad();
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

	.label-common {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: 12rpx 28rpx;
		margin-right: 20rpx;
		border-radius: 12rpx;
		white-space: nowrap;


		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
	}

	.label-common-big {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: 12rpx 28rpx;
		margin-right: 20rpx;
		border-radius: 12rpx;
		white-space: nowrap;


		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		line-height: 26rpx;
		text-align: left;
		font-style: normal;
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
				width: 136rpx;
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

			.image-add {
				width: 200rpx;
				height: 200rpx;
				margin-top: 32rpx;
				margin-left: 24rpx;
			}

			.view-classification-big {
				margin-top: 24rpx;
				display: flex;
				flex-wrap: nowrap;
				overflow-x: auto;
				white-space: nowrap;
				padding: 10rpx;
				margin-left: 24rpx;

				.label-classification,
				.label-rate {
					@extend .label-common-big;
					background: #F8F8F8;
					color: #2C2E3A;
				}

				.label-classification-selected,
				.label-rate-selected {
					@extend .label-common-big;
					background: #FDF1DE;
					color: #B6802B;
				}
			}

			.image-select {
				width: 38rpx;
				height: 16rpx;
				// margin-left: 100rpx;
			}

			.view-classification-little {
				width: 646rpx;
				height: 196rpx;
				background: #F8F8F8;
				margin-left: 24rpx;

				.view-class-little1 {
					width: 646rpx;
					height: 98rpx;
					// border-style: dotted;
					display: flex;
					flex-wrap: nowrap;
					overflow-x: auto;
					white-space: nowrap;
					padding: 36rpx 30rpx 18rpx;

					// margin-left: 0rpx;
					.label-class-little {
						@extend .label-common;
						background: #FFFFFF;
						color: #2C2E3A;
					}

					.label-class-little-selected {
						@extend .label-common;
						background: #FDF1DE;
						color: #B6802B;
					}
				}

				.view-class-little2 {
					width: 646rpx;
					height: 98rpx;
					// border-style: dotted;
					display: flex;
					flex-wrap: nowrap;
					overflow-x: auto;
					white-space: nowrap;
					padding: 18rpx 30rpx 36rpx;

					// margin-left: 0rpx;
					.label-class-little {
						@extend .label-common;
						background: #FFFFFF;
						color: #2C2E3A;
					}

					.label-class-little-selected {
						@extend .label-common;
						background: #FDF1DE;
						color: #B6802B;
					}
				}


			}

			.view-rate-big {}

			.view-rate-little {
				width: 646rpx;
				height: 137rpx;
				background: #F8F8F8;
				margin-left: 24rpx;

				display: flex;
				flex-wrap: nowrap;
				overflow-x: auto;
				white-space: nowrap;
				padding: 45rpx 30rpx;

				.label-rate-little {
					@extend .label-common;
					background: #FFFFFF;
					color: #2C2E3A;
				}

				.label-rate-little-selected {
					@extend .label-common;
					background: #FDF1DE;
					color: #B6802B;
				}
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
					width: 108rpx;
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
						width: 154rpx;
						height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						text-align: left;
						font-style: normal;
						margin: 12rpx 28rpx;
					}
				}

			}
		}

		.view-foot-after {
			margin-left: 28rpx;
			margin-top: 20rpx;
		}

	}
</style>