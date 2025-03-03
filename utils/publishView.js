export default publishPopupView
import { ref, computed } from "vue"
// 是否绑定银行卡
const isAuthenticationBank = computed(() => [2, 3].includes(store.state.user.finishLevel))

const imageZoom = {
	top: '0px',
	left: '0px',
	height: '100%',
	width: '100%'
}

function publishPopupView() {

	//是否绑定银行卡判断
	// console.log('实名认证判断==', isAuthenticationBank.value)

	let screenWidth = plus.screen.resolutionWidth
	let oldScreenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const popupViewWidth = screenWidth
	// if (screenHeight / screenWidth < 2) {
	// 	screenWidth = screenHeight / 2;
	// }
	const rate = screenWidth / 750
	const popupViewHeight = 400 * rate

	// const viewContentPadding = 20
	// const viewContentWidth = parseInt(popupViewWidth - (viewContentPadding * 2))
	let maskPublish = new plus.nativeObj.View('maskPublish', {
		...imageZoom,
		backgroundColor: 'rgba(0,0,0,0.3)'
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
			// console.log('求购')
			maskPublish.hide()
			popupView.hide()
			uni.showToast({
				icon: 'none',
				title: '该功能暂未开放敬请期待…'
			})
		}
		if (clientX >= 526 * rate && clientX <= 608 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
			// console.log('出售')
			maskPublish.hide()
			popupView.hide()
			uni.navigateTo({
				url: '/pages/information/MyPublish/detail?orderType=1'
			})
		}
		if (clientX >= 340 * rate && clientX <= 420 * rate && clientY >= 302 * rate && clientY <= 332 * rate) {
			// console.log('关闭。。。。。。')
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
	let oldScreenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	console.log('宽：' + screenWidth)
	console.log('高：' + screenHeight)
	if (screenHeight / screenWidth < 2) {
		screenWidth = screenHeight / 2;
	}
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 1106 * rate
	// const popupViewHeight = screenHeight

	let maskPublish = new plus.nativeObj.View('maskPublish', {
		...imageZoom,
		backgroundColor: 'rgba(0,0,0,0.3)'
	})


	let popupView = new plus.nativeObj.View("popupView", {
		tag: 'rect',
		bottom: 240 * rate + 'px',
		left: (oldScreenWidth - popupViewWidth) / 2 + 'px',
		height: popupViewHeight + 'px',
		width: popupViewWidth + 'px'
	})

	popupView.drawBitmap(
		'/static/images/tabbar/tip_background.png', imageZoom, {
			top: '0px',
			left: '0px',
			width: 750 * rate + 'px',
			height: 1106 * rate + 'px'
		});


	popupView.drawRect({
		color: "#FFC400",
		radius: 50 * rate + 'px'
	}, {
		top: 738 * rate + 'px',
		left: 180 * rate + 'px',
		height: 84 * rate + 'px',
		width: 390 * rate + 'px'
	})


	const blackFont26 = {
		color: '#353741',
		family: 'PingFangSC, PingFang SC',
		size: 26 * rate + 'px',
		weight: 'normal'
	}
	const whiteFont30 = {
		color: '#FFFFFF',
		family: 'PingFangSC, PingFang SC',
		size: 30 * rate + 'px',
		weight: 'normal'
	}

	popupView.drawText('好的', {
		top: 764 * rate + 'px',
		left: 346 * rate + 'px',
		width: 60 * rate + 'px',
		height: 30 * rate + 'px'
	}, whiteFont30);

	popupView.drawText('下次打开不再提醒', {
		top: 850 * rate + 'px',
		left: 286 * rate + 'px',
		width: 208 * rate + 'px',
		height: 36 * rate + 'px'
	}, blackFont26);

	let urlImage = '/static/images/login/xieyi_unselect.png';
	// 这个selectId存在就重绘，不存在就新增
	popupView.drawBitmap(
		urlImage, imageZoom, {
			top: 856 * rate + 'px',
			left: 256 * rate + 'px',
			width: 26 * rate + 'px',
			height: 26 * rate + 'px'
		}, 'selectId');



	popupView.addEventListener("click", e => {
		var clientX = e.clientX; // 在View控件中的X坐标
		var clientY = e.clientY; // 在View控件中的Y坐标

		if (clientX >= 180 * rate && clientX <= 570 * rate && clientY >= 738 * rate && clientY <= 822 * rate) {
			// console.log('好的')
			maskPublish.hide()
			popupView.hide()
		}
		if (clientX >= 256 * rate && clientX <= 494 * rate && clientY >= 850 * rate && clientY <= 886 * rate) {
			// console.log('关闭。。。。。。')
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
					top: 856 * rate + 'px',
					left: 256 * rate + 'px',
					width: 26 * rate + 'px',
					height: 26 * rate + 'px'
				}, 'selectId');
		}
	})
	maskPublish.show()
	popupView.show()

}