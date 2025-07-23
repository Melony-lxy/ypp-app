export default disableUserView

import config from '@/config'

function disableUserView() {

	let screenWidth = plus.screen.resolutionWidth
	let oldScreenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	if (screenHeight / screenWidth < 2) {
		screenWidth = screenHeight / 2;
	}
	const rate = screenWidth / 750
	const popupViewWidth = 516 * rate
	const popupViewHeight = 670 * rate
	const popupLeft = (oldScreenWidth - popupViewWidth) / 2
	const popupTop = (screenHeight - popupViewHeight) / 2

	let maskForceDisable = plus.nativeObj.View.getViewById('maskForceDisable');
	if (!maskForceDisable) {
		maskForceDisable = new plus.nativeObj.View('maskForceDisable', {
			top: '0px',
			left: '0px',
			height: '100%',
			width: '100%',
			backgroundColor: 'rgba(0,0,0,0.5)'
		});
	}

	let popupForceDisableView = plus.nativeObj.View.getViewById('popupForceDisableView');
	if (!popupForceDisableView) {
		popupForceDisableView = new plus.nativeObj.View("popupForceDisableView", {
			tag: 'rect',
			top: popupTop + 'px',
			left: popupLeft + 'px',
			height: popupViewHeight + 'px',
			width: popupViewWidth + 'px'
		})

		popupForceDisableView.drawBitmap(
			'/static/components/huo_jian.png', {
				top: '0px',
				left: '0px',
				width: '100%',
				height: '100%'
			}, {
				top: '0px',
				left: '0px',
				width: 516 * rate + 'px',
				height: 550 * rate + 'px'
			});


		popupForceDisableView.drawRect({
			color: "#FFC400",
			radius: 48 * rate + 'px'
		}, {
			top: 426 * rate + 'px',
			left: 36 * rate + 'px',
			height: 84 * rate + 'px',
			width: 440 * rate + 'px'
		})

		popupForceDisableView.drawText('账号禁用', {
			top: 264 * rate + 'px',
			left: 186 * rate + 'px',
			width: 144 * rate + 'px',
			height: 36 * rate + 'px'
		}, {
			color: '#2C2E3A',
			family: 'PingFangSC, PingFang SC',
			size: 36 * rate + 'px',
			weight: '600'
		});

		popupForceDisableView.drawText('您的账号已被停用，请联系管理员！', {
			top: 332 * rate + 'px',
			left: 40 * rate + 'px',
			width: 480 * rate + 'px',
			height: 28 * rate + 'px'
		}, {
			color: '#656565',
			family: 'PingFangSC, PingFang SC',
			size: 28 * rate + 'px',
			weight: '400'
		});
		popupForceDisableView.drawText('立即退出', {
			top: 454 * rate + 'px',
			left: 198 * rate + 'px',
			width: 120 * rate + 'px',
			height: 30 * rate + 'px'
		}, {
			color: '#FFFFFF',
			family: 'PingFangSC, PingFang SC',
			size: 30 * rate + 'px',
			weight: '400'
		});
	}


	maskForceDisable.show()
	popupForceDisableView.show()

}