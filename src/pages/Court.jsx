import { useState } from 'react'
import { Table, Button, Modal, Form, Input, Select, Space, message } from 'antd'
const { Option } = Select

export default function Court() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()
  const [data, setData] = useState([
    {id:1, name:'1号场地', position:'一楼', price:'80元/小时', status:'可用'}
  ])

  const columns = [
    {title: '场地名称', dataIndex: 'name', key: 'name'},
    {title: '位置', dataIndex: 'position', key: 'position'},
    {title: '价格', dataIndex: 'price', key: 'price'},
    {title: '状态', dataIndex: 'status', key: 'status'},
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
        <Button type="primary" onClick={add}>新增场地</Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />
      
      <Modal title="场地信息" open={isModalOpen} onOk={handleOk} onCancel={()=>setIsModalOpen(false)}>
        <Form form={form} layout="vertical">
          <Form.Item name="id" hidden><Input /></Form.Item>
          <Form.Item name="name" label="场地名称" rules={[{required:true}]}>
            <Input />
          </Form.Item>
          <Form.Item name="position" label="位置" rules={[{required:true}]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="价格" rules={[{required:true}]}>
            <Input placeholder="如：80元/小时" />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{required:true}]}>
            <Select>
              <Option value="可用">可用</Option>
              <Option value="维护中">维护中</Option>
              <Option value="停用">停用</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
