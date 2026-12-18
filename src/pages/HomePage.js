import { useState } from 'react';
import { Layout, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import HeaderComponent from '../components/layouts/HeaderComponent';
import FooterComponent from '../components/layouts/FooterComponent';
import VideoCard from '../components/homePageComponent/VideoCard';
import useApiRequest from '../hooks/useApiRequest';
import '../styles/pages/homepage.css';
const { Content } = Layout;

function HomePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const query = searchQuery.trim();
    const { data, error } = useApiRequest('http://127.0.0.1:8000/' + (query ? 'search?q=' + encodeURIComponent(query) : ''));
    const handleSearch = event => setSearchQuery(event.target.value);

    return (
        <Layout className="catalog">
            <HeaderComponent />
            <div className='content-search'>
                <div><h1>Shop by video</h1><p>Watch a demo, browse products and join the conversation.</p></div>
                <Input aria-label="Search videos" name='search' onChange={handleSearch} value={searchQuery} size="large" placeholder="Search videos" prefix={<SearchOutlined />} allowClear  />
            </div>
            <Content className='content-content'>
                <div className='content-content-card'>
                    {data?.videoList?.length === 0 && <p role="status">{query ? 'No matches. Try a shorter search.' : 'No videos yet. Run the API demo seed to add samples.'}</p>}
                    {error && <p role="alert">Could not reach the video API.</p>}
                    {data?.videoList?.map(video => (
                        <VideoCard id={video._id} key={video._id} title={video.title}
                            image={video.imageThumbnailUrl} link={video.videoUrl} />
                    ))}
                </div>
            </Content>
            <FooterComponent />
        </Layout >
    );
}

export default HomePage;