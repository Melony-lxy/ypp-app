import request from '@/utils/request'

// 会员获取邀请码
export function getInviteCode() {
	return request({
		url: '/member/operation/getInviteCode',
		method: 'get'
	})
}

// 注册会员
export function registryMember(data) {
  return request({
    url: '/member/operation/registryMember',
    method: 'post',
    data: data
  })
}
