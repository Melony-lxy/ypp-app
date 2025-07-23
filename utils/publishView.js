export default publishPopupView

const imageZoom = {
	top: '0px',
	left: '0px',
	height: '100%',
	width: '100%'
}

function publishPopupView() {
	let screenWidth = plus.screen.resolutionWidth
	let oldScreenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 400 * rate

	let maskPublish = plus.nativeObj.View.getViewById('maskPublish');
	if (!maskPublish) {
		maskPublish = new plus.nativeObj.View('maskPublish', {
			...imageZoom,
			backgroundColor: 'rgba(0,0,0,0.3)'
		});
	}

	let popupPublishView = plus.nativeObj.View.getViewById('popupPublishView');
	if (!popupPublishView) {
		popupPublishView = new plus.nativeObj.View("popupPublishView", {
			tag: 'rect',
			bottom: '0' + 'px',
			height: popupViewHeight + 'px',
			width: popupViewWidth + 'px'
		});

		popupPublishView.drawRect({
			color: "#FFFFFF",
			radius: popupViewWidth * 3 + 'px'
		}, {
			top: '0' + 'px',
			left: '-' + popupViewWidth + 'px',
			height: popupViewWidth * 3 + 'px',
			width: popupViewWidth * 3 + 'px'
		})

		popupPublishView.drawBitmap(
			'/static/images/tabbar/buy.png', imageZoom, {
				top: 110 * rate + 'px',
				left: 146 * rate + 'px',
				width: 80 * rate + 'px',
				height: 80 * rate + 'px'
			});

		popupPublishView.drawBitmap(
			'/static/images/tabbar/sell.png', imageZoom, {
				top: 110 * rate + 'px',
				right: 146 * rate + 'px',
				width: 80 * rate + 'px',
				height: 80 * rate + 'px'
			});

		popupPublishView.drawBitmap(
			'/static/images/head/close.png', imageZoom, {
				bottom: 68 * rate + 'px',
				left: 360 * rate + 'px',
				width: 30 * rate + 'px',
				height: 30 * rate + 'px'
			});

		popupPublishView.drawText('求购', {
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
		popupPublishView.drawText('出售', {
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

		popupPublishView.addEventListener("click", e => {
			var clientX = e.clientX; // 在View控件中的X坐标
			var clientY = e.clientY; // 在View控件中的Y坐标

			if (clientX >= 146 * rate && clientX <= 226 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
				maskPublish.hide()
				popupPublishView.hide()
				uni.navigateTo({
					url: '/pages/publish2/purchaseDetailNew/purchaseDetailNew?orderType=2'
				});
			}
			if (clientX >= 526 * rate && clientX <= 608 * rate && clientY >= 110 * rate && clientY <= 220 * rate) {
				maskPublish.hide()
				popupPublishView.hide()
				uni.navigateTo({
					url: '/pages/publish2/detailNew/detailNew?orderType=1'
				})
			}
			if (clientX >= 340 * rate && clientX <= 420 * rate && clientY >= 302 * rate && clientY <= 332 * rate) {
				maskPublish.hide()
				popupPublishView.hide()
			}
		});
	}

	maskPublish.show();
	popupPublishView.show();

	let ifSelect = uni.getStorageSync('open_tip') || 0;
	if (ifSelect == 0) {
		publishPopupTipView();
	}

}

function publishPopupTipView() {

	let screenWidth = plus.screen.resolutionWidth
	let oldScreenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	if (screenHeight / screenWidth < 2) {
		screenWidth = screenHeight / 2;
	}
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 1106 * rate

	let maskPublishTip = plus.nativeObj.View.getViewById('maskPublishTip');
	if (!maskPublishTip) {
		maskPublishTip = new plus.nativeObj.View('maskPublishTip', {
			...imageZoom,
			backgroundColor: 'rgba(0,0,0,0.3)'
		});
	}


	let popupPublishTipView = plus.nativeObj.View.getViewById('popupPublishTipView');
	if (!popupPublishTipView) {
		popupPublishTipView = new plus.nativeObj.View("popupPublishTipView", {
			tag: 'rect',
			bottom: 240 * rate + 'px',
			left: (oldScreenWidth - popupViewWidth) / 2 + 'px',
			height: popupViewHeight + 'px',
			width: popupViewWidth + 'px'
		});

		popupPublishTipView.drawBitmap(
			'/static/images/tabbar/tip_background.png', imageZoom, {
				top: '0px',
				left: '0px',
				width: 750 * rate + 'px',
				height: 1106 * rate + 'px'
			});


		popupPublishTipView.drawRect({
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

		popupPublishTipView.drawText('好的', {
			top: 764 * rate + 'px',
			left: 346 * rate + 'px',
			width: 60 * rate + 'px',
			height: 30 * rate + 'px'
		}, whiteFont30);

		popupPublishTipView.drawText('下次打开不再提醒', {
			top: 850 * rate + 'px',
			left: 286 * rate + 'px',
			width: 208 * rate + 'px',
			height: 36 * rate + 'px'
		}, blackFont26);

		let urlImage = '/static/images/login/xieyi_unselect.png';
		// 这个selectId存在就重绘，不存在就新增
		popupPublishTipView.drawBitmap(
			urlImage, imageZoom, {
				top: 856 * rate + 'px',
				left: 256 * rate + 'px',
				width: 26 * rate + 'px',
				height: 26 * rate + 'px'
			}, 'selectId');

		popupPublishTipView.addEventListener("click", e => {
			var clientX = e.clientX; // 在View控件中的X坐标
			var clientY = e.clientY; // 在View控件中的Y坐标

			if (clientX >= 180 * rate && clientX <= 570 * rate && clientY >= 738 * rate && clientY <= 822 * rate) {
				maskPublishTip.hide()
				popupPublishTipView.hide()
			}
			if (clientX >= 256 * rate && clientX <= 494 * rate && clientY >= 850 * rate && clientY <= 886 * rate) {
				let ifSelect = uni.getStorageSync('open_tip') || 0;
				if (ifSelect == 0) {
					urlImage = '/static/images/login/xieyi_.png';
					uni.setStorageSync('open_tip', 1);
				} else {
					urlImage = '/static/images/login/xieyi_unselect.png';
					uni.setStorageSync('open_tip', 0);
				}
				popupPublishTipView.drawBitmap(
					urlImage, imageZoom, {
						top: 856 * rate + 'px',
						left: 256 * rate + 'px',
						width: 26 * rate + 'px',
						height: 26 * rate + 'px'
					}, 'selectId');
			}
		})
	}

	maskPublishTip.show()
	popupPublishTipView.show()

}