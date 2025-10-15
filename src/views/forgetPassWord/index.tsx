import { useCallback, useEffect, useState } from 'react';
import { Button, Form, Input, message, Select } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useStore';
import { UserOutlined, LockOutlined, PhoneOutlined } from '@ant-design/icons';
import './index.css';
import { GetAccountsValidate } from "./common/index";
import { encryptAES } from '@/utils/aes';
import { throttle } from '@/utils/throttle';

const ForgetPassWord = () => {

    const [form] = Form.useForm();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const location = useLocation();
    const { scheduleId } = location.state || {};


    const handleTouchStart = (e: any) => {
        console.log('Touch started', e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchMove = (e: any) => {
        console.log('Touch moved', e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchEnd = (e: any) => {
        console.log('Touch ended');
    };

    const handleClickLogin = throttle(useCallback(
        async ({ phoneNumber }: any) => {
            try {
                const params = {
                    phone: phoneNumber,
                    scheduleId: scheduleId
                }

                const { data, status, msg } = await GetAccountsValidate(params)
                if (status == 200) {
                    console.log(data);
                    navigate('/resetPassWord', {
                        state: { datas: data },
                    });
                } else {
                    msg && message.error(msg)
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
            <div>忘记密码</div>
        </div>
        <div className='contaion'>
            <div className='structure'>
                <Form form={form} name="login__form" onFinish={handleClickLogin}>
                    <Form.Item name="phoneNumber" rules={[{ required: true, message: '请输入手机号' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]}>
                        <Input prefix={<PhoneOutlined className="site-form-item-icon" />} size="large" placeholder="手机号" />
                    </Form.Item>
                    <Form.Item>
                        <div className="submit-btn">
                            <Button type="primary" htmlType="submit" size="large" >
                                找回密码
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </div>
        </div>
    </div>
}

export default ForgetPassWord