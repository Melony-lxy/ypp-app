export default publishPopupView
import store from '@/store'
import { ref, computed } from "vue"
const ifLogin = computed(() => store.state.user.ifLogin)
// 是否绑定银行卡
const isAuthenticationBank =  computed(() => store.state.user.finishLevel === 2)

function publishPopupView() {
	// 是否登录判断
	if (!ifLogin.value) {
		uni.reLaunch({
			url: '/pages/login?tabNum=2'
		})
		return
	}
	
	//是否绑定银行卡判断
	console.log('实名认证判断==',isAuthenticationBank.value)
	
	let screenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 400 * rate

	// const viewContentPadding = 20
	// const viewContentWidth = parseInt(popupViewWidth - (viewContentPadding * 2))
	let maskPublish = new plus.nativeObj.View('maskPublish', {
		top: '0px',
		left: '0px',
		height: '100%',
		width: '100%',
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
		'/static/images/tabbar/buy.png', {
			top: '0px',
			left: '0px',
			width: '100%',
			height: '100%'
		}, {
			top: 110 * rate + 'px',
			left: 146 * rate + 'px',
			width: 80 * rate + 'px',
			height: 80 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/tabbar/sell.png', {
			top: '0px',
			left: '0px',
			width: '100%',
			height: '100%'
		}, {
			top: 110 * rate + 'px',
			right: 146 * rate + 'px',
			width: 80 * rate + 'px',
			height: 80 * rate + 'px'
		});

	popupView.drawBitmap(
		'/static/images/head/close.png', {
			top: '0px',
			left: '0px',
			width: '100%',
			height: '100%'
		}, {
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
		weight: '400'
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
		weight: '400'
	});

	popupView.addEventListener("click", e => {
		// console.log(JSON.stringify(e))
		var clientX = e.clientX; // 在View控件中的X坐标
		var clientY = e.clientY; // 在View控件中的Y坐标

		if (clientX >= 146 * rate && clientX <= 226 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
			console.log('求购')
			maskPublish.hide()
			popupView.hide()
		}
		if (clientX >= 526 * rate && clientX <= 608 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
			console.log('出售')
			maskPublish.hide()
			popupView.hide()
			uni.navigateTo({
				url: '/pages/information/MyPublish/detail?orderType=1'
			})
		}
		if (clientX >= 360 * rate && clientX <= 390 * rate && clientY >= 302 * rate && clientY <= 332 * rate) {
			console.log('关闭。。。。。。')
			maskPublish.hide()
			popupView.hide()
		}
	})
	maskPublish.show()
	popupView.show()

}