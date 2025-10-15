import  { useCallback, useEffect, useRef, useState } from 'react';
import * as React from "react";
import { useNavigate } from 'react-router-dom';
import { UserOutlined, LockOutlined, SafetyOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { Form, Input, Button, message, Space, Image } from 'antd';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setLogin } from '@/store/user';
import { LoginApi ,GetCaptcha} from './common/services';
import { encryptAES } from '../../utils/aes';

const Login: React.FC = () => {
  // const uuid = useRef<string>('');
  const [captchaUrl, setCaptchaUrl] = useState<string>('');
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const navigate = useNavigate();
  // const users: any = {};
  // const INIT_DATA = users.remember
  //   ? users
  //   : {
  //       username: '',
  //       password: '',
  //       remember: false,
  //     };
  const INIT_DATA =  {
    userName: '',
    password: '',
    remember: false,
  };

  useEffect(() => {
    getCaptcha();
  }, []);

  const getCaptcha = async() => {
    
    // const s: any = [];
    // const hexDigits = '0123456789abcdef';
    // for (let i = 0; i < 36; i++) {
    //   s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
    // }
    // s[14] = '4';
    // s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);
    // s[8] = s[13] = s[18] = s[23] = '-';
    // const _uuid = s.join('');
    // uuid.current = _uuid;
    // setCaptchaUrl(`${import.meta.env.VITE_API_URL}/sysUser/captcha?timestamp=${new Date().getTime()}`);

    try{
      const { data, status, msg } = await GetCaptcha();
      if(status===200){
        setCaptchaUrl(`data:image/jpeg;base64,${data}`);
      }else{
        message.error(msg);
      }
    }catch(e){
      console.error(e);
      message.error("获取验证码失败,请点击重试！");
    }

    

  };

 
  const handleClickLogin = useCallback(
    async ({ password, userName, captcha }: any) => {
      const hashedPassword=await encryptAES(password.replace(/\s+/g,''))
      const hashedUserName=await encryptAES(userName.replace(/\s+/g,''))
      try {
        const params = {
          userName:hashedUserName,
          password:hashedPassword,
          captcha:captcha.replace(/\s+/g,'')
          // captcha,
          // uuid: uuid.current,
          // grant_type: 'password',
        };
     
        // 模拟的 API 调用逻辑
        const { data, status, msg } = await LoginApi(params);

        if (status === 200) {
          if(data.role!==16626298){
            message.error("您没有权限访问该系统！");
            return;
          }
          localStorage.setItem('userId', data.id);
          getCaptcha();
          dispatch(setLogin(data.token));
          // navigate('/home');
        } else {
          msg && message.error(msg);
          getCaptcha();
        }
      } catch (e) {
        getCaptcha();
        console.error(e);
      }
    },
    [dispatch, navigate]
  );

  return (
    <LoginLayout>
      <LoginContainer>
        <LoginFromWarp className="login__warp">
          <LoginContainerHeader>高尔夫管理后台</LoginContainerHeader>
          <Form form={form} initialValues={INIT_DATA} name="login__form" onFinish={handleClickLogin}>
            <Form.Item name="userName" rules={[{ required: true, message: '请输入账号' }]}>
              <Input prefix={<UserOutlined className="site-form-item-icon" />} size="large" placeholder="账号" />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
              <Input.Password
                prefix={<LockOutlined className="site-form-item-icon" />}
                size="large"
                type="password"
                placeholder="密码"
              />
            </Form.Item>
            <Space>
              <Form.Item name="captcha" rules={[{ required: true, message: '请输入验证码' }]}>
                <Input prefix={<SafetyOutlined className="site-form-item-icon" />} size="large" placeholder="验证码" />
              </Form.Item>
              <div>
                <Image width={120} height={40} src={captchaUrl} preview={false}   onClick={getCaptcha}/>
              </div>
            </Space>
            <Form.Item>
              <Button type="primary" htmlType="submit" size="large" loading={user.status === 'loading'} className="submit-btn">
                登录
              </Button>
            </Form.Item>
          </Form>
        </LoginFromWarp>
      </LoginContainer>
    </LoginLayout>
  );
};

export default Login;

const LoginLayout = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  background: #fff;
`;

const LoginContainer = styled.div`
  width: 500px;
  height: 500px;
  box-sizing: border-box;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  background: transparent;
  padding: 20px;
  .ant-space-align-center {
    align-items: flex-start;
  }
`;
const LoginContainerHeader = styled.h1`
  height: 44px;
  line-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin-bottom: 20px;
  font-size: 32px;
  color: rgba(0, 0, 0, 0.85);
  > img {
    display: block;
    height: 44px;
    margin-bottom: 10px;
  } 
  > span {
    color: rgba(0, 0, 0, 0.85);
    font-weight: 600;
  }
`;

const LoginFromWarp = styled.div`
  width: 368px;
  margin: 0 auto;
  .icon {
    color: rgba(0, 0, 0, 0.25);
  }
  .submit-btn {
    width: 100%;
    margin-top: 15px;
  }
`;
