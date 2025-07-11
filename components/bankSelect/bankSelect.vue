<template>
	<view>
		<uni-popup ref="popupArea" type="bottom" @change="changePop" :safe-area="false">
			<view class="view-popup-area">
				<view class="view-popup-area-head">
					<text class="text-xz-diqu">选择银行</text>
					<image class="image-cha" src="/static/images/head/close_grey.png" @click="clickAreaClose">
					</image>
				</view>
				<view class="view-xuanze-zhan">
					<text class="text-zuanze-zhan" @click="areaTab=0">{{bankName||'总行'}}</text>
					<image class="image-kuozhan" src="/static/images/head/yellow_kuozhan.png"></image>
					<text class="text-zuanze-zhan" @click="areaTab=1">{{branchBankName||'支行'}}</text>
				</view>
				<text class="text-little-mz" v-show="areaTab==0">选择总行</text>
				<view class="view-input-mohu" v-show="areaTab==0">
					<image class="image-search" src="/static/images/warehouse/numberDetail/search.png"></image>
					<input v-model="fuzzyStr" type="text" maxlength="20" class="number-serach-input" confirm-type="search" @confirm="clickSearch" placeholder="请输入匹配总行" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 500;font-size: 26rpx;color: #C2C2C2;line-height: 26rpx; margin-left: 15rpx;" />
					<image v-if="fuzzyStr" @click="clickClearNum" class="image-clear" src="/static/images/warehouse/numberDetail/num-clear.png"></image>
					<image class="image-split-line" src="/static/images/warehouse/numberDetail/split-line.png"></image>
					<text class="text-search" @click="clickSearch">搜索</text>
				</view>
				<view class="view-select-box" v-if="areaTab==0">
					<z-paging ref="paging" @query="queryList" :fixed="false" :use-virtual-list="true" :force-close-inner-list="true" @virtualListChange="virtualListChange">
						<view class="view-select-little-box" :key="item.zp_index" :id="`zp-id-${item.zp_index}`" v-for="(item,index) in virtualList" @click="clickXzdq(index,item.headOfficeBankName,item.headOfficeBankCode)">
							<text class="text-select-little" :class="bankCode==item.headOfficeBankCode?'text-select-little-selected':''">{{item.headOfficeBankName}}</text>
							<image class="image-select-little" src="/static/images/user/enter.png" />
						</view>
					</z-paging>
				</view>
				<text class="text-little-mz" v-if="areaTab==1">选择支行</text>
				<view class="view-input-mohu" v-show="areaTab==1">
					<image class="image-search" src="/static/images/warehouse/numberDetail/search.png"></image>
					<input v-model="fuzzyStr2" type="text" maxlength="20" class="number-serach-input" confirm-type="search" @confirm="clickSearch2" placeholder="请输入匹配支行" placeholder-style="font-family: PingFangSC, PingFang SC;font-weight: 500;font-size: 26rpx;color: #C2C2C2;line-height: 26rpx; margin-left: 15rpx;" />
					<image v-if="fuzzyStr2" @click="clickClearNum2" class="image-clear" src="/static/images/warehouse/numberDetail/num-clear.png"></image>
					<image class="image-split-line" src="/static/images/warehouse/numberDetail/split-line.png"></image>
					<text class="text-search" @click="clickSearch2">搜索</text>
				</view>
				<view class="view-select-box" v-show="areaTab==1">
					<z-paging style="height: 100%;" ref="paging2" @query="queryList2" :fixed="false" :use-virtual-list="true" :force-close-inner-list="true" @virtualListChange="virtualListChange2">
						<view class="view-select-little-box" :key="item.zp_index" :id="`zp-id-${item.zp_index}`" v-for="(item,index) in virtualList2" @click="clickXzdq(index,item.bankBranchName,item.bankBranchCode)">
							<text class="text-select-little" :class="branchBankCode==item.bankBranchCode?'text-select-little-selected':''">{{item.bankBranchName}}</text>
							<image class="image-select-little" src="/static/images/user/enter.png" />
						</view>
					</z-paging>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import { bankTempList } from '/enum/BankEnum.js';
	import { selectByHeadOfficeCodeAndCity, headOfficeBankCodeInfoList } from '@/api/pay/pay.js';

	const props = defineProps({
		bankCode: {
			type: String,
			default: '',
		},
		bankName: {
			type: String,
			default: '',
		},
		branchBankCode: {
			type: String,
			default: '',
		},
		cityName: {
			type: String,
			default: '',
		}
	});
	const emit = defineEmits(['close', 'optionSelected']);

	const bankList = ref([]);
	const branchBankList = ref([]);
	const popupArea = ref(null);

	const bankName = ref('');
	const branchBankName = ref('');
	const bankCode = ref('');
	const branchBankCode = ref('');
	const areaTab = ref(0);

	const clickAreaOpen = () => {
		popupArea.value.open()
	};
	const clickAreaClose = () => {
		popupArea.value.close()
	};

	const fuzzyStr = ref('');
	const clickClearNum = () => {
		fuzzyStr.value = '';
	};
	const clickSearch = () => {
		paging.value.reload();
	};

	const fuzzyStr2 = ref('');
	const clickClearNum2 = () => {
		fuzzyStr2.value = '';
	};
	const clickSearch2 = () => {
		paging2.value.reload();
	};

	const paging = ref(null);
	const virtualList = ref([]);
	const virtualListChange = (vList) => {
		virtualList.value = vList;
	};
	const queryList = (pageNo, pageSize) => {
		if (!fuzzyStr.value) {
			paging.value.completeByNoMore(bankTempList, true);
		} else {
			// 过滤掉空格和特殊字符，只保留汉字
			const searchChars = fuzzyStr.value.replace(/[^\u4e00-\u9fa5]/g, '').split('');
			const filteredList = bankTempList.filter(bank => {
				const bankName = bank.headOfficeBankName;
				// 只要有一个汉字匹配就符合
				return searchChars.every(char => bankName.includes(char));
			});
			paging.value.completeByNoMore(filteredList, true);
		}
	};


	const paging2 = ref(null);
	const virtualList2 = ref([]);
	const virtualListChange2 = (vList) => {
		virtualList2.value = vList;
	};
	const queryList2 = (pageNo, pageSize) => {
		if (!bankCode.value) {
			paging2.value.completeByNoMore([], true);
		} else {
			selectByHeadOfficeCodeAndCity({ headOfficeBankCode: bankCode.value, city: props.cityName, key: fuzzyStr2.value }).then(res => {
				paging2.value.completeByNoMore(res.data, true);
			})
		}
	};

	const clickXzdq = (index, name, val) => {
		if (areaTab.value == 0) {
			areaTab.value = 1;
			bankName.value = name;
			bankCode.value = val;
			branchBankName.value = '';
			branchBankCode.value = '';
			areaTab.value = 1;
			paging2.value.reload();
		} else if (areaTab.value == 1) {
			branchBankName.value = name;
			branchBankCode.value = val;
			let obj = {
				bankCode: bankCode.value,
				bankName: bankName.value,
				branchBankCode: branchBankCode.value,
				branchBankName: branchBankName.value
			}
			emit('optionSelected', obj);
			popupArea.value.close();
		} else {}
	};

	const changePop = (e) => {
		if (!e.show) {
			emit('close');
		}
	}

	onLoad(() => {
		if (props.bankCode) {
			fuzzyStr.value = props.bankName;
			bankName.value = props.bankName;
			bankCode.value = props.bankCode;
			branchBankName.value = '';
			branchBankCode.value = '';
			areaTab.value = 1;
			paging2.value.reload();
		}
		// if (props.bankCode) {
		// 	bankList.value.forEach(p => {
		// 		if (props.bankCode == p.val) {
		// 			bankCode.value = p.val;
		// 			branchBankList.value = p.items;
		// 			bankName.value = p.name;
		// 		}
		// 	})
		// } else {
		// 	branchBankList.value = bankList.value[0].items;
		// }
		// if (props.branchBankCode) {
		// 	branchBankList.value.forEach(p => {
		// 		if (props.branchBankCode == p.val) {
		// 			branchBankCode.value = p.val;
		// 			branchBankName.value = p.name;
		// 		}
		// 	})
		// }
		// headOfficeBankCodeInfoList().then(res => {
		// 	bankList.value = res.data;
		// })

		bankList.value = bankTempList;
	});
	onMounted(() => {
		clickAreaOpen();
	});
</script>

<style scoped lang="scss">
	.view-popup-area {
		width: 750rpx;
		height: 80vh;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 0rpx 0rpx;
		display: flex;
		flex-direction: column;

		.view-popup-area-head {
			width: 750rpx;
			height: 106rpx;
			position: relative;

			display: flex;
			align-items: center;
			justify-content: center;

			.text-xz-diqu {
				font-weight: 600;
				font-size: 30rpx;
				color: #656565;
				line-height: 30rpx;
			}

			.image-cha {
				width: 34rpx;
				height: 34rpx;
				position: absolute;
				right: 24rpx;
			}
		}

		.view-input-mohu {
			position: relative;
			height: 72rpx;
			width: 694rpx;
			display: flex;
			flex-direction: row;
			align-items: center;
			background: #F8F8F8;
			border-radius: 12rpx;
			margin-left: 22rpx;
			margin-top: 28rpx;

			.image-search {
				width: 28rpx;
				height: 28rpx;
				position: absolute;
				left: 20rpx;
			}

			.image-clear {
				width: 84rpx;
				height: 72rpx;
				padding: 22rpx 28rpx;
			}

			.image-split-line {
				width: 2rpx;
				height: 68rpx;
				margin-top: 2rpx;
				margin-bottom: 2rpx;
			}

			.number-serach-input {
				height: 72rpx;
				padding-left: 64rpx;
				flex: 1;
				font-weight: 500;
				font-size: 26rpx;
				line-height: 26rpx;
			}

			.text-search {
				font-weight: 500;
				font-size: 30rpx;
				color: #FFC400;
				line-height: 30rpx;
				width: 108rpx;
				height: 72rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}


		.view-xuanze-zhan {
			font-weight: 600;
			font-size: 30rpx;
			color: #FFC400;
			line-height: 30rpx;
			padding-left: 28rpx;
			display: flex;
			align-items: center;
			width: 750rpx;
			overflow-x: scroll;

			.text-zuanze-zhan {
				white-space: nowrap;
			}

			.image-kuozhan {
				// width: 68rpx;
				height: 10rpx;
				flex: 0 0 68rpx;
				padding-left: 12rpx;
				padding-right: 12rpx;
			}
		}

		.text-little-mz {
			font-weight: 600;
			font-size: 28rpx;
			color: #ABABAB;
			line-height: 28rpx;
			margin-top: 40rpx;
			margin-left: 28rpx;
		}

		.view-select-box {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 28rpx;
			overflow-y: hidden;

			.view-select-little-box {
				width: 694rpx;
				height: 94rpx;
				border-bottom: 2rpx solid #F3F3F3;
				display: flex;
				align-items: center;
				justify-content: space-between;
				flex-grow: 0;
				flex-shrink: 0;

				.text-select-little {
					font-weight: 400;
					font-size: 30rpx;
					color: #2C2E3B;
					line-height: 30rpx;
				}

				.text-select-little-selected {
					color: #FFC400;
				}


				.image-select-little {
					width: 16rpx;
					height: 24rpx;
				}
			}
		}
	}
</style>