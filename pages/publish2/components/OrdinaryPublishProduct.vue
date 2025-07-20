<template>
	<view class="view-classification">
		<view class="view-rate-big">
			<view class="label-common-big-box" @click="checkCategory(item.code,item.productCategoryId)" v-for="(item, index) in categoryList" :key="index">
				<label class="label-common-big" :class="currentCode === item.code ? 'label-rate-selected' : 'label-rate'">{{ item.name }}</label>
				<image v-if="currentCode === item.code" class="image-select" src="/static/images/warehouse/addWarehouse/select.png"></image>
			</view>
		</view>
		<view class="view-content-zhi" v-if="currentCode === 'paper_money'">
			<view v-if="biaoqian2&&biaoqian2.length>0" class="view-rate-little" style="padding-top: 36rpx; padding-bottom: 36rpx; border-radius: 12rpx 12rpx 0 0;">
				<label class="label-common" :class="selectedLabelIndex2 === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickClass2(index)" v-for="(item, index) in biaoqian2" :key="index">
					{{ item.name }}
				</label>
			</view>
			<view v-if="biaoqian3&&biaoqian3.length>0" class="view-rate-little" style=" padding-bottom: 36rpx; border-radius: 0 0 12rpx 12rpx ;">
				<label class="label-common" :class="selectedLabelIndex3 === index ? 'label-rate-little-selected' : 'label-rate-little'" @click="clickClass3(index,item.id,item.name)" v-for="(item, index) in biaoqian3" :key="index">
					{{ item.name }}
				</label>
			</view>
		</view>
		<view class="view-content-jin" v-if="currentCode === 'gold_coin'">
			<view class="between-style" style="margin-bottom: 30rpx;">
				<text class="text-gjsxz">贵金属纪念币选择</text>
				<view class="between-style" @click="selectSouvenir" v-if="props.operateType=='add'&&specItemShowList&&specItemShowList.length>0">
					<text class="text-ghsp">更换商品</text>
					<image src="/static/images/head/brown_kuozhan.png" style="width: 16rpx; height: 24rpx; margin-left: 4rpx;"></image>
				</view>
			</view>
			<view class="view-tjsp" v-if="!specItemShowList||specItemShowList.length==0" @click="selectSouvenir">
				<text class="text-tjsp">添加商品</text>
				<image src="/static/images/head/brown_kuozhan.png" style="width: 16rpx; height: 24rpx; margin-left: 4rpx;"></image>
			</view>
			<view v-else>
				<view class="view-jb-box" v-for="(item,index) in specItemShowList">
					<image class="image-coin-pic" mode="aspectFit" :src="item.imageUrl"></image>
					<view class="view-nr">
						<view class="view-jnbmc">{{item.specificationsName}}</view>
						<view class="row-center-style" v-if="props.operateType=='add'&&!item.packageType && item.packageType !== 0" @click="openCertificate(item,index)">
							<text class="text-zzzs">请选择装帧证书</text>
							<image src="/static/images/head/brown_kuozhan.png" style="width: 16rpx; height: 24rpx; margin-left: 4rpx;"></image>
						</view>
						<view class="view-zs-box" v-if="item.packageType || item.packageType === 0" @click="openCertificate(item,index)">
							<view style="margin-right: 16rpx;flex-grow: 0; flex-shrink: 0;">
								<view class="text-grey">装帧类型</view>
								<view class="text-black">{{ MAP_TYPE[item.packageType] }}</view>
							</view>
							<view style="margin-right: 16rpx;flex-grow: 0; flex-shrink: 0;">
								<view class="text-grey">评级级别</view>
								<view class="text-black">{{ item.packageType == 1 ? item.packageCompany : item.packageRating }}</view>
							</view>
							<view style="flex: 1; overflow: hidden;">
								<view class="text-grey">证书编号</view>
								<view class="text-black-sl">{{ item.certificateNo ? item.certificateNo : '无证书编号' }}</view>
							</view>
							<image v-if="props.operateType=='add'" src="/static/images/mine/extend-light-grey.png" style="width: 16rpx; height: 24rpx; flex-grow: 0; flex-shrink: 0;"></image>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="view-content-jin" v-if="currentCode === 'common_coin'">
			<view class="between-style" style="margin-bottom: 30rpx;">
				<text class="text-gjsxz">普通金属纪念币选择</text>
				<view class="between-style" @click="selectSouvenir" v-if="props.operateType=='add'&&specItemShowList&&specItemShowList.length>0">
					<text class="text-ghsp">更换商品</text>
					<image src="/static/images/head/brown_kuozhan.png" style="width: 16rpx; height: 24rpx; margin-left: 4rpx;"></image>
				</view>
			</view>
			<view class="view-tjsp" v-if="!specItemShowList||specItemShowList.length==0" @click="selectSouvenir">
				<text class="text-tjsp">添加商品</text>
				<image src="/static/images/head/brown_kuozhan.png" style="width: 16rpx; height: 24rpx; margin-left: 4rpx;"></image>
			</view>
			<view v-else>
				<view class="view-jb-box" v-for="(item,index) in specItemShowList">
					<image class="image-coin-pic" mode="aspectFit" :src="item.imageUrl"></image>
					<view class="view-nr">
						<view class="view-jnbmc">{{item.specificationsName}}</view>
						<view class="row-center-style" v-if="props.operateType=='add'&&!item.packageType && item.packageType !== 0" @click="openCertificate(item,index)">
							<text class="text-zzzs">请选择装帧类型</text>
							<image src="/static/images/head/brown_kuozhan.png" style="width: 16rpx; height: 24rpx; margin-left: 4rpx;"></image>
						</view>
						<view class="view-zs-box" v-if="item.packageType || item.packageType === 0" @click="openCertificate(item,index)">
							<view style="margin-right: 16rpx;flex-grow: 0; flex-shrink: 0;">
								<view class="text-grey">装帧类型</view>
								<view class="text-black">{{ MAP_TYPE[item.packageType] }}</view>
							</view>
							<view style="margin-right: 16rpx;flex-grow: 0; flex-shrink: 0;">
								<view class="text-grey">评级级别</view>
								<view class="text-black">{{ item.packageType == 1 ? item.packageCompany : item.packageRating }}</view>
							</view>
							<image v-if="props.operateType=='add'" src="/static/images/mine/extend-light-grey.png" style="width: 16rpx; height: 24rpx; flex-grow: 0; flex-shrink: 0;"></image>
						</view>
					</view>
				</view>
			</view>
		</view>
		<BindingCertificate ref="bindingCertificateDom" @callBack="updateCoinArgList" />
	</view>
</template>

<script setup>
	import { ref, watch } from 'vue';
	import { onLoad, onUnload, onShow } from "@dcloudio/uni-app";
	import { getMoneyItemList } from '@/api/product/select.js';
	import BindingCertificate from './BindingCertificate.vue';
	import { BanknoteCaregoryEnum } from '@/enum/BanknoteCaregoryEnum.js';

	const props = defineProps({
		classificationId: {
			type: String,
			default: '',
		},
		operateType: {
			type: String,
			default: 'add',
		},
		tabCategoryType: {
			type: String,
			default: 'all',
		}
	});

	const emits = defineEmits(['tabChange', 'paperCallBack', 'coinCallBackArgList', 'coinCallBackInfo']);

	const MAP_TYPE = ref({
		0: '无封装',
		1: '封装',
		2: '评级'
	});

	const categoryList = ref([
		{ name: '纸币', code: 'paper_money', productCategoryId: '' },
		{ name: '贵金属纪念币', code: 'gold_coin', productCategoryId: BanknoteCaregoryEnum.GOLD_SILVER_COINS_GENERAL.code },
		{ name: '普通金属纪念币', code: 'common_coin', productCategoryId: BanknoteCaregoryEnum.COMMON_GOLD_SILVER_COINS_GENERAL.code }
	]);
	const currentCode = ref('');
	const showZs = ref(true);

	const bindingCertificateDom = ref('');
	const specItemIndex = ref(0);

	const biaoqian2 = ref([]);
	const biaoqian3 = ref([]);
	const selectedLabelIndex2 = ref(null);
	const selectedLabelIndex3 = ref(null);

	const coinInfo = ref({});
	const specItemShowList = ref([]);

	const checkCategory = (code, productCategoryId) => {
		console.log("code: " + JSON.stringify(code));
		if (props.operateType == 'upadte') return;
		if (currentCode.value == code) return;
		currentCode.value = code;

		dealCoinInfo({});
		biaoqian3.value = [];
		selectedLabelIndex2.value = '';
		selectedLabelIndex3.value = '';
		if (currentCode.value == 'gold_coin') {
			showZs.value = true;
		} else if (currentCode.value == 'common_coin') {
			showZs.value = false;
		}
		emits('tabChange', { code, productCategoryId })
	};

	const clickClass2 = (index) => {
		if (props.operateType == 'update') return;
		selectedLabelIndex2.value = index;
		selectedLabelIndex3.value = null;
		biaoqian3.value = biaoqian2.value[index].childList;
	};
	const clickClass3 = (index, id, name) => {
		if (props.operateType == 'update') return;
		selectedLabelIndex3.value = index;
		emits('paperCallBack', { id, name, type: 'paper_money' })
	};

	//选择证书
	const openCertificate = (item, index) => {
		if (props.operateType == 'update') return;
		bindingCertificateDom.value.openPop(item, showZs.value);
		specItemIndex.value = index;
	};
	const updateCoinArgList = (obj) => {
		const _obj = JSON.parse(obj);
		// console.log("------++++++obj: " + JSON.stringify(_obj));
		const { isMatchAll } = _obj
		if (isMatchAll) { // 匹配所有
			specItemShowList.value.forEach((item) => {
				const _imageUrl = item.imageUrl
				const _specificationsName = item.specificationsName
				item = Object.assign(item, _obj, { imageUrl: _imageUrl, specificationsName: _specificationsName })
			})
		} else {
			const _item = specItemShowList.value[specItemIndex.value]
			specItemShowList.value[specItemIndex.value] = Object.assign(_item, _obj)
		}
		emits('coinCallBackArgList', specItemShowList.value);
	};

	//选择金币类型
	const selectSouvenir = () => {
		uni.navigateTo({
			url: `/pages/publish/myPublish/souvenirCoin?coinType=${currentCode.value}`
		})
	};
	const dealCoinInfo = (obj) => {
		// console.log("-----obj111: " + JSON.stringify(obj));
		specItemShowList.value = obj.specItemList || [];
		emits('coinCallBackInfo', obj);
	};

	onLoad(() => {
		uni.$on('getCoinInfo', dealCoinInfo);
		if (props.tabCategoryType == 'paper_money') {
			categoryList.value = [{ name: '纸币', code: 'paper_money' }];
			currentCode.value = 'paper_money';
		} else if (props.tabCategoryType == 'gold_coin') {
			categoryList.value = [{ name: '贵金属纪念币', code: 'gold_coin' }];
			currentCode.value = 'gold_coin';
		} else if (props.tabCategoryType == 'common_coin') {
			categoryList.value = [{ name: '普通金属纪念币', code: 'common_coin' }];
			currentCode.value = 'common_coin';
		} else {};

		if (props.tabCategoryType == 'paper_money' || props.tabCategoryType == 'all') {
			getMoneyItemList({ type: 1 }).then(res => {
				// console.log("res: " + JSON.stringify(res));
				biaoqian2.value = res.data[0].childList;
				console.log("---------------props.classificationId: " + JSON.stringify(props.classificationId));
				if (props.classificationId) {
					for (let j = 0; j < biaoqian2.value.length; j++) {
						biaoqian2.value[j].childList = biaoqian2.value[j].childList.filter(item => item.id === props.classificationId);
						const biaoqianLittleFor3 = biaoqian2.value[j].childList;
						for (let k = 0; k < biaoqianLittleFor3.length; k++) {
							let thirdVo = biaoqianLittleFor3[k];
							if (thirdVo.id == props.classificationId) {
								selectedLabelIndex2.value = j;
								selectedLabelIndex3.value = k;
								biaoqian3.value = biaoqian2.value[selectedLabelIndex2.value].childList;
							}
						}
					}
				}
			});
		}
	});

	onUnload(() => {
		uni.$off('getCoinInfo', dealCoinInfo)
	})

	const setCoinList = (type, list) => {
		currentCode.value = type;
		if (currentCode.value == 'gold_coin') {
			categoryList.value = [{ name: '贵金属纪念币', code: 'gold_coin' }];
		} else if (currentCode.value == 'common_coin') {
			categoryList.value = [{ name: '普通金属纪念币', code: 'common_coin' }];
		}
		specItemShowList.value = [...list];
	}

	const setClassificationId = (idTemp) => {
		console.log("--------------------idTemp: " + JSON.stringify(idTemp));
		// console.log("biaoqian2.value: " + JSON.stringify(biaoqian2.value));
		currentCode.value = 'paper_money';
		categoryList.value = [{ name: '纸币', code: 'paper_money' }];
		getMoneyItemList({ type: 1 }).then(res => {
			biaoqian2.value = res.data[0].childList;
			for (let j = 0; j < biaoqian2.value.length; j++) {
				biaoqian2.value[j].childList = biaoqian2.value[j].childList.filter(item => item.id === idTemp);
				const biaoqianLittleFor3 = biaoqian2.value[j].childList;
				for (let k = 0; k < biaoqianLittleFor3.length; k++) {
					let thirdVo = biaoqianLittleFor3[k];
					if (thirdVo.id == idTemp) {
						selectedLabelIndex2.value = j;
						selectedLabelIndex3.value = k;
						biaoqian3.value = biaoqian2.value[selectedLabelIndex2.value].childList;
					}
				}
			}
		});
	}

	defineExpose({ setCoinList, setClassificationId })
</script>

<style scoped lang="scss">
	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.row-center-style {
		display: flex;
		align-items: center;
	}


	.view-classification {
		width: 100%;
		font-family: PingFangSC, PingFang SC;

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
				flex-shrink: 0;
				flex-grow: 0;


				.label-common-big {
					padding: 12rpx 28rpx;
					height: 50rpx;
					border-radius: 12rpx;
					display: flex;
					align-items: center;
					justify-content: center;
					flex-wrap: nowrap;
					flex-shrink: 0;
					flex-grow: 0;
					font-size: 26rpx;
				}

				.label-rate {
					background: #F8F8F8;
					color: #2C2E3A;
					font-weight: 400;
				}


				.label-rate-selected {
					background: #FDF1DE;
					color: #B6802B;
					font-weight: 600;
				}

				.image-select {
					width: 38rpx;
					height: 16rpx;
					margin-top: 10rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}
			}
		}

		.view-content-zhi {
			width: 100%;
			display: flex;
			background: #F8F8F8;
			flex-direction: column;
			padding: 0 20rpx;
			border-radius: 12rpx;


			.view-rate-little {
				width: 100%;
				background: #F8F8F8;
				display: flex;
				flex-direction: row;
				align-items: flex-start;
				overflow-x: scroll;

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
					font-size: 26rpx;
				}

				.label-rate-little {
					background: #FFFFFF;
					color: #2C2E3A;
					font-weight: 400;
				}

				.label-rate-little-selected {
					background: #FDF1DE;
					color: #B6802B;
					font-weight: 600;
				}
			}
		}

		.view-content-jin {
			width: 100%;
			display: flex;
			background: #F8F8F8;
			flex-direction: column;
			padding: 30rpx 20rpx 0;
			border-radius: 12rpx;

			.text-gjsxz {
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 40rpx;
			}

			.text-ghsp {
				font-weight: 600;
				font-size: 26rpx;
				color: #BF7D00;
				line-height: 26rpx;
			}

			.view-tjsp {
				height: 88rpx;
				margin-bottom: 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				.text-tjsp {
					font-weight: 400;
					font-size: 28rpx;
					color: #BF7D00;
					line-height: 28rpx;
				}
			}

			.view-jb-box {
				padding: 30rpx 16rpx;
				margin-bottom: 20rpx;
				background: #FFFFFF;
				border-radius: 12rpx;
				display: flex;
				align-items: center;

				.image-coin-pic {
					width: 124rpx;
					height: 124rpx;
					margin-right: 8rpx;
					flex-grow: 0;
					flex-shrink: 0;
				}

				.view-nr {
					flex: 1;
					overflow: hidden;

					.view-jnbmc {
						margin-bottom: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						color: #2C2E3A;
						line-height: 38rpx;
					}

					.text-zzzs {
						font-weight: 400;
						font-size: 24rpx;
						color: #BF7D00;
						line-height: 24rpx;
					}

					.view-zs-box {
						display: flex;
						overflow: hidden;
						width: auto;

						.text-black {
							font-weight: 400;
							font-size: 22rpx;
							color: #2C2E3A;
							line-height: 22rpx;
						}

						.text-grey {
							font-weight: 400;
							font-size: 22rpx;
							color: #ABABAB;
							line-height: 22rpx;
							margin-bottom: 10rpx;
						}

						.text-black-sl {
							font-weight: 400;
							font-size: 22rpx;
							color: #2C2E3A;
							line-height: 22rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							white-space: nowrap;
						}
					}


				}
			}

		}
	}
</style>