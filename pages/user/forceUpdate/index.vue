<template>
	<view class="page-class">
		<view class="view-pop-force-update">
			<image class="image-hj" src="/static/components/huo_jian.png"></image>
			<view class="view-content">
				<text class="text-bbgx">版本更新</text>
				<text class="text-fxxbb">发现新版本了，马上更新体验吧！</text>
				<label class="label-ljgx" @click="goUpdate">立即更新</label>
			</view>
			<image class="image-cha" @click="clickClose" src="/static/images/first/guanbi_white.png"></image>
		</view>

	</view>
</template>

<script setup>
	import {
		ref
	} from "vue";
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";
	import config from '@/config'
	const ifShow = ref(true);

	const clickClose = () => {
		uni.navigateBack({
			delta: 1
		});
	}

	const goUpdate = () => {
		uni.getSystemInfo({
			success: function(res) {
				// console.log(res)
				let brand = res.brand;
				let appurl = '';
				if (brand == 'oppo' || brand == 'vivo' || brand == 'xiaomi' || brand == 'honor' || brand == 'huawei') {
					appurl = "market://details?id=" + config.appInfo.packageName;
				} else {
					appurl = 'https://android.myapp.com/myapp/detail.htm?apkName=' + config.appInfo
						.yybAppId;
				}
				plus.runtime.openURL(appurl);
			}
		});

	}
</script>

<style scoped lang="scss">
	.page-class {
		width: 750rpx;
		height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		// background: #FFFFFF;
		// background: rgba(44, 46, 58, 0.5);
		background-color: rgba(0, 0, 0, 0);
		position: fixed;
	}

	.view-pop-force-update {
		width: 516rpx;
		height: 700rpx;

		// border: 1rpx solid;
		.image-hj {
			width: 516rpx;
			height: 236rpx;
		}

		.view-content {
			width: 516rpx;
			height: 336rpx;
			margin-top: -10rpx;
			background: linear-gradient(180deg, #FEFCF9 0%, #FDF7E3 100%);
			border-radius: 0rpx 0rpx 36rpx 36rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.text-bbgx {
				font-family: PingFangSC, PingFang SC;
				font-weight: 600;
				font-size: 36rpx;
				color: #2C2E3A;
				line-height: 36rpx;
				margin-top: 50rpx;
			}

			.text-fxxbb {
				font-family: PingFangSC, PingFang SC;
				font-weight: 400;
				font-size: 28rpx;
				color: #656565;
				line-height: 28rpx;
				margin-top: 32rpx;
			}

			.label-ljgx {
				width: 440rpx;
				height: 84rpx;
				background: #FFC400;
				border-radius: 48rpx;
				display: flex;
				align-items: center;
				justify-content: center;

				font-family: PingFangSC, PingFang SC;
				font-weight: 500;
				font-size: 30rpx;
				color: #FFFFFF;
				line-height: 30rpx;
				margin-top: 66rpx;
			}
		}

		.image-cha {
			width: 56rpx;
			height: 56rpx;
			margin-left: 230rpx;
			margin-top: 62rpx;
		}
	}
</style>