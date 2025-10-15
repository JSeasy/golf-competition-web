// import React, { useState } from 'react';
// import { Upload, Modal } from 'antd';
// import { PlusOutlined } from '@ant-design/icons';
// import { UploadChangeParam, UploadFile } from 'antd/lib/upload/interface';
// import ImgCrop from 'antd-img-crop';
// import 'antd/dist/antd.css'; // 导入Ant Design的样式

// const getBase64 = (file: File | Blob): Promise<string> =>
//   new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result as string);
//     reader.onerror = error => reject(error);
//   });

// const AvatarUpload: React.FC = () => {
//   const [previewVisible, setPreviewVisible] = useState(false);
//   const [previewImage, setPreviewImage] = useState('');
//   const [fileList, setFileList] = useState<UploadFile[]>([]);

//   const handleCancel = () => setPreviewVisible(false);

//   const handlePreview = async (file: UploadFile) => {
//     if (!file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj as File);
//     }

//     setPreviewImage(file.url || (file.preview as string));
//     setPreviewVisible(true);
//   };

//   const handleChange = ({ fileList }: UploadChangeParam) => setFileList(fileList);

//   const beforeUpload = (file: File) => {
//     const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
//     if (!isJpgOrPng) {
//       Modal.error({
//         title: '上传失败',
//         content: '只能上传 JPG/PNG 文件!',
//       });
//     }
//     const isLt2M = file.size / 1024 / 1024 < 2;
//     if (!isLt2M) {
//       Modal.error({
//         title: '上传失败',
//         content: '图片必须小于 2MB!',
//       });
//     }
//     return isJpgOrPng && isLt2M;
//   };

//   return (
//     <>
//       <ImgCrop rotate>
//         <Upload
//           action="https://www.mocky.io/v2/5cc8019d300000980a055e76" // 修改为实际的上传地址
//           listType="picture-card"
//           fileList={fileList}
//           onPreview={handlePreview}
//           onChange={handleChange}
//           beforeUpload={beforeUpload}
//         >
//           {fileList.length >= 1 ? null : (
//             <div>
//               <PlusOutlined />
//               <div style={{ marginTop: 8 }}>Upload</div>
//             </div>
//           )}
//         </Upload>
//       </ImgCrop>
//       <Modal visible={previewVisible} footer={null} onCancel={handleCancel}>
//         <img alt="example" style={{ width: '100%' }} src={previewImage} />
//       </Modal>
//     </>
//   );
// };

// export default AvatarUpload;
