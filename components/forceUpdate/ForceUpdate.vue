<template>
	<view style="z-index: 9999;">
		<uni-popup ref="popForceUpdate" type="center" :is-mask-click="false">
			<view class="view-pop-force-update">
				<image class="image-hj" src="/static/components/huo_jian.png"></image>
				<view class="view-content">
					<text class="text-bbgx">版本更新</text>
					<text class="text-fxxbb">发现新版本了，马上更新体验吧！</text>
					<label class="label-ljgx">立即更新</label>
				</view>
				<image class="image-cha" @click="clickClose" src="/static/images/first/guanbi_white.png"></image>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import {
		ref,
		computed,
		onMounted,
		nextTick
	} from "vue";
	import {
		onLoad,
		onShow
	} from "@dcloudio/uni-app";

	const popForceUpdate = ref(null);
	
	const clickClose=()=>{
		popForceUpdate.value.close();
	}
	onMounted(() => {
		console.log('进来onMounted了')
		popForceUpdate.value.open();
	})
</script>

<style scoped lang="scss">
	.view-pop-force-update {
		width: 516rpx;
		height: 700rpx;
		// border: 1rpx solid;
		.image-hj{
			width: 516rpx;
			height: 236rpx;
		}
		.view-content{
			 width: 516rpx;
			 height: 336rpx;
			 margin-top: -10rpx;
			 background: linear-gradient( 180deg, #FEFCF9 0%, #FDF7E3 100%);
			 border-radius: 0rpx 0rpx 36rpx 36rpx;
			 display: flex;
			 flex-direction: column;
			 align-items: center;
			 
			 .text-bbgx{
				 font-family: PingFangSC, PingFang SC;
				 font-weight: 600;
				 font-size: 36rpx;
				 color: #2C2E3A;
				 line-height: 36rpx;
				 margin-top: 50rpx;
			 }
			 .text-fxxbb{
				 font-family: PingFangSC, PingFang SC;
				 font-weight: 400;
				 font-size: 28rpx;
				 color: #656565;
				 line-height: 28rpx;
				 margin-top: 32rpx;
			 }
			 .label-ljgx{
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
		.image-cha{
			width: 56rpx;
			height: 56rpx;
			margin-left: 230rpx;
			margin-top: 62rpx;
		}
	}
</style>