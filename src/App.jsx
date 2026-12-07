import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate, BrowserRouter } from 'react-router-dom'
import { Layout, Menu, message } from 'antd'
import { CalendarOutlined, UserOutlined, EnvironmentOutlined, LogoutOutlined } from '@ant-design/icons'
import Schedule from './pages/Schedule'
import Customer from './pages/Customer'
import Court from './pages/Court'
import Login from './pages/Login'
const { Header, Sider, Content } = Layout

function AppInner() {
  const [isLogin, setIsLogin] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    if (localStorage.getItem('admin_logged') === 'true') setIsLogin(true)
  }, [])

  const logout = () => {
    localStorage.removeItem('admin_logged')
    setIsLogin(false)
    message.success('退出成功')
    navigate('/login')
  }

  if (!isLogin) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLoginSuccess={() => {setIsLogin(true); navigate('/schedule')}} />}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    )
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="dark" width={220}>
        <div style={{ height: 60, color: '#fff', lineHeight: '60px', textAlign: 'center', fontSize: 16, fontWeight: 'bold' }}>网球管理系统</div>
        <Menu
          theme="dark"
          mode="inline"
          items={[
            { key: 'schedule', icon: <CalendarOutlined />, label: '排课管理', onClick: () => navigate('/schedule') },
            { key: 'customer', icon: <UserOutlined />, label: '客户管理', onClick: () => navigate('/customer') },
            { key: 'court', icon: <EnvironmentOutlined />, label: '场地管理', onClick: () => navigate('/court') },
            { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', onClick: logout },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff' }} />
        <Content style={{ margin: '16px' }}>
          <Routes>
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/customer" element={<Customer />} />
            <Route path="/court" element={<Court />} />
            <Route path="*" element={<Navigate to="/schedule" />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  )
}

export default function App() {
  return <BrowserRouter><AppInner /></BrowserRouter>
}
