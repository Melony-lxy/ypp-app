import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig(() => {
	return {
		server: {
			port: '3002',
			proxy: {
				//调用mock假数据方便测试
				'^/apibehind/.*(consignRecordIn111|consignDetail111|inDetail111|approveList111|auditList111|approveDetail111|beginApprove111).*': {
					// target: 'https://m1.apifoxmock.com/m1/4941976-4599558-default',
					target: 'http://192.168.1.66:4523/m1/4941976-4599558-default',
					changeOrigin: true,
					rewrite: (path) => path.replace(/^\/apibehind/, ''),
				},
				//调用正常后端上线接口
				'/apibehind': {
					// target: 'https://www.yipinhui.shop/behind',
					target: 'http://1.15.232.172:8080',
					// target: 'http://192.168.1.230:8080',
					changeOrigin: true, // 是否允许跨域
					rewrite: (path) => path.replace(/^\/apibehind/, ''),
				},
			},
		},
		plugins: [
			uni()
		],
	}
})