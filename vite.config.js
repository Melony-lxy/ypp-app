import {
	defineConfig
} from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig(() => {
	return {
		server: {
			port: '3002',
			// host: '192.168.1.20',
			proxy: {
				'/apibehind': {
					target: 'https://www.yipinhui.shop/behind', // 后端接口地址
					changeOrigin: true, // 是否允许跨域
					rewrite: (path) => path.replace(/^\/apibehind/, ''), // 去掉 /api 前缀
				},
			},
		},
		plugins: [
			uni()
		],
	}
})