import request from '@/utils/request'
import upload from '@/utils/upload'



// 创建聊天渠道
export function createChatChannel(data) {
	return request({
		url: '/chat/chats/createChatChannel',
		method: 'post',
		data: data
	})
}

//  获取聊天列表
export function findChatChannels(data) {
	return request({
		url: '/chat/chats/findChatChannels',
		method: 'post',
		data: data
	})
}
