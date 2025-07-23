export default forceUpdateView

import config from '@/config'

function forceUpdateView(updateFlag) {
	if (updateFlag == 1 || updateFlag == 2) {} else {
		return
	}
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

	let maskForceUpdate = plus.nativeObj.View.getViewById('maskForceUpdate');
	if (!maskForceUpdate) {
		maskForceUpdate = new plus.nativeObj.View('maskForceUpdate', {
			top: '0px',
			left: '0px',
			height: '100%',
			width: '100%',
			backgroundColor: 'rgba(0,0,0,0.5)'
		});
	}

	let popupForceUpdateView = plus.nativeObj.View.getViewById('popupForceUpdateView');
	if (!popupForceUpdateView) {
		popupForceUpdateView = new plus.nativeObj.View("popupForceUpdateView", {
			tag: 'rect',
			top: popupTop + 'px',
			left: popupLeft + 'px',
			height: popupViewHeight + 'px',
			width: popupViewWidth + 'px'
		});


		popupForceUpdateView.drawBitmap(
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


		popupForceUpdateView.drawBitmap(
			'/static/images/first/guanbi_white.png', {
				top: '0px',
				left: '0px',
				width: '100%',
				height: '100%'
			}, {
				bottom: '0px',
				left: 230 * rate + 'px',
				width: 56 * rate + 'px',
				height: 56 * rate + 'px'
			});


		popupForceUpdateView.drawRect({
			color: "#FFC400",
			radius: 48 * rate + 'px'
		}, {
			top: 426 * rate + 'px',
			left: 36 * rate + 'px',
			height: 84 * rate + 'px',
			width: 440 * rate + 'px'
		})

		popupForceUpdateView.drawText('版本更新', {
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
		popupForceUpdateView.drawText('发现新版本了，马上更新体验吧！', {
			top: 332 * rate + 'px',
			left: 48 * rate + 'px',
			width: 420 * rate + 'px',
			height: 28 * rate + 'px'
		}, {
			color: '#656565',
			family: 'PingFangSC, PingFang SC',
			size: 28 * rate + 'px',
			weight: '400'
		});
		popupForceUpdateView.drawText('立即更新', {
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

		popupForceUpdateView.addEventListener("click", e => {
			console.log('rate:' + rate + ',clientX:' + (e.clientX / rate) + ',clientY:' + (e.clientY / rate))
			var clientX = Number(e.clientX); // 在View控件中的X坐标
			var clientY = Number(e.clientY); // 在View控件中的Y坐标

			if (clientX >= 36 * rate && clientX <= 476 * rate && clientY >= 426 * rate && clientY <= 510 * rate) {
				maskForceUpdate.hide()
				popupForceUpdateView.hide()
				const systemInfo = uni.getSystemInfoSync();
				let brand = systemInfo.brand; // 品牌
				let platform = systemInfo.platform; // 平台（iOS 或 Android）
				let appurl = '';
				if (platform === 'ios') {
					appurl = 'https://apps.apple.com/app/id' + config.appInfo.appleAppId;
				} else {
					if (['oppo', 'vivo', 'xiaomi', 'honor', 'huawei'].includes(brand)) {
						appurl = 'market://details?id=' + config.appInfo.packageName;
					} else {
						appurl = 'https://android.myapp.com/myapp/detail.htm?apkName=' + config.appInfo.yybAppId;
					}
				}
				plus.runtime.openURL(appurl);
			}

			if (clientX >= 230 * rate && clientX <= 286 * rate && clientY >= 612 * rate && clientY <= 668 * rate) {
				if (updateFlag == 1) {
					maskForceUpdate.hide()
					popupForceUpdateView.hide()
				} else if (updateFlag == 2) {
					uni.navigateBack({ delta: 1 });
				}
			}
		})
	}


	maskForceUpdate.show()
	popupForceUpdateView.show()

}