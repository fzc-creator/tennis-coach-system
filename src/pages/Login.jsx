import { useState } from 'react'
import { Card, Input, Button, message } from 'antd'
export default function Login({ onLoginSuccess }) {
  const [password, setPassword] = useState('')
  const adminPass = import.meta.env.VITE_ADMIN_PASSWORD
  const handleLogin = () => {
    if (password === adminPass) {
      localStorage.setItem('admin_logged', 'true')
      message.success('登录成功')
      onLoginSuccess()
    } else message.error('密码错误')
  }
  return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' }}>
    <Card title="管理员登录" style={{ width: 400 }}>
      <Input.Password placeholder="请输入管理员密码" value={password} onChange={e=>setPassword(e.target.value)} onPressEnter={handleLogin} style={{ marginBottom: 20 }}/>
      <Button type="primary" block onClick={handleLogin}>登录</Button>
    </Card>
  </div>
}
