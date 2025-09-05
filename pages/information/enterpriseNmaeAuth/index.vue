<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提交企业信息</text>
		</view>
		<view class="view-body">
			<template v-if="shouldShowUploadSection">
				<view class="center-style" style="margin-top: 26rpx;">
					<text class="text-xing">*</text>
					<text class="text-zdm">请拍摄并上传营业执照</text>
				</view>
				<view class="center-style" style="margin-top: 20rpx; justify-content: center;">
					<view class="rx-big-view" style="width: 100%; " @click="clickJumpLicense">
						<image :src="picEnterprise" style="height: 186rpx;" mode="heightFix" />
						<image class="image-camera" src="/static/images/idcard/camera.png"></image>
						<view class="view-scts">点击上传&nbsp;&nbsp;<text class="text-sc-yellow">营业执照</text></view>
					</view>
				</view>
				<view class="text-psxz" style="margin-top: 26rpx;">
					拍摄须知
				</view>
				<view class="between-style" style="margin-top: 16rpx; margin-bottom: 20rpx;">
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/enterprise-bzps.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-yes.png" mode="heightFix"></image>
							<view class="text-wgts">标准拍摄</view>
						</view>
					</view>
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/enterprise-psbq.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-no.png" mode="heightFix"></image>
							<view class="text-wgts">拍摄不全</view>
						</view>
					</view>
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/enterprise-psmh.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-no.png" mode="heightFix"></image>
							<view class="text-wgts">拍摄模糊</view>
						</view>
					</view>
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/enterprise-sggd.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-no.png" mode="heightFix"></image>
							<view class="text-wgts">闪光过度</view>
						</view>
					</view>
				</view>
			</template>
			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">企业名称</text>
				</view>
				<view class="view-little-input-box" v-if="!shouldShowUploadSection">
					<input :placeholder="regName" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" style="width: 65vw;" />
				</view>
				<view class="view-little-input-box" v-else>
					<input v-model="regName" placeholder="输入名称" type="nickname" maxlength="25" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">营业执照编号</text>
				</view>
				<view class="view-little-input-box" v-if="!shouldShowUploadSection">
					<input :placeholder="licenseCode" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
				<view class="view-little-input-box" v-else>
					<input v-model="licenseCode" placeholder="输入编号" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<!-- <view class="view-input-box">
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
			</view> -->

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
					<input v-model="regDetail" placeholder="输入地址" type="nickname" maxlength="50" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
			<template v-if="1==1">
				<view class="center-style" style="margin-top: 26rpx;">
					<text class="text-xing">*</text>
					<text class="text-zdm">请拍摄并上传身份证</text>
				</view>
				<view class="center-style" style="margin-top: 20rpx; justify-content: center;">
					<view class="rx-big-view" @click="clickJumpIdcard(1)">
						<image :src="picPortrait" style="height: 174rpx;" mode="heightFix" />
						<image class="image-camera" src="/static/images/idcard/camera.png"></image>
						<view class="view-scts">点击上传&nbsp;&nbsp;<text class="text-sc-yellow">人像面</text></view>
					</view>
					<!-- <view class="rx-big-view" @click="clickJumpIdcard(2)">
						<image :src="picNation" style="height: 174rpx;" mode="heightFix" />
						<image class="image-camera" src="/static/images/idcard/camera.png"></image>
						<view class="view-scts">点击上传&nbsp;&nbsp;<text class="text-sc-yellow">国徽面</text></view>
					</view> -->
				</view>
				<view class="text-psxz" style="margin-top: 26rpx;">
					拍摄须知
				</view>
				<view class="between-style" style="margin-top: 16rpx; margin-bottom: 20rpx;">
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/bzps.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-yes.png" mode="heightFix"></image>
							<view class="text-wgts">标准拍摄</view>
						</view>
					</view>
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/psbq.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-no.png" mode="heightFix"></image>
							<view class="text-wgts">拍摄不全</view>
						</view>
					</view>
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/psmh.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-no.png" mode="heightFix"></image>
							<view class="text-wgts">拍摄模糊</view>
						</view>
					</view>
					<view class="shu-center-style">
						<image class="image-wgts" src="/static/images/idcard/sggd.png"></image>
						<view class="center-style">
							<image style="height: 16rpx;" src="/static/images/idcard/photo-no.png" mode="heightFix"></image>
							<view class="text-wgts">闪光过度</view>
						</view>
					</view>
				</view>
			</template>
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

			<!-- <view class="view-input-box">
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
			</view> -->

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

		<AreaSelect v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected" :shengCode="shengCode" :shiCode="shiCode" :quCode="quCode" />

		<!-- <view>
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
		</view> -->
		<canvas canvas-id="imageCanvas" class="canvas-style" :style="{width:screenHeight+'px',height:screenWidth+'px'}"></canvas>
		<canvas canvas-id="imageCanvas2" class="canvas-style2" :style="{width:screenWidth+'px',height:screenHeight+'px'}"></canvas>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance } from 'vue';
	import { onLoad, onShow, onUnload } from "@dcloudio/uni-app";
	import AreaSelect from '@/components/areaSelect/AreaSelect.vue';
	import { businessAccountOpeningAndAccountSet, updateBusinessAccountInfo, upgradeBusinessAccount, queryRealNameInfo, businessLicenseRecognition, frontSideIDRecognition, backSideIDRecognition } from '@/api/pay/pay.js';
	import { toast } from '@/utils/common';
	import { addPermisionInterceptorOther } from '@/uni_modules/x-perm-apply-instr/js_sdk/index.js';
	import { uploadToCloud } from '@/utils/uploadHelper';
	const currentInstance = getCurrentInstance().proxy;

	import store from '@/store';
	const businessType = computed(() => store.state.user.businessType);
	const finishLevel = computed(() => store.state.user.finishLevel);
	const phonenumber = computed(() => store.state.user.phonenumber);

	// 封装条件判断方法
	const shouldShowUploadSection = computed(() => {
		return ((finishLevel.value == 2 || finishLevel.value == 3) && (!businessType.value || businessType.value == 0)) || (!finishLevel.value || finishLevel.value == 1);
	});

	const picEnterprise = ref('/static/images/idcard/enterprise-placeholder.png');
	const picPortrait = ref('/static/images/idcard/portrait-placeholder.png');
	const picNation = ref('/static/images/idcard/nation-placeholder.png');
	const screenWidth = ref(0);
	const screenHeight = ref(0);
	const platform = ref('');
	const ifCanvas = ref(false);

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
	// 照片信息
	const backSideIDUrl = ref('');
	const frontSideIDUrl = ref('');
	const businessLicenseUrl = ref('');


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


	const clickConfirm = async () => {
		try {
			uni.showLoading({ title: '正在提交...', mask: true });

			// 1. 表单校验规则
			const validations = [
				{ value: regName.value, message: '请输入企业名称' },
				{ value: licenseCode.value, message: '请输入营业执照编号' },
				// { value: licenseBeginDate.value, message: '请选择证照有效期起始日' },
				// { value: licenseValidityType.value == 1 || licenseEndDate.value, message: '请选择证照有效期截止日' },
				{ value: areaAll.value, message: '请选择注册地址' },
				{ value: regDetail.value, message: '请输入注册地址详细信息' },
				{ value: legalName.value, message: '请输入法人姓名' },
				{ value: legalCertNo.value, message: '请输入法人身份证号码' },
				// { value: legalCertBeginDate.value, message: '请选择法人证件有效期起始日' },
				// { value: legalCertValidityType.value == 1 || legalCertEndDate.value, message: '请选择法人证件有效期截止日' },
				{ value: contactName.value, message: '请输入联系人姓名' },
			];

			// 执行校验
			for (const validation of validations) {
				if (!validation.value) {
					toast(validation.message);
					return;
				}
			}

			// 2. 组装参数
			let params = {
				regName: regName.value,
				licenseCode: licenseCode.value,
				// licenseValidityType: licenseValidityType.value,
				// licenseBeginDate: licenseBeginDate.value,
				// licenseEndDate: licenseValidityType.value == 1 ? '' : licenseEndDate.value,
				regProvId: shengCode.value,
				regAreaId: shiCode.value,
				regDistrictId: quCode.value,
				regProvName: shengName.value,
				regAreaName: shiName.value,
				regDistrictName: quName.value,
				regDetail: regDetail.value,
				legalName: legalName.value,
				legalCertNo: legalCertNo.value,
				// legalCertValidityType: legalCertValidityType.value,
				// legalCertBeginDate: legalCertBeginDate.value,
				// legalCertEndDate: legalCertValidityType.value == 1 ? '' : legalCertEndDate.value,
				contactName: contactName.value,
				contactMobile: phonenumber.value,
				backSideIDUrl: backSideIDUrl.value,
				frontSideIDUrl: frontSideIDUrl.value,
				businessLicenseUrl: businessLicenseUrl.value
			};

			let res;
			if (finishLevel.value == 2 || finishLevel.value == 3) {
				if (businessType.value == 1) {
					delete params.regName;
					delete params.licenseCode;
					res = await updateBusinessAccountInfo(params);
				} else {
					res = await upgradeBusinessAccount(params);
				}
			} else {
				res = await businessAccountOpeningAndAccountSet(params);
			}

			if (res.code == 200) {
				await store.dispatch('GetIOSInfo');
				uni.navigateBack({ delta: 1 });
			} else {
				// toast(res.msg || '操作失败');
			}

		} catch (error) {
			console.error('提交企业信息失败:', error);
			// toast('网络异常，请稍后重试');
		} finally {
			uni.hideLoading();
		}
	};

	const clickJumpIdcard = async (photoType) => {
		if (platform.value === 'android') {
			const ifPass = await addPermisionInterceptorOther('livePusher', '为了识别身份证和企业执照, 我们需要申请您设备的相机、麦克风权限以及访问设备状态信息权限。不授权上述权限，不影响APP其他功能正常使用。')
			if (ifPass) {
				uni.navigateTo({
					url: `/pages/information/idcardAuth/idcardAuth?photoType=${photoType}`
				})
			}
		} else {
			uni.navigateTo({
				url: `/pages/information/idcardAuth/idcardAuth?photoType=${photoType}`
			})
		}

	}
	const clickJumpLicense = async () => {
		if (platform.value === 'android') {
			const ifPass = await addPermisionInterceptorOther('livePusher', '为了识别身份证和企业执照, 我们需要申请您设备的相机、麦克风权限以及访问设备状态信息权限。不授权上述权限，不影响APP其他功能正常使用。')
			if (ifPass) {
				uni.navigateTo({
					url: '/pages/information/enterpriseLicenseAuth/enterpriseLicenseAuth'
				})
			}
		} else {
			uni.navigateTo({
				url: '/pages/information/enterpriseLicenseAuth/enterpriseLicenseAuth'
			})
		}
	}

	const dealSfzPic = async (obj) => {
		try {
			uni.showLoading({
				title: '正在处理图片...',
				mask: true
			});

			// 创建canvas上下文
			const ctx = uni.createCanvasContext('imageCanvas', currentInstance);

			// 绘制图片到canvas
			await new Promise((resolve, reject) => {
				ctx.save();
				ctx.rotate(270 * Math.PI / 180);
				ctx.translate(-obj.screenWidth, 0);
				ctx.drawImage(obj.tempPic, 0, 0, obj.screenWidth, obj.screenHeight);
				ctx.restore();

				ctx.draw(false, () => {
					resolve();
				});
			});

			// 从canvas导出图片
			const canvasResult = await new Promise((resolve, reject) => {
				uni.canvasToTempFilePath({
					x: obj.top,
					y: obj.left,
					width: obj.sfzHeight,
					height: obj.sfzWidth,
					destWidth: obj.sfzHeight,
					destHeight: obj.sfzWidth,
					canvasId: 'imageCanvas',
					success: resolve,
					fail: reject
				});
			});
			console.log("canvasResult: " + JSON.stringify(canvasResult));

			// 上传到云端
			const cloudUrl = await uploadToCloud(canvasResult.tempFilePath);
			console.log("cloudUrl: " + cloudUrl);

			// 根据照片类型处理
			if (obj.photoType == 1) {
				// 人像面
				picPortrait.value = cloudUrl;
				frontSideIDUrl.value = cloudUrl;

				// 识别身份证信息
				const recognitionResult = await frontSideIDRecognition({ url: cloudUrl });
				console.log("recognitionResult1: " + JSON.stringify(recognitionResult));
				if (recognitionResult.data) {
					legalCertNo.value = recognitionResult.data.certNo || '';
					legalName.value = recognitionResult.data.name || '';
				}

				uni.showToast({
					title: '人像面识别完成',
					icon: 'success'
				});

			} else if (obj.photoType == 2) {
				// 国徽面
				picNation.value = cloudUrl;
				backSideIDUrl.value = cloudUrl;

				// 识别身份证信息
				const recognitionResult = await backSideIDRecognition({ url: cloudUrl });
				console.log("recognitionResult2: " + JSON.stringify(recognitionResult));
				if (recognitionResult.data) {
					legalCertValidityType.value = recognitionResult.data.certValidityType || '0';
					legalCertBeginDate.value = recognitionResult.data.certBeginDate || '';
					legalCertEndDate.value = recognitionResult.data.certEndDate || '';
				}

				uni.showToast({
					title: '国徽面识别完成',
					icon: 'success'
				});
			}

		} catch (error) {
			console.error('处理身份证图片失败:', error);

			// 显示错误提示
			uni.showToast({
				title: '图片处理失败，请重试',
				icon: 'error'
			});

		} finally {
			// 隐藏加载提示
			uni.hideLoading();
		}
	};

	const dealYyzzPic = async (obj) => {
		console.log("----------------------------------------------obj: " + JSON.stringify(obj));
		try {
			uni.showLoading({
				title: '正在处理图片...',
				mask: true
			});

			let tempUrl = '';
			if (obj.hsType == 1) {
				// 创建canvas上下文
				const ctx = uni.createCanvasContext('imageCanvas', currentInstance);
				// 绘制图片到canvas
				await new Promise((resolve, reject) => {
					ctx.save();
					ctx.rotate(270 * Math.PI / 180);
					ctx.translate(-obj.screenWidth, 0);
					ctx.drawImage(obj.tempPic, 0, 0, obj.screenWidth, obj.screenHeight);
					ctx.restore();

					ctx.draw(false, () => {
						resolve();
					});
				});

				// 从canvas导出图片
				const canvasResult = await new Promise((resolve, reject) => {
					uni.canvasToTempFilePath({
						x: obj.top,
						y: obj.left,
						width: obj.sfzHeight,
						height: obj.sfzWidth,
						destWidth: obj.sfzHeight,
						destHeight: obj.sfzWidth,
						canvasId: 'imageCanvas',
						success: resolve,
						fail: reject
					});
				});
				console.log("canvasResult: " + JSON.stringify(canvasResult));
				tempUrl = canvasResult.tempFilePath;
			} else if (obj.hsType == 2) {
				// 创建canvas上下文
				const ctx = uni.createCanvasContext('imageCanvas2', currentInstance);
				// 绘制图片到canvas
				await new Promise((resolve, reject) => {
					// ctx.save();
					ctx.drawImage(obj.tempPic, 0, 0, obj.screenWidth, obj.screenHeight);
					// ctx.restore();
					ctx.draw(false, () => {
						resolve();
					});
				});

				// 从canvas导出图片
				const canvasResult = await new Promise((resolve, reject) => {
					uni.canvasToTempFilePath({
						x: obj.left,
						y: obj.top,
						width: obj.sfzWidth,
						height: obj.sfzHeight,
						destWidth: obj.sfzWidth,
						destHeight: obj.sfzHeight,
						canvasId: 'imageCanvas2',
						success: resolve,
						fail: reject
					});
				});
				console.log("canvasResult222: " + JSON.stringify(canvasResult));
				tempUrl = canvasResult.tempFilePath;
			}
			// 上传到云端
			const cloudUrl = await uploadToCloud(tempUrl);
			console.log("cloudUrl: " + cloudUrl);
			picEnterprise.value = cloudUrl;
			businessLicenseUrl.value = cloudUrl;

			// 识别营业执照信息
			const recognitionResult = await businessLicenseRecognition({ url: cloudUrl });
			console.log("recognitionResult3: " + JSON.stringify(recognitionResult));
			if (recognitionResult.data) {
				regName.value = recognitionResult.data.regName || '';
				legalName.value = recognitionResult.data.legalName || '';
				licenseCode.value = recognitionResult.data.licenseCode || '';
				shengCode.value = recognitionResult.data.regProvId || '';
				shiCode.value = recognitionResult.data.regAreaId || '';
				quCode.value = recognitionResult.data.regDistrictId || '';
				shengName.value = recognitionResult.data.regProvName || '';
				shiName.value = recognitionResult.data.regAreaName || '';
				quName.value = recognitionResult.data.regDistrictName || '';
				regDetail.value = recognitionResult.data.regDetail || '';
				if (shengName.value && shiName.value && quName.value) {
					areaAll.value = shengName.value + ',' + shiName.value + ',' + quName.value;
				}
			}

			uni.showToast({
				title: '营业执照识别完成',
				icon: 'success'
			});



		} catch (error) {
			console.error('处理营业执照图片失败:', error);

			// 显示错误提示
			uni.showToast({
				title: '图片处理失败，请重试',
				icon: 'error'
			});

		} finally {
			// 隐藏加载提示
			uni.hideLoading();
		}
	};


	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		// console.log("systemInfo:", JSON.stringify(systemInfo));
		screenWidth.value = systemInfo.screenWidth;
		screenHeight.value = systemInfo.screenHeight;
		platform.value = systemInfo.platform;
		uni.$on('dealSfzPic', dealSfzPic)
		uni.$on('dealYyzzPic', dealYyzzPic)
		if (finishLevel.value == 2 || finishLevel.value == 3) {
			queryRealNameInfo().then(res => {
				console.log(JSON.stringify(res))
				let businessInfoVO = res.data.businessInfoVO;
				if (businessInfoVO && Object.keys(businessInfoVO).length > 0) {
					regName.value = businessInfoVO.regName;
					licenseCode.value = businessInfoVO.licenseCode;
					licenseValidityType.value = businessInfoVO.licenseValidityType;
					licenseBeginDate.value = businessInfoVO.licenseBeginDate;
					licenseEndDate.value = businessInfoVO.licenseEndDate;
					shengCode.value = businessInfoVO.regProvId;
					shiCode.value = businessInfoVO.regAreaId;
					quCode.value = businessInfoVO.regDistrictId;
					shengName.value = businessInfoVO.regProvName;
					shiName.value = businessInfoVO.regAreaName;
					quName.value = businessInfoVO.regDistrictName;
					regDetail.value = businessInfoVO.regDetail;
					legalName.value = businessInfoVO.legalName;
					legalCertNo.value = businessInfoVO.legalCertNo;
					legalCertValidityType.value = businessInfoVO.legalCertValidityType;
					legalCertBeginDate.value = businessInfoVO.legalCertBeginDate;
					legalCertEndDate.value = businessInfoVO.legalCertEndDate;
					contactName.value = businessInfoVO.contactName;
					if (shengName.value && shiName.value && quName.value) {
						areaAll.value = shengName.value + ',' + shiName.value + ',' + quName.value;
					}
				}
			})
		}
	});
	onUnload(() => {
		uni.$off('dealSfzPic', dealSfzPic);
		uni.$off('dealYyzzPic', dealYyzzPic);
	});
</script>


<style scoped lang="scss">
	.center-style {
		display: flex;
		align-items: center;
	}

	.shu-center-style {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.between-style {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.canvas-style {
		position: fixed;
		border: 1rpx solid red;
		left: 0;
		top: 0;
		z-index: -999;
	}

	.canvas-style2 {
		position: fixed;
		border: 1rpx solid red;
		left: 0;
		top: 0;
		z-index: -888;
	}

	.container {
		width: 100vw;
		height: 100vh;
		background: #FFFFFF;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow-y: hidden;

		.view-header {
			width: 100vw;
			flex: 0 0 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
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
			padding-right: 28rpx;
			overflow-y: auto;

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

			.rx-big-view {
				width: 332rpx;
				height: 276rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 12rpx 0rpx #F2F2F2;
				border-radius: 12rpx;
				padding: 32rpx 32rpx 24rpx;
				position: relative;
				display: flex;
				flex-direction: column;
				align-items: center;
				// border: 1rpx solid;
				flex-grow: 0;
				flex-shrink: 0;


				.image-camera {
					width: 92rpx;
					height: 92rpx;
					position: absolute;
					// left: 120rpx;
					top: 74rpx;
				}

				.view-scts {
					margin: 22rpx auto 0;
					font-weight: 400;
					font-size: 24rpx;
					color: #2C2E3A;
					line-height: 24rpx;
				}

				.text-sc-yellow {
					font-weight: 600;
					font-size: 24rpx;
					color: #FFC400;
					line-height: 24rpx;
				}

			}

			.image-wgts {
				width: 156rpx;
				height: 108rpx;
				margin-bottom: 12rpx;
			}

			.text-wgts {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
				margin-left: 8rpx;
			}

			.text-psxz {
				font-weight: 400;
				font-size: 24rpx;
				color: #ABABAB;
				line-height: 24rpx;
			}

			.view-input-box {
				// width: 694rpx;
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

					// .text-xing {
					// 	font-weight: 400;
					// 	font-size: 30rpx;
					// 	color: #FF0039;
					// 	line-height: 30rpx;
					// }

					// .text-zdm {
					// 	font-weight: 400;
					// 	font-size: 30rpx;
					// 	color: #2C2E3B;
					// 	line-height: 30rpx;
					// 	margin-left: 2rpx;
					// }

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
			// margin-left: 40rpx;
			margin: 98rpx auto 70rpx;
			// margin-bottom: 70rpx;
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