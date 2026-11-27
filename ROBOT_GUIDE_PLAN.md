# PRISM 作品导览员方案

**当前进度**　首版已接入两腿拆件机器人、工作台、托盘、两件齿轮、螺丝刀和笔筒。首页支持唤醒、醒后跟随鼠标和滚动导览，作品区展示 CodeVortex 和 Blog。

**场景主参考图**　[src/assets/images/robot.png](src/assets/images/robot.png)。整张图用于核对首页构图、机器人外形、冷暖光和桌面道具的位置。

## 访客怎样逛作品

访客打开首页，左侧看到标题和 `Explore my work`，右侧看到桌上的待机机器人。按下胸前按钮，机器人亮灯、露出笑脸，再抬臂屈肘，让手腕带动手掌摆动，两片夹爪跟着张合。唤醒后，头部会平滑转向鼠标所在的左侧或右侧，鼠标离开首屏时回正。继续向下滚动，它低头把机械臂伸向桌面，镜头随手臂下移，最后接入作品列表。访客也可以从顶部 `Work` 或首屏按钮直接进入列表，唤醒机器人是可选的。

完整体验里，桌面上的两到三件黄铜零件各对应一件作品。右下角的蓝图目前是桌面道具，计划用作 PRISM 自身的作品入口，讲述机器人的结构、材质和动效设计。

## 首版范围

| 功能 | 首版交付 |
| --- | --- |
| 工作室首屏 | 桌面宽屏保持左文右景。左侧用衬线大标题、短介绍和橙色行动按钮，右侧以冷蓝窗光和暖色台灯照亮象牙色机器人、黄铜关节和木质桌面。机器人、桌面和随镜头移动的关键物件进入 3D 场景。 |
| 鼠标跟随与回正 | 唤醒后，头部根据鼠标相对机器人中心的水平位置平滑转动，左右各约 20°，机身保持原位。指针移出首屏时头部回正，滚动时由导览接管。触屏保留轻触唤醒和原生滚动。 |
| 按钮唤醒 | 胸前橙色按钮有可点击、可聚焦的 HTML 控件。按下后依次亮起头顶灯、让蓝屏扫描线过渡成笑脸，再抬臂屈肘、摆动腕部并张合夹爪，最后收回到清醒姿态。整段约 1.75 秒，重复点击时继续当前动作。 |
| 滚动导览 | 一个连续镜头完成「机器人低头 → 指向桌面 → 镜头下移 → Selected Works 进入视口」。桌上先摆两件有明显轮廓的黄铜道具，让机械臂的指向清楚可辨。 |
| 直接访问作品 | `Work` 和 `Explore my work` 指向同一个 `#work` 锚点。保留并复用现有作品卡片，保留现有导航中的 CodeVortex 和 Blog 外链入口。 |

参考图用于构图、材质和灯光。品牌沿用 PRISM，首屏采用 `Made to move.` 和 `I build interactive experiences for the web.`。窄屏采用标题在上、机器人在下的构图，按新视口重新取景，使用更短的滚动过渡。

## 后续的桌面作品入口与蓝图

- **黄铜零件。** 每件零件绑定一个作品 ID。鼠标悬停或键盘聚焦时显示项目名并轻转，点击、触屏轻触或键盘激活时直接展开。镜头推近被选物件，HTML 项目详情同步出现。关闭详情或按 Esc 后回到桌面视角，并把焦点还给对应入口。首批建议选有现成封面的 CodeVortex 和 Blog。Agent Flow 在作品文案和素材确认后可作为第三件。
- **PRISM 蓝图。** 点击桌角蓝图，纸面展开，显示头部、灯、手臂关节的结构草图，同时介绍外壳和黄铜材质、冷暖布光以及鼠标跟随、唤醒和导览的动画设计。正文用 HTML 呈现，便于阅读和键盘操作，也可从作品列表直接打开。
- **内容复用。** 桌面入口、详情和项目列表共用作品 ID、标题、封面与简介。第一批项目介绍和 PRISM 蓝图内容定稿后再绑定到对应物件。

## 参考图资产拆解

首屏和滚动后的桌面近景共同决定建模范围。需要转动、受光、遮挡或被镜头推近的物件优先建模。远处的工作室陈设先放进背景图，等两个机位都跑通后，再决定哪些装饰需要独立的深度层。

### 需要建模的部分

| 资产 | 建议做法 | 阶段 |
| --- | --- | --- |
| 机器人头部与机身 | 做成一套可动模型，颈部转轴和机身转轴独立。头部需要完整的正侧面轮廓，包含 CRT 屏框、弧面玻璃、侧旋钮和通风槽。机身包含外壳、底座和脚，桌面镜头里要看得出脚底接触和投影。 | 首版 |
| 机械臂与夹爪 | 肩、肘、腕或夹爪按动作需要拆成可转动部件，以挥手和指向桌面的姿势校验关节原点、活动范围和桌面净空。 | 首版 |
| 头顶灯与胸前按钮 | 灯罩与内部发光体独立，胸前按钮有独立外形和高亮状态。按钮的键盘和触屏操作由 HTML 控件承接，位置与画面上的按钮对齐。 | 首版 |
| 木质桌面与前沿 | 建桌板、可见厚度和桌沿，铺木纹材质。桌面承接机器人、托盘和零件的接触阴影，镜头向下时仍保持正确透视。 | 首版 |
| 两件黄铜作品道具 | 候选为托盘里的立齿轮和桌面前方的平齿轮，轮廓可做出差异。各自独立建模和设置转轴，首版用于指向展示，后续直接接上轻转、点击和镜头推近。 | 首版建模，后续加交互 |
| 托盘、螺丝刀、笔筒 | 托盘支撑立齿轮，螺丝刀摆在平齿轮右侧，笔筒摆在桌面后方右侧。三件使用已有 GLB，在机器人和桌板之后加载。 | 首版静态道具 |
| 右下角的桌面蓝图 | 用带纸张贴图的平面放在桌面上，随相机改变透视。后续实现展开时沿用图稿，给纸面加可弯曲的分段网格。 | 首版已摆放静态蓝图，展开留到后续 |

### 需要设计或准备的图像

| 资产 | 画面与要求 | 阶段 |
| --- | --- | --- |
| 工作室背景底图 | 左侧蓝色竖纹窗，中央偏暗的书架、书本和植物，右侧暖台灯、深木墙面及挂墙草图。左侧留出低对比的排版区域，右侧给机器人留空。将参考图中的机器人、桌板、近景零件和文字留给 3D 或网页层。先做一份宽幅底图，再验证窄屏裁切，必要时补竖版构图。 | 首版 |
| 前景植物透明图 | 实时场景里叠在左下角。窄屏缩小，滚动到桌面近景时淡出。 | 首版 |
| 机器人和桌面材质图 | 象牙色喷漆旧化、黄铜拉丝或滚花、黑色橡胶脚、深色木纹。优先准备桌面木纹和近看可见的漆面磨损。金属、玻璃和灯光由 3D 材质表现，动态阴影和高光由场景灯光生成。 | 首版 |
| CRT 屏幕图形 | 准备一条蓝色扫描线、点阵双眼和笑嘴两种画面状态，用 Canvas 或程序图案绘制，作为独立的发光显示层。屏幕玻璃单独处理，窗格冷反光在头部转动时随视角变化。 | 首版 |
| 桌面蓝图图稿 | 独立设计深蓝纸底、细网格和机器人结构线稿，首屏能辨认出是机器人。展开版再补充关节、材质与动效说明。背景墙上的草图只需作为工作室底图的一部分。 | 首版已使用静态图稿，展开图稿后续补齐 |
| 首屏静态海报 | 从首版实时场景的待机机位分别导出桌面和手机海报，用于 WebGL 加载和静态降级。 | 首版 |
| 项目封面与详情图 | 首批可复用仓库内的 `src/assets/images/codevortex.png` 和 `src/assets/images/docs.png`。其他截图和 PRISM 制作过程图按后续详情内容补齐。 | 首版复用，后续补图 |

顶部品牌、`Work`、主标题、CTA 和滚动提示都由网页排版，方便调整内容和适配移动端。工作室底图和静态海报可以使用同一套构图，底图给实时场景留位，海报包含完整的待机画面。

出资产时先做一台简化机器人、一张桌板、两件黄铜道具和一版工作室底图。用首屏与桌面两个机位校验构图和指向后，再细化外壳磨损、灯罩玻璃、木纹和托盘。优先检查桌沿与背景的接缝、脚底接触阴影，以及冷蓝窗光与暖橙台灯在机器人上的反射方向。

## 已入库的网页静态图像

海报、工作室底图和纹理统一存放在 `src/assets/robot-guide/`。页面导入所需图片，Three.js 贴图使用构建产物中的图片地址。8 张 WebP 合计约 1.29 MiB。

| 文件 | 尺寸 | 用途 |
| --- | --- | --- |
| [workshop-background.webp](src/assets/robot-guide/workshop-background.webp) | 1692 × 930 | 保留参考图的窗、书架、台灯和墙面草图，给 3D 机器人、桌面与网页文字预留位置。 |
| [hero-poster.webp](src/assets/robot-guide/hero-poster.webp) | 1692 × 930 | 桌面待机画面，包含双腿机器人、CRT 扫描线和桌面道具。 |
| [hero-poster-mobile.webp](src/assets/robot-guide/hero-poster-mobile.webp) | 390 × 844 | 窄屏待机画面，按标题在上、机器人在下的机位截取。 |
| [foreground-leaves.webp](src/assets/robot-guide/foreground-leaves.webp) | 1254 × 1254 | 桌面和窄屏的左下角虚焦植物叠层。待机海报也包含这一层。 |
| [robot-blueprint.webp](src/assets/robot-guide/robot-blueprint.webp) | 1536 × 1024 | 暗蓝网格和铜色单臂机器人正侧视概念图。可贴在桌上纸面，结构说明在正式模型确定后补充。 |
| [dark-walnut-albedo.webp](src/assets/robot-guide/textures/dark-walnut-albedo.webp) | 1254 × 1254 | 木桌和桌沿的深色胡桃木底色贴图，木纹横向。 |
| [ivory-enamel-albedo.webp](src/assets/robot-guide/textures/ivory-enamel-albedo.webp) | 1254 × 1254 | 象牙色机壳的旧漆底色贴图，含细微刮痕和颗粒。 |
| [brushed-brass-albedo.webp](src/assets/robot-guide/textures/brushed-brass-albedo.webp) | 1254 × 1254 | 黄铜关节、侧旋钮和桌面道具的拉丝底色贴图。 |

工作室背景图提供可见的窗和台灯。实时场景用左侧蓝色窗光和右后方琥珀色灯光照亮桌面，反射环境给 CRT 玻璃和黄铜补充来源明确的高光。胡桃木贴图给桌板提供底色和细微起伏，机器人和道具的材质来自 GLB。CRT 扫描线与笑脸由 Canvas 绘制。CodeVortex 和 Blog 继续使用仓库现有封面。

## 3D 模型与拆件记录

### 上传图转 3D 工具的单体图

每张都是透明 PNG，画面只包含一个待转换的物件。机器人已确认采用现有 [两腿 GLB](src/assets/robot-guide/model/robot.glb)，直接以它为拆件输入。两腿单体图可用于回看造型，四腿稿留作生成记录。空白 CRT 是网页实时表情的显示区域，场景主参考图用于摆放和灯光。

| 阶段 | 单体输入图 | 建议导出文件 | 转换后重点检查 |
| --- | --- | --- | --- |
| **优先** | [两腿机器人 PNG](src/assets/robot-guide/model-references/robot.png) | `robot.glb` | 保留现有两条短腿和单臂造型，右侧圆形肩盖随躯干。沿现有部件边界拆分关节、显示面和发光部件，补齐活动时露出的切面。 |
| 首版简模 | [桌板 PNG](src/assets/robot-guide/model-references/workbench.png) | `workbench.glb` | 校正桌面平整度、板厚和四边倒角。桌面顶与桌沿展开 UV，木纹沿长边。桌腿按向下镜头的可见范围补齐。 |
| 首版简模 | [立齿轮 PNG](src/assets/robot-guide/model-references/gear-upright.png) | `gear-upright.glb` | 保留五根辐条、贯通中心孔和等间距外齿。转轴放在中心孔正中且垂直于齿轮面，最终倾角在场景里调整。 |
| 首版简模 | [平齿轮 PNG](src/assets/robot-guide/model-references/gear-flat.png) | `gear-flat.glb` | 保留四个开孔和贯通中心孔，补全齿牙侧壁及厚度。使用和立齿轮一致的局部旋转轴，底面应能平放。 |
| 首版简模 | [空托盘 PNG](src/assets/robot-guide/model-references/parts-tray.png) | `parts-tray.glb` | 检查内腔、围边、底面和实物壁厚，盘内保留可放齿轮的深度，盘底在桌面上放平。 |
| 首版道具 | [螺丝刀 PNG](src/assets/robot-guide/model-references/screwdriver.png) | `screwdriver.glb` | 检查细长钢杆和刀头是否连续。握柄滚花用材质或法线表现，保留清楚的黄铜与钢材分界。 |
| 首版道具 | [空笔筒 PNG](src/assets/robot-guide/model-references/pencil-cup.png) | `pencil-cup.glb` | 检查开口、内壁和筒底。桌面宽屏能看到后方的空笔筒，窄屏按机器人机位裁切。 |

桌角蓝图由页面里的纸面网格贴现成图稿即可。

### 机器人拆件与转轴

首版使用 [robot-segmented.glb](src/assets/robot-guide/model/robot-segmented.glb)。Three.js 给躯干、头和肩设置转轴，固定双腿，并用小型关节衬件遮住活动时露出的颈肩切口。现有 GLB 的上臂、前臂和掌座连成一片，Three.js 用骨骼和局部蒙皮权重让肘部与腕部弯转，两片独立夹爪各自使用转轴。顶灯整体渐亮，CRT 直接用现有曲面显示实时表情。下表记录了后续替换模型时的拆件和玻璃层要求。

如果图转 3D 工具生成的是单一网格，先把外形导入建模软件。按下面的部件拆开，补齐切开后的内侧面，再设置转轴和父子关系。机器人可以是一份 GLB，内部保留这些独立节点。

| 部件 | 处理要求 |
| --- | --- |
| 底座、两条腿与机身 | 保留现有两条腿的位置和外形，两只脚底共面。底座和两腿放在固定支撑组，另设机身转轴带动躯干、头和手臂，转轴原点位于躯干与底座的旋转中心。 |
| 头和颈部 | 把头壳与躯干拆开，颈部原点放在颈圈中心。检查左右转头与向下低头时头壳和肩部的净空。 |
| 肩、上臂、前臂和夹爪 | 肩带上臂，肘带前臂，腕带夹爪。各关节原点对准实际铰链，两片夹爪保留独立件。回查待机、挥手、指向桌面三个姿态中的穿模和悬空。 |
| CRT 面板 | 弧面玻璃 `CRT_Glass` 和内部显示面 `CRT_Display` 各为独立网格，共同挂到头部节点下。显示面保留完整正向 UV，玻璃使用可透出屏幕内容的独立材质。 |
| 头顶灯与胸口按钮 | 琥珀灯罩与内部发光体分开，灯罩可透光。胸口独立出橙色灯面，保留可拿到的对象中心，便于页面定位交互按钮。 |
| 外壳、金属、橡胶 | 保留各自的材质槽和 UV，主要照明、高光和玻璃反射留给实时场景。图转 3D 若把高光烘进颜色贴图，可用已有材质图替换对应底色。 |

### 网页里的 CRT 表情

用 Canvas 2D 在深蓝底上绘制青蓝点阵，把画布作为 Three.js 的 `CanvasTexture` 贴到 `CRT_Display` 上。显示面用自发光材质，外层 `CRT_Glass` 保留冷窗光反射。两层随头一起转，表情会跟着屏幕透视移动，画面更新时刷新纹理。

| 状态 | 屏幕内容 |
| --- | --- |
| 待机 | 深蓝屏幕中央亮一条细扫描线。 |
| 按下胸前按钮 | 跟头顶灯和挥手共用唤醒时间线。扫描线收拢，点亮两只眼睛和弧形笑嘴。 |
| 清醒 | 保持点阵笑脸，机器人转头或低头时表情继续显示在屏幕里。 |

模型交付时用单色材质占位即可。验收时给 `CRT_Display` 临时套一张带上下方向标记的测试贴图，转动头部检查脸的位置、UV 方向、玻璃透出效果，以及外框有无压住显示区。正式表情由网页生成，GLB 中只需提供这块可换贴图的显示面。

### 导出前检查

1. 在建模软件旋转查看背面、底部、孔洞和内腔，修补缺面、粘连与翻转法线。两件齿轮的中心孔和轮辐开孔需要实穿，盘与杯要露出内底。
2. 统一实际比例，机器人两只脚底共面，零件按用途设置原点。导入场景后统一为 Y 轴朝上、机器人正面朝 +Z。各零件在场景中保持独立，按最终镜头摆放。
3. 导出含材质的独立 GLB，保留内部部件名称及父子关系。机器人优先交付拆件后的中性姿态，动画在网页实现。重新打开导出的 GLB，确认部件仍可选中、转动，玻璃和发光材质能独立调整。
4. 图转 3D 的参考 PNG 存放在 `src/assets/robot-guide/model-references/`。如果保留建模工程或高模源稿，可放在 `src/assets/robot-guide/`。最终 GLB 放在 `src/assets/robot-guide/model/`。页面接入时将 GLB 纳入静态导出，并验证 Three.js 可以按构建后的资源地址加载。

## 实现方式

1. **页面与导航。** 首页使用 HTML 标题、文案和入口，场景放在单独的客户端模块。作品区接到首屏后，添加带固定导航偏移的 `#work`，展示 CodeVortex 和 Blog 两张链接卡片。顶部导航保留 `Work`、`CodeVortex` 和 `Blog`。
2. **模型与灯光。** Three.js 加载机器人、桌板和桌面道具 GLB。工作室图作为场景背景，桌板使用胡桃木贴图，冷窗光和暖光照亮模型，脚底有接触阴影。Turbopack 将项目内 GLB 导出为静态资源 URL。
3. **动画与滚动。** 复用 `src/lib/gsap.ts` 和当前 `SmoothScrollProvider` 的 Lenis 集成。唤醒控制灯光、表情和挥手，并启用头部对鼠标的跟随。离开首屏后，ScrollTrigger 用一条时间线接管姿态和相机，先完成指向，再把作品列表交还给正常页面滚动。快速滚动、反向滚动或锚点跳转时，按当前位置同步场景和可操作区域。回到首屏时恢复访问者当前的唤醒状态，清醒时可继续跟随鼠标。
4. **输入与加载。** 在首屏监听鼠标位置，触屏保留轻触唤醒和纵向滚动。按钮和导航支持键盘激活及可见焦点。静态导出阶段输出首屏文字、导航、作品和场景海报，WebGL 在客户端加载，完整首帧就绪后接替海报。无 WebGL、场景资源加载失败或偏好减少动效时，用静态画面和普通滚动访问作品。场景离开视口时暂停渲染，卸载时清理动画、事件和 WebGL 资源。

## 实施与验收顺序

| 步骤 | 验收标准 |
| --- | --- |
| 1. 搭建首页和作品衔接 | 桌面左文右景，手机标题与机器人按顺序阅读。两个作品链接均能到达 `Selected Works`，标题可见且未被固定导航盖住。 |
| 2. 完成机器人交互 | 点击或键盘激活胸前按钮，会按顺序看到亮灯、笑脸、抬臂屈肘、手腕摆动和夹爪张合。鼠标移到清醒机器人的左侧或右侧时，头部随之转动，离开首屏后回正。触屏纵向滑动可正常滚动页面。 |
| 3. 完成滚动转场 | 待机和清醒状态下均可直接滚到作品。往下滚时指向先于镜头下移，回滚时镜头连续复位。快速滚动、改变窗口尺寸、从两处锚点跳转后，画面与当前滚动位置一致。 |
| 4. 验证降级与静态部署 | 在桌面浏览器和移动触屏检查构图及交互，模拟无 WebGL 和减少动效偏好，确认作品可达。测量海报显示、交互场景加载及滚动帧率，在真机上按结果调整纹理、阴影与像素比。按 `.nvmrc` 使用 Node.js 24，运行 `npm run lint` 和 `npm run build`，检查 `out/` 的静态资源和站内锚点。 |

## 后续制作

后续若有带独立肘腕节点的 GLB，可用模型原生关节替换现在的蒙皮。桌面零件点击、镜头推近、项目详情和蓝图展开仍沿用上面的交互设计，待内容定稿后接入。

## 图像生成记录

使用 Codex 内置 imagegen。工作室底图和海报以用户提供的工作室参考图为编辑输入。蓝图修订以初版蓝图和用户参考图为输入。前景植物请求真实透明背景，其余新图以文字提示生成。

<details>
<summary>查看完整生成提示词</summary>

#### workshop-background

```text
Use case: precise-object-edit. Image 1 is the edit target. Deliver the clean photorealistic background plate for this exact cozy retro robotics workshop, same wide approximately 16:9 camera height, framing, dark blue vertical ribbed window on left, shadowed wooden bookcase and hanging foliage in center, amber glowing shaded lamp, warm brown back wall and pinned faint robotic pencil sketches on right. All room elements stay in their original positions and preserve the nocturnal cinematic cold blue / amber split. Completely remove robot, arm, all lettering, nav, interface controls, cursor hints, foreground plant and all workbench, gears, tray, tools, pencil cup, blueprint and lower foreground furniture; reconstruct the underlying dim workshop all the way down to bottom, the lower third will be covered by a real-time 3D workbench. Below the windows add dark low wall consistent with their framing, extend the wall/shelves behind robot naturally. Center-right is kept empty of foreground objects for later insertion of a 3D robot. Left half remains naturally dark enough for cream title overlay. No typography, no text, no UI, no watermark, no foreground table. It should look like the same photograph with its foreground objects removed, not a new room or a clean showroom.
```

#### hero-poster

```text
Use case: precise-object-edit. Image 1 is the edit target and source of the exact composition. Produce the finished text-free static hero fallback poster for the same retro workshop. Preserve wide approximately 16:9 photographic composition, dark navy ribbed window on left with uninterrupted copy room, amber shaded lamp and shelves behind, exact robot identity and position on the right, ivory chipped enamel, dark convex CRT face, brass sides, warm wooden foreground with brass tray and gears, screwdriver and dark blueprint. Remove every interface/website overlay and reconstruct original background behind it: all lettering, headings, nav, UI buttons, fine rules, drag annotation and arrows, scroll copy, branding. Only change the robot action into power-saving idle: robot looking at the viewer, lamp remains colorless warm-tinted transparent glass without emitted light, CRT display dark blue-black with exactly one fine horizontal dim cyan scanning line and no eyes or mouth, robot's articulated copper arm rests lowered close to its left side, claw visible and slightly open. Keep the physical orange chest button subtly glowing. Realistic interaction of window's cold light and desktop warm light, aged cinematic materials. No text, no watermarks.
```

#### foreground-leaves

```text
Use case: photorealistic-natural. Asset: transparent foreground sprite for the lower left corner of a cinematic workshop homepage. One close cluster of real, slightly out of focus, dark green philodendron leaves as if taken 20 cm from the lens. Short stems enter from lower-left, visual mass in left and bottom of frame, right and upper edges trailing off into real transparency. Dark olive, subdued old gold on a few rims from a warm tungsten lamp, tiny cool blue edging. Soft optical bokeh, intentionally blurry but recognizable organic leaves, dark and low contrast, no pot, no humans, no room items. Truly transparent alpha on everything around leaves including between stems, no painted dark background and no checkerboard. Square composition, no text.
```

#### dark-walnut-albedo

```text
Use case: photorealistic-natural. Asset: tileable PBR base-color 3D texture. Square 1024 sample of rich dark walnut workbench wood seen in strictly orthographic top down scan. Complete edge-to-edge surface, grain runs horizontally across the tile. Fine visible walnut pores, irregular muted reddish-brown tones, broad straight-to-gently-wavy grain, a few subtle old scratches and tiny handling marks. Dense and realistic, natural flat brown medium value for relighting, no central knot, no distinct board seams. Opposite edges and corners should tile seamlessly. Even diffuse color only, zero shadow, zero specular shine, zero light falloff, no camera perspective, no objects, no letters, no borders.
```

#### ivory-enamel-albedo

```text
Use case: photorealistic-natural. Asset: square base-color texture for vintage ivory baked enamel on a retro robot housing. Strictly flat orthographic production material scan, corner-to-corner warm old off-white / cream and very fine enamel orange peel, nearly uniform lighting and color, sparsely scattered tiny brown-gray age flecks and a few hairline surface scratches. Keep 95% clean ivory, microscopic understated surface detail; subtle freckles distributed at random in scale. Opposite edges should tile cleanly. No panel silhouette, no border, no screws, no huge rust marks, no photo subject, no directional light, no shadows, no reflection, no gradient, no text or labels.
```

#### brushed-brass-albedo

```text
Use case: photorealistic-natural. Asset: square tileable PBR base-color texture for vintage brass robot joints and gear props. Strict orthographic flat scan of brass raw material, edge-to-edge. Fine straight horizontal brushing lines and gentle dull honey-gold patina, sparse microscopic scuffs, nearly uniform medium honey brass color, balanced diffuse source data for later 3D specular lighting. Match material across opposite edges for seamless tiling. No circular bands, no shape silhouette, no geometry, no depth, no border, no directional highlighting, no glare, no vignette, no subjects, no letters.
```

#### robot-blueprint

```text
Use case: scientific-educational. Asset: a rectangular dark technical blueprint artwork used as a flat UV texture for a desk sheet in a retro workshop portfolio. Entire image is the unframed paper texture in flat front orthographic view with no desk, hands, curled corners or perspective. Very dark inky Prussian blue (#122233), fine subdued grid, warm ochre / faded copper precision-draft strokes, subtle paper grain. Clear uncluttered large front outline plus smaller side view of one retro desktop robot: broad rounded-rect CRT head with rim and two eyes, cylindrical ear dial, little domed warning beacon on top, squat rectangular torso with one small chest button, articulated three-section arm and two-prong claw, two short feet. Put restrained drafting guides and unlabeled callout leader lines around the views, ample margins. All marks are simple shapes; no captions, letters, numbers, legible text, logos, borders outside the page, shadows or watermarks. Wide 3:2 frame. Line art clearly reads as this cute vintage CRT robot at thumbnail scale.
```

#### robot-blueprint（单臂修订，已入库）

```text
Use case: precise-object-edit. Image 1 is the blueprint to edit, image 2 is the robot design reference. Deliver the same flat 3:2 blueprint texture with exact navy background grid, same warm copper line art, left front elevation and right profile, and no text. Correct the front elevation to represent the single visible mechanical arm in the design reference: viewer-left has the reference's brass articulated arm and two-finger claw; viewer-right has ONLY a closed round shoulder cap flush to the body and no arm or claw underneath it. Keep right skin clean below that disk and remove the right arm's callout. The far-side view already shows the mechanical arm in profile, keep that. Match the reference's squat body/feet stance and chest two small horizontal vent slots plus small orange button off center right, and softly rounded CRT forehead shape. Keep other sensible drafting lines, front and side proportions, device base aligned and vertical lights. This is illustrative concept art, no annotations or numbers, no rectangular outer frame, no white margins.
```

</details>

<details>
<summary>查看图转 3D 单体参考图的提示词</summary>

以下提示均使用 Codex 内置 imagegen，以仓库中的场景主参考图为输入，请求真实透明背景。

#### robot-four-legs.png

四脚修订使用 Codex 内置 imagegen，以早期机器人单体图为编辑对象，以仓库场景主参考图为造型参考。

```text
Use case: precise-object-edit. Image 1 is the isolated robot to correct; Image 2 is the original workshop style reference. Deliver a single transparent model-input robot in one camera view. Correct the chassis to be a little four-legged tabletop robot with exactly FOUR distinct short angled legs and FOUR clearly separate dark rubber boots, one at each corner of a wide rectangular footprint: two front legs and two rear legs. Each leg must visibly connect to a different underside corner, with the same ivory tapered casing, black boot and thin brass rim as the front legs in Image 1. Use a slightly elevated front three-quarter view around 35 degrees to reveal the right side and the front/back separation. Let the rear-right foot read farther back and to the right, and the rear-left foot remain visibly separated below the chassis, in the open gap between boot silhouettes. Splay the legs modestly to show all four, arrange projections so all four distinct feet can be counted with none hidden, fused or overlapping. Preserve the exact facial housing, brass right dial and vents, blank dark blue-black convex CRT, amber dome, two chest vents, amber button and single articulated arm on viewer's left with right shoulder cap. Keep aged ivory and brass finish. Entire robot centered with padding. True transparent PNG, no floor, pedestal, shadow outside the silhouette, scenery, labels, text, callouts, spare parts or animated face. Only the single robot.
```

#### robot.png（早期两脚稿）

```text
Use case: background-extraction. Image 1 is the source reference. Asset: single-image input for image-to-3D. Isolate exactly the vintage ivory CRT robot on the right of Image 1 into an actual transparent PNG, centered, entire object from its amber beacon through both feet and claw, generous even margin around all parts. Preserve the exact design identity: oversized soft rectangular ivory CRT head and curved dark screen, brass dial on viewer-right side of the head, side slots, short neck collar, squat ivory torso, two chest vents and one amber button, short angled feet with black toe caps, one brass articulated arm on viewer-left, only a round shoulder cap on viewer-right. Use a near-front three-quarter camera that reveals the head's viewer-right side while preserving a direct view of the chest. Put the single arm in a neutral open pose: small elbow bend, arm angled down and away from torso, both fingers separated and clearly visible; leave transparent air between arm and body, arm above foot level, sections visibly distinct. CRT is uniformly dark blue-black blank glass, with no smile, text or reflected window shape. Keep beacon glass locally amber with the unlit bulb silhouette visible, no glow halo. Moderate neutral soft studio light, clear material and mesh boundaries, realistic enamel, restrained age marks, consistent geometry, no shadows outside the silhouette. The robot is the only subject. Remove entire scene, table, tools, typography, background, floor, base/plinth, scenery and overlays. One robot, one viewpoint, square canvas, no contact shadow, no secondary arm.
```

#### workbench.png

```text
Use case: background-extraction. Image 1 is the source reference. Asset: single-image input for image-to-3D. Extract and complete just the wood workbench top slab in the reference as one simple rectangular wooden tabletop viewed from above and the front-right in one three-quarter view. Show the entire rectangular perimeter, a warm dark walnut top with very subtle lengthwise wood grain, thickness and gently beveled edges, plus clear front edge and right short edge. Width-to-depth roughly 1.8:1, slab thickness around 5 percent of the depth. Simple durable workshop construction, smooth realistic finish and soft neutral studio lighting, broad surfaces without hot reflections. Single isolated closed slab, actual transparent background, all corners inside frame, no floor, no cast shadow, no wall, no table legs, no trestle, no shelving, no knobs, no robot, no props, no text. Landscape canvas, one angle.
```

#### gear-upright.png

```text
Use case: background-extraction. Image 1 is the source reference. Asset: single-image input for image-to-3D. Isolate and complete only the standing golden brass gear from the metal tray in the reference. One medium-thickness vintage machined brass spur gear, five clearly separated open spokes with large true through openings, toothed rim with evenly spaced teeth, single circular axle bore through central hub. Whole object upright, near-front three-quarter camera with a small turn to show sidewall thickness and front face simultaneously. The front face, center hole and empty openings are sharp and readable: actual transparency through holes where no metal occludes them. Natural gold-brown brass, soft controlled studio relighting, avoid harsh mirror highlights. Centered with margin, transparent PNG background, no floor, no stand, no cast shadow, no tray, no duplicate gears, no text. Square canvas, one angle.
```

#### gear-flat.png

```text
Use case: background-extraction. Image 1 is the source reference. Asset: single-image input for image-to-3D. Isolate and complete only the larger low-profile brass gear lying flat on the workbench in front of the screwdriver in Image 1. One vintage machined brass spur gear with a broad outer annulus and a low recessed center, four broad rounded side apertures through the disc and a small circular central axle hole. Front/top three-quarter view from about 45 degrees above the gear so the decorated top, evenly spaced shallow teeth and distinct cylindrical thickness are all visible. Hole silhouettes should read as actual openings through the brass. Retain weathered honey-brass, soft neutral studio lighting and unobstructed outline. Single centered subject with margin on true transparent PNG, no ground plane or cast shadow, no screws, screwdriver, tray or other gears, no text. Square canvas, one angle.
```

#### parts-tray.png

```text
Use case: background-extraction. Image 1 is the source reference. Asset: single-image input for image-to-3D. Isolate and complete the shallow golden bronze metal parts tray on the left of the reference. One open empty rounded-rectangle tray with slightly rolled thin rim, continuous low curved side wall, visible interior floor, soft broad corner radii and smooth transition into base. Warm brown-brass, softly brushed satin metal, restrained scratches. Front-right three-quarter across the long dimension viewed from enough above to see the whole interior, outer long side, short side and both ends. Realistic dimensions, about 2.2 times longer than wide and shallow depth. Entire silhouette centered with margin, genuinely transparent PNG background, neutral studio light, no cast shadow, no table, no compartments, no gear or tools, no text. One view only.
```

#### screwdriver.png

```text
Use case: background-extraction. Image 1 is the source reference. Asset: optional single-image input for image-to-3D. Isolate and complete only the slim precision screwdriver lying in the front of the reference. One solid vintage screwdriver with a warm brass knurled cylindrical handle and gently rounded back cap, dark collar and a distinct thin straight polished blue-gray steel shaft ending in a narrow flat tip. Clean full length in three-quarter top view on a slight diagonal, handle-to-shaft transition readable, preserve reference materials, soft neutral studio lighting, clear contour, restrained reflections. Real transparent PNG background, entire silhouette with generous padding, no floor, cast shadow, gears, objects, text or infographic. Single angle.
```

#### pencil-cup.png

```text
Use case: background-extraction. Image 1 is the source reference. Asset: optional single-image input for image-to-3D. Isolate and complete only the simple cylindrical brass pencil cup at far right of the reference, showing the whole object. Empty upright satin warm brass thick-wall cylindrical container, smooth vertical side, rounded base edges and a slightly turned upper lip, view from above and front to show the oval opening and visible recessed inner floor. Plain unlabeled warm aged brass with gentle vertical brushed marks and neutral diffuse studio light. Center one hollow cup fully inside canvas on a genuinely transparent PNG background. No pens or contents, no ground, shadow, neighboring objects, text, handles or lid. One camera angle.
```

</details>
