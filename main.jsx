import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Button, Card, Col, Radio, RadioGroup, Row, Space, Tag, Tooltip, Typography,
} from '@douyinfe/semi-ui';

const text = '04 分享给同事，一起修改和评论';

function Example({ radius, pinned }) {
  return (
    <Tooltip
      position="right"
      content={text}
      style={radius === 6 ? undefined : { '--semi-border-radius-medium': radius + 'px' }}
      {...(pinned ? { trigger: 'custom', visible: true } : {})}
    >
      <Button aria-label={radius + " px"}>{radius}</Button>
    </Tooltip>
  );
}

function App() {
  const [mode, setMode] = useState('pinned');
  return (
    <Row type="flex" justify="center">
      <Col xs={24} sm={20} md={16} lg={14} xl={12} xxl={10}>
        <Card
          title={<Typography.Title heading={6}>Tooltip 箭头接缝</Typography.Title>}
          headerExtraContent={<Tag>Semi 2.105.2</Tag>}
          footer={
            <Typography.Text type="secondary" size="small">
              圆角变量 <Typography.Text size="small" code>--semi-border-radius-medium</Typography.Text>
            </Typography.Text>
          }
        >
          <Space vertical align="start" spacing="loose">
            <RadioGroup
              aria-label="显示方式"
              type="button"
              value={mode}
              onChange={event => setMode(event.target.value)}
            >
              <Radio value="pinned">常显对照</Radio>
              <Radio value="hover">悬停触发</Radio>
            </RadioGroup>
            <Typography.Text>
              {mode === 'pinned'
                ? '按钮数值为圆角半径（px）。观察气泡左侧箭头根部的上下两端。'
                : '依次悬停在 6、14、24 px 按钮上，等动画结束后观察箭头根部。'}
            </Typography.Text>
            {[6, 14, 24].map(radius => (
              <Example key={mode + radius} radius={radius} pinned={mode === 'pinned'} />
            ))}
          </Space>
        </Card>
      </Col>
    </Row>
  );
}

createRoot(document.getElementById('root')).render(<App />);
