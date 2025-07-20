# yph-app-vue3

艺品会安卓/iOS项目

架构 
vue3  scss  组合式编程   uniapp

代码提交
git add .
git commit -am '我的的修改'
git pull --no-rebase
//如果冲突处理冲突
git add .
git push origin main
新建分支
git checkout -b test
git push origin test
合并分支
git checkout test
git merge text_ys
git push origin test
查看提交状态
git status
查看分支情况
git branch -a
删除本地分支 
git branch -D test_ys
删除远程分支 
git push origin --delete test_ys


前端接入三方功能与插件：
1.汇付天下支付
2.openinstall app裂变分享
3.腾讯TUIKit聊天
4.z-paging分页
5.腾讯push离线消息推送
6.安卓ios分享任意类型文件
7.APP文件选择(支持安卓和ios)
8.瀑布流

运行安装命令：
1.安装mitt
npm install mitt
2.安装腾讯云聊天
npm init -y
npm i @tencentcloud/chat-uikit-uniapp unplugin-vue2-script-setup


常用方法
1.加密解密
let objStr = encodeURIComponent(JSON.stringify(imageForm.value))
panPublishVo.value = JSON.parse(decodeURIComponent(options.panPublishVo));

import store from '@/store';
const userId = computed(() => store.state.user.userId);



// 延迟2秒
await new Promise(resolve => setTimeout(resolve, 5000));




```javascript
//接口调用
// const queryList = (pageNo, pageSize) => {
// 	if (tabType.value === 1) {
// 		let params = {
// 			orderStatus: 0,
// 			pageNum: pageNo,
// 			pageSize: pageSize
// 		}
// 		publishOrderMe(params).then((res) => {
// 			const newItems = res.data.rows;
// 			newItems.forEach(item => {
// 				item.image = item.firstItemImageUrl || (item.pictureDetails && item.pictureDetails.split(',')[0]) || '/static/images/common/logo-big.png';
// 				item.hide = true;
// 			});
// 			if (res.data.hasNext) {
// 				pagingMine.value.completeByNoMore(newItems, false);
// 			} else {
// 				pagingMine.value.completeByNoMore(newItems, true);
// 			}
// 		}).catch(res => {
// 			pagingMine.value.complete(false)
// 		}).finally(() => {

// 		})
// 	} else {
// 		let params = {
// 			pageNum: pageNo,
// 			pageSize: pageSize
// 		}
// 		purchaseOrderPage(params).then((res) => {
// 			const newItems = res.data.rows;
// 			newItems.forEach(item => {
// 				item.image = getMoneyImgUrl(item.productCategoryId, item.specItemList) || '/static/images/common/logo-big.png';
// 				item.hide = true;
// 			});
// 			if (res.data.hasNext) {
// 				pagingMine.value.completeByNoMore(newItems, false);
// 			} else {
// 				pagingMine.value.completeByNoMore(newItems, true);
// 			}
// 		}).catch(res => {
// 			pagingMine.value.complete(false)
// 		}).finally(() => {

// 		})
// 	}

// };
```




```javascript
const queryList = async (pageNo, pageSize) => {
	currentPageNo.value = pageNo
	let params = {
		pageNum: pageNo,
		pageSize,
		userId: otherUserId.value
	}
	if (!otherUserId.value) return
	if (currentTabIndex === 0) params.orderStatus = 0
	const _ajaxMap = {
		0: myPublishList,
		1: getPurchaseOrderList,
	}
	const _ajaxUrl = _ajaxMap[currentTabIndex.value]
	const res = await _ajaxUrl(params).catch(res => { paging.value.complete(false) })
	if (res.code !== 200) return
	const data = res.data
	const list = data.rows || []
	paging.value.complete(list)
}
```
