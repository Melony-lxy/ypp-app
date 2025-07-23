export default splashScreenView

function splashScreenView() {
	let screenWidth = plus.screen.resolutionWidth
	let oldScreenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	if (screenHeight / screenWidth < 2) {
		screenWidth = screenHeight / 2;
	}
	const rate = screenWidth / 750

	let animatedLogoView = plus.nativeObj.View.getViewById('animatedLogoView');
	if (!animatedLogoView) {
		// 创建白色全屏页面
		animatedLogoView = new plus.nativeObj.View('animatedLogoView', {
			top: '0px',
			left: '0px',
			height: '100%',
			width: '100%',
			backgroundColor: 'rgba(255,255,255,1)'
		})

		// 绘制图片（根据需要调整位置和大小）
		animatedLogoView.drawBitmap('/static/logo/kpy-ypp.gif', {
			top: '0px',
			left: '0px',
			width: '100%',
			height: '100%'
		}, {
			top: 408 * rate + 'px', // 图片垂直居中偏上
			left: (oldScreenWidth - 324 * rate) / 2 + 'px',
			width: 324 * rate + 'px',
			height: 108 * rate + 'px'
		});


		// 绘制文字（根据需要调整位置和样式）
		animatedLogoView.drawText('每一次收藏都是传承的开始', {
			top: 536 * rate + 'px', // 文字在图片下方
			left: (oldScreenWidth - 360 * rate) / 2 + 'px',
			width: 360 * rate + 'px',
			height: 42 * rate + 'px'
		}, {
			color: '#333333',
			size: 30 * rate + 'px',
			weight: '400',
			textAlign: 'center' // 文字居中
		});
	}
	// 显示视图
	animatedLogoView.show();


	let timer = null;
	// 5秒后关闭
	timer = setTimeout(() => {
		animatedLogoView.close();
		clearTimeout(timer);
	}, 3500);
}