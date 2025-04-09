import App from './App'


// #ifndef VUE3
import Vue from 'vue'
Vue.config.productionTip = false
App.mpType = 'app'


try {
	function isPromise(obj) {
		return (
			!!obj &&
			(typeof obj === "object" || typeof obj === "function") &&
			typeof obj.then === "function"
		);
	}

	uni.addInterceptor({
		returnValue(res) {
			if (!isPromise(res)) {
				return res;
			}
			return new Promise((resolve, reject) => {
				res.then((res) => {
					if (res[0]) {
						reject(res[0]);
					} else {
						resolve(res[1]);
					}
				});
			});
		},
	});
} catch (error) {}

const app = new Vue({
	...App
})
app.$mount()
// #endif



// #ifdef VUE3
import {
	createSSRApp
} from 'vue'



import { addPermisionInterceptor, removePermisionInterceptor } from '@/uni_modules/x-perm-apply-instr/js_sdk/index.js'
addPermisionInterceptor('chooseImage', '当您使用APP时，会在拍照识别、添加宝贝、头像更换时访问相机（摄像头）及相册权限。不授权上述权限，不影响APP其他功能正常使用。', false)
// addPermisionInterceptor('chooseVideo', '为了发布信息图片视频等, 我们需要申请您设备的相机和存储权限。不授权上述权限，不影响APP其他功能正常使用。')
addPermisionInterceptor('saveImageToPhotosAlbum', '为了保存图片到手机相册, 我们需要申请您设备的存储权限。不授权上述权限，不影响APP其他功能正常使用。')
// addPermisionInterceptor('getLocation', '为了根据您的位置展示信息, 我们需要申请您设备的位置权限。不授权上述权限，不影响APP其他功能正常使用。')
addPermisionInterceptor('makePhoneCall', '为了更方便地为您提供售后服务，点击客服电话时将访问拨打电话权限。不授权上述权限，不影响APP其他功能正常使用。')
addPermisionInterceptor('getRecorderManager', '为了使用语言消息功能等, 我们需要申请您设备的麦克风权限。不授权上述权限，不影响APP其他功能正常使用。')
// addPermisionInterceptor('startLocationUpdate', '为了根据您的位置展示信息, 我们需要申请您设备的位置权限。不授权上述权限，不影响APP其他功能正常使用。')
// addPermisionInterceptor('scanCode', '为了识别二维码信息, 我们需要申请您设备的相机权限。不授权上述权限，不影响APP其他功能正常使用。')

export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif