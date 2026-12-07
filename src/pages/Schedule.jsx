import { useState } from 'react'
import { Table, Button, Modal, Form, Input, DatePicker, Select, Space, message } from 'antd'
const { Option } = Select

export default function Schedule() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()
  const [data, setData] = useState([
    {id:1, courseName:'网球入门课', coach:'张教练', time:'2024-06-10 14:00', court:'1号场地', student:'李四'}
  ])

  const columns = [
    {title: '课程名称', dataIndex: 'courseName', key: 'courseName'},
    {title: '教练', dataIndex: 'coach', key: 'coach'},
    {title: '上课时间', dataIndex: 'time', key: 'time'},
    {title: '场地', dataIndex: 'court', key: 'court'},
    {title: '学员', dataIndex: 'student', key: 'student'},
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={()=>edit(record)}>编辑</Button>
          <Button type="link" danger onClick={()=>del(record.id)}>删除</Button>
        </Space>
      )
    }
  ]

  const add = () => {
    form.resetFields()
    setIsModalOpen(true)
  }

  const edit = (record) => {
    form.setFieldsValue(record)
    setIsModalOpen(true)
  }

  const del = (id) => {
    setData(data.filter(item=>item.id!==id))
    message.success('删除成功')
  }

  const handleOk = () => {
    form.validateFields().then(values=>{
      if(values.id) {
        setData(data.map(item=>item.id===values.id ? values : item))
        message.success('编辑成功')
      } else {
        setData([...data, {...values, id: Date.now()}])
        message.success('新增成功')
      }
      setIsModalOpen(false)
    })
  }

  return (
    <div style={{padding:24}}>
      <div style={{marginBottom:16}}>
        <Button type="primary" onClick={add}>新增排课</Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />
      
      <Modal title="排课信息" open={isModalOpen} onOk={handleOk} onCancel={()=>setIsModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="id" hidden><Input /></Form.Item>
          <Form.Item name="courseName" label="课程名称" rules={[{required:true}]}>
            <Input />
          </Form.Item>
          <Form.Item name="coach" label="教练" rules={[{required:true}]}>
            <Select>
              <Option value="张教练">张教练</Option>
              <Option value="李教练">李教练</Option>
              <Option value="王教练">王教练</Option>
            </Select>
          </Form.Item>
          <Form.Item name="time" label="上课时间" rules={[{required:true}]}>
            <DatePicker showTime style={{width:'100%'}} />
          </Form.Item>
          <Form.Item name="court" label="场地" rules={[{required:true}]}>
            <Select>
              <Option value="1号场地">1号场地</Option>
              <Option value="2号场地">2号场地</Option>
              <Option value="3号场地">3号场地</Option>
            </Select>
          </Form.Item>
          <Form.Item name="student" label="学员" rules={[{required:true}]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
