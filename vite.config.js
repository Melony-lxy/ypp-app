import {
	defineConfig
} from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig(() => {
	return {
		server: {
			port: '3002',
			host: '192.168.1.88',
			// host: '192.168.1.84',
			// host: '192.168.1.88',
			host: '192.168.1.84',
			proxy: {
				'/apibehind': {
					// target: 'https://www.yipinhui.shop/behind', 
					target: 'http://1.15.232.172:8080', 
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