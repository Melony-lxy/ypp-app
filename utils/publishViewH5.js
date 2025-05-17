// popup.js

export default function publishPopupViewH5() {

	const screenWidth = screen.width;
	const screenHeight = screen.height;
	const rate = screenWidth / 750
	const popupViewHeight = 400 * rate
	const popupViewWidth = screenWidth
	console.log('使用 screen.width 和 screen.height:');
	console.log(`屏幕分辨率宽度: ${screenWidth}px`);
	console.log(`屏幕分辨率高度: ${screenHeight}px`);

	// 检查是否已经存在遮罩层和弹出框，避免重复创建
	let maskPublishMain = document.getElementById('maskPublishMain');

	if (!maskPublishMain) {
		// 创建主遮罩层
		maskPublishMain = document.createElement('div');
		maskPublishMain.id = 'maskPublishMain';
		maskPublishMain.style.position = 'fixed'; // 固定定位
		maskPublishMain.style.top = '0';
		maskPublishMain.style.left = '0';
		maskPublishMain.style.width = '100%';
		maskPublishMain.style.height = '100%';
		maskPublishMain.style.backgroundColor = 'rgba(0,0,0,0.3)';
		maskPublishMain.style.zIndex = '1000'; // 设置高 z-index 值

		// 创建主弹出框
		let popupViewMain = document.createElement('div');
		popupViewMain.id = 'popupViewMain';
		popupViewMain.style.width = popupViewWidth * 3 + 'px';
		popupViewMain.style.height = popupViewWidth * 3 + 'px';
		popupViewMain.style.backgroundColor = '#FFFFFF';
		popupViewMain.style.borderRadius = popupViewWidth * 3 + 'px';
		popupViewMain.style.position = 'absolute';
		popupViewMain.style.left = '-' + popupViewWidth + 'px';
		popupViewMain.style.top = (screenHeight - 400 * rate) + 'px';
		popupViewMain.style.display = 'flex';
		popupViewMain.style.flexDirection = 'column';
		popupViewMain.style.alignItems = 'center';
		popupViewMain.style.zIndex = '1500'; // 设置更高的 z-index 值

		// 添加按钮区域
		const buttonArea = document.createElement('div');
		buttonArea.className = 'button-area';
		buttonArea.style.width = 660 * rate + 'px';
		buttonArea.style.display = 'flex';
		buttonArea.style.justifyContent = 'space-around';
		buttonArea.style.marginTop = 110 * rate + 'px';

		// 求购按钮
		const buyButton = document.createElement('div');
		buyButton.style.display = 'flex';
		buyButton.style.flexDirection = 'column';
		buyButton.style.alignItems = 'center';
		const buyImg = document.createElement('img');
		buyImg.src = '/static/images/tabbar/buy.png';
		buyImg.alt = 'Buy';
		buyImg.style.width = 80 * rate + 'px';
		buyImg.style.height = 80 * rate + 'px';
		const buyText = document.createElement('p');
		buyText.textContent = '求购';
		buyText.style.color = '#000000';
		buyText.style.fontSize = 28 * rate + 'px';
		buyText.style.fontFamily = 'PingFangSC, PingFang SC';
		buyText.style.fontWeight = '400';
		buyButton.appendChild(buyImg);
		buyButton.appendChild(buyText);

		// 出售按钮
		const sellButton = document.createElement('div');
		sellButton.style.display = 'flex';
		sellButton.style.flexDirection = 'column';
		sellButton.style.alignItems = 'center';
		const sellImg = document.createElement('img');
		sellImg.src = '/static/images/tabbar/sell.png';
		sellImg.alt = 'Sell';
		sellImg.style.width = 80 * rate + 'px';
		sellImg.style.height = 80 * rate + 'px';
		const sellText = document.createElement('p');
		sellText.textContent = '出售';
		sellText.style.color = '#000000';
		sellText.style.fontSize = 28 * rate + 'px';
		sellText.style.fontFamily = 'PingFangSC, PingFang SC';
		sellText.style.fontWeight = '400';
		sellButton.appendChild(sellImg);
		sellButton.appendChild(sellText);

		buttonArea.appendChild(buyButton);
		buttonArea.appendChild(sellButton);
		popupViewMain.appendChild(buttonArea);

		// 关闭按钮
		const closeButton = document.createElement('img');
		closeButton.src = '/static/images/head/close.png';
		closeButton.alt = 'Close';
		closeButton.className = 'close-btn';
		closeButton.style.marginTop = 78 * rate + 'px';
		closeButton.style.width = 30 * rate + 'px';
		closeButton.style.height = 30 * rate + 'px';
		popupViewMain.appendChild(closeButton);

		// 将遮罩层和弹出框添加到页面
		document.body.appendChild(maskPublishMain);
		maskPublishMain.appendChild(popupViewMain);
	}

	// 显示遮罩层和弹出框
	maskPublishMain.style.display = 'flex';

	// 事件监听器
	const closeButton = document.querySelector('.close-btn');
	const buyButton = document.querySelectorAll('.button-area div')[0];
	const sellButton = document.querySelectorAll('.button-area div')[1];

	closeButton.addEventListener('click', () => {
		maskPublishMain.style.display = 'none';
		uni.showTabBar(); // 显示底部 tabbar
	});

	buyButton.addEventListener('click', () => {
		// uni.showToast({
		// 	icon: 'none',
		// 	title: '该功能暂未开放敬请期待…'
		// });
		uni.navigateTo({
			url: '/pages/publish2/purchaseDetailNew/purchaseDetailNew?orderType=2'
		});
		maskPublishMain.style.display = 'none';
		uni.showTabBar(); // 显示底部 tabbar
	});

	sellButton.addEventListener('click', () => {
		uni.navigateTo({
			url: '/pages/publish2/detailNew/detailNew?orderType=1'
		});
		maskPublishMain.style.display = 'none';
		uni.showTabBar(); // 显示底部 tabbar
	});

	// 判断是否显示提示视图
	let ifSelect = uni.getStorageSync('open_tip') || 0;
	if (ifSelect == 0) {
		publishPopupTipViewH5();
	}
}

function publishPopupTipViewH5() {
	let screenWidth = screen.width
	let oldScreenWidth = screen.width
	let screenHeight = screen.height
	if (screenHeight / screenWidth < 2) {
		screenWidth = screenHeight / 2;
	}
	const popupViewWidth = screenWidth
	const rate = screenWidth / 750
	const popupViewHeight = 1106 * rate

	let maskPublishTip = document.getElementById('maskPublishTip');

	if (!maskPublishTip) {
		// 创建提示遮罩层
		maskPublishTip = document.createElement('div');
		maskPublishTip.id = 'maskPublishTip';
		maskPublishTip.style.position = 'fixed';
		maskPublishTip.style.top = '0';
		maskPublishTip.style.left = '0';
		maskPublishTip.style.width = '100%';
		maskPublishTip.style.height = '100%';
		maskPublishTip.style.backgroundColor = 'rgba(0,0,0,0.3)';
		maskPublishTip.style.display = 'flex';
		maskPublishTip.style.justifyContent = 'center';
		maskPublishTip.style.alignItems = 'center';
		maskPublishTip.style.zIndex = '2000'; // 设置高 z-index 值

		// 创建提示弹出框
		let popupViewTip = document.createElement('div');
		popupViewTip.id = 'popupViewTip';
		popupViewTip.style.width = 750 * rate + 'px';
		popupViewTip.style.height = 1106 * rate + 'px';
		popupViewTip.style.backgroundImage = 'url(/static/images/tabbar/tip_background.png)';
		popupViewTip.style.backgroundSize = 'cover'; // 根据需要调整背景大小
		popupViewTip.style.backgroundPosition = 'center'; // 根据需要调整背景位置
		popupViewTip.style.backgroundRepeat = 'no-repeat'; // 防止背景图片重复

		// 确认按钮
		const confirmButton = document.createElement('div');
		confirmButton.className = 'confirm-button'; // 添加类名
		confirmButton.style.backgroundColor = '#FFC400';
		confirmButton.style.borderRadius = 50 * rate + 'px';
		confirmButton.style.marginTop = 738 * rate + 'px';
		confirmButton.style.marginLeft = 180 * rate + 'px';
		confirmButton.style.height = 84 * rate + 'px';
		confirmButton.style.width = 390 * rate + 'px';
		confirmButton.style.display = 'flex';
		confirmButton.style.justifyContent = 'center';
		confirmButton.style.alignItems = 'center';

		const confirmButtonText = document.createElement('span');
		confirmButtonText.textContent = '好的';
		confirmButtonText.style.color = '#FFFFFF';
		confirmButtonText.style.fontSize = 30 * rate + 'px';
		confirmButtonText.style.fontFamily = 'PingFangSC, PingFang SC';
		confirmButtonText.style.fontWeight = '400';
		confirmButton.appendChild(confirmButtonText);
		popupViewTip.appendChild(confirmButton);

		// 添加选择框
		const selectBox = document.createElement('div');
		selectBox.style.display = 'flex';
		selectBox.style.alignItems = 'center';
		selectBox.style.marginTop = 20 * rate + 'px';
		selectBox.style.marginLeft = 250 * rate + 'px';

		const checkboxImg = document.createElement('img');
		checkboxImg.className = 'checkbox-img'; // 添加类名
		checkboxImg.src = '/static/images/login/xieyi_unselect.png';
		checkboxImg.style.width = 26 * rate + 'px';
		checkboxImg.style.height = 26 * rate + 'px';
		selectBox.appendChild(checkboxImg);

		const checkboxText = document.createElement('span');
		checkboxText.textContent = '下次打开不再提醒';
		checkboxText.style.color = '#353741';
		checkboxText.style.fontSize = 26 * rate + 'px';
		checkboxText.style.fontFamily = 'PingFangSC, PingFang SC';
		checkboxText.style.fontWeight = '400';
		selectBox.appendChild(checkboxText);

		popupViewTip.appendChild(selectBox);

		// // 将遮罩层和提示框添加到页面
		maskPublishTip.appendChild(popupViewTip);
		document.body.appendChild(maskPublishTip);
	}

	// 显示遮罩层和提示框
	maskPublishTip.style.display = 'flex';

	// 事件监听器
	const confirmButton = popupViewTip.querySelector('.confirm-button'); // 使用类名选择器
	const checkboxImg = popupViewTip.querySelector('.checkbox-img'); // 使用类名选择器

	// 确认按钮点击事件
	confirmButton.addEventListener('click', () => {
		maskPublishTip.style.display = 'none';
		uni.showTabBar(); // 显示底部 tabbar
	});

	// 复选框点击事件
	checkboxImg.addEventListener('click', () => {
		let ifSelect = uni.getStorageSync('open_tip') || 0;
		if (ifSelect == 0) {
			checkboxImg.src = '/static/images/login/xieyi_.png';
			uni.setStorageSync('open_tip', 1);
		} else {
			checkboxImg.src = '/static/images/login/xieyi_unselect.png';
			uni.setStorageSync('open_tip', 0);
		}
	});
}