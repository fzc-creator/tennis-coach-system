import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
// 导入你的页面组件，路径和你现有文件完全匹配不用改
import Login from './pages/Login'
import Schedule from './pages/Schedule'
import Court from './pages/Court'
import Customer from './pages/Customer'

function App() {
  const [isLogin, setIsLogin] = useState(false)
  const navigate = useNavigate()

  // 未登录状态：只开放登录页
  if (!isLogin) {
    return (
      <Routes>
        <Route 
          path="/login" 
          element={
            <Login 
              onLoginSuccess={() => {
                setIsLogin(true)
                navigate('/schedule')
              }} 
            />
          } 
        />
        {/* 其他所有路径自动跳登录 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  // 已登录状态：开放所有业务页面
  return (
    <Routes>
      <Route path="/schedule" element={<Schedule />} />
      <Route path="/court" element={<Court />} />
      <Route path="/customer" element={<Customer />} />
      {/* 不存在的路径自动跳调度页 */}
      <Route path="*" element={<Navigate to="/schedule" replace />} />
    </Routes>
  )
}

export default App
