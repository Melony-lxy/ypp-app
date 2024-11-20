<template>
	<view class="normal-login-container">
		<view class="view-head">
			<image @click="backClick" class="image-cha" src="../../../static/images/head/close.png">
			</image>
			<text class="text-head-add">添加入库</text>
			<label class="button-confirm">
				<text class="text-confirm" @click="clickOpenPoupRk">确定</text>
			</label>
		</view>
		<view class="view-select">

			<text class="text-add-image">添加图片</text>
			<view class="view-image-litle-box">
				<image class="image-add" @click="clickAddImage" :src="addImage"></image>
				<image @click="closeShibie" class="quan-cha" v-if="isSHibie"
					src="/static/images/head/quan_cha.png"></image>
			</view>


			<view v-if="isSHibie" class="view-select-div-box">
				<text class="text-add-image">分类</text>
				<view class="view-classification-big">
					<label
						:class="selectedLabelIndex === index ? 'label-classification-selected' : 'label-classification'"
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
						<label
							:class="selectedLabelIndex3 === index ? 'label-class-little-selected' : 'label-class-little'"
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
				<image class="image-select" :style="{ marginLeft: rateLeft }" v-if="rateLittle.length>0"
					src="../../../static/images/warehouse/addWarehouse/select.png"></image>
				<view class="view-rate-little" v-if="rateLittle.length>0">
					<label class="label-rate-little"
						:class="selectedLabelRateIndex2 === index ? 'label-rate-little-selected' : 'label-rate-little'"
						@click="clickRate2(index,item.id)" v-for="(item, index) in rateLittle" :key="index">
						{{ item.name }}
					</label>
				</view>
			</view>
		</view>

		<view v-if="isSHibie" class="view-foot-before">
			<text class="text-shibie-num">识别号码</text>
			<view v-if="isFirstClick" class="view-shibie-grey">
				<view class="view-border-border">
					<image class="image-shibie-iamge" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }"
						src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
				<label @click="shibieClick" class="lable-shibie-text">识别号码</label>
			</view>
			<view v-if="!isFirstClick" class="view-shibie-grey" style="display: flex; flex-direction: row;">
				<view class="view-border-border" style="left: 24rpx;">
					<image class="image-shibie-iamge" :src="shibie_image"></image>
					<image class="image-scan" :class="{ 'paused': isPaused }"
						src="../../../static/images/warehouse/addWarehouse/scan.png"></image>
				</view>
				<image @click="shibieClick" class="re-identify-image"
					src="../../../static/images/warehouse/addWarehouse/re_identify.png"></image>
				<text @click="shibieClick" class="re-identify-text">重新识别</text>
			</view>
			<text v-if="!isFirstClick" class="text-shibie-num">备注</text>
			<view v-if="!isFirstClick" class="pop-remark">
				<view class="view-cfwz">
					<text class="text-cfwz">存放位置</text>
					<scroll-view class="view-guzi" scroll-x="true" :scroll-left="scrollLeft">
						<view class="view-guzi-little" v-for="(gz,index) in guiziList">
							<label class="label-guizi"
								:class="guiziIndex==index?'label-guizi-select':'label-guizi-no-select'"
								@click="guiziIndex=index">{{gz}}</label>
						</view>
					</scroll-view>
					<image class="image-shu" src="/static/images/first/shu_yinying.png"></image>
					<image class="image-jia" @click="opeGuiziList('add')" src="/static/images/first/jia.png"></image>
					<image class="image-jian" @click="opeGuiziList('subtract')" src="/static/images/first/jian.png">
					</image>
				</view>
				<view class="view-gmjg">
					<text class="text-gmjg">购买价格</text>
					<input v-model="bzPrice" placeholder="请输入价格" class="input-gmjg" type="digit"></input>
				</view>
				<textarea v-model="bzOther" placeholder="请输入其他备注内容" class="textarea-qt"></textarea>
			</view>
			<view v-if="isFirstClick==false" class="view-number">
				<label class="lianhao-type">{{xianshType}}</label>
				<view class="view-for-number">
					<text v-for="item in numberList" :key="item.id" class="text-number">{{item}}</text>
				</view>
			</view>
		</view>
		<view>
			<uni-popup ref="popup" type="bottom">
				<view class="view-popup">
					<view class="popup-header">
						<text class="text-title">选择冠号类型</text>
						<image @click="closePopup" class="image-cha" src="/static/images/head/close_grey.png"></image>
					</view>
					<view class="view-tag">
						<view class="view-select-box" v-for="(item,index) in banknoteTypeList">
							<view @click="clickSelect(index)" v-if="index != selectIndex" class="view-select-quan">
							</view>
							<image @click="clickSelect(index)" v-if="index == selectIndex" class="image-selected"
								src="/static/images/first/selected.png"></image>
							<text class="text-type">{{item}}</text>
						</view>
					</view>
					<view class="view-tag2">
						<view class="view-select-box">
							<view @click="clickSelect(8)" v-if="8 != selectIndex" class="view-select-quan"></view>
							<image @click="clickSelect(8)" v-if="8 == selectIndex" class="image-selected"
								src="/static/images/first/selected.png"></image>
							<text class="text-type">连号</text>
						</view>
						<input v-model="joinNum" placeholder="输入数量" type="number" class="input-text" />
					</view>
					<label @click="imageTextClick" class="label-queren">确认</label>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupRk" type="center">
				<view class="view-popup-ru">
					<view class="view-tishi-kuang">确定入库{{tishiText}}的纪念钞吗？</view>
					<view class="view-qx" @click="clickClosePoupRk">取消</view>
					<view class="view-qd" @click="clickWarehousing">确定</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		watch
	} from "vue";
	import {
		getMoneyItemList,
		getBanknoteRateList
	} from '@/api/product/select.js';
	import {
		warehousing,
		uploadPost,
		imageRecognitionText
	} from '@/api/product/productTemp.js';
	import {
		ConsecutiveNumTypeEnum
	} from "../../../enum/ConsecutiveNumTypeEnum";
	const isSHibie = ref(false);
	const isFirstClick = ref(true);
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
	const selectedLabelRateIndex = ref(null);
	const selectedLabelRateIndex2 = ref(null);
	const popupShow = ref(true);
	const popup = ref(null);
	const popupRk = ref(null);
	const selectIndex = ref(0);
	const xianshType = ref('');
	const tishiText = ref('');
	const guiziList = ref([1, 2, 3, 4, 5]);
	const guiziIndex = ref(0);
	const bzPrice = ref('');
	const bzOther = ref('');
	const scrollLeft = ref(0);
	const isRukuLoading = ref(false);
	const banknoteTypeList = ref(['散钞', '标十', '标二十', '标百', '十连', '二十连', '百连', '捆货'])
	const addForm = ref({
		productCategoryId: "",
		rateId: "",
		imageUrls: [],
		numbers: [],
		remark: '',
		storageType: '1'
	});
	const imageForm = ref({
		crownType: '1',
		banknoteType: '',
		joinNum: ''
	});
	const joinNum = ref('');
	const numberList = ref([]);
	// 使用 watch 监听属性的变化
	watch(joinNum, (newValue, oldValue) => {
		// console.log('')
		imageForm.value.joinNum = newValue;
	});
	watch([guiziIndex, bzPrice, bzOther], ([newGuiziIndex, newBzPrice, newBzOther]) => {
		// 拼接 remark
		let str = '';
		if (newGuiziIndex) {
			//存放在1号柜采购价格288元
			str = '存放在' + guiziList.value[newGuiziIndex] + '号柜';
		}
		if (newBzPrice) {
			str = '采购价格' + newBzPrice + '元';
		}
		if (newBzOther) {
			str += newBzOther;
		}
		addForm.value.remark = str;
		// console.log('addForm.value.remark:' + addForm.value.remark)
	});

	const backClick = () => {
		// 在C页面内 navigateBack，将返回A页面
		uni.navigateBack({
			delta: 1
		});
	};
	const opeGuiziList = (ope) => {
		let length = guiziList.value.length;
		if (ope == 'add') {
			if (length == 0) {
				guiziList.value.push(1);
				scrollLeft.value = 390;
			} else {
				guiziList.value.push(guiziList.value[length - 1] + 1);
				scrollLeft.value += 72;
			}
		} else if (ope == 'subtract') {
			if (length > 0) {
				guiziList.value.pop();
				scrollLeft.value -= 72;
			}
		} else {

		}

	}

	const clickWarehousing = () => {
		// console.log('addForm.value: '+JSON.stringify(addForm.value))
		if (isRukuLoading.value) {
			return;
		}
		uni.showLoading({
			title: '加载中'
		})
		isRukuLoading.value = true;
		warehousing(addForm.value).then(res => {
			console.log('res: ' + JSON.stringify(res));
			// res.data.matchSuccessList = [
			// 	{
			// 	type: '2',
			// 	firstNumber: 'J012345601',
			// 	lastNumber: 'J012345610'
			// },
			// {
			// 	type: '2',
			// 	firstNumber: 'J012345601',
			// 	lastNumber: 'J012345610'
			// },
			// {
			// 	type: '3',
			// 	firstNumber: 'J012345601',
			// 	lastNumber: 'J012345610'
			// },
			// ];
			if (res.code == 200) {
				uni.reLaunch({
					url: '/pages/warehouse/myWarehouse/index?msg=' + res.data.msg +
						'&recordDetailId=' + res.data.id +
						'&matchSuccessList=' + encodeURIComponent(JSON.stringify(res.data
							.matchSuccessList || []))
				});

			}
		}).finally(() => {
			isRukuLoading.value = false;
			uni.hideLoading();
		})
	};
	const clickSelect = (index) => {
		selectIndex.value = index;
		if (index == 8) {
			xianshType.value = '连号'
		} else {
			xianshType.value = banknoteTypeList.value[index]
		}
		// console.log('xianshType.value:' + xianshType.value)

	};
	const closeShibie = () => {
		isSHibie.value = false;
		addImage.value = '../../../static/images/warehouse/addWarehouse/add_image.png';
		addForm.value = {
			productCategoryId: "",
			rateId: "",
			imageUrls: [],
			numbers: '',
			remark: '',
			storageType: '1'
		};
		// biaoqian.value = res.data;
		biaoqian2.value = biaoqian.value[0].childList;
		biaoqian3.value = biaoqian.value[0].childList[0].childList;
		getElementAttributes(0, '.label-classification');
		rateLittle.value = [];


		selectedLabelIndex.value = 0;
		selectedLabelIndex2.value = 0;
		selectedLabelIndex3.value = 0;
		selectedLabelRateIndex.value = null;
		selectedLabelRateIndex2.value = null;

		isSHibie.value = false;
		isFirstClick.value = true;

		guiziIndex.value = 0;
		bzPrice.value = '';
		bzOther.value = '';

	};
	const clickAddImage = () => {
		uni.chooseImage({
			count: 1, //默认9
			sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //从相册选择
			success: function(res) {
				// console.log(JSON.stringify(res));
				addImage.value = res.tempFilePaths[0];
				shibie_image.value = res.tempFilePaths[0];
				isSHibie.value = true;
				uploadPost({
					name: 'file',
					filePath: addImage.value
				}).then(res => {
					// console.log(JSON.stringify(res));
					addForm.value.imageUrls[0] = res.data.url;
				})
			}
		});

	};
	const closePopup = () => {
		popup.value.close()
	}
	const confirm = (value) => {
		// console.log(value)
		popup.value.close()
	}
	const clickOpenPoupRk = () => {
		popupRk.value.open()
	}
	const clickClosePoupRk = (value) => {
		// console.log(value)
		popupRk.value.close()
	}
	const shibieClick = () => {
		if (!isPaused.value) return;
		popup.value.open();
	};

	const clickClass2 = (index) => {
		selectedLabelIndex2.value = index;
		selectedLabelIndex3.value = 0;
	};
	const clickClass3 = (index, id) => {
		selectedLabelIndex3.value = index;
		addForm.value.productCategoryId = id;
		imageForm.value.banknoteType = id;
	};
	const clickRate2 = (index, id) => {
		selectedLabelRateIndex2.value = index;
		addForm.value.rateId = id;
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


		let imageData = {
			name: 'file',
			filePath: addImage.value,
			formData: imageForm.value
		};
		// console.log('imageData: ' + JSON.stringify(imageData))
		imageRecognitionText(imageData).then(res => {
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
					tishiText.value =  numberList.value.length + '张'+tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.SHI_LIAN.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '组';
					tishiText.value =  numberList.value.length + '组'+tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.ER_SHI_LIAN.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '组';
					tishiText.value =  numberList.value.length + '组'+tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.BAI_LIAN.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '刀';
					tishiText.value =  numberList.value.length + '刀'+tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.BUNDLE.code:
					numberGroupList.map(item => numberList.value.push(item.firstNum + '~' + item.lastNum));
					xianshType.value = xianshType.value + numberGroupList.length + '捆';
					tishiText.value =  numberList.value.length + '捆'+tishiText.value;
					break;
				case ConsecutiveNumTypeEnum.CUSTOM.code:
					numberGroupList.map(item => numberList.value.push(...item.numberList));
					xianshType.value = xianshType.value + numberList.value.length + '连';
					tishiText.value =  numberList.value.length + '连'+tishiText.value;
					break;
				default:
					break;
			}

		}).finally(() => {
			isPaused.value = true;
		})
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
			biaoqian2.value = biaoqian.value[index].childList;
			biaoqian3.value = biaoqian.value[index].childList[0].childList;
			addForm.value.productCategoryId = biaoqian3.value[0].id;
			imageForm.value.banknoteType = biaoqian3.value[0].id;
		} else if (className == '.label-rate') {
			selectedLabelRateIndex.value = index;
			selectedLabelRateIndex2.value = null;
			rateLittle.value = rate.value[index].list;
			// addForm.value.productCategoryId = "";
		} else {}

	};


	const onLoad = () => {
		// console.log('进来了，大兄弟')
		getBanknoteRateList().then(res => {
			rate.value = res.data;
			// rateLittle.value = res.data[0].list;
			// getElementAttributes(0, '.label-rate');

		})

		getMoneyItemList().then(res => {
			biaoqian.value = res.data;
			biaoqian2.value = res.data[0].childList;
			biaoqian3.value = res.data[0].childList[0].childList;
			getElementAttributes(0, '.label-classification');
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
			padding-bottom: 24rpx;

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

			.view-select-div-box {
				// border-style: solid;
				display: flex;
				flex-direction: column;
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


			.pop-remark {
				width: 694rpx;
				// height: 370rpx;
				background: #FFFFFF;
				// border-radius: 20rpx 20rpx 0rpx 0rpx;
				// border: 1rpx solid;

				.view-cfwz {
					width: 694rpx;
					height: 60rpx;
					margin-top: 24rpx;
					// border: 1rpx solid;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-cfwz {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-left: 28rpx;
					}

					.view-guzi {
						width: 390rpx;
						height: 50rpx;
						margin-left: 12rpx;
						// border: 1rpx solid;
						white-space: nowrap;
						overflow-x: scroll;

						.view-guzi-little {
							margin-left: 16rpx;
							margin-right: 16rpx;
							display: inline-block;

							.label-guizi {
								width: 60rpx;
								height: 50rpx;
								border-radius: 12rpx;
								font-family: PingFangSC, PingFang SC;
								font-weight: 600;
								font-size: 26rpx;
								line-height: 26rpx;
								display: flex;
								align-items: center;
								justify-content: center;

							}
						}


						.label-guizi-select {
							background: #FDF1DE;
							color: #AE823C;
						}

						.label-guizi-no-select {
							background: #F8F8F8;
							color: #2C2E39;
						}
					}

					.image-shu {
						width: 12rpx;
						height: 56rpx;
					}

					.image-jia {
						width: 28rpx;
						height: 28rpx;
						margin-left: 24rpx;
						margin-right: 40rpx;
					}

					.image-jian {
						width: 28rpx;
						height: 4rpx;
					}
				}

				.view-gmjg {
					width: 694rpx;
					// height: 70rpx;
					margin-top: 32rpx;
					// border: 1rpx solid;
					display: flex;
					flex-direction: row;
					align-items: center;

					.text-gmjg {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						margin-left: 28rpx;
					}

					.input-gmjg {
						margin-left: 12rpx;
						padding-left: 20rpx;
						// padding-top: 10rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 26rpx;
						line-height: 26rpx;
						width: 328rpx;
						height: 66rpx;
						background: url('/static/images/first/input_border_328_66.png');
						background-size: cover;
					}
				}

				.textarea-qt {
					width: 646rpx;
					height: 132rpx;
					background: url('/static/images/first/input_border_646_132.png');
					background-size: cover;
					margin-left: 24rpx;
					margin-top: 30rpx;

					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					line-height: 42rpx;
					padding-left: 16rpx;
					padding-top: 16rpx;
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
					height: auto;
					overflow-x: hidden;
					display: flex;
					flex-wrap: wrap;

					.text-number {
						display: block;
						// width: 154rpx;
						// height: 28rpx;
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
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


		.view-popup-ru {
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