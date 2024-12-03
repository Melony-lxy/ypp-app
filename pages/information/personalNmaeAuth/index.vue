<template>
	<view class="container">
		<view class="view-header">
			<image @click="clickBack" class="back-button" src="/static/images/head/back_image.png"></image>
			<text class="title-text">提交个人信息</text>
		</view>
		<view class="view-body">
			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">姓名</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入真实姓名" type="nickname" maxlength="8" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">身份证号码</text>
				</view>
				<view class="view-little-input-box">
					<input placeholder="输入证件号码" type="idcard" maxlength="18" class="text-zhi" />
					<image class="image-shuru" src="/static/images/user/enter.png" />
				</view>
			</view>

			<view class="view-input-box">
				<view class="view-little-input-box">
					<text class="text-xing">*</text>
					<text class="text-zdm">身份证有效类型</text>
				</view>
				<view class="view-little-input-box">
					<text class="text-xuanze" :class="idYxlx==1?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idYxlx=1">长期有效</text>
					<text class="text-xuanze" :class="idYxlx==0?'text-xuanze-selected':'text-xuanze-unselected'"
						@click="idYxlx=0">非长期有效</text>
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

			<view class="view-input-box" v-if="idYxlx==1">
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

			<label class="label-qd" @click="clickJumpName">确定</label>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,computed
	} from 'vue';
	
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
	const startDate = computed(() => getDate('start'));
	const endDate = computed(() => getDate('end'));

	const idYxlx = ref(null);
	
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
	const clickJumpName = () => {
		uni.navigateTo({
			url: '/pages/information/personalBankCard/index'
		});
	};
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

			.label-qd {
				width: 670rpx;
				height: 104rpx;
				margin-top: 160rpx;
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
	}
</style>