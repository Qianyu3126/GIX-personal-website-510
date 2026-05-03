# 快速开始指南

## 🚀 5 分钟快速启动

### 1️⃣ 启动 MongoDB

**方式 A：使用 Docker（最简单）**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**方式 B：本地安装**
如果已安装 MongoDB，直接运行：
```bash
mongod
```

### 2️⃣ 启动开发服务器

```bash
npm run dev
```

服务器会在 `http://localhost:3000` 启动

### 3️⃣ 初始化数据库

打开浏览器，访问任意一个初始化方式：

**方式 A：访问 API（最快）**
```
http://localhost:3000/api/init
```
点击后会自动初始化数据库。或使用 curl：
```bash
curl -X POST http://localhost:3000/api/init
```

**方式 B：使用 npm 脚本**
```bash
npm run seed
```

### 4️⃣ 浏览网站

访问 `http://localhost:3000` 查看你的作品集！

---

## 📝 添加项目图片

现在所有项目都已添加到数据库中。你可以通过以下方式添加图片：

### 方式 1：使用 curl 更新

```bash
curl -X PUT http://localhost:3000/api/projects/01 \
  -H "Content-Type: application/json" \
  -d '{
    "image": "https://your-image-url.com/image1.jpg"
  }'
```

将 `01` 替换为其他项目编号 (02-07)，`https://your-image-url.com/image1.jpg` 替换为你的图片 URL。

### 方式 2：使用 Postman 或其他 API 工具

- 方法：PUT
- URL：`http://localhost:3000/api/projects/{id}`
- Body（JSON）：
```json
{
  "image": "https://your-image-url.com/image.jpg",
  "content": "项目详细描述（可选）"
}
```

### 方式 3：在 MongoDB Compass 中直接编辑

1. 下载 [MongoDB Compass](https://www.mongodb.com/products/compass)
2. 连接到 `mongodb://localhost:27017`
3. 找到 `portfolio` 数据库 → `projects` 集合
4. 点击编辑每个项目的 `image` 字段

---

## 📁 项目编号对应

| 编号 | 项目名称 |
|------|--------|
| 01 | RESONANCE THROUGH MOTION |
| 02 | COSMIC ARENA |
| 03 | A MOONLIT NIGHT ON THE SPRING RIVER |
| 04 | MOBIUS STRIP OF AGRICULTURAL LIFE |
| 05 | SILVER SPATIAL NAVIGATION SUPPORT |
| 06 | JADE RABBIT ON THE RUN |
| 07 | VISION THERAPY GAMES |

---

## 🌐 部署到 Vercel（可选）

### 准备工作

1. 推送代码到 GitHub：
```bash
git add .
git commit -m "Initial portfolio setup"
git push origin main
```

2. 访问 [vercel.com](https://vercel.com) 并登录

3. 点击 "New Project" → 选择你的 GitHub 仓库

4. 在 Environment Variables 中添加：
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

5. 点击 Deploy

### 配置 MongoDB Atlas（云数据库）

如果你想用云数据库而不是本地 MongoDB：

1. 访问 [mongodb.com/cloud](https://www.mongodb.com/cloud)
2. 创建账户并创建免费集群
3. 获取连接字符串，格式如下：
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio
```
4. 更新 `.env.local` 中的 `MONGODB_URI`

---

## 🛠️ 常用命令

```bash
# 启动开发服务器
npm run dev

# 生产构建
npm run build
npm start

# 初始化数据库
npm run seed

# 检查代码
npm run lint
```

---

## 📞 需要帮助？

- 查看完整的 [SETUP.md](./SETUP.md) 文档
- 检查 `.env.local` 中的 MongoDB 连接字符串
- 确保 MongoDB 服务正在运行

---

## ✨ 接下来该做什么？

1. ✅ 为每个项目添加图片 URL
2. ✅ 在 About 页面更新你的个人信息
3. ✅ 更新联系方式邮箱
4. ✅ 部署到 Vercel
5. ✅ 自定义样式和主题（编辑 Tailwind CSS）

祝你的作品集网站成功发布！🎉
