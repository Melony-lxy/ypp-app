import constant from './constant'

// 存储变量名
let storageKey = 'storage_data'

// 存储节点变量名
let storageNodeKeys = [constant.userId, constant.userName, constant.nickName, constant.phonenumber, constant.avatar,
	constant.whetherAdmin, constant.ifLogin, constant.ifMember, constant.inviterCode, constant.inviterCode2, constant.memberNumber,
	constant.inviterCount, constant.finishLevel, constant.verificationType, constant.chatId, constant.userSign, constant.status,
	constant.ifSpecial, constant.rewardPoint, constant.businessType, constant.roles
]

// 存储的数据
let storageData = uni.getStorageSync(storageKey) || {}

const storage = {
	set: function(key, value) {
		if (storageNodeKeys.indexOf(key) != -1) {
			let tmp = uni.getStorageSync(storageKey)
			tmp = tmp ? tmp : {},
				tmp[key] = value
			uni.setStorageSync(storageKey, tmp)
		}
	},
	get: function(key) {
		// return storageData[key] || ""
		return (storageData[key] !== undefined && storageData[key] !== null) ? storageData[key] : "";
	},
	remove: function(key) {
		delete storageData[key]
		uni.setStorageSync(storageKey, storageData)
	},
	clean: function() {
		uni.removeStorageSync(storageKey)
	}
}

export default storage