// 应用全局配置
const config = {

	// #ifdef APP-PLUS||APP-HARMONY
	//测试环境url地址
	// baseUrl: 'http://1.15.232.172:8080',
	//正式环境url地址
	baseUrl: 'https://yipinhui.shop/behind',
	// #endif

	// #ifdef H5
	baseUrl: '/apibehind',
	// #endif

	// 应用信息
	appInfo: {
		name: "艺品品",
		appVersion: "1.8.3",
		apiVersion: "1.2.1",
		packageName: "io.dcloud.UNIF957C85",
		appleAppId: "id6670428854",
		yybAppId: "1112334947",
		logo: "/static/logo.png",
		site_url: "https://yipinhui.shop",
		invite_url: "https://www.yipinhui.shop/jump_download.html",
		SDKAppID: 1600042933,
		appKey: 'quDiHq7bfrewaKul5ZGbJLQ9QgnafK6B2zErBC1au0pWaEp10wfV9WujZtZeodwU',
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
				url: "https://www.yipinhui.shop/buyer_seller_greement.html"
			},
			{
				title: "保证金说明",
				url: "https://www.yipinhui.shop/margin_statement.html"
			},
			{
				title: "发货说明",
				url: "https://www.yipinhui.shop/shipping_instructions.html"
			},
			{
				title: "寄售仓库规则",
				url: "https://mp.weixin.qq.com/s/ZABObhC2iUoW1Ix397kGSQ"
			},
			{
				title: "寄售交易规则",
				url: "https://mp.weixin.qq.com/s/6G_fGZHnNyC1e2uqJUAjfw"
			}
		]
	}
}

export default config