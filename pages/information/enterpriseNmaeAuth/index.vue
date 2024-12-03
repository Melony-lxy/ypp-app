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
					<input placeholder="输入名称" type="nickname" maxlength="8" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">营业执照编号</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入编号" type="idcard" maxlength="18" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证照有效期类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="idLicenseYxlx==1?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idLicenseYxlx=1">长期有效</text>
					<text class="text-xuanze" :class="idLicenseYxlx==0?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idLicenseYxlx=0">非长期有效</text>
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
						<view>{{date}}</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="idLicenseYxlx==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="date2" :start="startDate" :end="endDate" @change="bindDateChange2">
						<view>{{date2}}</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<!-- ******************************************************************************************************************** -->
			<view class="view-input-box" @click="clickAreaOpen">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">注册地址</text>
				</view>
				<view class="view-little-input-box">
					<text v-if="areaAll" class="text-zdy">{{areaAll}}</text>
					<text v-else class="text-zhi" style="color: #808080;">选择地区</text>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
			<!-- ******************************************************************************************************************** -->

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">注册地址(详细信息)</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入地址" type="nickname" maxlength="8" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人姓名</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入法人姓名" type="nickname" maxlength="8" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人身份证号码</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入证件号码" type="idcard" maxlength="18" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人证件有效期类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="idCardYxlx==1?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idCardYxlx=1">长期有效</text>
					<text class="text-xuanze" :class="idCardYxlx==0?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idCardYxlx=0">非长期有效</text>
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人证件有效期起始日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="date3" :start="startDate" :end="endDate" @change="bindDateChange3">
						<view>{{date3}}</view>
					</picker>
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box" v-if="idCardYxlx==1">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">法人证件有效期截止日</text>
				</view>
				<view class="view-little-input-box">
					<picker mode="date" :value="date4" :start="startDate" :end="endDate" @change="bindDateChange4">
						<view>{{date4}}</view>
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
					<input placeholder="输入姓名" type="nickname" maxlength="8" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>
		</view>
		<label class="label-qd" @click="clickJumpName">确定</label>

		<view>
			<uni-popup ref="popupArea" type="bottom">
				<view class="view-popup-area">
					<view class="view-popup-area-head">
						<text class="text-xz-diqu">选择银行卡所在地区</text>
						<image class="image-cha" src="/static/images/head/close_grey.png" @click="clickAreaClose">
						</image>
					</view>
					<view class="view-xuanze-zhan">
						<text class="text-zuanze-zhan" @click="areaTab=0">{{shengName||'省份'}}</text>
						<image class="image-kuozhan" src="/static/images/head/yellow_kuozhan.png"></image>
						<text class="text-zuanze-zhan" @click="areaTab=1">{{shiName||'城市'}}</text>
						<image class="image-kuozhan" src="/static/images/head/yellow_kuozhan.png"></image>
						<text class="text-zuanze-zhan" @click="areaTab=2">{{quName||'地区'}}</text>
					</view>
					<text class="text-little-mz" v-show="areaTab==0">选择省份</text>
					<view class="view-select-box" v-show="areaTab==0">
						<view class="view-select-little-box" v-for="(item,index) in shengList" :key="index"
							@click="clickXzdq(index,item.name)">
							<text class="text-select-little"
								:class="index==shengIndex?'text-select-little-selected':''">{{item.name}}</text>
							<image class="image-select-little" src="/static/images/user/enter.png" />
						</view>
					</view>
					<text class="text-little-mz" v-show="areaTab==1">选择城市</text>
					<view class="view-select-box" v-show="areaTab==1">
						<view class="view-select-little-box" v-for="(item,index) in shiList" :key="index"
							@click="clickXzdq(index,item.name)">
							<text class="text-select-little"
								:class="index==shiIndex?'text-select-little-selected':''">{{item.name}}</text>
							<image class="image-select-little" src="/static/images/user/enter.png" />
						</view>
					</view>
					<text class="text-little-mz" v-show="areaTab==2">选择地区</text>
					<view class="view-select-box" v-show="areaTab==2">
						<view class="view-select-little-box" v-for="(item,index) in quList" :key="index"
							@click="clickXzdq(index,item.name)">
							<text class="text-select-little"
								:class="index==quIndex?'text-select-little-selected':''">{{item.name}}</text>
							<image class="image-select-little" src="/static/images/user/enter.png" />
						</view>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import {
		regionsList
	} from '/enum/regionsEnum.js'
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
	const date = ref(getDate());
	const date2 = ref('输入日期');
	const date3 = ref(getDate());
	const date4 = ref('输入日期');
	const startDate = computed(() => getDate('start'));
	const endDate = computed(() => getDate('end'));

	const idLicenseYxlx = ref(null);
	const idCardYxlx = ref(null);

	const shengList = ref([]);
	const shiList = ref([]);
	const quList = ref([]);
	const popupArea = ref(null);
	const regions = ref(regionsList);
	const shengName = ref('');
	const shiName = ref('');
	const quName = ref('');
	const shengIndex = ref(null);
	const shiIndex = ref(null);
	const quIndex = ref(null);
	const areaAll = ref('');
	const areaTab = ref(0);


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

	const clickAreaOpen = () => {
		popupArea.value.open()
	};
	const clickAreaClose = () => {
		popupArea.value.close()
	}

	const clickBack = () => {
		uni.navigateBack({
			delta: 1
		});
	};
	const clickXzdq = (index, name) => {
		if (areaTab.value == 0) {
			shengName.value = name;
			shengIndex.value = index;
			shiList.value = shengList.value[index].items;
			areaTab.value = 1;
		} else if (areaTab.value == 1) {
			shiName.value = name;
			shiIndex.value = index;
			quList.value = shiList.value[index].items;
			areaTab.value = 2;
		} else if (areaTab.value == 2) {
			quName.value = name;
			quIndex.value = index;
			areaAll.value = '';
			areaAll.value = shengName.value + ',' + shiName.value + ',' + quName.value;
			popupArea.value.close();
			areaTab.value = 0;
		} else {}
	};
	const clickJumpName = () => {
		uni.navigateTo({
			url: '/pages/information/enterpriseBankCard/index'
		});
	};

	onLoad(() => {
		shengList.value = regions.value;
		shiList.value = shengList.value[0].items;
		quList.value = shiList.value[0].items;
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
			height: 206rpx;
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

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			padding-left: 28rpx;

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
				overflow-y: scroll;

				.view-select-little-box {
					width: 694rpx;
					flex: 0 0 94rpx;
					border-bottom: 2rpx solid #F3F3F3;
					display: flex;
					align-items: center;
					justify-content: space-between;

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
	}
</style>