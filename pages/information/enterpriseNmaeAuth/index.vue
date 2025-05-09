<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提交企业信息</text>
		</view>
		<view class="view-body">
			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">企业名称</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="regName" placeholder="输入名称" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">营业执照编号</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="licenseCode" placeholder="输入编号" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证照有效期类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="licenseValidityType==1?'text-xuanze-selected':'text-xuanze-unselected'" @click="licenseValidityType=1">长期有效</text>
					<text class="text-xuanze" :class="licenseValidityType==0?'text-xuanze-selected':'text-xuanze-unselected'" @click="licenseValidityType=0">非长期有效</text>
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="licenseBeginDate" :start="startDate" :end="endDate" @change="bindDateChange">
						<view v-if="licenseBeginDate">{{licenseBeginDate}}</view>
						<view v-else style="color: #ABABAB;">选择日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="licenseValidityType==0">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="licenseEndDate" :start="startDate" :end="endDate" @change="bindDateChange2">
						<view v-if="licenseEndDate">{{licenseEndDate}}</view>
						<view v-else style="color: #ABABAB;">选择日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" @click="clickAreaOpen">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">注册地址</text>
				</view>
				<view class="view-little-input-box">
					<text v-if="areaAll" class="text-zdy">{{areaAll}}</text>
					<text v-else class="text-zhi" style="color: #ABABAB;">选择地区</text>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">注册地址(详细信息)</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="regDetail" placeholder="输入地址" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="legalName" placeholder="输入法人姓名" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人身份证号码</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="legalCertNo" placeholder="输入证件号码" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人证件有效期类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="legalCertValidityType==1?'text-xuanze-selected':'text-xuanze-unselected'" @click="legalCertValidityType=1">长期有效</text>
					<text class="text-xuanze" :class="legalCertValidityType==0?'text-xuanze-selected':'text-xuanze-unselected'" @click="legalCertValidityType=0">非长期有效</text>
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="legalCertBeginDate" :start="startDate" :end="endDate" @change="bindDateChange3">
						<view v-if="legalCertBeginDate">{{legalCertBeginDate}}</view>
						<view v-else style="color: #ABABAB;">输入日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="legalCertValidityType==0">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="legalCertEndDate" :start="startDate" :end="endDate" @change="bindDateChange4">
						<view v-if="legalCertEndDate">{{legalCertEndDate}}</view>
						<view v-else style="color: #ABABAB;">输入日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">联系人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input v-model="contactName" placeholder="输入姓名" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
		</view>
		<label class="label-qd" @click="clickConfirm">确定</label>

		<AreaSelect v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected" :shengCode="shengCode" :shiCode="shiCode" :quCode="quCode">
		</AreaSelect>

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
	import AreaSelect from '@/components/areaSelect/AreaSelect.vue';
	import { businessAccountOpeningAndAccountSet, queryRealNameInfo } from '@/api/pay/pay.js';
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

	// 企业信息
	const regName = ref(''); // 企业名称
	const licenseCode = ref(''); // 营业执照编号
	const licenseValidityType = ref(0); // 证照有效期类型 1-长期 0-非长期
	const licenseBeginDate = ref('');
	const licenseEndDate = ref('');
	// 注册地址
	const areaAll = ref('');
	const shengCode = ref('');
	const shiCode = ref('');
	const quCode = ref('');
	const shengName = ref('');
	const shiName = ref('');
	const quName = ref('');
	const regDetail = ref(''); // 详细地址
	// 法人信息
	const legalName = ref('');
	const legalCertNo = ref('');
	const legalCertValidityType = ref(0); // 法人证件有效期类型 1-长期 0-非长期
	const legalCertBeginDate = ref('');
	const legalCertEndDate = ref('');
	// 联系人
	const contactName = ref('');


	const bindDateChange = (e) => {
		licenseBeginDate.value = e.detail.value;
	};
	const bindDateChange2 = (e) => {
		licenseEndDate.value = e.detail.value;
	};
	const bindDateChange3 = (e) => {
		legalCertBeginDate.value = e.detail.value;
	};
	const bindDateChange4 = (e) => {
		legalCertEndDate.value = e.detail.value;
	};

	const closePopupCaogao = () => {
		popupCaogao.value.close()
	}
	const closePopupBaocun = () => {
		popupBaocun.value.close()
	}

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
		quCode.value = obj.quCode;
		quName.value = obj.quName;
	};


	const clickConfirm = () => {
		// 1. 表单校验
		if (!regName.value) {
			toast('请输入企业名称');
			return;
		}
		if (!licenseCode.value) {
			toast('请输入营业执照编号');
			return;
		}
		if (licenseValidityType.value === 0) {
			if (!licenseBeginDate.value) {
				toast('请选择证照有效期起始日');
				return;
			}
			if (!licenseEndDate.value) {
				toast('请选择证照有效期截止日');
				return;
			}
		} else {
			if (!licenseBeginDate.value) {
				toast('请选择证照有效期起始日');
				return;
			}
		}
		if (!areaAll.value) {
			toast('请选择注册地址');
			return;
		}
		if (!regDetail.value) {
			toast('请输入注册地址详细信息');
			return;
		}
		if (!legalName.value) {
			toast('请输入法人姓名');
			return;
		}
		if (!legalCertNo.value) {
			toast('请输入法人身份证号码');
			return;
		}
		if (legalCertValidityType.value === 0) {
			if (!legalCertBeginDate.value) {
				toast('请选择法人证件有效期起始日');
				return;
			}
			if (!legalCertEndDate.value) {
				toast('请选择法人证件有效期截止日');
				return;
			}
		} else {
			if (!legalCertBeginDate.value) {
				toast('请选择法人证件有效期起始日');
				return;
			}
		}
		if (!contactName.value) {
			toast('请输入联系人姓名');
			return;
		}

		// 2. 组装参数
		let params = {
			regName: regName.value,
			licenseCode: licenseCode.value,
			licenseValidityType: licenseValidityType.value,
			licenseBeginDate: licenseBeginDate.value,
			licenseEndDate: licenseValidityType.value === 1 ? '' : licenseEndDate.value,
			regProvId: shengCode.value,
			regAreaId: shiCode.value,
			regDistrictId: quCode.value,
			regProvName: shengName.value,
			regAreaName: shiName.value,
			regDistrictName: quName.value,
			regDetail: regDetail.value,
			legalName: legalName.value,
			legalCertNo: legalCertNo.value,
			legalCertValidityType: legalCertValidityType.value,
			legalCertBeginDate: legalCertBeginDate.value,
			legalCertEndDate: legalCertValidityType.value === 1 ? '' : legalCertEndDate.value,
			contactName: contactName.value
		};

		console.log("params: " + JSON.stringify(params));

		// 3. 调用接口
		// businessAccountOpeningAndAccountSet(params).then(res => {
		// 	if (res.code == 200) {
		// 		toast('保存成功');
		// 		uni.navigateBack({ delta: 1 });
		// 	} else {
		// 		toast(res.msg || '保存失败');
		// 	}
		// }).catch(() => {
		// 	toast('网络异常，请稍后重试');
		// });
	};

	onMounted(() => {
		// popupCaogao.value.open();
		// popupBaocun.value.open();
	});
	onLoad(() => {
		queryRealNameInfo().then(res => {
			console.log(JSON.stringify(res))
			let realNameInfoVO = res.data.realNameInfoVO;
			if (realNameInfoVO) {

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

		.view-body {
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


				}
			}


		}




		.label-qd {
			width: 670rpx;
			height: 104rpx;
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