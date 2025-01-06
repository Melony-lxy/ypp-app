export default forceUpdateView

function forceUpdateView(updateFlag) {
	let screenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const rate = screenWidth / 750
	const popupViewWidth = 516 * rate
	const popupViewHeight = 690 * rate

	const popupLeft = 116 * rate
	const popupTop = screenHeight / 2 - popupTop

	let maskForce = new plus.nativeObj.View('maskForce', {
		top: '0px',
		left: '0px',
		height: '100%',
		width: '100%',
		backgroundColor: 'rgba(0,0,0,0.5)'
	})


	let popupView = new plus.nativeObj.View("popupView", {
		tag: 'rect',
		top: popupTop + 'px',
		left: popupLeft + 'px',
		height: popupViewHeight + 'px',
		width: popupViewWidth + 'px'
	})

	popupView.drawBitmap(
		'/static/components/huo_jian.png', {
			top: '0px',
			left: '0px',
			width: '100%',
			height: '100%'
		}, {
			top: '0px',
			left: '0px',
			width: 516 * rate + 'px',
			height: 336 * rate + 'px'
		});


	popupView.drawRect({
		color: "#FDF7E3",
		radius: 36 * rate + 'px'
	}, {
		top: 236 * rate + 'px',
		left: '0px',
		height: 516 * rate + 'px',
		width: 516 * rate + 'px'
	})


	popupView.drawBitmap(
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




	popupView.drawRect({
		color: "#FFC400",
		radius: 48 * rate + 'px'
	}, {
		bottom: 158 * rate + 'px',
		left: 36 * rate + 'px',
		height: 440 * rate + 'px',
		width: 84 * rate + 'px'
	})

	popupView.drawText('版本更新', {
		top: 286 * rate + 'px',
		left: 186 * rate + 'px',
		width: 144 * rate + 'px',
		height: 36 * rate + 'px'
	}, {
		color: '#2C2E3A',
		family: 'PingFangSC, PingFang SC',
		size: 36 * rate + 'px',
		weight: '600'
	});
	popupView.drawText('发现新版本了，马上更新体验吧！', {
		top: 354 * rate + 'px',
		left: 48 * rate + 'px',
		width: 420 * rate + 'px',
		height: 28 * rate + 'px'
	}, {
		color: '#656565',
		family: 'PingFangSC, PingFang SC',
		size: 28 * rate + 'px',
		weight: '400'
	});
	popupView.drawText('立即更新', {
		top: 476 * rate + 'px',
		left: 198 * rate + 'px',
		width: 120 * rate + 'px',
		height: 30 * rate + 'px'
	}, {
		color: '#FFFFFF',
		family: 'PingFangSC, PingFang SC',
		size: 30 * rate + 'px',
		weight: '400'
	});

	popupView.addEventListener("click", e => {
		// console.log(JSON.stringify(e))
		var clientX = e.clientX; // 在View控件中的X坐标
		var clientY = e.clientY; // 在View控件中的Y坐标

		if (clientX >= 36 * rate && clientX <= 476 * rate && clientY >= 444 * rate && clientY <= 484 * rate) {
			console.log('版本更新')
			maskForce.hide()
			popupView.hide()
			uni.getSystemInfo({
				success: function(res) {
					console.log(res)
					let brand = res.brand;
					let appurl = '';
					if (brand == 'oppo' || brand == 'vivo' || brand == 'xiaomi' || brand == 'honor' || brand == 'huawei') {
						appurl = "market://details?id=" + config.appInfo.packageName;
					} else {
						appurl = 'https://android.myapp.com/myapp/detail.htm?apkName=' + config.appInfo
							.yybAppId;
					}
					plus.runtime.openURL(appurl);
				}
			});
		}

		if (clientX >= 230 * rate && clientX <= 286 * rate && clientY >= 630 * rate && clientY <= 686 * rate) {
			if (updateFlag == 1) {
				console.log('关闭。。。。。。')
				maskForce.hide()
				popupView.hide()
			} else if (updateFlag == 2) {
				console.log('强制更新，不能关闭。。。。。。')
				uni.navigateBack({
					delta: 1
				});
			}

			maskForce.hide()
			popupView.hide()
		}
	})
	maskForce.show()
	popupView.show()

}