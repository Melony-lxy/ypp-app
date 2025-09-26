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
0.安装整个项目
npm install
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


@touchstart="touchstartMethod" @touchmove="touchMoveMethod" @touchend="touchEndMethod"




出售跳转参数
let url = `/pages/publish/goodsDetail/index?id=${publishId}`
let urlVo = encodeURIComponent(JSON.stringify(url))


求购跳转参数
let url = `/pages/publish/goodsDetail/purchaseIndex?id=${publishId}&orderType=${orderType}`
let urlVo = encodeURIComponent(JSON.stringify(url))