export default publishPopupView
import store from '@/store'
import { ref, computed } from "vue"
const ifLogin = computed(() => store.state.user.ifLogin)
// 是否绑定银行卡
const isAuthenticationBank = computed(() => [2,3].includes(store.state.user.finishLevel))

const imageZoom = {
	top: '0px',
	left: '0px',
	height: '100%',
	width: '100%'
}

function publishPopupView() {
	// 是否登录判断
	if (!ifLogin.value) {
		uni.reLaunch({
			url: '/pages/login?tabNum=2'
		})
		return
	}

	//是否绑定银行卡判断
	// console.log('实名认证判断==', isAuthenticationBank.value)

	let screenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 400 * rate

	// const viewContentPadding = 20
	// const viewContentWidth = parseInt(popupViewWidth - (viewContentPadding * 2))
	let maskPublish = new plus.nativeObj.View('maskPublish', {
		...imageZoom,
		backgroundColor: 'rgba(0,0,0,0.5)'
	})


	let popupView = new plus.nativeObj.View("popupView", {
		tag: 'rect',
		bottom: '0' + 'px',
		height: popupViewHeight + 'px',
		width: popupViewWidth + 'px'
	})
	popupView.drawRect({
		color: "#FFFFFF",
		radius: popupViewWidth * 3 + 'px'
	}, {
		top: '0' + 'px',
		left: '-' + popupViewWidth + 'px',
		height: popupViewWidth * 3 + 'px',
		width: popupViewWidth * 3 + 'px'
	})

	popupView.drawBitmap(
		'/static/images/tabbar/buy.png', imageZoom, {
			top: 110 * rate + 'px',
			left: 146 * rate + 'px',
			width: 80 * rate + 'px',
			height: 80 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/tabbar/sell.png', imageZoom, {
			top: 110 * rate + 'px',
			right: 146 * rate + 'px',
			width: 80 * rate + 'px',
			height: 80 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/head/close.png', imageZoom, {
			bottom: 68 * rate + 'px',
			left: 360 * rate + 'px',
			width: 30 * rate + 'px',
			height: 30 * rate + 'px'
		});

	popupView.drawText('求购', {
		top: 196 * rate + 'px',
		left: 158 * rate + 'px',
		width: 60 * rate + 'px',
		height: 30 * rate + 'px'
	}, {
		color: '#000000',
		family: 'PingFangSC, PingFang SC',
		size: 28 * rate + 'px',
		weight: 'normal'
	});
	popupView.drawText('出售', {
		top: 196 * rate + 'px',
		right: 158 * rate + 'px',
		width: 60 * rate + 'px',
		height: 30 * rate + 'px'
	}, {
		color: '#000000',
		family: 'PingFangSC, PingFang SC',
		size: 28 * rate + 'px',
		weight: 'normal'
	});

	popupView.addEventListener("click", e => {
		// console.log(JSON.stringify(e))
		var clientX = e.clientX; // 在View控件中的X坐标
		var clientY = e.clientY; // 在View控件中的Y坐标

		if (clientX >= 146 * rate && clientX <= 226 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
			console.log('求购')
			maskPublish.hide()
			popupView.hide()
			uni.showToast({
				icon: 'none',
				title: '该功能暂未开放敬请期待…'
			})
		}
		if (clientX >= 526 * rate && clientX <= 608 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
			console.log('出售')
			maskPublish.hide()
			popupView.hide()
			uni.navigateTo({
				url: '/pages/information/MyPublish/detail?orderType=1'
			})
		}
		if (clientX >= 340 * rate && clientX <= 420 * rate && clientY >= 302 * rate && clientY <= 332 * rate) {
			console.log('关闭。。。。。。')
			maskPublish.hide()
			popupView.hide()
		}
	})
	maskPublish.show();
	popupView.show();

	let ifSelect = uni.getStorageSync('open_tip') || 0;
	if (ifSelect == 0) {
		publishPopupTipView();
	}

}

function publishPopupTipView() {

	let screenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 1190 * rate

	let maskPublish = new plus.nativeObj.View('maskPublish', {
		...imageZoom,
		backgroundColor: 'rgba(0,0,0,0.8)'
	})


	let popupView = new plus.nativeObj.View("popupView", {
		tag: 'rect',
		bottom: 240 * rate + 'px',
		height: popupViewHeight + 'px',
		width: popupViewWidth + 'px'
	})

	popupView.drawBitmap(
		'/static/images/tabbar/tip_background.png', imageZoom, {
			top: '0px',
			left: '0px',
			width: 750 * rate + 'px',
			height: 1190 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/tabbar/ptfysm.png', imageZoom, {
			top: 376 * rate + 'px',
			left: 250 * rate + 'px',
			width: 246 * rate + 'px',
			height: 40 * rate + 'px'
		});

	popupView.drawRect({
		color: "#FFC400",
		radius: 50 * rate + 'px'
	}, {
		top: 764 * rate + 'px',
		left: 180 * rate + 'px',
		height: 84 * rate + 'px',
		width: 390 * rate + 'px'
	})


	const blackBoldFont = {
		color: ' #353741',
		family: 'PingFangSC, PingFang SC',
		size: 28 * rate + 'px',
		weight: 'bold'
	}

	const blackFont = {
		color: '#353741',
		family: 'PingFangSC, PingFang SC',
		size: 28 * rate + 'px',
		weight: 'normal'
	}
	const blackFont26 = {
		color: '#353741',
		family: 'PingFangSC, PingFang SC',
		size: 26 * rate + 'px',
		weight: 'normal'
	}
	const whiteFont30 = {
		color: '#FFFFFF;',
		family: 'PingFangSC, PingFang SC',
		size: 30 * rate + 'px',
		weight: 'normal'
	}

	const redFont = {
		color: '#FF5500',
		family: 'PingFangSC, PingFang SC',
		size: 28 * rate + 'px',
		weight: 'normal'
	}

	popupView.drawBitmap(
		'/static/images/tabbar/tip_juxing.png', imageZoom, {
			top: 456 * rate + 'px',
			left: 130 * rate + 'px',
			width: 108 * rate + 'px',
			height: 10 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/tabbar/tip_juxing.png', imageZoom, {
			top: 508 * rate + 'px',
			left: 130 * rate + 'px',
			width: 108 * rate + 'px',
			height: 10 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/tabbar/tip_juxing.png', imageZoom, {
			top: 560 * rate + 'px',
			left: 130 * rate + 'px',
			width: 108 * rate + 'px',
			height: 10 * rate + 'px'
		});

	popupView.drawText('发布费用：', {
		top: 438 * rate + 'px',
		left: 132 * rate + 'px',
		width: 140 * rate + 'px',
		height: 28 * rate + 'px'
	}, blackBoldFont);

	popupView.drawText('提现费用：', {
		top: 490 * rate + 'px',
		left: 132 * rate + 'px',
		width: 140 * rate + 'px',
		height: 28 * rate + 'px'
	}, blackBoldFont);

	popupView.drawText('交易费用：', {
		top: 542 * rate + 'px',
		left: 132 * rate + 'px',
		width: 140 * rate + 'px',
		height: 28 * rate + 'px'
	}, blackBoldFont);

	popupView.drawText('免费', {
		top: 438 * rate + 'px',
		left: 264 * rate + 'px',
		width: 56 * rate + 'px',
		height: 28 * rate + 'px'
	}, redFont);

	popupView.drawText('免费', {
		top: 490 * rate + 'px',
		left: 264 * rate + 'px',
		width: 56 * rate + 'px',
		height: 28 * rate + 'px'
	}, redFont);

	popupView.drawBitmap(
		'/static/images/tabbar/dui_red.png', imageZoom, {
			top: 438 * rate + 'px',
			left: 326 * rate + 'px',
			width: 32 * rate + 'px',
			height: 28 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/tabbar/dui_red.png', imageZoom, {
			top: 490 * rate + 'px',
			left: 326 * rate + 'px',
			width: 32 * rate + 'px',
			height: 28 * rate + 'px'
		});

	popupView.drawText('2025年3月31日之前所有用户享受SVIP会员的礼遇', {
		top: 580 * rate + 'px',
		left: 132 * rate + 'px',
		width: 484 * rate + 'px',
		height: 80 * rate + 'px'
	}, { ...redFont, whiteSpace: 'normal', align: 'left', verticalAlign: 'top' });
	popupView.drawText('0.25%', {
		top: 658 * rate + 'px',
		right: 302 * rate + 'px',
		width: 92 * rate + 'px',
		height: 44 * rate + 'px'
	}, redFont);
	popupView.drawText('0.5%', {
		top: 702 * rate + 'px',
		right: 302 * rate + 'px',
		width: 92 * rate + 'px',
		height: 44 * rate + 'px'
	}, redFont);

	popupView.drawText('SVIP会员手续费：', {
		top: 658 * rate + 'px',
		left: 132 * rate + 'px',
		width: 224 * rate + 'px',
		height: 44 * rate + 'px'
	}, blackFont);
	popupView.drawText('普通会员手续费：', {
		top: 702 * rate + 'px',
		left: 132 * rate + 'px',
		width: 224 * rate + 'px',
		height: 44 * rate + 'px'
	}, blackFont);

	popupView.drawText('好的', {
		top: 790 * rate + 'px',
		left: 346 * rate + 'px',
		width: 60 * rate + 'px',
		height: 30 * rate + 'px'
	}, whiteFont30);

	popupView.drawText('下次打开不再提醒', {
		top: 872 * rate + 'px',
		left: 276 * rate + 'px',
		width: 208 * rate + 'px',
		height: 36 * rate + 'px'
	}, blackFont26);

	let urlImage = '/static/images/login/xieyi_unselect.png';
	// 这个selectId存在就重绘，不存在就新增
	popupView.drawBitmap(
		urlImage, imageZoom, {
			top: 878 * rate + 'px',
			left: 246 * rate + 'px',
			width: 26 * rate + 'px',
			height: 26 * rate + 'px'
		}, 'selectId');



	popupView.addEventListener("click", e => {
		var clientX = e.clientX; // 在View控件中的X坐标
		var clientY = e.clientY; // 在View控件中的Y坐标

		if (clientX >= 180 * rate && clientX <= 570 * rate && clientY >= 764 * rate && clientY <= 848 * rate) {
			console.log('好的')
			maskPublish.hide()
			popupView.hide()
		}
		if (clientX >= 246 * rate && clientX <= 484 * rate && clientY >= 872 * rate && clientY <= 908 * rate) {
			console.log('关闭。。。。。。')
			let ifSelect = uni.getStorageSync('open_tip') || 0;
			if (ifSelect == 0) {
				// console.log('进来000')
				urlImage = '/static/images/login/xieyi_.png';
				uni.setStorageSync('open_tip', 1);
			} else {
				// console.log('进来111')
				urlImage = '/static/images/login/xieyi_unselect.png';
				uni.setStorageSync('open_tip', 0);
			}
			popupView.drawBitmap(
				urlImage, imageZoom, {
					top: 878 * rate + 'px',
					left: 246 * rate + 'px',
					width: 26 * rate + 'px',
					height: 26 * rate + 'px'
				}, 'selectId');
		}
	})
	maskPublish.show()
	popupView.show()

}