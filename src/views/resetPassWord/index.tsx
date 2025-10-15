import { useCallback, useEffect, useState } from 'react';
import { Button, Form, Input, message, Select } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useStore';
import { UserOutlined, LockOutlined, PhoneOutlined } from '@ant-design/icons';
import './index.css';
import { UpdateForgetPassApi } from "./common/index";
import { encryptAES, decryptAES } from '@/utils/aes';
import { throttle } from '@/utils/throttle';

const ResetPassWord = () => {

    const [form] = Form.useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { datas } = location.state || {};

    const handleTouchStart = (e: any) => {
        console.log('Touch started', e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchMove = (e: any) => {
        console.log('Touch moved', e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchEnd = (e: any) => {
        console.log('Touch ended');
    };

    // 手机号和账号回填
    useEffect(() => {
        if (datas) {
            console.log(datas, '234234234');
            initFormData()
        }
    }, [])

    // 表单数据回显
    const initFormData = async () => {
        const username = decryptAES(datas.username)
        form.setFieldsValue({
            ...datas,
            username,
            password: ''
        });
    }

    const validateToNextPassword = (_: any, value: any) => {
        if (value && value !== form.getFieldValue('password')) {
            return Promise.reject(new Error('两次输入的密码不一致'));
        }
        return Promise.resolve();
    };

    //点击确定重置
    const handleClickLogin = throttle(useCallback(
        async ({ password }: any) => {
            try {
                const params = {
                    ...datas,
                    password: encryptAES(password)
                }

                const { status, msg } = await UpdateForgetPassApi(params)
                if (status! == 200) {
                    return message.error(msg)
                }
            } catch {

            }
        },
        [dispatch, navigate]
    ), 1000)

    return <div className="app-container"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
    >
        {/* <video autoPlay loop muted playsInline className="video">
        <source src="your-video-url.mp4" type="video/mp4" />
        抱歉，你的浏览器不支持视频播放。
    </video> */}
        <div className='headerDiv'>
            <div>重置密码</div>
        </div>
        <div className='contaion'>
            <div className='structure'>
                <Form form={form} name="login__form" onFinish={handleClickLogin}>
                    <Form.Item name="username" rules={[{ required: true, message: '请输入账号' }, { pattern: /^[a-zA-Z0-9_]{3,20}$/, message: '账号需由字母、数字、下划线组成，长度在 3 - 20 位之间' }]}>
                        <Input prefix={<UserOutlined className="site-form-item-icon" />} size="large" placeholder="账号" />
                    </Form.Item>
                    <Form.Item name="phone" rules={[{ required: true, message: '请输入手机号' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]}>
                        <Input prefix={<PhoneOutlined className="site-form-item-icon" />} size="large" placeholder="手机号" />
                    </Form.Item>
                    <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }, { pattern: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#])[a-zA-Z\d@#]{6,}$/, message: '密码长度至少为 6 位，且需包含至少一个字母和一个数字' }]}>
                        <Input.Password
                            prefix={<LockOutlined className="site-form-item-icon" />}
                            size="large"
                            type="password"
                            placeholder="密码"
                        />
                    </Form.Item>
                    <Form.Item name="againPassword" rules={[
                        { required: true, message: '请输入密码' },
                        { pattern: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#])[a-zA-Z\d@#]{6,}$/, message: '密码长度至少为 6 位，且需包含至少一个字母和一个数字' },
                        { validator: validateToNextPassword }
                    ]}>
                        <Input.Password
                            prefix={<LockOutlined className="site-form-item-icon" />}
                            size="large"
                            type="password"
                            placeholder="再次输入密码"
                        />
                    </Form.Item>
                    <Form.Item>
                        <div className="submit-btn">
                            <Button type="primary" htmlType="submit" size="large" >
                                重置密码
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </div>
        </div>
    </div>
}

export default ResetPassWord