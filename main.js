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

	// 统一 vue2 API Promise 化返回格式与 vue3 保持一致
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

// import {
// 	addPermisionInterceptor,
// 	removePermisionInterceptor
// } from '@/uni_modules/x-perm-apply-instr/js_sdk/index.js'
// addPermisionInterceptor('chooseImage', '当您使用APP时，会在拍照识别、添加宝贝、头像更换时访问相机（摄像头）及相册权限。不授权上述权限，不影响APP其他功能正常使用。', false)


export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif