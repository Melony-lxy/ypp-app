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
		uni.chooseImage({
			count: 1, //默认9 每次最多可选择张数
			sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //从相册选择
			success: (res) => {
				// console.log(res)
				const { tempFiles, tempFilePaths } = res
				// console.log(tempFilePaths[0])
				/**
				 * tempFiles: 图片的本地文件列表，每一项是一个 File 对象
				 * tempFilePaths: 图片的本地文件路径列表
				 */
				// imageList.value = imageList.value.concat(tempFilePaths)
				_tempFiles.value.concat(tempFiles)
				// if (imageList.value.length >= MAX_COUNT) IS_SHOW_UPLOAD.value = false
				uploadPost({
					name: 'file',
					filePath: tempFilePaths[0]
				}).then(res => {
					uploadedImgUrlList.value.push(res.data.url)
					if (uploadedImgUrlList.value.length >= MAX_COUNT) IS_SHOW_UPLOAD.value = false
					emits('callBack', uploadedImgUrlList.value)
				})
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