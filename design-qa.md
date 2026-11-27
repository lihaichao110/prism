# PRISM 机器人导览验收

## 对照画面

参考图为 [src/assets/images/robot.png](src/assets/images/robot.png)，尺寸为 1692 × 930。静态构建通过本地 HTTP 服务在 Chrome 打开。

| 画面 | 视口和截图像素 | 验收证据 |
| --- | --- | --- |
| 桌面待机与唤醒 | 1692 × 930，DPR 1 | [待机](/tmp/prism-robot-browser-qa/desktop-ready.png) · [唤醒](/tmp/prism-robot-browser-qa/desktop-awake.png) |
| 桌面同尺寸对照 | 两张原图均为 1692 × 930，对照图将每张缩小为 846 × 465 | [全幅对照](/tmp/prism-robot-browser-qa/desktop-comparison.png) · [机器人局部对照](/tmp/prism-robot-browser-qa/robot-comparison.png) |
| 灯光修改前后 | 两张唤醒画面均为 1692 × 930，按相同比例缩小 | [修改前后](/tmp/prism-robot-browser-qa/lighting-before-after.jpg) |
| 唤醒后跟随鼠标 | 从 1692 × 930 的桌面截图裁出头部 | [朝左、回正、朝右](/tmp/prism-robot-browser-qa/gaze-comparison.jpg) |
| 开机挥手 | 从 1692 × 930 的桌面截图裁出机械臂，另核对手机全幅 | [待机、抬臂张爪、收爪](/tmp/prism-robot-browser-qa/arm-wake-comparison.jpg) · [手机张爪](/tmp/prism-robot-browser-qa/arm-phone-open-full.png) |
| 宽视口实时画面 | 1512 × 733，DPR 1 | [实时待机](/tmp/prism-robot-browser-qa/desktop-wide-ready.png) |
| 手机待机与导览 | 390 × 844，DPR 1 | [待机](/tmp/prism-robot-browser-qa/mobile-ready.png) · [桌面近景](/tmp/prism-robot-browser-qa/mobile-guide.png) |

参考图使用抬臂笑脸。验收分别检查了扫描线待机、唤醒后的笑脸和挥手各阶段。手机画面按方案的上下布局单独取景。

## 核对结果

- **字体与文案**　Baskervville 衬线标题保留参考图的两行节奏和橙色斜体。副标题与按钮使用已确认文案。PRISM 和导航外链与站点现有品牌一致。
- **构图与颜色**　桌面维持左侧文案、右侧机器人。左侧木纹接收蓝色窗光，右侧木纹和机器人外壳受暖灯照亮，CRT 保留蓝色环境反光。手机上标题、CTA 与机器人都完整可见。镜头下移后两件齿轮可分别辨认，叶片逐渐淡出。
- **模型与动效**　复用原 GLB 的双腿模型，开机时验证肩部抬臂、肘部弯曲、手腕摆动和两片夹爪张合。颈部和肩部用衬件填充活动切口，脚底接触阴影随桌面镜头保留。手机与桌面海报均由实际待机场景截取。
- **交互与可访问性**　验证了待机时保持原位、唤醒后头部随鼠标左右转动、指针移出舞台后回正、滚回首屏后继续跟随，以及触屏原生纵向滚动、键盘与触屏唤醒、视口变化、两个作品锚点、手机菜单和两张作品卡的新窗口目标。模拟慢网、核心 GLB 请求失败、关闭 WebGL 和减少动效后，作品区仍可通过普通滚动和链接访问。
- **静态导出**　Node.js 24.15.0 下生产构建通过。Lint 只有页脚未使用导入的原有警告。7 个 GLB、前景叶片和两张海报从静态目录返回 200，内容与源文件一致。单独模拟螺丝刀请求失败，唤醒和作品入口仍可使用。

## 修订记录

1. 首次实时画面里的桌板太亮，脚底接触不够清楚。改用胡桃木贴图，缩短桌板深度并补脚底阴影。最终桌面和手机截图检查了这两处。
2. 首次滚动时舞台随页面滑走，桌面近景里平齿轮也与托盘相交。独立预留滚动距离并调整道具坐标后，复测确认舞台固定、两件道具分开，反向滚动能回到唤醒状态。 [桌面近景](/tmp/prism-robot-browser-qa/desktop-guide.png)
3. 手机滚动回到首屏后，按钮跟随模型的亚像素变化影响点击稳定性。按钮坐标取整、场景绘制层退出命中测试后，重新验证了滚回、触屏唤醒和作品导航。
4. [P1] 首屏原来的受光偏均匀，金属和桌面冷暖差异较弱。[P2] 前景叶片被裁得太小，桌面也少了参考图里的螺丝刀和笔筒。更新窗光和台灯方向、环境反射、木面起伏与道具接触阴影。恢复左下叶片，并挂接两个 GLB。重新截取两张待机海报，核对全幅和机器人局部。 [修改前后](/tmp/prism-robot-browser-qa/lighting-before-after.jpg)

## 验证范围

手机交互用 Chrome 触屏模拟验证。参考图的笔筒里有笔，现有 GLB 是空笔筒。现有 GLB 的模型轮廓、顶灯玻璃和木面高光仍有插图与实时渲染的差异。

final result: passed
