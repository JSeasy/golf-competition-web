import {Layout} from 'antd'
import Sider from 'antd/es/layout/Sider'
import { Outlet } from 'react-router-dom'
import "./index.less"
import LayoutMenu from './components/Menu/index'
import LayoutHeader from './components/Header'
const LayoutIndex=()=>{
  // 从store中获取token


  return (
    <div className="container">
      <Sider collapsible width={220} theme="light">
        <LayoutMenu/>
      </Sider>
      <Layout>
        <Layout.Header style={{background:'#fff'}}>
          <LayoutHeader/>
        </Layout.Header>
        <Layout.Content>
          <Outlet/>
        </Layout.Content>
        {/* <Layout.Footer>
          Footer
        </Layout.Footer> */}
      </Layout>
    </div>
  )
}

export default LayoutIndex