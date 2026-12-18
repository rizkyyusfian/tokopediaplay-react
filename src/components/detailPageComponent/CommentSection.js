import { useState } from 'react';
import { Layout, Space, Typography, Card, Button, Form, Input } from 'antd';
import useApiRequest from '../../hooks/useApiRequest';
import CommentDateFormatUtil from '../../utils/CommentDateFormatUtil';
import '../../styles/components/detailPageComponent/commentsection.css';
const { Sider, Content } = Layout;
const { TextArea } = Input;
const { Title } = Typography;

const CommentSection = ({ id }) => {

    const { data, refetch } = useApiRequest(`http://127.0.0.1:8000/comment/${id}`);
    const [form] = Form.useForm();
    const [feedback, setFeedback] = useState(null);
    const [saving, setSaving] = useState(false);

    async function post(values) {
        setSaving(true);
        try {
            const response = await fetch(`http://127.0.0.1:8000/comment/${id}`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(values),
            });
            if (!response.ok) throw new Error();
            form.resetFields(['comment']);
            refetch();
            setFeedback('Comment posted.');
        } catch {
            setFeedback('Could not post. Check the connection and try again.');
        } finally {
            setSaving(false);
        }
    }

    return (
        <Sider className="sider" width={320}>
            <Content className="comment-content-title">
                <Title level={3} style={{color:'white'}}>Comments</Title>
            </Content>
            <Content className="comment-content-form">
                <Form form={form} onFinish={post} initialValues={{ userName: JSON.parse(sessionStorage.getItem('user'))?.userName || '' }}>
                    <Form.Item name="userName" rules={[{ required: true, whitespace:true, message:'Enter your name.' }]}>
                        <Input aria-label="Name" name="userName" placeholder="Name" />
                    </Form.Item>
                    <Form.Item name="comment" rules={[{ required: true, whitespace:true, message:'Write a comment.' }]}>
                        <TextArea aria-label="Comment" name="comment" placeholder="Share your comment" autoSize={{minRows:2}} />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" loading={saving}>Post comment</Button>
                    <p style={{color:'white'}} role="status">{feedback}</p>
                </Form>
            </Content>

            <Content className='comment-content-display'>
                <Space direction="vertical" size={20}>
                    {data?.commentList?.map((comment, index) => (
                        <Card key={index} size="small" style={{ width: 260 }}>
                            <span className='comment-content-display-card-name'>{comment.userName}</span>
                            <span className='comment-content-display-card-date'>{CommentDateFormatUtil(comment.createdAt)}</span>
                            <hr />
                            <span className='comment-content-display-card-comment'>{comment.comment}</span>
                        </Card>
                    ))}
                </Space>
            </Content>
        </Sider>
    );
};
export default CommentSection;