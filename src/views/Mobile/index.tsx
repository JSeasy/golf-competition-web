import { useCallback, useEffect, useState } from 'react';
import { Button, Form, Input, message, Select } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useStore';
import { UserOutlined, LockOutlined, PhoneOutlined } from '@ant-design/icons';
import './index.css';
import { GetScheduleIdListApi, SetGolfAccounts } from "./common/services";
import { encryptAES } from '@/utils/aes';
import { throttle } from '@/utils/throttle'

const MobilePhoneFun = () => {

    const [scheduleText, setScheduleText] = useState('') //存储头部标签
    const [groupList, setGroupList] = useState([]) // 存储组的列表
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { leagueId, scheduleId, row } = location.state || {};
    const INIT_DATA = {
        userName: '',
        password: '',
        remember: false,
    };


    const handleTouchStart = (e: any) => {
        console.log('Touch started', e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchMove = (e: any) => {
        console.log('Touch moved', e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchEnd = (e: any) => {
        console.log('Touch ended', scheduleText);
    };

    //获取赛程
    const getScheduleIdListFun = async () => {
        try {
            const { status, data, msg } = await GetScheduleIdListApi({
                scheduleId: scheduleId ? scheduleId : '7',
            });
            if (status !== 200) {
                return message.error(msg);
            }
            setScheduleText(data?.gfSchedule?.name)
            setGroupList(data?.group.map((v: any, i: number) => {
                return { value: v.groupId, label: v.groupName }
            }))
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getScheduleIdListFun()
        console.log(leagueId);

    }, [])

    //点击确定注册
    const handleClickLogin = throttle(useCallback(
        async ({ groups, userName, password, phoneNumber }: any) => {
            console.log(groups, userName, password, phoneNumber);
            try {
                const params = {
                    username: encryptAES(userName),
                    password: encryptAES(password),
                    phone: phoneNumber,
                    groupId: groups,
                    leagueId: leagueId ? leagueId : 5,
                    role: 26263443,
                    status: 0,
                    scheduleId: scheduleId ? scheduleId : 1
                }

                const { data, status, msg } = await SetGolfAccounts(params)
                if (status == 200) {

                } else {
                    msg && message.error(msg)
                }
            } catch {

            }
        },
        [dispatch, navigate]
    ), 1000)

    return (
        <div className="app-container"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            {/* <video autoPlay loop muted playsInline className="video">
                <source src="your-video-url.mp4" type="video/mp4" />
                抱歉，你的浏览器不支持视频播放。
            </video> */}
            <div className='headerDiv'>
                <div>{scheduleText}</div>
            </div>
            <div className='contaion'>
                <div className='structure'>
                    <Form form={form} initialValues={INIT_DATA} name="login__form" onFinish={handleClickLogin}>
                        <Form.Item name="groups" rules={[{ required: true, message: '请选择组' }]}>
                            <Select
                                options={groupList}
                            />

                        </Form.Item>
                        <Form.Item name="userName" rules={[{ required: true, message: '请输入账号' }, { pattern: /^[a-zA-Z0-9_]{3,20}$/, message: '账号需由字母、数字、下划线组成，长度在 3 - 20 位之间' }]}>
                            <Input prefix={<UserOutlined className="site-form-item-icon" />} size="large" placeholder="账号" />
                        </Form.Item>
                        <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }, { pattern: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#])[a-zA-Z\d@#]{6,}$/, message: '密码长度至少为 6 位，且需包含至少一个字母和一个数字' }]}>
                            <Input.Password
                                prefix={<LockOutlined className="site-form-item-icon" />}
                                size="large"
                                type="password"
                                placeholder="密码"
                            />
                        </Form.Item>
                        <Form.Item name="phoneNumber" rules={[{ required: true, message: '请输入手机号' }, { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }]}>
                            <Input prefix={<PhoneOutlined className="site-form-item-icon" />} size="large" placeholder="手机号" />
                        </Form.Item>
                        <Form.Item>
                            <div className="submit-btn">
                                <Button type="primary" htmlType="submit" size="large" >
                                    注册
                                </Button>
                                <a onClick={() => {
                                    navigate('/forgetPassWord', {
                                        state: { scheduleId: scheduleId },
                                    });
                                }}>忘记密码</a>
                            </div>
                        </Form.Item>
                    </Form>
                </div>
            </div>
        </div>
    );
};

export default MobilePhoneFun;    