import { useState } from 'react'
import { Table, Button, Modal, Form, Input, Space, message } from 'antd'

export default function Customer() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()
  const [data, setData] = useState([
    {id:1, name:'李四', phone:'13800138000', courseCount:10, remainCount:8}
  ])

  const columns = [
    {title: '客户姓名', dataIndex: 'name', key: 'name'},
    {title: '联系电话', dataIndex: 'phone', key: 'phone'},
    {title: '购买课时', dataIndex: 'courseCount', key: 'courseCount'},
    {title: '剩余课时', dataIndex: 'remainCount', key: 'remainCount'},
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
        <Button type="primary" onClick={add}>新增客户</Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />
      
      <Modal title="客户信息" open={isModalOpen} onOk={handleOk} onCancel={()=>setIsModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="id" hidden><Input /></Form.Item>
          <Form.Item name="name" label="客户姓名" rules={[{required:true}]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="联系电话" rules={[{required:true}]}>
            <Input />
          </Form.Item>
          <Form.Item name="courseCount" label="购买课时" rules={[{required:true}]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="remainCount" label="剩余课时" rules={[{required:true}]}>
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
