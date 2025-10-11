<template>
	<view class="container">
		<button @click="clickShare">分享</button>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad, onUnload, onBackPress } from "@dcloudio/uni-app"
	import { uploadToCloud } from '@/utils/uploadHelper';

	const clickShare = async () => {
		const res = await uni.request({
			url: '/aaa/yipinpin_com/regionsEnum.js'
		});
		// 使用配置
		console.log('远程配置:', res.data);
	};




	// ios登录
	const aaa = {
		"authResult": {
			"access_token": "eyJraWQiOiJZUXJxZE1ENGJxIiwiYWxnIjoiUlMyNTYifQ.eyJpc3MiOiJodHRwczovL2FwcGxlaWQuYXBwbGUuY29tIiwiYXVkIjoiY29tLnlwcC5jaGluYS55cHAiLCJleHAiOjE3NjAwNzY5NjksImlhdCI6MTc1OTk5MDU2OSwic3ViIjoiMDAxMjUyLmQzZDg5ZmQxZGZjNDRhYzZhNmY3OGI5NWFhY2NmZTU0LjA2MTYiLCJjX2hhc2giOiJzZWQ2VzlZalM4Mlc3Y2hzcDJXZjh3IiwiZW1haWwiOiI1aDJnODVjZmc1QHByaXZhdGVyZWxheS5hcHBsZWlkLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJhdXRoX3RpbWUiOjE3NTk5OTA1NjksIm5vbmNlX3N1cHBvcnRlZCI6dHJ1ZSwicmVhbF91c2VyX3N0YXR1cyI6Mn0.c0c3HSFq5b_WgRnGQn06p62ur5CROOI1vXpDXJUulgeCYHeEybErjw9QD86RAs8GhsmadhdJeFpjGAzc_QpYmCtI29Hb73abMbRipi9nlz3v8TbpxhYsJ2IwUi3uPcpOn121W1Qbb4NWr64XOo3cy4OKR31ZzNtWQgP390qXoWf8e657VaooLg30_h9xy5s3g_C6B7paoDBZ_iMLcTaJgG2SUHqrvx-r8rfvB-YgwkWyfWBQfoXsC_sa7gkEFOdN146XP541GmzZuEM47HjZRVIdFMBGGWgBRYQ4c4An1AeH_9r49tmjagLcBh_2FyFppZMozV6ytTpQDEiCXkWArw",
			"openid": "001252.d3d89fd1dfc44ac6a6f78b95aaccfe54.0616"
		},
		"appleInfo": {
			"authorizationCode": "ca771ca9bf8d64f65bc560099b589862e.0.srsvs.gZ2ok6SjQJdAJH0nZzwQDg",
			"email": "5h2g85cfg5@privaterelay.appleid.com",
			"fullName": { "familyName": "Wang", "giveName": "Alfred", "givenName": "Alfred" },
			"identityToken": "eyJraWQiOiJZUXJxZE1ENGJxIiwiYWxnIjoiUlMyNTYifQ.eyJpc3MiOiJodHRwczovL2FwcGxlaWQuYXBwbGUuY29tIiwiYXVkIjoiY29tLnlwcC5jaGluYS55cHAiLCJleHAiOjE3NjAwNzY5NjksImlhdCI6MTc1OTk5MDU2OSwic3ViIjoiMDAxMjUyLmQzZDg5ZmQxZGZjNDRhYzZhNmY3OGI5NWFhY2NmZTU0LjA2MTYiLCJjX2hhc2giOiJzZWQ2VzlZalM4Mlc3Y2hzcDJXZjh3IiwiZW1haWwiOiI1aDJnODVjZmc1QHByaXZhdGVyZWxheS5hcHBsZWlkLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJhdXRoX3RpbWUiOjE3NTk5OTA1NjksIm5vbmNlX3N1cHBvcnRlZCI6dHJ1ZSwicmVhbF91c2VyX3N0YXR1cyI6Mn0.c0c3HSFq5b_WgRnGQn06p62ur5CROOI1vXpDXJUulgeCYHeEybErjw9QD86RAs8GhsmadhdJeFpjGAzc_QpYmCtI29Hb73abMbRipi9nlz3v8TbpxhYsJ2IwUi3uPcpOn121W1Qbb4NWr64XOo3cy4OKR31ZzNtWQgP390qXoWf8e657VaooLg30_h9xy5s3g_C6B7paoDBZ_iMLcTaJgG2SUHqrvx-r8rfvB-YgwkWyfWBQfoXsC_sa7gkEFOdN146XP541GmzZuEM47HjZRVIdFMBGGWgBRYQ4c4An1AeH_9r49tmjagLcBh_2FyFppZMozV6ytTpQDEiCXkWArw",
			"realUserStatus": 2,
			"user": "001252.d3d89fd1dfc44ac6a6f78b95aaccfe54.0616"
		},
		"errMsg": "login:ok"
	};
	// ios获取用户信息
	const bbb = {
		"userInfo": {
			"openId": "001252.d3d89fd1dfc44ac6a6f78b95aaccfe54.0616",
			"fullName": {
				"familyName": "Wang",
				"giveName": "Alfred",
				"givenName": "Alfred"
			},
			"email": "5h2g85cfg5@privaterelay.appleid.com",
			"authorizationCode": "ca771ca9bf8d64f65bc560099b589862e.0.srsvs.gZ2ok6SjQJdAJH0nZzwQDg",
			"identityToken": "eyJraWQiOiJZUXJxZE1ENGJxIiwiYWxnIjoiUlMyNTYifQ.eyJpc3MiOiJodHRwczovL2FwcGxlaWQuYXBwbGUuY29tIiwiYXVkIjoiY29tLnlwcC5jaGluYS55cHAiLCJleHAiOjE3NjAwNzY5NjksImlhdCI6MTc1OTk5MDU2OSwic3ViIjoiMDAxMjUyLmQzZDg5ZmQxZGZjNDRhYzZhNmY3OGI5NWFhY2NmZTU0LjA2MTYiLCJjX2hhc2giOiJzZWQ2VzlZalM4Mlc3Y2hzcDJXZjh3IiwiZW1haWwiOiI1aDJnODVjZmc1QHByaXZhdGVyZWxheS5hcHBsZWlkLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJhdXRoX3RpbWUiOjE3NTk5OTA1NjksIm5vbmNlX3N1cHBvcnRlZCI6dHJ1ZSwicmVhbF91c2VyX3N0YXR1cyI6Mn0.c0c3HSFq5b_WgRnGQn06p62ur5CROOI1vXpDXJUulgeCYHeEybErjw9QD86RAs8GhsmadhdJeFpjGAzc_QpYmCtI29Hb73abMbRipi9nlz3v8TbpxhYsJ2IwUi3uPcpOn121W1Qbb4NWr64XOo3cy4OKR31ZzNtWQgP390qXoWf8e657VaooLg30_h9xy5s3g_C6B7paoDBZ_iMLcTaJgG2SUHqrvx-r8rfvB-YgwkWyfWBQfoXsC_sa7gkEFOdN146XP541GmzZuEM47HjZRVIdFMBGGWgBRYQ4c4An1AeH_9r49tmjagLcBh_2FyFppZMozV6ytTpQDEiCXkWArw",
			"realUserStatus": 2
		},
		"errMsg": "getUserInfo:ok"
	};


	// 微信登录
	const ccc = {
		"authResult": {
			"access_token": "96_JsDiWY4bqFZERLFb9C2NeSPcFxcpBDjEiF6FEiJZnhpdxyGsUGkXzcSNQbpounESJH4xgxuTkI9xbaUGY-amNydB6R7COT9_hy-569_KLjs",
			"expires_in": 7200,
			"refresh_token": "96_jZucOB2zEUaLi8jsdNFbsEqJEqnqjksyKMMpCDvDRvVJqP8VitCzZJE18xPGp76wNRlvDFuU17s9jeD31LQQRk9euqJfTm30TQInNl5NJtg",
			"openid": "oCKXN67DKb4dERx0R0XZ4M2VQ5hw",
			"scope": "snsapi_userinfo",
			"unionid": "oIe4g6623N2VsRod7bSBSZhHn6Yk"
		},
		"errMsg": "login:ok"
	}
	
	
	// 微信获取用户信息
	const ddd = {
		"userInfo": {
			"openId": "oCKXN67DKb4dERx0R0XZ4M2VQ5hw",
			"nickName": "下里巴人",
			"gender": 0,
			"city": "",
			"province": "",
			"country": "",
			"avatarUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/6vkMDYqhY4fXP6SdRxR0QggtdUuUsLZlJM5iav6AicZ7MZ2EA6nVDykPXmMnEjud2njr8gJuB4OMBkhKzvjdnT852gTzsE9C0iakq0T0RxL2kw/132",
			"unionId": "oIe4g6623N2VsRod7bSBSZhHn6Yk"
		},
		"errMsg": "getUserInfo:ok"
	}
</script>
<style scoped lang="scss">
	.container {
		width: 750rpx;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: PingFangSC, PingFang SC;
		overflow: hidden;
		background: #F8F8F8;
		align-items: center;
		justify-content: center;
	}
</style>