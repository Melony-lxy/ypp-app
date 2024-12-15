<template>
	<view class="container">
		<view v-if="ifLogin==null||ifLogin==0" class="header">
			<text class="title">智能生肖钞号码管理</text>
			<label @click="jmupToLogin" class="login-btn">登录</label>
		</view>
		<view v-if="ifLogin==1" class="header2">
			<view class="view-avator" @click="jumpUpdateUser">
				<image class="image-avatar" :src="avatar"></image>
				<text class="title-name">{{nickName}}</text>
			</view>
			<image @click="clickSetting" class="image-setting" src="/static/images/home/setting.png"></image>
		</view>
		<view class="view-body">
			<view class="view-zixun" @click="jumpRedian">
				<image class="image-redian" src="/static/images/home/redian_zixun.png"></image>

				<swiper class="swiper-class" vertical :autoplay="true" :interval="3000" :duration="1000" circular>
					<swiper-item class="swiper-item-class" v-for="item in newsList">
						<text class="text-redian-ming">{{item.noticeTitle}}</text>
						<text class="text-redian-shijian">{{item.createTime}}</text>
					</swiper-item>
				</swiper>


				<image class="image-enter" src="/static/images/user/enter.png"></image>
			</view>
			<view class="button-area">
				<view class="btn-item1" @click="handleInput">
					<view class="view-shengyu1">
						<view class="text-shengyu1">今日剩余{{searchTimes}}次</view>
					</view>
					<image class="image-input" src="/static/images/home/input.png"></image>
					<label class="label-input">一键输入</label>
				</view>
				<view class="btn-item2" @click="handlePhoto">
					<view class="view-shengyu2">
						<view class="text-shengyu2">今日剩余{{searchTimes}}次</view>
					</view>
					<image class="image-photo" src="/static/images/home/photograph.png"></image>
					<label class="label-photo">一键拍照</label>
				</view>
			</view>
			<view class="warehouse">
				<label @click="clickManage" class="manage-btn">立即管理</label>
				<image class="image-ai" src="/static/images/first/AISmart.png"></image>
			</view>
			<view class="view-beian">沪ICP备2024081529号-3A</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted,
		computed
	} from "vue";
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import {
		getSearchTimes
	} from '@/api/product/productTemp.js';
	import {
		getNoticeTop,
		getQiangGeng
	} from '@/api/system/user.js';
	import store from '@/store';
	const nickName = computed(() => store.state.user.nickName);
	const avatar = computed(() => store.state.user.avatar);
	const ifLogin = computed(() => store.state.user.ifLogin);
	const searchTimes = ref(0);

	// 资讯数据
	const newsList = ref([]);

	const clickSetting = () => {
		uni.navigateTo({
			url: '/pages/user/accountSet/index'
		});
	}
	const handleInput = () => {
		uni.navigateTo({
			url: '/pages/first/input/index'
		});
	}

	const handlePhoto = () => {
		uni.chooseImage({
			count: 1, //默认9
			sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //从相册选择
			success: function(res) {

				// console.log(JSON.stringify(res));
				// shibie_image.value = res.tempFilePaths[0];
				let objStr = encodeURIComponent(JSON.stringify(res))
				uni.navigateTo({
					url: '/pages/first/photo/index?objStr=' + objStr
				});
			}
		});

		// uni.showActionSheet({
		// 	title: '当您使用APP时，会在拍照识别、添加宝贝、头像更换时访问相机（摄像头）及相册权限。不授权上述权限，不影响APP其他功能正常使用。',
		// 	itemList: ['相机', '相册'],
		// 	success: function (res) {
		// 		console.log('选中了第' + (res.tapIndex + 1) + '个按钮');
		// 	},
		// 	fail: function (res) {
		// 		console.log(res.errMsg);
		// 	}
		// });

		// // 获取设备品牌
		// const brand = uni.getSystemInfoSync().deviceBrand.toLowerCase();
		// console.log('brand手机品牌'+brand);
		// const hasPermission = plus.android.checkPermission('android.permission.CAMERA');
		//   if (hasPermission) {
		//     console.log('相机权限已授予');
		//     // 执行相机相关操作
		//   } else {
		//     console.log('相机权限未授予');
		//     // 提示用户授予权限，或者调用申请权限的函数

		//   }

		// plus.android.requestPermissions(['android.permission.CAMERA'],
		// 	(e) => {
		// 		console.log(JSON.stringify(e))
		// 	})

		// plus.android.requestPermissions(['android.permission.READ_EXTERNAL_STORAGE'],
		// 	(e) => {
		// 		console.log(JSON.stringify(e))
		// 	})

	}
	const clickManage = () => {
		uni.switchTab({
			url: '/pages/warehouse/myWarehouse/index'
		});

	}
	const jumpUpdateUser = () => {
		uni.navigateTo({
			url: '/pages/user/updateUser/index'
		});

	}
	const jumpRedian = () => {
		uni.navigateTo({
			url: '/pages/first/noticeList/index'
		});

	}

	const jmupToLogin = () => {
		uni.navigateTo({
			url: '/pages/login?tabNum=0'
		});
	};
	const loginSuccess = () => {
		// 设置用户信息
		store.dispatch('GetIOSInfo').then(res => {
			// console.log('获取用户res1:' + res)
			// 登录成功或失败后的操作
			// isClick.value = false; // 重置状态，允许再次点击
			// uni.switchTab({
			// 	url: '/pages/warehouse/myWarehouse/index'
			// });
			// uni.navigateBack({
			// 	delta: 1
			// });
		}).finally(() => {
				// uni.hideLoading();
			}

		);

	}
	onLoad(() => {
		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				// console.log('res:' + JSON.stringify(res))
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					if (!ifLogin.value) {
						searchTimes.value = res.data.times;
					} else {
						searchTimes.value = res.data.loginTimes;
					}
				})
			},
		});
		if (ifLogin.value) {
			loginSuccess();
		}
		getNoticeTop().then(res => {
			// console.log(JSON.stringify(res))
			newsList.value = res.data;
		});
	});

	onShow(() => {

		getNoticeTop().then(res => {
			// console.log(JSON.stringify(res))
			newsList.value = res.data;
		});
		getQiangGeng().then(res => {
			// console.log(JSON.stringify(res))

		});

		uni.getSystemInfo({
			success: (res) => {
				let keyStr = res.deviceId;
				// console.log('res:' + JSON.stringify(res))
				getSearchTimes({
					keyStr: keyStr
				}, ifLogin.value).then(res => {
					if (!ifLogin.value) {
						searchTimes.value = res.data.times;
					} else {
						searchTimes.value = res.data.loginTimes;
					}
				})
			},
		});


	});
</script>

<style scoped lang="scss">
	.label-temp {
		width: 224rpx;
		height: 60rpx;
		background: #FFC400;
		border-radius: 30rpx;
		display: block;
		margin-left: 56rpx;
		margin-top: 28rpx;

		display: inline-flex;
		align-items: center;
		justify-content: center;

		font-family: PingFangSC, PingFang SC;
		font-weight: 600;
		font-size: 28rpx;
		color: #FFFFFF;
		line-height: 28rpx;
		text-align: center;
	}

	.container {
		display: flex;
		flex-direction: column;
		width: 750rpx;
		height: 100vh;
		background-image: url('/static/images/home/background.png');
		background-size: cover;
		background-position: center;


		.header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx;
			margin-top: 126rpx;
			height: 80rpx;
			// border-style: dotted;

			.title {
				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 34rpx;
				color: #2C2E3A;
				line-height: 34rpx;
			}
		}

		.header2 {
			height: 100rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx;
			margin-top: 106rpx;
			// border-style: dotted;

			.view-avator {
				display: flex;
				align-items: center;
				// border-style: dotted;

				.image-avatar {
					width: 72rpx;
					height: 72rpx;
					border-radius: 100%;
				}

				.title-name {
					// border-style: solid;
					width: 300rpx;
					height: 30rpx;
					margin-left: 12rpx;
					font-family: PingFangSC, PingFang SC;
					font-weight: 500;
					font-size: 30rpx;
					color: #2C2E3A;
					line-height: 30rpx;
					text-align: left;
					font-style: normal;
				}
			}

			.image-setting {
				width: 44rpx;
				height: 44rpx;
			}
		}

		.view-body {
			flex: 1;
			display: flex;
			flex-direction: column;
			overflow-y: scroll;
		}

		.view-zixun {
			width: 694rpx;
			flex: 0 0 124rpx;
			background: linear-gradient(180deg, #FFFDF4 0%, #FFFFFF 100%);
			border-radius: 12rpx;
			margin-left: 28rpx;
			position: relative;

			.image-redian {
				width: 68rpx;
				height: 68rpx;
				position: absolute;
				left: 18rpx;
				top: 28rpx;
			}

			.swiper-class {
				width: 540rpx;
				height: 68rpx;
				position: absolute;
				left: 98rpx;
				top: 28rpx;
				// border: 1rpx solid red;

				.swiper-item-class {
					width: 540rpx;
					height: 68rpx;
					display: flex;
					flex-direction: column;

					.text-redian-ming {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 28rpx;
						color: #2C2E3A;
						line-height: 28rpx;
						overflow-x: hidden;
						text-overflow: ellipsis; // 超出显示省略号
						white-space: nowrap; // 不换行
					}

					.text-redian-shijian {
						font-family: PingFangSC, PingFang SC;
						font-weight: 400;
						font-size: 24rpx;
						color: #ABABAB;
						line-height: 24rpx;
						margin-top: 16rpx;
					}
				}

			}


			.image-enter {
				width: 16rpx;
				height: 24rpx;
				position: absolute;
				top: 30rpx;
				right: 18rpx;
			}
		}

		.button-area {
			display: flex;
			margin-top: 20rpx;
			width: 694rpx;
			flex: 0 0 384rpx;
			margin-left: 28rpx;
			// border: 1rpx dotted;


			.btn-item1 {
				width: 336rpx;
				height: 384rpx;
				background-image: url('/static/images/home/input_recognition.png');
				background-size: cover;
				background-position: center;

				.view-shengyu1 {
					width: 336rpx;
					display: flex;
					justify-content: flex-end;
				}

				.text-shengyu1 {
					width: auto;
					height: 40rpx;
					padding-left: 32rpx;
					padding-right: 8rpx;
					background-image: url('/static/images/home/input_recognition_remaining.png');
					background-size: cover;
					background-position: center;
					display: inline-flex;
					align-items: center;
					justify-content: flex-end;

					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 20rpx;
					color: #FE4B02;
					line-height: 20rpx;
					text-align: left;
				}

				.image-input {
					width: 298rpx;
					height: 236rpx;
					margin-left: 18rpx;
					margin-top: -10rpx;
				}

				.label-input {
					@extend .label-temp;
				}
			}

			.btn-item2 {
				width: 336rpx;
				height: 384rpx;
				margin-left: 22rpx;
				background-image: url('/static/images/home/photo_recognition.png');
				background-size: cover;
				background-position: center;

				.view-shengyu2 {
					width: 336rpx;
					display: flex;
					justify-content: flex-end;
				}

				.text-shengyu2 {
					width: auto;
					height: 40rpx;
					padding-left: 32rpx;
					padding-right: 8rpx;
					background-image: url('/static/images/home/photo_recognition_remaining.png');
					background-size: cover;
					background-position: center;

					display: flex;
					align-items: center;
					justify-content: center;

					font-family: PingFangSC, PingFang SC;
					font-weight: 400;
					font-size: 20rpx;
					color: #018FFF;
					line-height: 20rpx;
					text-align: left;
				}

				.image-photo {
					width: 298rpx;
					height: 236rpx;
					margin-left: 18rpx;
					margin-top: -10rpx;
				}

				.label-photo {
					@extend .label-temp;
				}
			}
		}

		.warehouse {
			// border: 1rpx solid;
			width: 694rpx;
			flex: 0 0 832rpx;
			margin-left: 28rpx;
			margin-top: 20rpx;
			background-image: url('/static/images/home/warehouse_manage.png');
			background-size: cover;
			background-position: center;
			position: relative;

			.manage-btn {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				margin-top: 720rpx;
				margin-left: 200rpx;

				width: 296rpx;
				height: 76rpx;
				background: #FFC400;
				border-radius: 42rpx;

				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 28rpx;
				color: #FFFFFF;
				line-height: 40rpx;
				text-align: center;
			}

			.image-ai {
				position: absolute;
				top: 20rpx;
				left: 6rpx;
				width: 160rpx;
				height: 51rpx;
			}

		}

		.view-beian {
			flex: 0 0 60rpx;
			font-family: PingFangSC, PingFang SC;
			font-weight: 500;
			font-size: 24rpx;
			color: #ABABAB;
			line-height: 40rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}


	}
</style>