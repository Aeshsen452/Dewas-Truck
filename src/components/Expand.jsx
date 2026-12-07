import React from 'react';
import { Button, Popover } from 'antd';
const content = (children) => (
    <div>
        <p style={{ margin: 0 }}>{children}</p>
    </div>
);
const Expand = ({ children }) => {
    return (
        <Popover Popover content={() => content(children)} >
            <Button type="primary">Show Remark</Button>
        </Popover >
    )
};
export default Expand;
