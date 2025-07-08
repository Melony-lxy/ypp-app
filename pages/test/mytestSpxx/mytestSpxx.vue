<template>
	<view class="camera-container">
		<!-- 相机预览容器 -->
		<view id="camera-container" class="camera-preview"></view>

		<!-- 控制按钮 -->
		<view class="camera-controls">
			<button @click="startCamera" :disabled="isCameraStarted">开始相机</button>
			<button @click="stopCamera" :disabled="!isCameraStarted">停止相机</button>
			<button @click="takePhoto" :disabled="!isCameraStarted">拍照</button>
			<button @click="switchCamera" :disabled="!isCameraStarted">切换镜头</button>
		</view>

		<!-- 状态显示 -->
		<view class="status-info">
			<text>相机状态: {{ cameraStatus }}</text>
			<text v-if="lastPhotoPath">最后拍照: {{ lastPhotoPath }}</text>
		</view>

		<!-- 返回按钮 -->
		<view class="back-button" @click="goBack">
			<text>返回</text>
		</view>
	</view>
</template>

<script setup>
	import { ref, onMounted, onUnmounted } from 'vue'

	// 响应式数据
	const isCameraStarted = ref(false)
	const cameraStatus = ref('未启动')
	const lastPhotoPath = ref('')
	const cameraInstance = ref(null)
	const overlayView = ref(null)

	// 获取系统信息
	const systemInfo = uni.getSystemInfoSync()
	const screenWidth = systemInfo.screenWidth
	const screenHeight = systemInfo.screenHeight

	// 开始相机
	const startCamera = () => {
		if (!plus.camera) {
			uni.showToast({
				title: '当前平台不支持相机模块',
				icon: 'none'
			})
			return
		}

		try {
			// 获取相机实例
			cameraInstance.value = plus.camera.getCamera()

			// 开始预览
			cameraInstance.value.startPreview({
				container: 'camera-container',
				success: function() {
					console.log('相机预览开始成功')
					cameraStatus.value = '预览中'
					isCameraStarted.value = true

					// 延迟创建遮挡层，确保相机预览已经显示
					setTimeout(() => {
						createOverlay()
					}, 500)
				},
				fail: function(error) {
					console.error('相机预览失败:', error)
					cameraStatus.value = '预览失败'
					uni.showToast({
						title: '相机预览失败',
						icon: 'none'
					})
				}
			})
		} catch (error) {
			console.error('启动相机失败:', error)
			cameraStatus.value = '启动失败'
			uni.showToast({
				title: '启动相机失败',
				icon: 'none'
			})
		}
	}

	// 停止相机
	const stopCamera = () => {
		if (cameraInstance.value) {
			try {
				cameraInstance.value.stopPreview()
				cameraInstance.value = null
				isCameraStarted.value = false
				cameraStatus.value = '已停止'

				// 隐藏遮挡层
				if (overlayView.value) {
					overlayView.value.hide()
					overlayView.value = null
				}
			} catch (error) {
				console.error('停止相机失败:', error)
			}
		}
	}

	// 拍照
	const takePhoto = () => {
		if (!cameraInstance.value) {
			uni.showToast({
				title: '相机未启动',
				icon: 'none'
			})
			return
		}

		try {
			cameraInstance.value.captureImage({
				success: function(path) {
					console.log('拍照成功:', path)
					lastPhotoPath.value = path
					cameraStatus.value = '拍照成功'

					uni.showToast({
						title: '拍照成功',
						icon: 'success'
					})

					// 可以在这里处理拍照后的图片
					// 比如上传到服务器或保存到相册
				},
				fail: function(error) {
					console.error('拍照失败:', error)
					cameraStatus.value = '拍照失败'
					uni.showToast({
						title: '拍照失败',
						icon: 'none'
					})
				}
			})
		} catch (error) {
			console.error('拍照异常:', error)
		}
	}

	// 切换镜头
	const switchCamera = () => {
		if (!cameraInstance.value) {
			uni.showToast({
				title: '相机未启动',
				icon: 'none'
			})
			return
		}

		try {
			cameraInstance.value.switchCamera()
			cameraStatus.value = '切换镜头'
			uni.showToast({
				title: '切换镜头',
				icon: 'success'
			})
		} catch (error) {
			console.error('切换镜头失败:', error)
		}
	}

	// 创建遮挡层
	const createOverlay = () => {
		try {
			// 创建遮挡层视图
			overlayView.value = new plus.nativeObj.View('cameraOverlay', {
				top: '0px',
				left: '0px',
				width: '100%',
				height: '100%',
				backgroundColor: 'transparent'
			})

			// 绘制半透明背景
			overlayView.value.drawRect({
				color: 'rgba(0, 0, 0, 0.6)',
				radius: '0px'
			}, {
				top: '0px',
				left: '0px',
				width: '100%',
				height: '100%'
			})

			// 计算取景框尺寸和位置
			const frameWidth = Math.min(300, screenWidth * 0.8)
			const frameHeight = frameWidth * 0.6 // 宽高比 5:3
			const frameLeft = (screenWidth - frameWidth) / 2
			const frameTop = (screenHeight - frameHeight) / 2

			// 绘制透明取景框（挖空中间区域）
			overlayView.value.drawRect({
				color: 'transparent',
				radius: '0px'
			}, {
				top: frameTop + 'px',
				left: frameLeft + 'px',
				width: frameWidth + 'px',
				height: frameHeight + 'px'
			})

			// 绘制四个角的边框
			const cornerLength = 30
			const cornerWidth = 4
			const cornerColor = '#FFFFFF'

			// 左上角
			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: frameTop + 'px',
				left: frameLeft + 'px',
				width: cornerLength + 'px',
				height: cornerWidth + 'px'
			})

			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: frameTop + 'px',
				left: frameLeft + 'px',
				width: cornerWidth + 'px',
				height: cornerLength + 'px'
			})

			// 右上角
			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: frameTop + 'px',
				left: (frameLeft + frameWidth - cornerLength) + 'px',
				width: cornerLength + 'px',
				height: cornerWidth + 'px'
			})

			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: frameTop + 'px',
				left: (frameLeft + frameWidth - cornerWidth) + 'px',
				width: cornerWidth + 'px',
				height: cornerLength + 'px'
			})

			// 左下角
			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: (frameTop + frameHeight - cornerWidth) + 'px',
				left: frameLeft + 'px',
				width: cornerLength + 'px',
				height: cornerWidth + 'px'
			})

			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: (frameTop + frameHeight - cornerLength) + 'px',
				left: frameLeft + 'px',
				width: cornerWidth + 'px',
				height: cornerLength + 'px'
			})

			// 右下角
			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: (frameTop + frameHeight - cornerWidth) + 'px',
				left: (frameLeft + frameWidth - cornerLength) + 'px',
				width: cornerLength + 'px',
				height: cornerWidth + 'px'
			})

			overlayView.value.drawRect({
				color: cornerColor,
				radius: '0px'
			}, {
				top: (frameTop + frameHeight - cornerLength) + 'px',
				left: (frameLeft + frameWidth - cornerWidth) + 'px',
				width: cornerWidth + 'px',
				height: cornerLength + 'px'
			})

			// 添加提示文字
			overlayView.value.drawText('请将证件放入框内', {
				top: (frameTop + frameHeight + 20) + 'px',
				left: '50%',
				width: '200px',
				height: '30px'
			}, {
				color: '#FFFFFF',
				size: '16px',
				weight: 'normal',
				align: 'center'
			})

			// 显示遮挡层
			overlayView.value.show()

			console.log('遮挡层创建成功')

			// 添加点击事件处理（可选）
			overlayView.value.addEventListener('click', function(e) {
				console.log('遮挡层点击位置:', e.clientX, e.clientY)
			})

		} catch (error) {
			console.error('创建遮挡层失败:', error)
			uni.showToast({
				title: '创建遮挡层失败',
				icon: 'none'
			})
		}
	}

	// 返回上一页
	const goBack = () => {
		stopCamera()
		uni.navigateBack()
	}

	// 页面卸载时清理资源
	onUnmounted(() => {
		stopCamera()
	})

	// 页面显示时检查权限
	onMounted(() => {
		// 检查相机权限
		// #ifdef APP-PLUS
		if (plus.os.name === 'Android') {
			plus.android.requestPermissions(
				['android.permission.CAMERA'],
				function(resultObj) {
					console.log('相机权限申请结果:', resultObj)
				},
				function(error) {
					console.error('相机权限申请失败:', error)
				}
			)
		}
		// #endif
	})
</script>

<style scoped>
	.camera-container {
		position: relative;
		width: 100%;
		height: 100vh;
		background-color: #000;
	}

	.camera-preview {
		width: 100%;
		height: 100%;
		position: relative;
	}

	.camera-controls {
		position: absolute;
		bottom: 100px;
		left: 0;
		right: 0;
		display: flex;
		justify-content: space-around;
		padding: 0 20px;
		z-index: 10;
	}

	.camera-controls button {
		background-color: rgba(255, 255, 255, 0.8);
		color: #333;
		border: none;
		border-radius: 20px;
		padding: 10px 20px;
		font-size: 14px;
	}

	.camera-controls button:disabled {
		background-color: rgba(255, 255, 255, 0.3);
		color: #999;
	}

	.status-info {
		position: absolute;
		top: 50px;
		left: 20px;
		right: 20px;
		background-color: rgba(0, 0, 0, 0.7);
		color: #fff;
		padding: 10px;
		border-radius: 5px;
		z-index: 10;
	}

	.status-info text {
		display: block;
		margin-bottom: 5px;
		font-size: 12px;
	}

	.back-button {
		position: absolute;
		top: 50px;
		right: 20px;
		background-color: rgba(0, 0, 0, 0.7);
		color: #fff;
		padding: 10px 20px;
		border-radius: 20px;
		z-index: 10;
	}
</style>