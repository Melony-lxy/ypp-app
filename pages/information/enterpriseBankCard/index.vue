<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">绑定企业银行卡</text>
		</view>
		<text class="view-tab-title">选择绑定类型</text>
		<view class="view-tab">
			<text class="text-tab-content" :class="tabIndex==0?'text-tab-content-selected':'text-tab-content-unselected'" @click="clickCheckIdCardType(0)">法人银行卡</text>
			<!-- <text class="text-tab-content" :class="tabIndex==1?'text-tab-content-selected':'text-tab-content-unselected'" @click="clickCheckIdCardType(1)">非法人银行卡</text> -->
			<text class="text-tab-content" :class="tabIndex==2?'text-tab-content-selected':'text-tab-content-unselected'" @click="clickCheckIdCardType(2)">企业银行卡</text>
		</view>
		<view class="view-body">
			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">法人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input :placeholder="legalName" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">法人身份证号码</text>
				</view>
				<view class="view-little-input-box">
					<input :placeholder="legalCertNo" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view>

			<!-- <view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<input :placeholder="legalCertBeginDate" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<input :placeholder="legalCertEndDate" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view> -->

			<view class="view-input-box" v-if="tabIndex==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">持卡人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="otherName" placeholder="输入姓名" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">银行卡户名</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="companyName" placeholder="输入公司名" type="nickname" maxlength="50" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">卡号</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="cardNo" placeholder="输入卡号" type="idcard" maxlength="19" placeholder-style="color: #ABABAB;" class="text-zhi" @input="kaInputMethod" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" @click="clickAreaOpen">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">银行所在地区</text>
				</view>
				<view class="view-little-input-box">
					<text v-if="areaAll" class="text-zdy">{{areaAll}}</text>
					<text v-else class="text-zhi" style="color: #ABABAB;">选择地区</text>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>


			<view class="view-input-box" v-if="tabIndex==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">持卡人身份证号码</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="otherCertNo" placeholder="输入证件号码" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">身份证有效期类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="idLicenseYxlx==1?'text-xuanze-selected':'text-xuanze-unselected'" @click="idLicenseYxlx=1">长期有效</text>
					<text class="text-xuanze" :class="idLicenseYxlx==0?'text-xuanze-selected':'text-xuanze-unselected'" @click="idLicenseYxlx=0">非长期有效</text>
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
						<view v-if="date">{{date}}</view>
						<view v-else style="color: #ABABAB;">选择日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==1&&idLicenseYxlx==0">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="date2" :start="startDate" :end="endDate" @change="bindDateChange2">
						<view v-if="date2">{{date2}}</view>
						<view v-else style="color: #ABABAB;">选择日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
			<view class="view-input-box" v-if="tabIndex==2" @click="openSelectBank">
				<view class="view-little-input-box">
					<text class="text-zdm">请选择总行/支行</text>
				</view>
				<view class="view-little-input-box">
					<view style="color: #ABABAB;">点击选择总行/支行</view>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">总行银行名称</text>
				</view>
				<view class="view-little-input-box">
					<!-- <input :placeholder="headOfficeBankName?headOfficeBankName :'--'" :disabled="true" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" style="width: 65vw;" /> -->
					<view style="color: #ABABAB; width: 400rpx; text-align: end;">{{headOfficeBankName?headOfficeBankName :'--'}}</view>
				</view>
			</view>
			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">总行银行编号</text>
				</view>
				<view class="view-little-input-box">
					<input :placeholder="headOfficeBankCode?headOfficeBankCode :'--'" :disabled="true" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view>
			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">支行银行名称</text>
				</view>
				<view class="view-little-input-box">
					<!-- <input :placeholder="bankBranchName?bankBranchName :'--'" :disabled="true" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" style="width: 65vw;" /> -->
					<view style="color: #ABABAB; width: 400rpx; text-align: end;">{{bankBranchName?bankBranchName :'--'}}</view>
				</view>
			</view>
			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">支行银行编号</text>
				</view>
				<view class="view-little-input-box">
					<input :placeholder="bankBranchCode?bankBranchCode :'--'" :disabled="true" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view>
			<view class="view-input-box" style="border: none;">
				<view class="view-little-input-box" @click="ifJiesuan=!ifJiesuan">
					<view v-if="!ifJiesuan" class="jiesuan-unselected"></view>
					<image v-if="ifJiesuan" class="jiesuan-selected" src="/static/images/login/xieyi_.png"></image>
					<text class="text-zdm">默认为结算卡</text>
				</view>
			</view>
		</view>
		<label class="label-qd" @click="clickConfirm">确定</label>

		<AreaSelect v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected" :shengCode="shengCode" :shiCode="shiCode" />
		<BankSelect v-if="bankSelectPop" @close="bankSelectPop=false" @optionSelected="handOptionSelectBank" :cityName="shiName" :bankCode="headOfficeBankCode" :bankName="headOfficeBankName" />

		<view>
			<uni-popup ref="popupCaogao" type="center">
				<view class="view-popup">
					<text class="text-tuichu">检测到未完成的草稿，是否继续上次申请？</text>
					<view class="view-button">
						<label @click="closePopupCaogao" class="label-quxiao">取消</label>
						<label @click="clickCaogao" class="label-queding">确定</label>
					</view>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupBaocun" type="center">
				<view class="view-popup">
					<text class="text-tuichu">是否确定退出当前编辑</text>
					<view class="view-button">
						<label @click="closePopupBaocun" class="label-quxiao">存草稿</label>
						<label @click="clickBaocun" class="label-queding">确定</label>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted } from 'vue';
	import { onLoad, onShow } from "@dcloudio/uni-app";
	import AreaSelect from '@/components/areaSelect2/AreaSelect2.vue';
	import BankSelect from '@/components/bankSelect/bankSelect.vue';
	import { addBankCard, queryRealNameInfo, getCardNoInfo } from '@/api/pay/pay.js';
	import { toast } from '@/utils/common';
	// 获取日期方法
	const getDate = (type) => {
		const date = new Date();
		let year = date.getFullYear();
		let month = date.getMonth() + 1;
		let day = date.getDate();

		if (type === 'start') {
			year = year - 100;
		} else if (type === 'end') {
			year = year + 100;
		}
		month = month > 9 ? month : '0' + month;
		day = day > 9 ? day : '0' + day;
		return `${year}-${month}-${day}`;
	};

	const startDate = computed(() => getDate('start'));
	const endDate = computed(() => getDate('end'));

	const areaSelectPop = ref(false);
	const popupCaogao = ref(null);
	const popupBaocun = ref(null);

	const bankSelectPop = ref(false);

	// tab相关
	const tabIndex = ref(0);

	// 地区相关
	const areaAll = ref('');
	const shengCode = ref(null);
	const shiCode = ref(null);
	const shengName = ref('');
	const shiName = ref('');

	// 结算卡
	const ifJiesuan = ref(false);

	// 法人银行卡
	const legalName = ref('');
	const legalCertNo = ref('');
	const legalCertBeginDate = ref('');
	const legalCertEndDate = ref('');

	// 非法人银行卡
	const otherName = ref('');
	const otherCertNo = ref('');
	const idLicenseYxlx = ref(0); // 0-非长期 1-长期
	const date = ref('');
	const date2 = ref('');

	// 企业银行卡
	const companyName = ref('');
	const headOfficeBankCode = ref('');
	const bankBranchCode = ref('');
	const headOfficeBankName = ref('');
	const bankBranchName = ref('');

	// 公共
	const cardNo = ref('');

	const closePopupCaogao = () => {
		popupCaogao.value.close()
	}
	const closePopupBaocun = () => {
		popupBaocun.value.close()
	}


	const bindDateChange = (e) => {
		date.value = e.detail.value;
	};
	const bindDateChange2 = (e) => {
		date2.value = e.detail.value;
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};

	const closeAreaSelectPop = () => {
		areaSelectPop.value = false;
	};
	const clickAreaOpen = () => {
		areaSelectPop.value = true;
	};
	// 处理选项选择
	const handleOptionSelected = (obj) => {
		console.log("obj: " + JSON.stringify(obj));
		areaAll.value = obj.areaAll;
		shengCode.value = obj.shengCode;
		shengName.value = obj.shengName;
		shiCode.value = obj.shiCode;
		shiName.value = obj.shiName;
	};

	const openSelectBank = () => {
		if (!areaAll.value) {
			toast('请先选择地区');
			return
		}
		bankSelectPop.value = true;
	};
	const handOptionSelectBank = (obj) => {
		console.log("obj: " + JSON.stringify(obj));
		headOfficeBankCode.value = obj.bankCode;
		headOfficeBankName.value = obj.bankName;
		bankBranchCode.value = obj.branchBankCode;
		bankBranchName.value = obj.branchBankName;
	}

	const clickCheckIdCardType = (index) => {
		if (tabIndex.value == index) return
		tabIndex.value = index;

		cardNo.value = '';
		areaAll.value = '';
		shengCode.value = null;
		shiCode.value = null;
		shengName.value = '';
		shiName.value = '';
		ifJiesuan.value = false;
		// 非法人
		otherName.value = '';
		otherCertNo.value = '';
		idLicenseYxlx.value = 0;
		date.value = '';
		date2.value = '';
		// 企业
		companyName.value = '';
		headOfficeBankCode.value = '';
		bankBranchCode.value = '';
		headOfficeBankName.value = '';
		bankBranchName.value = '';
	};
	const kaInputMethod = (e) => {
		// console.log("e.detail.value: " + JSON.stringify(e.detail.value));
		getCardNoInfo({ cardNo: e.detail.value }).then(res => {
			console.log("res: " + JSON.stringify(res));
			if (!res.data || res.data.length === 0) return
			shengCode.value = res.data.provId;
			shiCode.value = res.data.areaId;
			shengName.value = res.data.provName;
			shiName.value = res.data.areaName;
			areaAll.value = shengName.value + ',' + shiName.value;
			if (tabIndex.value == 2) {
				headOfficeBankCode.value = res.data.headOfficeBankCode;
				headOfficeBankName.value = res.data.headOfficeBankName;
			}
		})
	}
	const clickConfirm = async () => {
		// 公共校验
		if (!cardNo.value) {
			toast('请输入卡号');
			return;
		}
		if (!shengCode.value || !shiCode.value) {
			toast('请选择银行所在地区');
			return;
		}

		let params = {
			cardNo: cardNo.value,
			provId: shengCode.value,
			areaId: shiCode.value,
			provName: shengName.value,
			areaName: shiName.value,
			// 结算卡
			isSettlement: ifJiesuan.value ? 1 : 0,
		};

		if (tabIndex.value === 0) {
			// 法人银行卡
			params.bankCardType = '01';
			params.cardName = legalName.value;
			params.certNo = legalCertNo.value;
			// params.certValidityType = legalCertEndDate.value === '长期' ? '1' : '0';
			// params.certBeginDate = legalCertBeginDate.value;
			// params.certEndDate = legalCertEndDate.value === '长期' ? '' : legalCertEndDate.value;
		} else if (tabIndex.value === 1) {
			// 非法人银行卡
			params.bankCardType = '02';
			if (!otherName.value) {
				toast('请输入持卡人姓名');
				return;
			}
			if (!otherCertNo.value) {
				toast('请输入持卡人身份证号码');
				return;
			}
			// if (!date.value) {
			// 	toast('请选择证件有效期起始日');
			// 	return;
			// }
			// if (idLicenseYxlx.value === 0 && !date2.value) {
			// 	toast('请选择证件有效期截止日');
			// 	return;
			// }
			params.cardName = otherName.value;
			params.certNo = otherCertNo.value;
			// params.certValidityType = idLicenseYxlx.value === 1 ? '1' : '0';
			// params.certBeginDate = date.value;
			// params.certEndDate = idLicenseYxlx.value === 1 ? '' : date2.value;
		} else if (tabIndex.value === 2) {
			// 企业银行卡
			params.bankCardType = '03';
			if (!companyName.value) {
				toast('请输入银行卡户名');
				return;
			}
			if (!headOfficeBankName.value) {
				toast('请输入总行银行名称');
				return;
			}
			if (!headOfficeBankCode.value) {
				toast('请输入总行银行编号');
				return;
			}
			if (!bankBranchName.value) {
				toast('请输入支行银行名称');
				return;
			}
			if (!bankBranchCode.value) {
				toast('请输入支行银行编号');
				return;
			}
			params.cardName = companyName.value;
			params.headOfficeBankName = headOfficeBankName.value;
			params.headOfficeBankCode = headOfficeBankCode.value;
			params.bankBranchName = bankBranchName.value;
			params.bankBranchCode = bankBranchCode.value;
		}

		console.log("params: " + JSON.stringify(params));

		// 调用接口
		try {
			uni.showLoading({
				title: '提交中'
			})
			const res = await addBankCard(params);
			toast('添加成功');
			// 可根据需要跳转或刷新
			uni.navigateBack();
		} catch (e) {
			// toast(e.message || '添加失败');
		} finally {
			uni.hideLoading()
		}
	};

	onLoad(() => {
		queryRealNameInfo().then(res => {
			let businessInfoVO = res.data.businessInfoVO;
			if (businessInfoVO && Object.keys(businessInfoVO).length > 0) {
				legalName.value = businessInfoVO.legalName;
				legalCertNo.value = businessInfoVO.legalCertNo;
				legalCertBeginDate.value = businessInfoVO.legalCertBeginDate;
				legalCertEndDate.value = !businessInfoVO.legalCertEndDate ? '长期' : businessInfoVO.legalCertEndDate;
			}
		})
	});
</script>


<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;

		.view-header {
			width: 750rpx;
			flex: 0 0 206rpx;
			padding-top: 126rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			// align-items: center;
			justify-content: center;
			border-bottom: 4rpx solid #F3F3F3;
			position: relative;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				left: 16rpx;
				top: 118rpx;
				position: absolute;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
			}
		}


		.view-tab-title {
			font-weight: 600;
			font-size: 28rpx;
			color: #656565;
			line-height: 28rpx;
			display: block;
			margin-left: 28rpx;
			margin-top: 20rpx;
		}

		.view-tab {
			width: 750rpx;
			flex: 0 0 60rpx;
			margin-top: 20rpx;
			// border: 1rpx solid;
			display: flex;
			flex-direction: row;
			align-items: center;

			.text-tab-content {
				font-weight: 400;
				font-size: 28rpx;
				line-height: 28rpx;
				padding: 12rpx 14rpx;
				border-radius: 12rpx;
				margin-left: 40rpx;
			}

			.text-tab-content-selected {
				color: #AE823C;
				background: #FCF1DE;
			}

			.text-tab-content-unselected {
				color: #2C2E3A;
				background: #F8F8F8;
			}
		}

		.view-body {
			width: 750rpx;
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 28rpx;
			overflow-y: auto;

			.view-input-box {
				width: 694rpx;
				height: 112rpx;
				border-bottom: 2rpx solid #F3F3F3;

				display: flex;
				justify-content: space-between;

				.view-little-input-box {
					display: flex;
					flex-direction: row;
					align-items: center;
					height: 112rpx;
					// border: 1rpx solid;

					.text-xing {
						font-weight: 400;
						font-size: 30rpx;
						color: #FF0039;
						line-height: 30rpx;
					}

					.text-zdm {
						font-weight: 400;
						font-size: 30rpx;
						color: #2C2E3B;
						line-height: 30rpx;
						margin-left: 2rpx;
					}

					.text-zhi {
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: right;
						color: #2C2E3A;
						// border: 1rpx solid;
					}



					.text-zdy {
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: right;
						max-width: 300rpx;
					}

					.image-shuru {
						width: 16rpx;
						height: 24rpx;
						margin-left: 6rpx;
					}

					.text-xuanze {
						border-radius: 12rpx;
						font-weight: 400;
						font-size: 26rpx;
						line-height: 26rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						padding: 12rpx 14rpx;
						margin-left: 24rpx;
					}

					.text-xuanze-selected {
						background: #FFF0DC;
						color: #B6802B;
					}

					.text-xuanze-unselected {
						background: #F8F8F8;
						color: #2C2E3B;
					}

					.jiesuan-unselected {
						width: 30rpx;
						height: 30rpx;
						background: #EFEFEF;
						border-radius: 50%;
						margin-right: 8rpx;
					}

					.jiesuan-selected {
						width: 30rpx;
						height: 30rpx;
						margin-right: 8rpx;
					}
				}
			}


		}




		.label-qd {
			width: 670rpx;
			flex: 0 0 104rpx;
			margin-left: 40rpx;
			margin-bottom: 70rpx;
			background: #FFC400;
			border-radius: 52rpx;

			font-weight: 600;
			font-size: 34rpx;
			color: #FFFFFF;
			line-height: 34rpx;

			display: flex;
			justify-content: center;
			align-items: center;

		}

		.view-popup {
			width: 654rpx;
			height: 292rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;

			.text-tuichu {
				width: 654rpx;
				height: 184rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
			}


			.view-button {
				width: 620rpx;
				height: 108rpx;
				// border-style: dotted;
				display: flex;
				flex-direction: row;

				.label-quxiao {
					width: 309rpx;
					height: 108rpx;
					border-top: 1rpx solid #EAEAEA;
					border-right: 1rpx solid #EAEAEA;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #2C2E3B;
					line-height: 48rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}

				.label-queding {
					width: 309rpx;
					height: 108rpx;
					border-top: 1rpx solid #EAEAEA;
					border-left: 1rpx solid #EAEAEA;
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 34rpx;
					color: #FFC400;
					line-height: 48rpx;
					display: flex;
					align-items: center;
					justify-content: center;
				}
			}

		}
	}
</style>