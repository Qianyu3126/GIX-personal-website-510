# Portfolio Website Setup Guide

这是 QianYu Yang 个人作品集网站的完整代码版本，使用 Next.js + React + MongoDB 构建。

## 项目结构

```
├── app/
│   ├── api/               # API 路由（后端）
│   │   └── projects/
│   ├── projects/          # 项目详情页面
│   ├── about/             # About 页面
│   ├── page.tsx           # 主页
│   └── layout.tsx         # 根布局
├── lib/
│   ├── db.ts             # 数据库连接
│   └── models/
│       └── Project.ts    # 项目数据模型
├── scripts/
│   └── seed.ts           # 初始化数据脚本
└── .env.local            # 环境变量
```

## 所需软件

- Node.js 18+
- MongoDB（本地或 Atlas）

## 安装步骤

### 1. 环境配置

创建 `.env.local` 文件（已提供示例）：

**本地 MongoDB：**
```
MONGODB_URI=mongodb://localhost:27017/portfolio
```

**MongoDB Atlas（云）：**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

### 2. 启动本地 MongoDB（如果使用本地数据库）

```bash
# Windows - 使用 MongoDB Community Edition
mongod

# 或使用 Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 3. 初始化数据库

选择其中一种方式：

**方式 A：使用 npm 脚本**
```bash
npm run seed
```

**方式 B：访问初始化 API**
启动开发服务器后，访问：
```
http://localhost:3000/api/init
```

## 运行项目

### 开发环境

```bash
npm run dev
```

访问 `http://localhost:3000`

### 生产构建

```bash
npm run build
npm run start
```

## 部署

### Vercel（推荐）

1. 推送项目到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 连接你的 GitHub 仓库
4. 设置环境变量 `MONGODB_URI`
5. 部署

### 其他平台

支持任何支持 Node.js 的平台（Render、Railway、Heroku 等）

## 更新项目信息

### 添加项目图片

在每个项目的记录中更新 `image` 字段为图片 URL。

可以通过以下方式：

1. **API 调用**
```bash
curl -X PUT http://localhost:3000/api/projects/01 \
  -H "Content-Type: application/json" \
  -d '{"image":"https://example.com/image.jpg"}'
```

2. **后台管理页面**（可选）
添加管理后台来管理项目

3. **数据库直接修改**
连接到 MongoDB 直接编辑记录

### 修改项目内容

同样可以通过 API 或数据库修改：
- 项目标题
- 描述
- 内容
- 标签
- 分类

## 数据库字段说明

```typescript
{
  id: string;              // 项目编号（01-07）
  title: string;           // 项目名称
  description: string;     // 简短描述
  category: string;        // 项目分类
  year: string;           // 年份范围
  image: string;          // 封面图片 URL
  content: string;        // 详细内容（支持 Markdown）
  tags: string[];         // 项目标签
  createdAt: Date;        // 创建时间
  updatedAt: Date;        // 更新时间
}
```

## 项目列表

1. RESONANCE THROUGH MOTION - 清华大学论文展览设计
2. COSMIC ARENA - 推测性设计项目
3. A MOONLIT NIGHT ON THE SPRING RIVER - 装置艺术呈现
4. MOBIUS STRIP OF AGRICULTURAL LIFE - 商业展览展示
5. SILVER SPATIAL NAVIGATION SUPPORT - 使用者研究调查
6. JADE RABBIT ON THE RUN - 增强现实作品
7. VISION THERAPY GAMES - 互动游戏开发

## 技术栈

- **前端框架**：Next.js 16.2.4
- **UI 库**：React 19.2.4
- **样式**：Tailwind CSS 4
- **数据库**：MongoDB
- **ORM**：Mongoose
- **语言**：TypeScript

## 常见问题

### MongoDB 连接失败

1. 确保 MongoDB 服务运行中
2. 检查 `MONGODB_URI` 环境变量
3. 验证网络连接和防火墙设置

### 种子脚本失败

1. 确保 MongoDB 正在运行
2. 清除旧数据：`mongo --eval "db.projects.deleteMany({})"`
3. 重新运行 `npm run seed`

### 样式加载失败

清除缓存并重新构建：
```bash
rm -rf .next
npm run dev
```

## 下一步

1. 添加项目图片 URL
2. 更新 About 页面内容
3. 添加联系方式信息
4. 部署到 Vercel 或其他平台
5. 自定义样式和主题

## 许可证

MIT
