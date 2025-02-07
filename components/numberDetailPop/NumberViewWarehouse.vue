<template>
	<view>
		<uni-popup ref="popNumberDetail" type="bottom" @change="changePop" :safeArea="false">
			<view class="pop-number-detail">
				<view class="view-pop-head">
					<text class="text-title">{{props.productName}}/{{title}}</text>
					<image class="image-cha" @click="closePopNumberDetail" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-yellow">
					<view class="view-yellow1">
						<text class="text-guanhao">{{guanhao}}</text>
						<text :class="userRate.id=='6999f6792e3143af938010bf7c8fb159'?'text-rate2':'text-rate1'">{{userRate.name}}</text>
						<image @click="clickRateEdit" class="image-pen" src="/static/images/first/brown_pen.png" />
					</view>
					<view class="view-white">
						<view class="view-yellow-a">
							<view class="view-yellow-a1">
								<text class="text-yelow-jg">¥{{userPrice}}</text>
								<text class="text-yelow-cktm">参考价格</text>
							</view>
							<view class="view-yellow-a2" v-if="!rateEdit">
								<text class="text-ghbq">冠号标签</text>
								<view class="view-tag-zs">
									<text class="text-tag-zs" @click="clickTag(tag.name,tag.introduction)" v-for="(tag,index) in userTagList">{{tag.name}}</text>
								</view>
							</view>
							<view class="view-kuozhan" v-if="!rateEdit&&(props.crownType=='2'||props.crownType=='3')" @click="openPopNumberDetailList">
								查看该{{title}}更多冠号信息
								<image class="image-kuozhan" src="/static/images/user/enter.png"></image>
							</view>
							<view class="view-yellow-a2" v-if="rateEdit">
								<text class="text-xgpj">修改评级</text>
								<RateSelect style="width: 646rpx; margin-left: 24rpx; margin-top: 24rpx;" :selectedLabelRateIndex="selectedLabelRateIndex" :selectedLabelRateIndex2="selectedLabelRateIndex2" @updateRate="updateRateId" :rateId="userRate.id" />
								<label class="label-rate-qd" @click="clickRateQD">确定</label>
							</view>
						</view>
					</view>
				</view>
				<view class="view-remark" v-if="ifBeizhu">
					<image class="image-edit" src="/static/images/first/edit.png" />
					<text class="text-beizhu">备注</text>
					<image @click="openRemark" class="image-pen" src="/static/images/first/brown_pen.png" />
					<text class="text-bianji">编辑</text>
					<text class="text-neirong">{{userRemark?userRemark:'暂无备注'}}</text>
				</view>
				<view class="text-tishi">冠号标百组详情</view>
				<view class="foot1">
					<view v-for="(bai,index) in banknoteNumberGroupVoList" :key="index">
						<view class="bai-box">
							<view class="view-bai-group view-bai-group-height-1" :class="bai.viewBaiGroup">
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
									<view class="shi-box" v-for="(shi,indexShi) in bai.banknoteNumberTenGroupList" :key="indexShi">
										<view class="view-shi-group">
											<text class=" text-shi" :class="shi.textShi">{{shi.tenNumber}}</text>
										</view>
										<view class="ge-box" :class="shi.geBox">
											<view class="view-ge" v-for="(ge,indexGe) in shi.numberList" :key="indexGe">
												<text class="text-ge" :class="ge.textGe">{{ge.twoLast}}</text>
											</view>
										</view>
									</view>
								</view>
							</scroll-view>
						</view>
					</view>
				</view>
				<view class="text-tishi">颜色标识说明</view>
				<view class="view-shuoming">
					<image class="color-image" src="/static/images/warehouse/direct/black_spot.png" />
					<text class="color-text" style="color: #2C2E3A;">数组内黑色的数字表示您的仓库内有该号码</text>
				</view>
				<view class="view-shuoming">
					<image class="color-image" src="/static/images/warehouse/direct/blue_spot.png" />
					<text class="color-text" style="color: #00B0F9;">数组内蓝色的数字表示您的仓库内没有该号码</text>
				</view>
				<view class="view-shuoming">
					<view class="view-yellow-quan"></view>
					<text class="color-text" style="color: #FFC400;">黄色圆圈选中的号码表示您当前查看的号码</text>
				</view>
			</view>
		</uni-popup>

		<uni-popup ref="popNumberDetailList" type="bottom" :safeArea="false">
			<view class="pop-number-detail-list">
				<view class="view-pop-head">
					<image @click="closePopNumberDetailList" class="back-button" src="/static/images/head/back_image.png"></image>
					<text class="text-title">{{props.productName}}/{{title}}</text>
				</view>
				<view class="view-number-title" v-if="numberDetailList.length>1">
					<text class="text-title-base text-title1">序号</text>
					<text class="text-title-base text-title2">冠号</text>
					<text class="text-title-base text-title3">标签</text>
					<text class="text-title-base  text-title4">参考价格(元)</text>
				</view>
				<view class="view-number-list" v-if="numberDetailList.length>1">
					<view v-for="(item,index) in numberDetailList">
						<view class="view-number-list-ds" :class="index%2==0?'view-number-list-shuang':'view-number-list-dan'">
							<text class="text-list-base text-title1">{{index+1}}</text>
							<text class="text-list-base text-title2">{{item.number}}</text>
							<view class="view-text-list-base">
								<text class="tag-text-style" v-for="tagVo in item.loongBanknoteTagList">{{tagVo.name}}
								</text>
							</view>
							<text class="text-list-base text-title4">{{formatLittleNumber(item.price)}}</text>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>


		<uni-popup ref="popRemark" type="bottom" :safeArea="false">
			<view class="pop-remark">
				<view class="view-pop-remark-head">
					<text class="text-title">编辑备注</text>
					<image class="image-cha" @click="closeRemark" src="/static/images/head/close_grey.png" />
				</view>
				<view class="view-cfwz">
					<text class="text-cfwz">存放位置</text>
					<scroll-view class="view-guzi" scroll-x="true" :scroll-left="scrollLeft">
						<view class="view-guzi-little" v-for="(gz,index) in guiziList">
							<label class="label-guizi" :class="guiziIndex==index?'label-guizi-select':'label-guizi-no-select'" @click="guiziIndex=index">{{gz}}</label>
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
				<label class="label-remark-qd" @click="clickRemarkQD">确定</label>
			</view>
		</uni-popup>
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
</template>

<script setup>
	import { ref, computed, onMounted, onBeforeMount, nextTick, watch } from 'vue';
	import { onLoad, } from "@dcloudio/uni-app";
	import { getNumDetail, updateRate, addRemark, matchNumber } from '@/api/product/productTemp.js';
	import { getBanknoteRateList } from '@/api/product/select.js';
	import RateSelect from '@/components/rateSelect/RateSelect.vue';
	import { confirmProduct } from '/api/trade/trade.js';
	import { negotiationList } from '/enum/NegotiateVO.js';
	import store from '@/store';
	const ifLogin = computed(() => store.state.user.ifLogin);
	const title = ref('');
	const guanhao = ref('');
	const rateEdit = ref(false);

	const popupTag = ref(null);
	const tagName = ref('');
	const tagIntroduction = ref('');
	const rateId = ref('');
	const searchForm = ref({});

	const popNumberDetail = ref(null);
	const popNumberDetailList = ref(null);
	const popRemark = ref(null);
	const userPrice = ref(null);
	const userRemark = ref('');
	const userRate = ref({
		id: ''
	});
	const numberDetailList = ref([]);
	const userTagList = ref([]);
	const guiziList = ref([1, 2, 3, 4, 5]);
	const guiziIndex = ref(null);
	const scrollLeft = ref(0);
	const bzPrice = ref('');
	const bzOther = ref('');

	const productName2 = ref('');
	const crownNumberInfo = ref({
		crownNumber: '',
		referencePrice: '',
		tagNames: [],
	});

	const selectedLabelRateIndex = ref(null);
	const selectedLabelRateIndex2 = ref(null);
	const rateLeft = ref('70rpx');

	const banknoteNumberGroupVoList = ref([]);

	const updateRemarkForm = ref({
		crownType: '',
		firstNumber: '',
		remark: '',
	})
	const updateRateForm = ref({
		crownType: '',
		number: '',
		rateId: '',
	})


	const props = defineProps({
		crownType: {
			type: String,
			default: '1',
		},
		productName: {
			type: String,
			default: '',
		},
		numberFirst: {
			type: String,
			default: '',
		},
		numberLast: {
			type: String,
			default: '',
		},
		ifBeizhu: {
			type: Boolean,
			default: false,
		},
		ifYijia: {
			type: Boolean,
			default: false,
		}
	});
	const emit = defineEmits(['close']);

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
		updateRemarkForm.value.remark = str;
		// console.log('updateRemarkForm.value.remark:' + updateRemarkForm.value.remark)
	});

	// 格式化数字，保留两位小数
	const formatLittleNumber = (num) => {
		return num.toFixed(2);
	};
	// 格式化函数：固定位数，补0
	// 格式化函数：固定位数，补0
	const formatNumber = (wei, num) => {
		return num.toString().padStart(wei, '0');
	};


	const clickTag = (name, introduction) => {
		popupTag.value.open();
		tagName.value = name;
		tagIntroduction.value = introduction;
	};
	const closePopupTag = () => {
		popupTag.value.close()
	}

	const openPopNumberDetail = () => {
		popNumberDetail.value.open();
	};
	const closePopNumberDetail = () => {
		popNumberDetail.value.close()
	}
	const openPopNumberDetailList = () => {
		popNumberDetailList.value.open();
	};
	const closePopNumberDetailList = () => {
		popNumberDetailList.value.close()
	}

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	const openRemark = () => {
		popRemark.value.open();
	};
	const closeRemark = () => {
		popRemark.value.close()
	}
	const clickRateEdit = () => {
		rateEdit.value = !rateEdit.value;
	}

	const opeGuiziList = (ope) => {
		let length = guiziList.value.length;
		if (ope == 'add') {
			if (length == 0) {
				guiziList.value.push(1);
				scrollLeft.value = 414;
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


	const clickRateQD = () => {
		updateRateForm.value.crownType = props.crownType;
		updateRateForm.value.number = props.numberFirst;
		// console.log('updateRateForm.value:' + JSON.stringify(updateRateForm.value))
		updateRate(updateRateForm.value).then(res => {

		}).finally(() => {
			rateEdit.value = false;
			getNumDetailMethod();
		})
	}
	const clickRemarkQD = () => {
		updateRemarkForm.value.crownType = props.crownType;
		updateRemarkForm.value.firstNumber = props.numberFirst;
		// console.log('updateRateForm.value:' + JSON.stringify(updateRateForm.value))
		addRemark(updateRemarkForm.value).then(res => {

		}).finally(() => {
			popRemark.value.close()
			getNumDetailMethod();
		})
	}

	const getNumDetailMethod = () => {
		getNumDetail({
			crownType: props.crownType,
			number: props.numberFirst,
			rateId: rateId.value
		}, ifLogin.value).then(res => {
			let objData = res.data;
			// console.log('objData:' + JSON.stringify(objData))
			userPrice.value = objData.price;
			userRate.value = objData.rate;
			userTagList.value = objData.tagList;
			userRemark.value = objData.remark;
			numberDetailList.value = objData.numberDetailVoList;
		})


	}

	const updateRateId = (id, index, index2) => {
		selectedLabelRateIndex.value = index;
		selectedLabelRateIndex2.value = index2;
		updateRateForm.value.rateId = id;
		rateId.value = id;
	};




	onLoad(() => {
		// console.log('props:' + JSON.stringify(props));
		if (props.crownType == '1') {
			title.value = '散钞';
			guanhao.value = '冠号:' + props.numberFirst;
		} else if (props.crownType == '2') {
			title.value = '标十';
			guanhao.value = '冠号:' + props.numberFirst + '...' + props.numberLast;
		} else if (props.crownType == '3') {
			title.value = '标百';
			guanhao.value = '冠号:' + props.numberFirst + '...' + props.numberLast;
		} else {
			// console.log('类型不存在！！！')
		}

		getNumDetailMethod();

		searchForm.value.crownType = props.crownType;
		searchForm.value.ifFirst = '0';
		searchForm.value.numberList = [props.numberFirst];
		matchNumber({
			pageNum: 0,
			pageSize: 10
		}, searchForm.value, 1).then(res => {
			// console.log('res: ' + JSON.stringify(res))
			if (res.code == 200) {
				const newItems = res.data.rows;
				banknoteNumberGroupVoList.value = dealObj(newItems);

				// console.log('banknoteNumberGroupVoList.value: ' + JSON.stringify(banknoteNumberGroupVoList.value))
			}
		})

	});
	onMounted(() => {
		openPopNumberDetail();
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
	.view-ge-little-box {
		width: 78rpx;
		height: 104rpx;
		margin-left: 20rpx;
		margin-right: 20rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		.view-ge {
			width: 74rpx;
			height: 55rpx;
			margin-bottom: 16rpx;
			background: #FFFCF0;
			border-radius: 8rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 28rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}

	.view-expand {
		height: 26rpx;
		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 26rpx;
		color: #FFC400;
		line-height: 26rpx;
		display: flex;
		// justify-content: center;
		align-items: center;
		// border: 1rpx solid;
		margin-top: 16rpx;
		margin-bottom: 10rpx;
	}

	.image-expand {
		width: 24rpx;
		height: 16rpx;
		margin-left: 6rpx;
	}

	.view-unselect {
		width: 32rpx;
		height: 32rpx;
		border: 2rpx solid #C2C2C2;
		border-radius: 100%;
		margin-left: 48rpx;
	}

	.image-dui-select {
		width: 32rpx;
		height: 32rpx;
		display: block;
	}

	.view-hm {
		font-weight: 600;
		font-size: 28rpx;

		line-height: 28rpx;
	}

	.view-hm-grey {
		color: #ABABAB;
	}

	.view-hm-black {
		color: #2C2E3A;
	}

	.text-tag-cai {
		font-weight: 400;
		font-size: 22rpx;
		color: #BF7D2B;
		line-height: 22rpx;
		background: #FDF1DE;
		border-radius: 16rpx;
		padding: 4rpx 14rpx;
		display: inline-block;
		margin-left: 3rpx;
	}

	.view-ckjg-black {
		color: #2C2E3A;
	}

	.view-ckjg {
		font-weight: 600;
		font-size: 28rpx;
		line-height: 28rpx;
	}

	.view-ckjg-red {
		color: #FF5500;
	}

	.view-ckjg-zi {
		font-weight: 400;
		font-size: 24rpx;
		color: #ABABAB;
		line-height: 24rpx;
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

	.pop-number-detail {
		width: 750rpx;
		// height: 1246rpx;
		height: 90vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		position: relative;

		.view-pop-head {
			width: 750rpx;
			height: 96rpx;
			display: flex;
			align-items: center;
			position: relative;

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				width: 690rpx;
				display: flex;
				justify-content: center;
				position: absolute;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				position: absolute;
				right: 26rpx;
			}
		}

		.view-second-box {
			position: relative;
			width: 694rpx;
			margin-left: 28rpx;
			// background: rgba(255, 255, 255, 0);
			background-image: url('/static/components/numberDiscuss/yellow_head.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			/* 不平铺背景 */
			background-position: top center;
			border-radius: 12rpx;

			// border: 1rpx solid;
			.text-gh {
				display: block;
				font-weight: 600;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 32rpx;
				margin-left: 20rpx;
				margin-top: 20rpx;
			}

			.image-money {
				width: 85rpx;
				height: 76rpx;
				position: absolute;
				right: 40rpx;
				top: 8rpx;
			}

			.view-second-little-wai {
				width: 686rpx;
				background: rgba(255, 255, 255, 1);
				border-radius: 12rpx;
				margin-left: 4rpx;
				margin-top: 20rpx;
				margin-bottom: 4rpx;

				.view-second-little {
					width: 686rpx;
					background: linear-gradient(180deg, rgba(249, 225, 136, 0.3) 0%, #FFFFFF 100%);
					padding-top: 32rpx;
					padding-bottom: 32rpx;

					.text-ckjg-zhi {
						font-weight: 600;
						font-size: 34rpx;
						color: #FF5500;
						line-height: 24rpx;
						margin-left: 20rpx;
					}

					.text-ckjg {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-left: 10rpx;
					}

					.text-ghbq {
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						display: block;
						margin-left: 20rpx;
						margin-top: 32rpx;
					}

					.view-tag-box {
						width: 646rpx;
						display: flex;
						flex-wrap: wrap;
						flex-direction: row;

						.text-tag {
							font-weight: 400;
							font-size: 26rpx;
							color: #2C2E3A;
							line-height: 26rpx;
							margin-left: 20rpx;
							margin-top: 20rpx;

							background: #F8F8F8;
							border-radius: 12rpx;
							padding: 12rpx 14rpx;
						}
					}

				}
			}


		}


		.view-yellow {
			background-image: url('/static/images/first/yellow_background.png');
			background-repeat: no-repeat;
			background-position: center;
			background-size: 694rpx 100%;
			width: 694rpx;
			margin-left: 28rpx;
			display: flex;
			// align-items: center;
			flex-direction: column;

			.view-yellow1 {
				display: flex;
				align-items: center;
				// border-style: solid;
				width: 694rpx;
				height: 72rpx;

				.text-guanhao {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 32rpx;
					color: #FFFFFF;
					line-height: 32rpx;
					margin-left: 20rpx;
				}

				.image-pen {
					width: 24rpx;
					height: 28rpx;
					margin-left: 16rpx;
				}

				.text-rate1 {
					background: linear-gradient(143deg, #5A361C 0%, #AB6B39 100%);
					border-radius: 12rpx;
					padding: 8rpx 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #FFC400;
					line-height: 24rpx;
					margin-left: 24rpx;
				}

				.text-rate2 {
					background: linear-gradient(90deg, #FEF9E6 0%, #F8D3B4 100%);
					border-radius: 12rpx;
					padding: 8rpx 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 24rpx;
					color: #804E29;
					line-height: 24rpx;
					margin-left: 24rpx;
				}
			}


			.view-white {
				background: rgba(255, 255, 255, 1);
				border-radius: 12rpx;
				width: 686rpx;
				margin-left: 4rpx;
				margin-bottom: 4rpx;

				.view-yellow-a {
					width: 686rpx;
					background: linear-gradient(180deg, rgba(249, 225, 136, 0.3) 0%, #FFFFFF 100%);
					// border: 1rpx dotted black;
					display: flex;
					flex-direction: column;

					.view-yellow-a1 {
						height: 84rpx;
						display: flex;
						align-items: center;

						.text-yelow-jg {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 34rpx;
							color: #EA3752;
							line-height: 24rpx;
							margin-left: 20rpx;
						}

						.text-yelow-cktm {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-left: 10rpx;
						}
					}

					.view-yellow-a2 {
						// border: 1rpx dotted red;
						display: flex;
						flex-direction: column;

						.text-ghbq {
							font-family: PingFangSC, PingFang SC;
							font-weight: 400;
							font-size: 24rpx;
							color: #ABABAB;
							line-height: 24rpx;
							margin-left: 20rpx;
						}

						.view-tag-zs {
							// border: 1rpx dotted green;
							display: flex;
							flex-direction: row;
							flex-wrap: wrap;
							padding-bottom: 20rpx;
							background: rgba(255, 255, 255, 0.5);

							.text-tag-zs {
								background: rgba(248, 248, 248, 1);
								border-radius: 12rpx;
								padding: 12rpx 14rpx;
								font-family: PingFangSC, PingFang SC;
								font-weight: 400;
								font-size: 26rpx;
								color: #2C2E3A;
								line-height: 26rpx;
								margin-left: 20rpx;
								margin-top: 20rpx;
							}
						}


						.text-xgpj {
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 24rpx;
							color: #656565;
							line-height: 24rpx;
							margin-left: 20rpx;
						}

						.label-rate-qd {
							width: 156rpx;
							height: 62rpx;
							background: #FFC400;
							border-radius: 32rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							font-family: PingFangSC, PingFang SC;
							font-weight: 600;
							font-size: 30rpx;
							color: #FFFFFF;
							line-height: 30rpx;
							margin: 28rpx 265rpx;
						}
					}

					.view-kuozhan {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						margin-bottom: 24rpx;
						margin-top: 24rpx;
					}

					.image-kuozhan {
						width: 12rpx;
						height: 20rpx;
						margin-left: 10rpx;
					}
				}
			}
		}

		.view-remark {
			width: 694rpx;
			height: 120rpx;
			background: #F8F8F8;
			border-radius: 12rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			padding: 20rpx 24rpx;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;

			.image-edit {
				width: 28rpx;
				height: 28rpx;
			}

			.text-beizhu {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-left: 2rpx;
			}

			.image-pen {
				width: 24rpx;
				height: 28rpx;
				margin-left: 470rpx;
			}

			.text-bianji {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #804E29;
				line-height: 28rpx;
				margin-left: 8rpx;
			}

			.text-neirong {
				display: block;
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				line-height: 28rpx;
				margin-top: 16rpx;
			}

		}

		.label-qx {
			width: 324rpx;
			height: 90rpx;
			border-radius: 46rpx;
			border: 2rpx solid #D8D8D8;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 30rpx;
			color: #2C2E3A;
			line-height: 30rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-left: 28rpx;
		}

		.label-xz {
			width: 324rpx;
			height: 90rpx;
			background: #FFC400;
			border-radius: 52rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 30rpx;
			color: #FFFFFF;
			line-height: 30rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-left: 46rpx;
		}

		.text-tishi {
			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 28rpx;
			color: #ABABAB;
			margin-top: 20rpx;
			margin-bottom: 20rpx;
			margin-left: 28rpx;
		}

		.view-shuoming {
			display: flex;
			align-items: center;
			padding-left: 28rpx;
			margin-bottom: 10rpx;

			.color-image {
				width: 24rpx;
				height: 24rpx;
			}

			.view-yellow-quan {
				width: 24rpx;
				height: 16rpx;
				border: 4rpx solid #FFC400;
				border-radius: 100%;
			}

			.color-text {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #2C2E3A;
				margin-left: 10rpx;
			}
		}



	}



	.foot1 {
		width: 750rpx;
		// padding-bottom: 50rpx;
		overflow-x: hidden;

		border-top: 1rpx solid #D8D8D8;
		border-bottom: 1rpx solid #D8D8D8;

		.bai-box {
			height: 412rpx;
			width: 750rpx;

			// margin-bottom: 22rpx;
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




	.pop-number-detail-list {
		width: 750rpx;
		height: 1246rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;
		position: relative;

		.view-pop-head {
			width: 750rpx;
			height: 96rpx;
			display: flex;
			align-items: center;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				width: 680rpx;
				display: flex;
				justify-content: center;
				// position: absolute;
			}


		}

		.view-number-title {
			width: 750rpx;
			height: 72rpx;
			background: #F8F8F8;
			margin-top: 20rpx;
			display: flex;
			flex-direction: row;

			.text-title-base {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 26rpx;
				color: #ABABAB;
				line-height: 26rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

		}

		.view-number-list {
			flex: 1;
			overflow-y: scroll;

			// background: #EA3752;
			.view-number-list-dan {
				background: #FEFBEB;
			}

			.view-number-list-shuang {}

			.view-number-list-ds {
				width: 750rpx;
				display: flex;
				flex-direction: row;

				.tag-text-style {
					display: inline-flex;
					flex-wrap: wrap;
					padding: 5rpx 9rpx;
				}
			}


		}

		.text-list-base {
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}

		.view-text-list-base {
			// padding: 28rpx 9rpx;
			padding-top: 14rpx;
			padding-bottom: 14rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			color: #2C2E3A;
			line-height: 28rpx;
			display: flex;
			flex-direction: row;
			flex-wrap: wrap;
			justify-content: flex-start;
			border-right: 2rpx solid #D8D8D8;
			width: 331rpx;
		}

		.text-title1 {
			border-right: 2rpx solid #D8D8D8;
			width: 78rpx;
		}

		.text-title2 {
			border-right: 2rpx solid #D8D8D8;
			width: 168rpx;
		}

		.text-title3 {
			border-right: 2rpx solid #D8D8D8;
			width: 330rpx;
		}

		.text-title4 {
			width: 168rpx;
		}
	}

	.pop-remark {
		width: 750rpx;
		height: 680rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;

		.view-pop-remark-head {
			width: 750rpx;
			height: 96rpx;
			display: flex;
			align-items: center;
			// border: 1rpx solid;

			.text-title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 32rpx;
				color: #656565;
				line-height: 32rpx;
				margin-left: 312rpx;
			}

			.image-cha {
				width: 30rpx;
				height: 30rpx;
				margin-left: 250rpx;
			}
		}

		.view-cfwz {
			width: 750rpx;
			height: 60rpx;
			margin-top: 32rpx;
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
				width: 414rpx;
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
			width: 750rpx;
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
			width: 694rpx;
			height: 132rpx;
			background: url('/static/images/first/input_border_694_132.png');
			background-size: cover;
			margin-left: 28rpx;
			margin-top: 30rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 400;
			font-size: 26rpx;
			line-height: 42rpx;
			padding-left: 16rpx;
			padding-top: 16rpx;
		}

		.label-remark-qd {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 694rpx;
			height: 84rpx;
			background: #FFC400;
			border-radius: 42rpx;

			font-family: PingFangSC, PingFang SC;
			font-weight: 600;
			font-size: 32rpx;
			color: #FFFFFF;
			line-height: 44rpx;
			margin-left: 28rpx;
			margin-top: 60rpx;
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
</style>