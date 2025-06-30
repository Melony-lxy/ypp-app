<!--选择装帧证书 -->
<template>
	<uni-popup ref="popup" class="custom-popup" type="bottom" :safeArea="false" @change="changePop">
		<view class="pop-header">
			请选择装帧证书
			<uni-icons type="closeempty" size="24" @tap="closePop" color="#999"></uni-icons>
		</view>
		<view class="pop-body">
			<view class="section-panel">
				<view class="coin-name">{{ formData.specificationsName }}</view>
			</view>
			<view class="section-panel">
				<view class="title-h3">装帧类型</view>
				<view :class="!formData.packageType && 'controlBox'">
					<!-- <CoinPackageType ref="CoinPackageTypeDom" v-model.sync="coinPackageParams" @callBack="updatePackageType" /> -->
					<view class="evaluate-panel">
						<view class="radio-box">
							<view class="radio-cell" v-for="(item, i) in packageTypeList" :class="(formData.packageType == item.value) && 'active'" @click="setFirstCurrent(item, i)" :key="`${item.value}-${i}`">
								{{ item.name }}
							</view>
						</view>
						<view class="radio-box second-level" v-if="SecondPackageList && SecondPackageList.length">
							<view class="radio-cell" v-for="(item, i) in SecondPackageList" :class="(formData.packageCompanyId == item.id) && 'active'" @click="setSecondCurrent(item, i)" :key="`${item.id}`">
								{{ item.name }}
							</view>
							<view class="radio-box third-level" v-if="packageRatingList && packageRatingList.length">
								<view class="radio-cell" v-for="rating in packageRatingList" :class="(formData.packageRatingCode == rating.code) && 'active'" @click="setThirdItem(rating)" :key="`${rating.code}`">{{ rating.name }}</view>
							</view>
						</view>
					</view>
				</view>
				<view class="title-h3" style="margin-bottom: 8rpx;" v-if="showZs">
					证书情况
					<view class="certificate-tab">
						<view class="radio-cell" v-for="cf in sameCertificateList" :class="(formData.hasCertificate === cf.value) && 'active'" @click="hasCertificateChange(cf)">{{ cf.name }}</view>
					</view>
				</view>
				<template v-if="formData.hasCertificate" style="margin-top: 10rpx;">
					<view style="margin: 8rpx 0 28rpx;"><label class="check-box" :class="formData.sameCertificate && 'active'" @click="formData.sameCertificate = !formData.sameCertificate"><text class="check-icon"></text>套内各币同号</label></view>
					<!-- <input class="input" v-model="formData.certificateNo" placeholder="请输入证书编号"> -->
					<view v-for="(cf,_i) in addCertificateList" style="margin-bottom: 24rpx;">
						<uni-easyinput v-model="cf.name" class="input" primaryColor="#FFC400" :inputBorder="false" @clear="clearRow(_i)" clearable placeholder="请输入证书编号"></uni-easyinput>
					</view>

					<view class="addCertificateBtn" @click="newCertificate"><text class="icon">+</text>添加证书</view>
				</template>
			</view>
			<view style="margin: 8rpx 0 28rpx;"><label class="check-box" :class="formData.isMatchAll && 'active'" @click="formData.isMatchAll = !formData.isMatchAll"><text class="check-icon"></text>选项匹配到所有纪念币选择</label></view>
			<button class="submit-btn" @click="submitArg">确定</button>
		</view>
	</uni-popup>
</template>


<script setup>
	import { computed, ref } from "vue"
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	import { goldCoinPackageType } from '@/api/publish/publish.js'

	const emits = defineEmits(['callBack'])
	const popup = ref(null)
	const CoinPackageTypeDom = ref(null)
	const props = defineProps({
		value: {
			type: Object,
			default: function() {
				return {}
			},
		}
	})

	const addCertificateList = ref([{ name: '' }])
	const sameCertificateList = ref([
		{ name: '有证书', value: true },
		{ name: '无证书', value: false }
	])

	const packageTypeList = ref([
		{ name: '无封装', value: 0, list: null },
		{ name: '封装', value: 1, list: null },
		{ name: '评级', value: 2, list: null }
	])

	const SecondPackageList = ref(null) //第二级
	const packageRatingList = ref(null) //第三级

	const showZs = ref(true);

	const formData = ref({
		packageType: '', // 封装类型：0=无封装；1=封装；2=评级
		packageCompanyId: '', // 封装公司Id
		packageCompany: '', //封装公司
		packageRatingCode: '', // 封装评级code
		packageRating: '', // 封装评级
		hasCertificate: false, //有无证书
		sameCertificate: false, //套内各币同号
		certificateNo: '', //证书编号
		isMatchAll: false //选项匹配到所有纪念币选择
	})
	const newCertificate = () => {
		addCertificateList.value.push({ name: '' })
	}

	const hasCertificateChange = (_cf) => {
		console.log(_cf)
		formData.value.hasCertificate = _cf.value
		if (!_cf.value) {
			formData.value.certificateNo = ''
			addCertificateList.value = []
		}
	}
	const openPop = (v, ifShowZs) => {
		formData.value = { ...formData.value, ...v }
		showZs.value = ifShowZs;
		console.log("formData.value: " + JSON.stringify(formData.value));
		if (formData.value.certificateNo) {
			addCertificateList.value = formData.value.certificateNo.split('、').map(name => {
				return { name: name }
			})
		}
		popup.value.open()
	}
	const clearRow = (i) => {
		addCertificateList.value.splice(i, 1)
	}


	const submitArg = () => {
		formData.value.certificateNo = addCertificateList.value.filter(item => item.name).map(item => item.name).join('、')
		emits('callBack', JSON.stringify(formData.value))
		popup.value.close()
	}

	const closePop = () => {
		popup.value.close()
	}

	const changePop = (e) => {
		if (!e.show) {
			formData.value = {
				packageType: '', // 封装类型：0=无封装；1=封装；2=评级
				packageCompanyId: '', // 封装公司Id
				packageCompany: '', //封装公司
				packageRatingCode: '', // 封装评级code
				packageRating: '', // 封装评级
				hasCertificate: false, //有无证书
				sameCertificate: false, //套内各币同号
				certificateNo: '', //证书编号
				isMatchAll: false //选项匹配到所有纪念币选择
			}
		}

	}

	const goldCoinPackageTypeHandle = async () => {
		const res = await goldCoinPackageType()
		const dataList = res.data
		packageTypeList.value[1].list = dataList
		packageTypeList.value[2].list = dataList

		if (formData.value.packageType) {
			SecondPackageList.value = dataList

			if (formData.value.packageType == 2) { //3级
				packageRatingList.value = dataList.filter(item => item.id === props.modelValue.packageCompanyId)[0].list1 || []
			}
		}
	}

	const setFirstCurrent = (item, i) => {
		const { name, value, list } = item
		formData.value.packageType = value
		packageRatingList.value = null
		SecondPackageList.value = list
		formData.value.packageCompanyId = ''
		formData.value.packageCompany = ''
		formData.value.packageRatingCode = ''
		formData.value.packageRating = ''
		if (formData.value.packageType === 2) {
			formData.value.packageCompanyId = list[0].id
			formData.value.packageCompany = list[0].name
			packageRatingList.value = list[0].list1
		} else {
			packageRatingList.value = null
		}
	}

	const setSecondCurrent = (item, i) => {
		const { name, id, list1 } = item
		formData.value.packageCompanyId = id
		formData.value.packageCompany = name
		if (formData.value.packageType === 2) {
			packageRatingList.value = list1
		} else {
			packageRatingList.value = null
		}
	}

	const setThirdItem = (item) => {
		const { name, code } = item
		formData.value.packageRatingCode = code
		formData.value.packageRating = name
	}
	onLoad(() => {
		goldCoinPackageTypeHandle()
	})
	defineExpose({ openPop })
</script>

<style scoped lang="scss">
	.addCertificateBtn {
		background: #F8F8F8;
		border-radius: 12rpx;
		height: 82rpx;
		line-height: 82rpx;
		text-align: center;
		font-size: 26rpx;
		color: #ABABAB;

		.icon {
			font-size: 36rpx;
			margin-right: 6rpx;
		}
	}

	.custom-popup {
		::v-deep {
			.uni-popup__wrapper {
				background: #F8F8F8 !important;
				border-radius: 20rpx 20rpx 0rpx 0rpx;
			}
		}

		.controlBox {
			height: 53rpx;
			overflow: hidden;
			margin-bottom: 16rpx;
		}

		.controlBox2 {
			height: 53rpx;
			overflow: hidden;
			display: inline-block;
			vertical-align: middle;
		}

		.submit-btn {
			height: 90rpx;
			line-height: 90rpx;
			background: #ffc400;
			border-radius: 52rpx;
			text-align: center;
			font-weight: 600;
			font-size: 32rpx;
			color: #fff;
			display: block;
			letter-spacing: 3rpx;
			margin: 50rpx 0 66rpx;

			&:after {
				display: none;
			}

			&:active {
				opacity: 0.9;
			}
		}

		.input {
			// background-color: #F8F8F8;
			// border-radius: 12rpx;
			height: 82rpx;
			padding: 6rpx 0;

			// ::v-deep {
			// 	.input-placeholder {
			// 		font-weight: 400;
			// 		font-size: 26rpx;
			// 		color: #ABABAB;
			// 	}
			// }

			::v-deep {
				.uni-input-input {
					height: 82rpx;
					margin: 0;
				}

				.uni-easyinput__content-input {
					padding-left: 30rpx !important;
				}

				.uni-easyinput__content {
					background: #F8F8F8 !important;
					// border-radius: 52rpx;
					border-radius: 12rpx;
					height: 82rpx;
				}

				.uni-input-placeholder {
					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 26rpx;
					color: #C2C2C2;
					line-height: 40rpx;
					margin-left: 20rpx;
				}

				.uni-input-input {
					font-family: PingFangSC, PingFang SC;
					font-weight: 600;
					font-size: 26rpx;
					line-height: 28rpx;
				}
			}
		}

		.check-box {
			font-size: 24rpx;

			.check-icon {
				width: 26rpx;
				height: 26rpx;
				border: 2rpx solid #2C2E3A;
				display: inline-block;
				border-radius: 50%;
				box-sizing: border-box;
				vertical-align: middle;
				margin: -2rpx 6rpx 0 0;
				position: relative;
			}

			&.active {
				.check-icon {
					background: url('/static/images/information/checked-w.png') no-repeat center center;
					background-size: 26rpx 26rpx;
					border: none;
					border: 2rpx solid #FFC400;
				}
			}
		}

		.section-panel {
			background: #fff;
			border-radius: 12rpx;
			padding: 24rpx;
			margin-bottom: 20rpx;

			.coin-name {
				font-size: 26rpx;
				color: #ABABAB;
			}

			.title-h3 {
				font-weight: 600;
				font-size: 28rpx;
				color: #2C2E3A;
				margin-bottom: 24rpx;
			}
		}

		.certificate-tab {
			display: inline-block;
			margin-left: 30rpx;
			// white-space: nowrap;
			// overflow-x: scroll !important;
			// overflow-y: hidden;
			// scroll-behavior: smooth;
			// height: 70rpx;

			.radio-cell {
				height: 50rpx;
				line-height: 50rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				display: inline-block;
				padding: 0 18rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3B;
				margin-right: 24rpx;
				margin-bottom: 12rpx;
				position: relative;


				&.active {
					background: #FDF1DE;
					color: #B6803C;

					//       &:after {
					//         content: '';
					//         width: 0;
					//         height: 0;
					//         border-left: 18rpx solid transparent;
					//         border-right: 18rpx solid transparent;
					//         border-bottom: 16rpx solid #F8F8F8;
					//         display: inline-block;
					//         position: absolute;
					//         bottom: -20rpx;
					//         left: 50%;
					//         margin-left: -9rpx;
					//       }
				}
			}
		}

		.pop-header {
			height: 88rpx;
			line-height: 88rpx;
			position: relative;
			text-align: center;
			font-weight: 600;
			font-size: 32rpx;
			padding: 0 26rpx;
			color: #656565;

			.uniui-closeempty {
				position: absolute;
				right: 24rpx;
				top: 0;
			}
		}

		.pop-body {
			overflow-y: auto;
			max-height: 1230rpx;
			padding: 0 28rpx 80rpx 28rpx;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			// background: #F8F8F8;
			border-radius: 0 0 20rpx 20rpx;
		}
	}


	.evaluate-panel {
		.radio-box {
			white-space: nowrap;
			overflow-x: scroll !important;
			overflow-y: hidden;
			scroll-behavior: smooth;
			height: 70rpx;

			.radio-cell {
				height: 50rpx;
				line-height: 50rpx;
				background: #F8F8F8;
				border-radius: 12rpx;
				display: inline-block;
				padding: 0 18rpx;
				font-weight: 400;
				font-size: 26rpx;
				color: #2C2E3B;
				margin-right: 20rpx;
				margin-bottom: 12rpx;
				position: relative;

				.tip {
					font-weight: 400;
					font-size: 20rpx;
					color: #FF5500;
				}

				&.active {
					background: #FDF1DE;
					color: #B6803C;

					&:after {
						content: '';
						width: 0;
						height: 0;
						border-left: 18rpx solid transparent;
						border-right: 18rpx solid transparent;
						border-bottom: 16rpx solid #F8F8F8;
						display: inline-block;
						position: absolute;
						bottom: -20rpx;
						left: 50%;
						margin-left: -9rpx;
					}
				}
			}

			&.second-level {
				background: #F8F8F8;
				height: auto !important;
				border-radius: 12rpx;
				// background: #F8F8F8;
				padding: 34rpx 12rpx 16rpx;
				position: relative;
				margin-bottom: 30rpx;

				.radio-cell {
					background: #fff;

					&.active {
						background: #FDF1DE;
						color: #B6803C;
					}
				}
			}

			&.third-level {
				margin: 18rpx 0 2rpx;
			}
		}
	}
</style>