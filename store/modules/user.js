import config from '@/config';
import storage from '@/utils/storage';
import constant from '@/utils/constant';
import { login, logout, getInfo, getIOSInfo, loginPhone, destroyUser, thirdLogin } from '@/api/login';
import { getToken, setToken, removeToken } from '@/utils/auth';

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
		//邀请码，会员码，老版本写错
		inviterCode: storage.get(constant.inviterCode),
		//真正的邀请码
		inviterCode2: storage.get(constant.inviterCode2),
		//会员号
		memberNumber: storage.get(constant.memberNumber),
		//邀请人数
		inviterCount: storage.get(constant.inviterCount),
		// 是否完成   0未完成  2实名认证成功 3银行卡绑定成功
		finishLevel: storage.get(constant.finishLevel),
		// 0 - 短期，1 - 长期
		verificationType: storage.get(constant.verificationType),
		// chatId
		chatId: storage.get(constant.chatId),
		// userSign
		userSign: storage.get(constant.userSign),
		status: storage.get(constant.status),
		ifSpecial: storage.get(constant.ifSpecial),
		rewardPoint: storage.get(constant.rewardPoint),
		roles: storage.get(constant.roles),
		// 0 -个人 1-商家
		businessType: storage.get(constant.businessType)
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
		SET_INVITER_CODE2: (state, inviterCode2) => {
			state.inviterCode2 = inviterCode2
			storage.set(constant.inviterCode2, inviterCode2)
		},
		SET_MEMBER_NUMBER: (state, memberNumber) => {
			state.memberNumber = memberNumber
			storage.set(constant.memberNumber, memberNumber)
		},
		SET_INVITER_COUNT: (state, inviterCount) => {
			state.inviterCount = inviterCount
			storage.set(constant.inviterCount, inviterCount)
		},
		SET_FINISH_LEVEL: (state, finishLevel) => {
			state.finishLevel = finishLevel
			storage.set(constant.finishLevel, finishLevel)
		},
		SET_VERIFICATION_TYPE: (state, verificationType) => {
			state.verificationType = verificationType
			storage.set(constant.verificationType, verificationType)
		},
		SET_CHAT_ID: (state, chatId) => {
			state.chatId = chatId
			storage.set(constant.chatId, chatId)
		},
		SET_USER_SIGN: (state, userSign) => {
			state.userSign = userSign
			storage.set(constant.userSign, userSign)
		},
		SET_STATUS: (state, status) => {
			state.status = status
			storage.set(constant.status, status)
		},
		SET_IF_SPECIAL: (state, ifSpecial) => {
			state.ifSpecial = ifSpecial
			storage.set(constant.ifSpecial, ifSpecial)
		},
		SET_REWARD_POINT: (state, rewardPoint) => {
			state.rewardPoint = rewardPoint
			storage.set(constant.rewardPoint, rewardPoint)
		},
		SET_BUSINESS_TYPE: (state, businessType) => {
			state.businessType = businessType
			storage.set(constant.businessType, businessType)
		},
		SET_ROLES: (state, roles) => {
			state.roles = roles
			storage.set(constant.roles, roles)
		}
	},

	actions: {

		// 登录
		LoginPhone({
			commit
		}, userInfo) {
			return new Promise((resolve, reject) => {
				loginPhone(userInfo).then(res => {
					console.log("res: " + JSON.stringify(res));
					setToken(res.data.access_token)
					commit('SET_TOKEN', res.data.access_token)
					commit('SET_IF_LOGIN', 1)
					resolve(res)
				}).catch(error => {
					reject(error)
				})
			})
		},

		// 三方登录
		ThirdLogin({
			commit
		}, loginInfo) {
			return new Promise((resolve, reject) => {
				thirdLogin(loginInfo).then(res => {
					console.log("res: " + JSON.stringify(res));
					if (res.code == 200 && res.data && res.data.access_token) {
						setToken(res.data.access_token)
						commit('SET_TOKEN', res.data.access_token)
						commit('SET_IF_LOGIN', 1)
					}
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
					// console.log('user: ' + JSON.stringify(user))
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
					const inviterCode2 = (userIfNull || user.inviterCode2 == "" || user.inviterCode2 == null) ? "" : user.inviterCode2
					const memberNumber = (userIfNull || user.memberNumber == null) ? 0 : user.memberNumber
					const inviterCount = (userIfNull || user.inviterCount == null) ? 0 : user.inviterCount
					const finishLevel = (userIfNull || user.finishLevel == null) ? 0 : user.finishLevel
					const verificationType = (userIfNull || user.verificationType == null) ? 0 : user.verificationType
					const chatId = (userIfNull || user.chatId == "") ? "" : user.chatId
					const userSign = (userIfNull || user.userSign == "") ? "" : user.userSign
					const status = (userIfNull || user.userSign == "0") ? "" : user.status
					const ifSpecial = (userIfNull || user.ifSpecial == "") ? "" : user.ifSpecial
					const rewardPoint = (userIfNull || user.rewardPoint == null) ? 0 : user.rewardPoint
					const businessType = (userIfNull || user.businessType === null || user.businessType === undefined) ? -1 : user.businessType
					const roles = (userIfNull || !Array.isArray(user.roles)) ? [] : user.roles.map(r => r.roleKey);


					commit('SET_USER_ID', userId)
					commit('SET_USER_NAME', userName)
					commit('SET_NICK_NAME', nickName)
					commit('SET_PHONE_NUMBER', phonenumber)
					commit('SET_AVATAR', avatar)
					commit('SET_WETHER_ADMIN', whetherAdmin)
					commit('SET_IF_MEMBER', ifMember)
					commit('SET_INVITER_CODE', inviterCode)
					commit('SET_INVITER_CODE2', inviterCode2)
					commit('SET_MEMBER_NUMBER', memberNumber)
					commit('SET_INVITER_COUNT', inviterCount)
					commit('SET_FINISH_LEVEL', finishLevel)
					commit('SET_VERIFICATION_TYPE', verificationType)
					commit('SET_CHAT_ID', chatId)
					commit('SET_USER_SIGN', userSign)
					commit('SET_STATUS', status)
					commit('SET_IF_SPECIAL', ifSpecial)
					commit('SET_REWARD_POINT', rewardPoint)
					commit('SET_BUSINESS_TYPE', businessType)
					commit('SET_ROLES', roles)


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
					commit('SET_INVITER_CODE2', "")
					commit('SET_MEMBER_NUMBER', "")
					commit('SET_INVITER_COUNT', 0)
					commit('SET_FINISH_LEVEL', 0)
					commit('SET_VERIFICATION_TYPE', 0)
					commit('SET_CHAT_ID', "")
					commit('SET_USER_SIGN', "")
					commit('SET_STATUS', "")
					commit('SET_IF_SPECIAL', "")
					commit('SET_REWARD_POINT', 0)
					commit('SET_BUSINESS_TYPE', "")
					commit('SET_ROLES', [])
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
					commit('SET_INVITER_CODE2', "")
					commit('SET_MEMBER_NUMBER', "")
					commit('SET_INVITER_COUNT', 0)
					commit('SET_FINISH_LEVEL', 0)
					commit('SET_VERIFICATION_TYPE', 0)
					commit('SET_CHAT_ID', "")
					commit('SET_USER_SIGN', "")
					commit('SET_STATUS', "")
					commit('SET_IF_SPECIAL', "")
					commit('SET_REWARD_POINT', 0)
					commit('SET_BUSINESS_TYPE', "")
					commit('SET_ROLES', [])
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