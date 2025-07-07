<template>
	<view class="container">
		<!-- 摄像头预览容器 -->
		<view id="camera-container" class="camera-preview"></view>

		<!-- 操作按钮区域 -->
		<view class="button-group">
			<button @click="toggleGuide" class="action-btn">{{ showGuide ? '隐藏提示' : '显示提示' }}</button>
			<button @click="takePhoto" class="action-btn">拍照</button>
			<button @click="switchCamera" class="action-btn">切换摄像头</button>
		</view>

		<!-- 身份证拍摄指南提示框 -->
		<view class="overlay-guide" v-if="showGuide">
			<view class="guide-box">
				<view class="guide-title">身份证拍摄指南</view>
				<view class="guide-text">请将身份证放入下方框内</view>
				<view class="id-card-frame"></view>
				<view class="guide-tips">• 保持身份证平整</view>
				<view class="guide-tips">• 避免反光和阴影</view>
				<view class="guide-tips">• 确保所有信息清晰可见</view>
			</view>
		</view>

		<!-- 拍照结果预览 -->
		<view class="photo-preview" v-if="photoPath">
			<image :src="photoPath" mode="aspectFit"></image>
			<button @click="photoPath = ''" class="preview-btn">返回拍摄</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showGuide: true,
				camera: null,
				surfaceView: null,
				frameLayout: null,
				cameraId: 0, // 0表示后置摄像头，1表示前置摄像头
				photoPath: ''
			}
		},
		onLoad() {
			// 动态申请摄像头权限
			this.requestCameraPermission();
		},
		onReady() {
			this.initCamera();
		},
		beforeDestroy() {
			this.releaseCamera();
		},
		methods: {
			// 请求摄像头权限
			requestCameraPermission() {
				plus.android.requestPermissions(['android.permission.CAMERA'],
					(e) => {
						if (e.denied.length > 0) {
							uni.showModal({
								title: '权限提示',
								content: '需要摄像头权限才能使用此功能',
								confirmText: '去设置',
								success: (res) => {
									if (res.confirm) {
										plus.runtime.openSettings();
									}
								}
							});
						}
					},
					(e) => {
						console.log('权限申请结果:', e);
					}
				);
			},

			// 初始化摄像头
			initCamera() {
				if (plus.os.name !== 'Android') {
					uni.showToast({ title: '此功能仅支持Android设备', icon: 'none' });
					return;
				}

				// 导入必要的Android类
				const Camera = plus.android.importClass('android.hardware.Camera');
				const SurfaceView = plus.android.importClass('android.view.SurfaceView');
				const FrameLayout = plus.android.importClass('android.widget.FrameLayout');
				const LayoutParams = plus.android.importClass('android.view.ViewGroup$LayoutParams');

				// 获取主Activity
				const main = plus.android.runtimeMainActivity();

				// 创建FrameLayout作为根布局
				this.frameLayout = new FrameLayout(main);
				const layoutParams = new LayoutParams(
					LayoutParams.MATCH_PARENT,
					LayoutParams.MATCH_PARENT
				);
				main.setContentView(this.frameLayout, layoutParams);

				// 创建SurfaceView用于摄像头预览
				this.surfaceView = new SurfaceView(main);
				this.frameLayout.addView(this.surfaceView);

				// 打开摄像头
				this.openCamera(this.cameraId);

				// 将SurfaceView关联到UniApp的DOM
				const cameraContainer = uni.createSelectorQuery().select('#camera-container');
				cameraContainer.fields({
					node: true,
					size: true
				}, (res) => {
					res.node.appendChild(this.frameLayout);
				}).exec();
			},

			// 打开指定摄像头
			openCamera(cameraId) {
				const Camera = plus.android.importClass('android.hardware.Camera');

				// 先释放已有摄像头
				if (this.camera) {
					this.camera.stopPreview();
					this.camera.release();
				}

				// 打开指定摄像头
				this.camera = Camera.open(cameraId);

				// 设置摄像头参数
				const params = this.camera.getParameters();
				params.setFocusMode(Camera.Parameters.FOCUS_MODE_CONTINUOUS_PICTURE);
				this.camera.setParameters(params);

				// 设置摄像头方向（竖屏）
				this.camera.setDisplayOrientation(90);

				// 设置SurfaceHolder回调
				const holder = this.surfaceView.getHolder();
				plus.android.implements(holder, 'android.view.SurfaceHolder.Callback', {
					surfaceCreated: (holder) => {
						try {
							this.camera.setPreviewDisplay(holder);
							this.camera.startPreview();
						} catch (e) {
							console.error('摄像头预览失败:', e);
						}
					},
					surfaceChanged: (holder, format, width, height) => {
						// 可以在这里调整预览尺寸
					},
					surfaceDestroyed: (holder) => {
						// 释放资源
					}
				});
			},

			// 拍照
			takePhoto() {
				if (!this.camera) return;

				const Camera = plus.android.importClass('android.hardware.Camera');

				this.camera.takePicture(null, null, new plus.android.implements('android.hardware.Camera.PictureCallback', {
					onPictureTaken: (data, camera) => {
						// 保存照片到临时文件
						const filePath = plus.io.convertLocalFileSystemURL(`_doc/camera_${Date.now()}.jpg`);
						plus.io.resolveLocalFileSystemURL(filePath, (entry) => {
							entry.createWriter((writer) => {
								writer.write(data);
								writer.onwriteend = () => {
									this.photoPath = filePath;
									// 重新启动预览
									this.camera.startPreview();
								};
							});
						});
					}
				}));
			},

			// 切换摄像头
			switchCamera() {
				this.cameraId = this.cameraId === 0 ? 1 : 0;
				this.openCamera(this.cameraId);
			},

			// 显示/隐藏提示框
			toggleGuide() {
				this.showGuide = !this.showGuide;
			},

			// 释放摄像头资源
			releaseCamera() {
				if (this.camera) {
					this.camera.stopPreview();
					this.camera.release();
					this.camera = null;
				}
				if (this.frameLayout) {
					const main = plus.android.runtimeMainActivity();
					main.removeContentView(this.frameLayout);
					this.frameLayout = null;
				}
			}
		}
	}
</script>

<style>
	.container {
		position: relative;
		width: 100%;
		height: 100vh;
		overflow: hidden;
	}

	.camera-preview {
		position: absolute;
		width: 100%;
		height: 100%;
		z-index: 1;
	}

	.button-group {
		position: absolute;
		bottom: 30px;
		left: 0;
		right: 0;
		display: flex;
		justify-content: space-around;
		z-index: 3;
	}

	.action-btn {
		background-color: rgba(0, 0, 0, 0.5);
		color: white;
		border: none;
		padding: 10px 20px;
		border-radius: 20px;
		font-size: 14px;
	}

	.overlay-guide {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.7);
		z-index: 2;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.guide-box {
		background-color: #fff;
		padding: 25px;
		border-radius: 10px;
		width: 85%;
		max-width: 300px;
	}

	.guide-title {
		font-size: 18px;
		font-weight: bold;
		text-align: center;
		margin-bottom: 10px;
		color: #333;
	}

	.guide-text {
		font-size: 15px;
		text-align: center;
		margin-bottom: 15px;
		color: #666;
	}

	.id-card-frame {
		width: 100%;
		height: 180px;
		border: 2px dashed #1890ff;
		margin: 15px 0;
		border-radius: 5px;
	}

	.guide-tips {
		font-size: 13px;
		color: #666;
		margin: 5px 0;
		padding-left: 15px;
		position: relative;
	}

	.guide-tips:before {
		content: "•";
		position: absolute;
		left: 0;
	}

	.photo-preview {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: #000;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.photo-preview image {
		width: 100%;
		height: 80%;
	}

	.preview-btn {
		margin-top: 20px;
		background-color: #1890ff;
		color: white;
		border: none;
		padding: 10px 30px;
		border-radius: 20px;
	}
</style>