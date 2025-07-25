<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提交个人信息</text>
		</view>
		<view class="view-body">
			<template v-if="!Boolean(finishLevel==2||finishLevel==3)">
				<view class="center-style" style="margin-top: 26rpx;">
					<text class="text-xing">*</text>
					<text class="text-zdm">请拍摄并上传身份证</text>
				</view>
				<view class="between-style" style="margin-top: 20rpx;">
					<view class="rx-big-view" @click="clickJumpIdcard(1)">
						<image :src="picPortrait" class="image-zw" />
						<image class="image-camera" src="/static/images/idcard/camera.png"></image>
						<view class="view-scts">点击上传&nbsp;&nbsp;<text class="text-sc-yellow">人像面</text></view>
					</view>
					<view class="rx-big-view" @click="clickJumpIdcard(2)">
						<image :src="picNation" class="image-zw" />
						<image class="image-camera" src="/static/images/idcard/camera.png"></image>
						<view class="view-scts">点击上传&nbsp;&nbsp;<text class="text-sc-yellow">国徽面</text></view>
					</view>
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
					<text class="text-zdm">姓名</text>
				</view>
				<view class="view-little-input-box" v-if="Boolean(finishLevel==2||finishLevel==3)">
					<input :placeholder="addForm.name" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
				<view class="view-little-input-box" v-else>
					<input placeholder="输入真实姓名" v-model="addForm.name" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">身份证号码</text>
				</view>
				<view class="view-little-input-box" v-if="Boolean(finishLevel==2||finishLevel==3)">
					<input :placeholder="addForm.certNo" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
				<view class="view-little-input-box" v-else>
					<input placeholder="输入证件号码" v-model="addForm.certNo" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">身份证有效类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="addForm.certValidityType=='1'?'text-xuanze-selected':'text-xuanze-unselected'" @click="clickCertValidity('1')">长期有效</text>
					<text class="text-xuanze" :class="addForm.certValidityType=='0'?'text-xuanze-selected':'text-xuanze-unselected'" @click="clickCertValidity('0')">非长期有效</text>
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="addForm.certBeginDate" :start="startDate" :end="endDate" @change="bindDateChange">
						<view v-if="addForm.certBeginDate">{{addForm.certBeginDate}}</view>
						<view v-else style="color: #ABABAB;">输入日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="addForm.certValidityType=='0'">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="addForm.certEndDate" :start="startDate" :end="endDate" @change="bindDateChange2">
						<view v-if="addForm.certEndDate">{{addForm.certEndDate}}</view>
						<view v-else style="color: #ABABAB;">输入日期</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<label class="label-qd" @click="clickJumpName">确定</label>
			<view class="view-sjqy" @click="clickJumpEnterprise" v-if="Boolean((finishLevel==2||finishLevel==3)&&businessType==0)">
				升级至企业用户
				<image class="image-expand" src="/static/images/realTimeInfo/price-expand.png"></image>
			</view>
			<view class="view-sjqy" @click="popupConfirmGh.open()" v-if="Boolean((finishLevel==2||finishLevel==3)&&businessType==0)">
				更换实名认证
				<image class="image-expand" src="/static/images/realTimeInfo/price-expand.png"></image>
			</view>
		</view>


		<view>
			<uni-popup ref="popupConfirmSj" type="center">
				<view class="view-popup">
					<text class="text-tuichu">是否确定升级企业账户？</text>
					<text class="text-tuichu-red">账户余额：{{balanceAmt}}</text>
					<text class="text-tuichu-red">待买家收货订单数：{{sentStatusOrderCount}}</text>
					<text class="text-tuichu-red">未到账的提现数：{{noFinishEnashmentCount}}</text>
					<view class="view-button">
						<label class="label-quxiao" @click="popupConfirmSj.close">取消</label>
						<label class="label-queding" @click="clickJumpSj">确定</label>
					</view>
				</view>
			</uni-popup>
		</view>
		<view>
			<uni-popup ref="popupConfirmGh" type="center">
				<view class="view-popup">
					<text class="text-tuichu">是否确定更换实名账户？</text>
					<text class="text-tuichu-red">账户余额：{{balanceAmt}}</text>
					<text class="text-tuichu-red">待买家收货订单数：{{sentStatusOrderCount}}</text>
					<text class="text-tuichu-red">未到账的提现数：{{noFinishEnashmentCount}}</text>
					<view class="view-button">
						<label class="label-quxiao" @click="popupConfirmGh.close">取消</label>
						<label class="label-queding" @click="clickJumpGh">确定</label>
					</view>
				</view>
			</uni-popup>
		</view>
		<canvas canvas-id="imageCanvas" class="canvas-style" :style="{width:screenHeight+'px',height:screenWidth+'px'}"></canvas>
	</view>
</template>

<script setup>
	import { ref, computed, onMounted, getCurrentInstance } from 'vue';
	import { onLoad, onUnload } from "@dcloudio/uni-app";
	import { personalAccountOpeningAndAccountSet, updatePersonalAccountInfo, checkAccountInfo, queryRealNameInfo, frontSideIDRecognition, backSideIDRecognition, clearUserInfo } from '@/api/pay/pay.js';
	import { addPermisionInterceptorOther } from '@/uni_modules/x-perm-apply-instr/js_sdk/index.js'
	import { uploadToCloud } from '@/utils/uploadHelper';
	import { toast } from '@/utils/common';
	const currentInstance = getCurrentInstance().proxy;
	import store from '@/store';
	const phonenumber = computed(() => store.state.user.phonenumber);
	const businessType = computed(() => store.state.user.businessType);
	const finishLevel = computed(() => store.state.user.finishLevel);

	const picPortrait = ref('/static/images/idcard/portrait-placeholder.png');
	const picNation = ref('/static/images/idcard/nation-placeholder.png');
	const screenWidth = ref(0);
	const screenHeight = ref(0);
	const platform = ref('');

	const balanceAmt = ref(0);
	const sentStatusOrderCount = ref(0);
	const noFinishEnashmentCount = ref(0);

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

	const popupConfirmSj = ref(null);
	const popupConfirmGh = ref(null);

	const addForm = ref({
		cardType: -1,
		name: '',
		certNo: '',
		certValidityType: '0', // 1 长期。 0 短期
		certBeginDate: '',
		certEndDate: '',
		mobileNo: '',
		backSideIDUrl: '',
		frontSideIDUrl: ''
	})



	const bindDateChange = (e) => {
		addForm.value.certBeginDate = e.detail.value;
	};
	const bindDateChange2 = (e) => {
		addForm.value.certEndDate = e.detail.value;
	};

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickCertValidity = (typeVo) => {
		addForm.value.certValidityType = typeVo;
		if (typeVo == '1') {
			addForm.value.certEndDate = '';
		}
	};

	const closeAreaSelectPop = () => {
		areaSelectPop.value = false;
	};
	const clickAreaOpen = () => {
		areaSelectPop.value = true;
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

	const clickJumpName = async () => {
		try {
			uni.showLoading({ title: '正在提交...', mask: true });
			// 1. 表单校验规则
			const validations = [
				{ value: addForm.value.name, message: '请输人姓名' },
				{ value: addForm.value.certNo, message: '请输入身份证号码' },
				{ value: addForm.value.certBeginDate, message: '请选择证件有效期起始日' },
				{ value: addForm.value.certValidityType == '1' || addForm.value.certEndDate, message: '请选择证件有效期截止日' },
			];

			// 执行校验
			for (const validation of validations) {
				if (!validation.value) {
					toast(validation.message);
					return;
				}
			}
			let res;
			if (finishLevel.value == 2 || finishLevel.value == 3) {
				res = await updatePersonalAccountInfo({
					certValidityType: addForm.value.certValidityType,
					certBeginDate: addForm.value.certBeginDate,
					certEndDate: addForm.value.certEndDate
				});
			} else {
				addForm.value.mobileNo = phonenumber.value;
				res = await personalAccountOpeningAndAccountSet(addForm.value);
			}

			if (res.code == 200) {
				await store.dispatch('GetIOSInfo');
				uni.navigateBack({ delta: 1 });
			} else {
				toast('操作失败')
			}
		} catch (error) {
			console.error('提交个人信息失败:', error);
		} finally {
			uni.hideLoading();
		}
	};

	const clickJumpEnterprise = () => {
		popupConfirmSj.value.open();

	}
	const clickJumpSj = () => {
		if (balanceAmt.value > 0 || sentStatusOrderCount.value > 0) {
			uni.showToast({
				icon: 'none',
				title: '升级需要账户余额等于0，待买家收货订单数等于0'
			})
		} else {
			uni.navigateTo({
				url: '/pages/information/enterpriseNmaeAuth/index'
			})
		}
	}

	const clickJumpGh = async () => {
		popupConfirmGh.value.close();
		// 检查前置条件
		if (balanceAmt.value > 0 || sentStatusOrderCount.value > 0) {
			uni.showToast({
				icon: 'none',
				title: '更换实名需要账户余额等于0，待买家收货订单数等于0'
			});
			return;
		}

		uni.showLoading({});
		try {
			const res = await clearUserInfo();
			if (res.code === 200) {
				await store.dispatch('GetIOSInfo');
				uni.redirectTo({
					url: '/pages/information/personalNmaeAuth/index'
				});
			}
		} catch (error) {} finally {
			uni.hideLoading();
		}
	};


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
				addForm.value.frontSideIDUrl = cloudUrl;

				// 识别身份证信息
				const recognitionResult = await frontSideIDRecognition({ url: cloudUrl });
				console.log("recognitionResult1: " + JSON.stringify(recognitionResult));
				if (recognitionResult.data) {
					addForm.value.certNo = recognitionResult.data.certNo || '';
					addForm.value.name = recognitionResult.data.name || '';
				}

				uni.showToast({
					title: '人像面识别完成',
					icon: 'success'
				});

			} else if (obj.photoType == 2) {
				// 国徽面
				picNation.value = cloudUrl;
				addForm.value.backSideIDUrl = cloudUrl;

				// 识别身份证信息
				const recognitionResult = await backSideIDRecognition({ url: cloudUrl });
				console.log("recognitionResult2: " + JSON.stringify(recognitionResult));
				if (recognitionResult.data) {
					addForm.value.certValidityType = recognitionResult.data.certValidityType || '0';
					addForm.value.certBeginDate = recognitionResult.data.certBeginDate || '';
					addForm.value.certEndDate = recognitionResult.data.certEndDate || '';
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


	onLoad(() => {
		const systemInfo = uni.getSystemInfoSync();
		// console.log("systemInfo:", JSON.stringify(systemInfo));
		screenWidth.value = systemInfo.screenWidth;
		screenHeight.value = systemInfo.screenHeight;
		platform.value = systemInfo.platform;
		uni.$on('dealSfzPic', dealSfzPic)
		if (finishLevel.value == 2 || finishLevel.value == 3) {
			queryRealNameInfo().then(res => {
				console.log(JSON.stringify(res))
				let realNameInfoVO = res.data.realNameInfoVO;
				if (realNameInfoVO && Object.keys(realNameInfoVO).length > 0) {
					addForm.value = {
						cardType: -1,
						name: realNameInfoVO.name,
						certNo: realNameInfoVO.certNo,
						certValidityType: realNameInfoVO.certValidityType, // 1 长期。 0 短期
						certBeginDate: realNameInfoVO.certBeginDate,
						certEndDate: realNameInfoVO.certEndDate,
						mobileNo: realNameInfoVO.mobileNo
					}
				}
			});
			checkAccountInfo({}).then(res => {
				console.log("res: " + JSON.stringify(res, null, 2));
				balanceAmt.value = Number(res.data.balanceAmt || 0);
				sentStatusOrderCount.value = Number(res.data.sentStatusOrderCount || 0);
				noFinishEnashmentCount.value = Number(res.data.noFinishEnashmentCount || 0);
			});
		}

	});
	onUnload(() => {
		uni.$off('dealSfzPic', dealSfzPic);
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
		// border: 1rpx solid red;
		left: 0;
		top: 0;
		z-index: -999;
		// width: 1000px;
		// height: 1000px;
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
			height: 206rpx;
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
				position: absolute;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				// margin-left: 244rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 28rpx;
			padding-right: 28rpx;
			padding-bottom: 80rpx;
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

				.image-zw {
					width: 268rpx;
					height: 174rpx;
				}

				.image-camera {
					width: 92rpx;
					height: 92rpx;
					position: absolute;
					left: 120rpx;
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
				flex-grow: 0;
				flex-shrink: 0;

				.view-little-input-box {
					display: flex;
					flex-direction: row;
					align-items: center;
					height: 112rpx;



					.text-zhi {
						font-weight: 400;
						font-size: 28rpx;
						line-height: 28rpx;
						text-align: right;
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
					}

					.jiesuan-selected {
						width: 30rpx;
						height: 30rpx;
					}
				}
			}

			.label-qd {
				width: 670rpx;
				height: 104rpx;
				// margin-top: 160rpx;
				margin: 98rpx auto 0;
				background: #FFC400;
				border-radius: 52rpx;

				font-weight: 600;
				font-size: 34rpx;
				color: #FFFFFF;
				line-height: 34rpx;

				display: flex;
				justify-content: center;
				align-items: center;
				flex-grow: 0;
				flex-shrink: 0;
			}

			.view-sjqy {
				font-weight: 600;
				font-size: 30rpx;
				color: #FFC400;
				line-height: 30rpx;
				display: flex;
				align-items: center;
				margin: 40rpx auto;

				.image-expand {
					width: 16rpx;
					height: 24rpx;
					margin-left: 6rpx;
				}
			}
		}

		.view-popup {
			width: 654rpx;
			// height: 292rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			flex-direction: column;

			.text-tuichu {
				width: 654rpx;
				// height: 184rpx;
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
				margin-top: 50rpx;
			}

			.text-tuichu-red {
				width: 654rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #FF5500;
				line-height: 28rpx;
				text-align: left;
				font-style: normal;
				margin-top: 20rpx;
			}


			.view-button {
				width: 620rpx;
				height: 108rpx;
				// border-style: dotted;
				display: flex;
				flex-direction: row;
				margin-top: 50rpx;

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