# 个人电子简历网站（Java Web）

这是一个基于 **Java Web / Servlet / Maven** 的个人电子简历网站示例，适合 2026 届电子商务专业毕业生展示个人信息、项目经历、技能和校园实践。

## 功能说明

- 单页简历展示，页面简洁
- 假数据已内置，后续可直接修改
- 简单交互：
  - 深浅色主题切换
  - 导航滚动高亮
  - 项目亮点展开 / 收起
  - 实践经历筛选
  - 联系方式一键复制
- 不依赖数据库

## 目录说明

- `src/main/java/com/glut/aboutmetest/model/Resume.java`：简历数据模型
- `src/main/java/com/glut/aboutmetest/service/ResumeService.java`：简历假数据
- `src/main/java/com/glut/aboutmetest/web/ResumeApiServlet.java`：简历 JSON 接口
- `src/main/webapp/index.html`：网站主页
- `src/main/webapp/assets/css/style.css`：样式文件
- `src/main/webapp/assets/js/app.js`：前端交互逻辑
- `src/test/java/com/glut/aboutmetest/service/ResumeServiceTest.java`：最小单元测试

## 如何修改你的简历内容

优先修改 `ResumeService` 中的假数据，包括：

- 基本信息：姓名、求职方向、个人简介
- 教育背景
- 技能标签
- 项目经历
- 实习 / 校园经历
- 证书、荣誉、自我评价

## 本地验证

### 1. 运行测试并打包

```bash
./mvnw test
./mvnw package
```

### 2. 本地启动网站

```bash
./mvnw jetty:run
```

启动后访问：

- `http://localhost:8080/AboutMeTest/`
- 简历数据接口：`http://localhost:8080/AboutMeTest/api/resume`

## 备注

如果你后续想升级这个项目，可以继续增加：

- 在线简历编辑表单
- 导出 PDF
- 留言 / 联系表单
- 数据库存储
- 管理后台

