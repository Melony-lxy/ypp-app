import config from '@/config'
import storage from '@/utils/storage'
import constant from '@/utils/constant'
import {
	login,
	logout,
	getInfo,
	getIOSInfo,
	loginPhone,
	destroyUser
} from '@/api/login'
import {
	getToken,
	setToken,
	removeToken
} from '@/utils/auth'

const baseUrl = config.baseUrl

const user = {
	state: {
		//登陆token
		token: getToken(),
		//用户id
		userId: storage.get(constant.userId),
		//用户账号
		userName: storage.get(constant.userName),
		//昵称
		nickName: storage.get(constant.nickName),
		//手机号
		phonenumber: storage.get(constant.phonenumber),
		//头像
		avatar: storage.get(constant.avatar),
		//是否为管理员
		whetherAdmin: storage.get(constant.whetherAdmin),
		//是否登陆
		ifLogin: storage.get(constant.ifLogin),
		//是否为会员
		ifMember: storage.get(constant.ifMember),
		//邀请码
		inviterCode: storage.get(constant.inviterCode),
		//邀请人数
		inviterCount: storage.get(constant.inviterCount)
	},

	mutations: {
		SET_TOKEN: (state, token) => {
			state.token = token
		},
		SET_USER_ID: (state, userId) => {
			state.userId = userId
			storage.set(constant.userId, userId)
		},
		SET_USER_NAME: (state, userName) => {
			state.userName = userName
			storage.set(constant.userName, userName)
		},
		SET_NICK_NAME: (state, nickName) => {
			state.nickName = nickName
			storage.set(constant.nickName, nickName)
		},
		SET_PHONE_NUMBER: (state, phonenumber) => {
			state.phonenumber = phonenumber
			storage.set(constant.phonenumber, phonenumber)
		},
		SET_AVATAR: (state, avatar) => {
			state.avatar = avatar
			storage.set(constant.avatar, avatar)
		},
		SET_WETHER_ADMIN: (state, whetherAdmin) => {
			state.whetherAdmin = whetherAdmin
			storage.set(constant.whetherAdmin, whetherAdmin)
		},
		SET_IF_LOGIN: (state, ifLogin) => {
			state.ifLogin = ifLogin
			storage.set(constant.ifLogin, ifLogin)
		},
		SET_IF_MEMBER: (state, ifMember) => {
			state.ifMember = ifMember
			storage.set(constant.ifMember, ifMember)
		},
		SET_INVITER_CODE: (state, inviterCode) => {
			state.inviterCode = inviterCode
			storage.set(constant.inviterCode, inviterCode)
		},
		SET_INVITER_COUNT: (state, inviterCount) => {
			state.inviterCount = inviterCount
			storage.set(constant.inviterCount, inviterCount)
		}
	},

	actions: {

		// 登录
		LoginPhone({
			commit
		}, userInfo) {
			const phone = userInfo.phone
			const code = userInfo.code
			const inviterCode = userInfo.inviterCode
			return new Promise((resolve, reject) => {
				loginPhone(phone, code, inviterCode).then(res => {
					setToken(res.data.access_token)
					commit('SET_TOKEN', res.data.access_token)
					commit('SET_IF_LOGIN', 1)
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 获取用户信息
		GetIOSInfo({
			commit,
			state
		}) {
			return new Promise((resolve, reject) => {
				getIOSInfo().then(res => {
					const user = res.user
					// console.log('user: '+JSON.stringify(user))
					const userIfNull = (user == null)
					// console.log('userIfNull: '+userIfNull)
					
					const userId = (userIfNull || user.userId == null) ? 0 : user.userId
					const userName = (userIfNull || user.userName == "" || user.userName == null) ? "" : user.userName
					const nickName = (userIfNull || user.nickName == "" || user.nickName == null) ? "" : user.nickName
					const phonenumber = (userIfNull || user.phonenumber == "" || user.phonenumber == null) ? "" : user.phonenumber
					const avatar = (userIfNull || user.avatar == "" || user.avatar == null) ? "/static/images/profile.png" : user.avatar
					const whetherAdmin = (userIfNull || user.whetherAdmin == "" || user.whetherAdmin == null) ? "" : user.whetherAdmin
					const ifMember = (userIfNull || user.ifMember == null) ? 0 : user.ifMember
					const inviterCode = (userIfNull || user.inviterCode == "" || user.inviterCode == null) ? "" : user.inviterCode
					const inviterCount = (userIfNull || user.inviterCount == null) ? 0 : user.inviterCount
					
					
					commit('SET_USER_ID', userId)
					commit('SET_USER_NAME', userName)
					commit('SET_NICK_NAME', nickName)
					commit('SET_PHONE_NUMBER', phonenumber)
					commit('SET_AVATAR', avatar)
					commit('SET_WETHER_ADMIN', whetherAdmin)
					commit('SET_IF_MEMBER', ifMember)
					commit('SET_INVITER_CODE', inviterCode)
					commit('SET_INVITER_COUNT', inviterCount)
					
					// let storageData = uni.getStorageSync('storage_data');
					// console.log('storageData: '+ JSON.stringify(storageData))
					
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 退出系统
		LogOut({
			commit,
			state
		}) {
			return new Promise((resolve, reject) => {
				logout(state.token).then(() => {
					commit('SET_TOKEN', "")
					commit('SET_IF_LOGIN', 0)
					commit('SET_USER_ID', 0)
					commit('SET_USER_NAME', "")
					commit('SET_NICK_NAME', "")
					commit('SET_PHONE_NUMBER', "")
					commit('SET_AVATAR', "")
					commit('SET_WETHER_ADMIN', "")
					commit('SET_IF_MEMBER', 0)
					commit('SET_INVITER_CODE', "")
					commit('SET_INVITER_COUNT', 0)
					removeToken()
					storage.clean()
					uni.removeStorageSync('isRuku');
					resolve()
				}).catch(error => {
					reject(error)
				})
			})
		},
		
		DeleteUser({
			commit,
			state
		}, deleteBody) {
			return new Promise((resolve, reject) => {
				destroyUser(deleteBody).then(() => {
					commit('SET_TOKEN', "")
					commit('SET_IF_LOGIN', 0)
					commit('SET_USER_ID', 0)
					commit('SET_USER_NAME', "")
					commit('SET_NICK_NAME', "")
					commit('SET_PHONE_NUMBER', "")
					commit('SET_AVATAR', "")
					commit('SET_WETHER_ADMIN', "")
					commit('SET_IF_MEMBER', 0)
					commit('SET_INVITER_CODE', "")
					commit('SET_INVITER_COUNT', 0)
					removeToken()
					storage.clean()
					uni.removeStorageSync('isRuku');
					resolve()
				}).catch(error => {
					reject(error)
				})
			})
		},
		
		
	}
}

export default user