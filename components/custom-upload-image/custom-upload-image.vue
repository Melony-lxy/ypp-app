<template>
	<view class="chooseImage">
		<!-- 图片 -->
		<block v-for="(image, index) in uploadedImgUrlList" :key="index">
			<view class="image-item">
				<uni-icons v-if="isNeedEdit" custom-prefix="custom-icon" @tap="deleteImage(index)" color="#fff" type="closeempty" size="10"></uni-icons>
				<image class="uni-uploader__img" :src="image" @tap="previewImage" mode="aspectFit" :data-src="image"></image>
			</view>
		</block>

		<view class="upload-btn" v-if="isNeedEdit && IS_SHOW_UPLOAD" @click="chooseImageEvent">
			<image src="/static/images/order/upload-img-icon.png"></image>
		</view>
	</view>
</template>

<script setup>
	import { ref, watchEffect } from 'vue'
	import { uploadPost } from '@/api/file/file.js';
	import { uploadToCloud } from '@/utils/uploadHelper.js';
	import { onLoad, onUnload } from "@dcloudio/uni-app"
	const props = defineProps({
		isNeedEdit: {
			type: Boolean,
			default: true,
		},
		uploadUrl: {
			type: String,
			default: "",
		},
		MAX_COUNT: {
			type: Number,
			default: 5,
		}
	})

	const emits = defineEmits(['callBack'])
	const imageList = ref([])
	const _tempFiles = ref([])
	const logisticsValue = ref()
	const IS_SHOW_UPLOAD = ref(true)
	const MAX_COUNT = props.MAX_COUNT //最多上传n张图片
	const uploadedImgUrlList = ref([])
	// 上传图片
	const chooseImageEvent = () => {
		let yscCount = uploadedImgUrlList.value.length;
		let upCount = 0;
		if (yscCount >= props.MAX_COUNT) {
			return
		} else {
			upCount = props.MAX_COUNT - yscCount;
		}

		uni.chooseImage({
			count: upCount, //默认9 每次最多可选择张数
			sizeType: ['original', 'compressed'],
			sourceType: ['album', 'camera'],
			success: (res) => {
				console.log(res)
				const { tempFiles, tempFilePaths } = res

				// #ifdef APP-PLUS
				uni.showLoading({
					title: '上传中'
				})
				// 创建所有上传的Promise数组
				const uploadPromises = tempFilePaths.map(element => {
					return uploadToCloud(element).then(res => {
						return res || '';
					});
				});

				// 等待所有上传完成
				Promise.all(uploadPromises)
					.then(urls => {
						// 所有图片上传成功，添加到列表中
						uploadedImgUrlList.value.push(...urls);
						if (uploadedImgUrlList.value.length >= MAX_COUNT) {
							IS_SHOW_UPLOAD.value = false;
						}
						emits('callBack', uploadedImgUrlList.value);
						uni.hideLoading();
					})
					.catch(error => {
						console.error('上传失败:', error);
						uni.hideLoading();
					});
				// #endif

				// #ifdef H5
				uni.showLoading({
					title: '上传中'
				})
				uploadPost({
					name: 'file',
					filePath: tempFilePaths[0]
				}).then(res => {
					uploadedImgUrlList.value.push(res.data.url)
					if (uploadedImgUrlList.value.length >= MAX_COUNT) {
						IS_SHOW_UPLOAD.value = false
					}
					emits('callBack', uploadedImgUrlList.value);
					uni.hideLoading();
				});
				// #endif

			}
		})
	}
	//删除
	const deleteImage = (index) => {
		uploadedImgUrlList.value.splice(index, 1)
		if (uploadedImgUrlList.value.length < MAX_COUNT) IS_SHOW_UPLOAD.value = true
		emits('callBack', uploadedImgUrlList.value)
	}

	// watchEffect(() => {
	// 	if (imageList.value.length < MAX_COUNT) {
	// 		IS_SHOW_UPLOAD.value = true
	// 	}
	// })

	//预览
	const previewImage = (e) => {
		// console.log(e)
		const currentImg = e.target.dataset.src
		uni.previewImage({
			current: currentImg,
			urls: uploadedImgUrlList.value
		})
	}


	watchEffect(() => {
		uploadedImgUrlList.value = props.uploadUrl ? props.uploadUrl.split(',') : []
	})
	defineExpose({ uploadedImgUrlList })
</script>
<style scoped lang="scss">
	.chooseImage {
		overflow: hidden;
		padding-top: 20rpx;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 10rpx;
		padding: 10rpx 0;

		.upload-btn,
		.image-item {
			width: 134rpx;
			height: 134rpx;
			position: relative;
			background: #FFF8E3;
			border-radius: 16rpx;

			.uni-icons {
				position: absolute;
				right: -6rpx;
				top: -6rpx;
				z-index: 20;
				background: rgba(0, 0, 0, 0.85);
				border-radius: 50%;
				padding: 8rpx;
			}

			image {
				width: 100%;
				height: 100%;
				border-radius: 16rpx;
			}
		}
	}
</style>