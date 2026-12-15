# Semi Design React · Tooltip 大圆角下的箭头接缝

这个仓库用于复现和回归验证 [Semi Design React](https://github.com/DouyinFE/semi-design) 的一个显示问题。当单行 Tooltip 位于触发按钮右侧时，增大气泡圆角会让左侧箭头根部的上下两端各露出一处尖刺。

示例直接使用官方 npm 包 `@douyinfe/semi-ui@2.105.2` 和 React 18.3.1。页面采用 Semi 默认亮色主题及组件，无额外样式表，也不依赖业务项目。

## 预期与实测

预期箭头与气泡轮廓平滑衔接。下图是 Chromium 在设备像素比 3 下的实测截图，按钮数字表示圆角半径，单位为 px。

![6 px 接缝平滑，14 px 和 24 px 的箭头根部上下各露出一处尖刺](./tooltip-comparison.png)

| 圆角 | 设置 | 实测结果 |
| --- | --- | --- |
| 6 px | 默认主题，直接继承 | 接缝平滑 |
| 14 px | 仅覆盖 Tooltip 的圆角变量 | 上下两端出现尖刺 |
| 24 px | 仅覆盖 Tooltip 的圆角变量 | 尖刺更明显 |

## 本地复现

使用 Node.js 24 和 pnpm 12.3.4 验证。

```sh
git clone https://github.com/aifuxi/semi-react-tooltip-repro.git
cd semi-react-tooltip-repro
pnpm install --frozen-lockfile
pnpm dev
```

1. 用桌面浏览器打开 [本地 Demo](http://127.0.0.1:5186/)，保持提示文字单行显示。
2. 在「常显对照」中比较三个气泡左侧的箭头根部。可放大页面观察接缝。
3. 切到「悬停触发」，依次悬停在 6、14、24 三个按钮上，等入场动画结束。两种模式下均可复现。

若要验证生产构建，先停止开发服务，再运行 `pnpm build` 和 `pnpm preview`。两种服务共用 5186 端口。

## 最小示例

[main.jsx](./main.jsx) 中的 `Example` 固定使用 `position="right"`、默认箭头和相同文案。只需把 `--semi-border-radius-medium` 设在 Tooltip 浮层上即可单独复现。

```jsx
import { Button, Tooltip } from '@douyinfe/semi-ui';

export default function Example() {
  return (
    <Tooltip
      position="right"
      content="04 分享给同事，一起修改和评论"
      style={{ '--semi-border-radius-medium': '24px' }}
    >
      <Button>悬停查看</Button>
    </Tooltip>
  );
}
```

在这个版本中，单行气泡实测高 36 px，箭头为 7 × 24 px，居中时距气泡顶底各 6 px。箭头仅与气泡重叠 1 px。圆角增大后，气泡边缘向内收缩，露出箭头根部的直边。
