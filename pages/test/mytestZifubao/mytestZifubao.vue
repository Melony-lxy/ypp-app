<template>
	<view>
		<label class="label-text" @click="gotoXcx">支付宝一个按钮</label>
	</view>
</template>

<script setup>
	import {
		ref,
		computed
	} from 'vue';
	import {
		payScan
	} from '@/api/pay/pay.js';
	const gotoXcx = () => {
		const objData = {
			"pay_scene": "02",
			"time_expire": "20250518235959",
			"limit_pay_type": "NO_CREDIT",
			"terminal_device_data": {
				"device_ip": "",
				"device_icc_id": "",
				"devs_id": "",
				"device_mac": "",
				"device_imei": "",
				"device_gps": "1",
				"device_imsi": "",
				"device_type": "1",
				"device_wifi_mac": ""
			},
			"alipay_data": {
				"store_id": "",
				"extend_params": {
					"hb_fq_seller_percent": "",
					"sys_service_provider_id": "1111111",
					"food_order_type": "qr_order",
					"hb_fq_num": "",
					"industry_reflux_info": "string",
					"parking_id": "123wsx",
					"card_type": ""
				},
				"operator_id": "123213213",
				"alipay_store_id": "",
				"buyer_logon_id": "string",
				"buyer_id": "2088702699908257",
				"product_code": "string",
				"goods_detail": [{
					"goods_name": "汇付",
					"quantity": "20",
					"price": "43.00",
					"goods_id": "12312321",
					"goods_category": "",
					"body": "",
					"categories_tree": "string",
					"show_url": ""
				}],
				"merchant_order_no": "string",
				"seller_id": "string"
			},
			"trans_amt": "0.01",
			"risk_check_data": {
				"base_station": "192.168.1.1",
				"latitude": "33.3",
				"ip_addr": "180.167.105.130",
				"longitude": "33.3"
			},
			"remark": "string",
			"goods_desc": "宇宙帅爆的小帽子",
			"notify_url": "http://www.baidu.com",
			"delay_acct_flag": "N",
			"fq_mer_discount_flag": "N",
			"req_seq_id": "20240621101119466q67qrxlv95wyrt",
			"req_date": "20240621",
			"channel_no": "",
			"term_div_coupon_type": "0",
			"unionpay_data": {},
			"trade_type": "4",
			"huifu_id": "6666000109133323",
			"wx_data": {
				"openid": "",
				"detail": {
					"receipt_id": "20220628132043853798",
					"goods_detail": [{
						"goods_name": "太龙双黄连口服液",
						"wxpay_goods_id": "12235413214070356458058",
						"quantity": "1",
						"price": "43.00",
						"goods_id": "6934572310301"
					}],
					"cost_price": "43.00"
				},
				"sub_appid": "",
				"sub_openid": "olwdr7QY8GTIL2_2QE4CBqzDAE7U",
				"scene_info": {}
			},
			"acct_split_bunch": {
				"acct_infos": [{
					"huifu_id": "6666000109133323",
					"div_amt": "0.10"
				}]
			}
		};
		payScan(objData).then(res => {
			console.log(JSON.stringify(res))
			// 尝试转换为支付宝协议
			// 固定前缀
			let topic = 'alipays://platformapi/startapp?saId=10000007&qrcode=';
			let qrCodeUrl = res.data.qr_code;
			console.log(topic+qrCodeUrl)
			// plus.runtime.openURL(topic + qrCodeUrl, function(error) {
			// 	console.error('打开第三方应用失败: ' + error.message);
			// })
		})
	};
</script>

<style>
	.label-text {
		width: 100rpx;
		height: 100rpx;
		border: 1rpx solid;
		margin-top: 300rpx;
		margin-left: 200rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>