<template>
	<view class="page-ocr">
		<image :src="imageUrl" class="image-old" mode="aspectFit" @click="clickAddImage"></image>
		<view class="text-wb">
			<view v-for="(item,index) in textList" :key="index">
				{{item}}
			</view>
		</view>
		<label class="label-fz" @click="copyClipboar">复制</label>
	</view>
</template>

<script setup>
	import { ref, computed } from 'vue';
	import { onShow } from "@dcloudio/uni-app";
	import { yppOcrAll } from '@/api/pay/pay.js';
	import { uploadToCloud } from '@/utils/uploadHelper';

	const imageUrl = ref('/static/images/warehouse/addWarehouse/add_image.png');
	const textValue = ref('');
	const textList = ref('');

	const clickAddImage = async () => {
		try {
			const chooseRes = await uni.chooseImage({
				count: 1,
				sourceType: ['album', 'camera'],
				sizeType: ['original']
			});
			let tempChoosePic = chooseRes.tempFilePaths[0];
			if (tempChoosePic.startsWith('_doc/')) {
				uni.saveImageToPhotosAlbum({
					filePath: tempChoosePic
				});
			}
			uni.showLoading({ title: '上传中...' });
			const url = await uploadToCloud(tempChoosePic);
			imageUrl.value = url;
			const backRes = await yppOcrAll({ url: imageUrl.value });
			textList.value = backRes.data;

			textValue.value = '';
			textList.value.forEach(p => {
				textValue.value = textValue.value + p + '\r\n'
			})
		} catch (error) {
			console.error('处理图片失败：', error);
		} finally {
			uni.hideLoading();
		}
	};

	const copyClipboar = async () => {
		uni.setClipboardData({ data: textValue.value })
	}
</script>

<style scoped lang="scss">
	.page-ocr {
		width: 100vwx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: #FFFFFF;
		overflow-y: auto;
		font-family: PingFangSC, PingFang SC;


		.image-old {
			width: 300rpx;
			height: 300rpx;
			margin-top: 100rpx;
		}

		.text-wb {
			width: calc(100vw - 56rpx);
			height: 600rpx;
			overflow-y: auto;
			margin: 50rpx 28rpx 0;
			padding: 20rpx;
			display: flex;
			flex-wrap: wrap;

			background: #FFF3E1;
			box-shadow: 0rpx 0rpx 8rpx 0rpx rgba(44, 46, 59, 0.05);

			font-weight: 400;
			font-size: 24rpx;
			color: #BF7D2B;
			line-height: 36rpx;
		}

		.label-fz {
			width: 500rpx;
			height: 100rpx;
			background: #FFC400;
			border-radius: 50rpx;
			font-weight: 600;
			font-size: 28rpx;
			color: #FFFFFF;
			line-height: 28rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-top: 50rpx;
		}
	}
</style>