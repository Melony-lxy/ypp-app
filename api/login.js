import request from '@/utils/request'

// 登录方法
export function login(username, password, code, uuid) {
  return request({
    url: '/auth/login',
    headers: {
      isToken: false
    },
    method: 'post',
    data: { username, password, code, uuid }
  })
}

// 登录方法
export function loginPhone(phone, code, inviteCode) {
  return request({
    url: '/auth/phone/login_or_register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: { phone, code, inviteCode }
  })
}

// 注册方法
export function register(data) {
  return request({
    url: '/auth/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 刷新方法
export function refreshToken() {
  return request({
    url: '/auth/refresh',
    method: 'post'
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/system/user/getInfo',
    method: 'get'
  })
}

// 获取用户详细信息
export function getIOSInfo() {
  return request({
    url: '/system/user/getIOSInfo',
    method: 'get'
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/auth/logout',
    method: 'delete'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/code',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}

// 获取手机号验证码
export function getCodePhone(data) {
  return request({
    url: '/codePhone',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data,
    timeout: 20000
  })
}
// 删除用户
export function destroyUser(data) {
  return request({
    url: '/system/user/destroyUser',
    method: 'post',
    data: data
  })
}
// 获取删除用户验证码
export function destroyUserCode() {
  return request({
    url: '/system/user/destroyUserCode',
    method: 'post',
    data: {}
  })
}
// 换绑|绑定 手机号获取验证码
export function phoneCaptcha(data) {
  return request({
    url: '/system/user/phoneCaptcha',
    method: 'post',
    data
  })
}
// 换绑绑|绑定 手机号确认
export function confirmPhoneCaptcha(data) {
  return request({
    url: '/system/user/confirmPhoneCaptcha',
    method: 'post',
    data
  })
}