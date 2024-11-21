// 应用全局配置
const config = {
	//正式环境url地址
	baseUrl: 'https://yipinhui.shop/behind',
	//本地url地址
	// baseUrl: 'http://192.168.1.20:8080',
	// baseUrl: 'http://192.168.1.61:8080',
	// 应用信息
	appInfo: {
		// 应用名称
		name: "ypp-app-vue3",
		// 应用版本
		// version: "1.0.0",
		deviceType: "Android",
		appVersion: "1.0.1",
		apiVersion: "1.2.1",
		deviceId: "",
		// 应用logo
		logo: "/static/logo.png",
		// 官方网站
		site_url: "http://ruoyi.vip",
		// 政策协议
		agreements: [{
				title: "用户协议",
				url: "https://www.yipinhui.shop/user_agreement.html"
			},
			{
				title: "隐私协议",
				url: "https://www.yipinhui.shop/privacy_policy.html"
			},
			{
				title: "共创会员协议",
				url: "https://www.yipinhui.shop/member_policy.html"
			},
			{
				title: "账号注销协议",
				url: "https://www.yipinhui.shop/user_destory_agreement.html"
			},
			{
				title: "双方买卖协议",
				url: "https://www.yipinhui.shop/user_agreement.html"
			}
		]
	}
}

export default config