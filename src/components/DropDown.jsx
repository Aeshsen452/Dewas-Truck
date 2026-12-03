
import { MenuOutlined, UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';
const items = [
    {
        key: '1',
        label: 'Import',
        icon: <UploadOutlined />,

    },

    {
        key: '2',
        label: 'Export',
        icon: <DownloadOutlined />,
    },

];
const ExcelDropDown = ({ fn1, fn2 }) => (
    <Dropdown menu={{
        items, onClick: ({ key }) => {
            if (key === "1") {
                fn1();
            } else {
                fn2();
            }

        },
    }}>
        <a onClick={e => e.preventDefault()}>
            <Space>
                <MenuOutlined />

            </Space>
        </a>
    </Dropdown>
);
export default ExcelDropDown;