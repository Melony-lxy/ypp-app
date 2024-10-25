import request from '@/utils/request'
// 用户头像上传
export function uploadFiles(fileList) {
  return upload({
    url: '/file/uploadList',
	method: 'post',
  })
}