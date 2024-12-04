<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">绑定企业银行卡</text>
		</view>
		<text class="view-tab-title">选择绑定类型</text>
		<view class="view-tab">
			<text class="text-tab-content"
				:class="tabIndex==0?'text-tab-content-selected':'text-tab-content-unselected'"
				@click="tabIndex=0">法人银行卡</text>
			<text class="text-tab-content"
				:class="tabIndex==1?'text-tab-content-selected':'text-tab-content-unselected'"
				@click="tabIndex=1">非法人银行卡</text>
			<text class="text-tab-content"
				:class="tabIndex==2?'text-tab-content-selected':'text-tab-content-unselected'"
				@click="tabIndex=2">企业银行卡</text>
		</view>


		<view class="view-body">

			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">法人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="阳光" :disabled="true" placeholder-style="color: #ABABAB;" class="text-zhi" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">法人身份证号码</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="311381201511228899" :disabled="true" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="2012-12-12" :disabled="true" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==0">
				<view class="view-little-input-box">
					<text class="text-zdm">证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="2112-12-12" :disabled="true" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">持卡人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入姓名" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">银行卡户名</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入公司名" type="nickname" maxlength="8" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">卡号</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入卡号" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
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
					<input placeholder="输入证件号码" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="tabIndex==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">身份证有效期类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="idLicenseYxlx==1?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idLicenseYxlx=1">长期有效</text>
					<text class="text-xuanze" :class="idLicenseYxlx==0?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idLicenseYxlx=0">非长期有效</text>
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

			<view class="view-input-box" v-if="tabIndex==1&&idLicenseYxlx==1">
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


			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">总行银行号</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入卡号" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
			<view class="view-input-box" v-if="tabIndex==2">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">支行银行号</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入卡号" type="idcard" maxlength="18" placeholder-style="color: #ABABAB;"
						class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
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
		<label class="label-qd" @click="clickJumpName">确定</label>

		<AreaSelect v-if="areaSelectPop" @close="closeAreaSelectPop" @optionSelected="handleOptionSelected"
			:sheng="shengIndex" :shi="shiIndex" :qu="quIndex">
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
	import {
		ref,
		computed,
		onMounted
	} from 'vue';
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import AreaSelect from '@/components/areaSelect/AreaSelect.vue';
	// 获取日期方法
	const getDate = (type) => {
		const date = new Date();
		let year = date.getFullYear();
		let month = date.getMonth() + 1;
		let day = date.getDate();

		if (type === 'start') {
			year = year - 60;
		} else if (type === 'end') {
			year = year + 2;
		}
		month = month > 9 ? month : '0' + month;
		day = day > 9 ? day : '0' + day;
		return `${year}-${month}-${day}`;
	};
	const date = ref('');
	const date2 = ref('');
	const date3 = ref('');
	const date4 = ref('');
	const startDate = computed(() => getDate('start'));
	const endDate = computed(() => getDate('end'));

	const tabIndex = ref(0);

	const idLicenseYxlx = ref(null);
	const idCardYxlx = ref(null);
	const ifJiesuan = ref(false);


	const areaAll = ref('');
	const areaSelectPop = ref(false);
	const shengIndex = ref(null);
	const shiIndex = ref(null);
	const quIndex = ref(null);
	
	const popupCaogao = ref(null);
	const popupBaocun = ref(null);
	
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
	const bindDateChange3 = (e) => {
		date3.value = e.detail.value;
	};
	const bindDateChange4 = (e) => {
		date4.value = e.detail.value;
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
	const handleOptionSelected = (sheng, shi, qu, allName) => {
		areaAll.value = allName;
		shengIndex.value = sheng;
		shiIndex.value = shi;
		quIndex.value = qu;
	};


	const clickJumpName = () => {
		uni.navigateTo({
			url: '/pages/information/enterpriseBankCard/index'
		});
	};
	onMounted(() => {
		popupCaogao.value.open();
		popupBaocun.value.open();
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
			// height: 206rpx;
			flex: 0 0 206rpx;
			padding-top: 80rpx;
			background: #FFFFFF;
			display: flex;
			flex-direction: row;
			align-items: center;
			border-bottom: 4rpx solid #F3F3F3;

			.back-button {
				width: 48rpx;
				height: 48rpx;
				margin-left: 16rpx;
			}

			.title-text {
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3B;
				line-height: 34rpx;
				margin-left: 244rpx;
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
					}

					.jiesuan-selected {
						width: 30rpx;
						height: 30rpx;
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