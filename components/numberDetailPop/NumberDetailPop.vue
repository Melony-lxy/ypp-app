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
				<view v-if="ifYijia" class="view-yijia">
					<image class="image-yijia" src="/static/images/warehouse/numberDetail/yjgnjqqd.png"></image>
					<view class="view-yijia-little">
						<label class="yijia-label">去议价</label>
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
	import {
		ref,
		computed,
		onMounted,
		onBeforeMount,
		nextTick,
		watch
	} from 'vue';
	import {
		onLoad,
	} from "@dcloudio/uni-app";
	import {
		getNumDetail,
		updateRate,
		addRemark
	} from '@/api/product/productTemp.js';
	import {
		getBanknoteRateList
	} from '@/api/product/select.js';
	import RateSelect from '@/components/rateSelect/RateSelect.vue';
	import store from '@/store';
	const ifLogin = computed(() => store.state.user.ifLogin);
	const title = ref('');
	const guanhao = ref('');
	const rateEdit = ref(false);

	const popupTag = ref(null);
	const tagName = ref('');
	const tagIntroduction = ref('');
	const rateId = ref('');

	const popNumberDetail = ref(null);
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

	// const rate = ref([]);
	// const rateLittle = ref([]);
	const selectedLabelRateIndex = ref(null);
	const selectedLabelRateIndex2 = ref(null);
	const rateLeft = ref('70rpx');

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

	const openPopNumberDetail = () => {
		popNumberDetail.value.open();
	};
	const closePopNumberDetail = () => {
		popNumberDetail.value.close()
	}
	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	const clickTag = (name, introduction) => {
		popupTag.value.open();
		tagName.value = name;
		tagIntroduction.value = introduction;
	};
	const closePopupTag = () => {
		popupTag.value.close()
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
		// getBanknoteRateList().then(res => {
		// 	rate.value = res.data;
		// 	rateLittle.value = res.data[0].list;
		// 	getElementAttributes(0, '.label-rate');
		// })

		getNumDetailMethod();

	});
	onMounted(() => {
		openPopNumberDetail();
		// openRemark();
	});
</script>

<style scoped lang="scss">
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

						// .view-classification-big {
						// 	margin-top: 24rpx;
						// 	display: flex;
						// 	flex-wrap: nowrap;
						// 	overflow-x: auto;
						// 	white-space: nowrap;
						// 	padding: 10rpx;
						// 	margin-left: 15rpx;


						// 	.label-rate {
						// 		@extend .label-common-big;
						// 		background: #F8F8F8;
						// 		color: #2C2E3A;
						// 	}


						// 	.label-rate-selected {
						// 		@extend .label-common-big;
						// 		background: #FDF1DE;
						// 		color: #B6802B;
						// 	}
						// }

						// .image-select {
						// 	width: 38rpx;
						// 	height: 16rpx;
						// 	// margin-left: 100rpx;
						// }

						// .view-rate-little {
						// 	width: 646rpx;
						// 	height: 137rpx;
						// 	background: #F8F8F8;
						// 	margin-left: 20rpx;

						// 	display: flex;
						// 	flex-wrap: nowrap;
						// 	overflow-x: auto;
						// 	white-space: nowrap;
						// 	padding: 45rpx 30rpx;

						// 	.label-rate-little {
						// 		@extend .label-common;
						// 		background: #FFFFFF;
						// 		color: #2C2E3A;
						// 	}

						// 	.label-rate-little-selected {
						// 		@extend .label-common;
						// 		background: #FDF1DE;
						// 		color: #B6802B;
						// 	}
						// }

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

		.view-yijia {
			width: 750rpx;
			height: 242rpx;
			display: flex;
			position: relative;

			.image-yijia {
				width: 432rpx;
				height: 96rpx;
				margin-left: 96rpx;
				position: absolute;
			}

			.view-yijia-little {
				width: 750rpx;
				height: 188rpx;
				margin-top: 54rpx;
				background: #FFFFFF;
				box-shadow: 0rpx -1rpx 0rpx 0rpx #EBEBEB;

				// border-style: solid;
				.yijia-label {
					width: 574rpx;
					height: 90rpx;
					margin-left: 96rpx;
					margin-top: 40rpx;
					background: #ABABAB;
					border-radius: 52rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 30rpx;
					color: #FFFFFF;
					line-height: 30rpx;

					display: flex;
					align-items: center;
					justify-content: center;
				}
			}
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