export default loginView

import config from '@/config'

function loginView() {
	let screenWidth = plus.screen.resolutionWidth
	let screenHeight = plus.screen.resolutionHeight
	const rate = screenWidth / 750

	let startY = 0;
	let currentY = 0;

	// 创建白色全屏页面
	let mainView = new plus.nativeObj.View('mainView', {
		top: '0px',
		left: '0px',
		height: screenHeight + 'px',
		width: screenWidth + 'px',
		backgroundColor: 'rgba(255,255,255,1)'
	})

	// 绘制图片（根据需要调整位置和大小）
	mainView.drawBitmap('/static/images/login/firstPic.png', {
		top: '0px',
		left: '0px',
		width: '100%',
		height: '100%'
	}, {
		top: 408 * rate + 'px', // 图片垂直居中偏上
		left: (screenWidth - 324 * rate) / 2 + 'px', // 图片水平居中
		width: 324 * rate + 'px',
		height: 108 * rate + 'px'
	});

	
	
	



	mainView.drawText('每一次收藏都是传承的开始', {
		top: 536 * rate + 'px', // 文字在图片下方
		left: (screenWidth - 360 * rate) / 2 + 'px',
		width: 360 * rate + 'px',
		height: 42 * rate + 'px'
	}, {
		color: '#333333',
		size: 30 * rate + 'px',
		weight: '400',
		textAlign: 'center'
	});




	// 监听手势
	mainView.addEventListener("touchstart", (e) => {
		console.log("touchstart" + JSON.stringify(e))
		startY = e.clientY;
	});
	mainView.addEventListener("touchmove", (e) => {
		console.log("touchmove" + JSON.stringify(e))
		// startY = e.touches[0].clientY;
	});

	mainView.addEventListener("touchmove", (e) => {
		console.log("touchmove" + JSON.stringify(e))
		let moveY = e.clientY - startY;
		currentY += moveY;

		// 限制滚动范围
		// if (currentY > 0) currentY = 0;
		// if (currentY < -1000) currentY = -1000; // 这里根据内容高度调整
		
		console.log('滚动currentY---------： '+currentY)
		mainView.setStyle({
			top: currentY + 'px',
			left: '0px',
			height: screenHeight + 'px',
			width: screenWidth + 'px',
			backgroundColor: 'rgba(255,255,255,1)'
		});



		startY = e.touches[0].clientY;
	});





	// 显示视图
	mainView.show()

}