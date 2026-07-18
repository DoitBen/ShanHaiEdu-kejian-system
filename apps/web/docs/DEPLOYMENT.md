# 构建、部署与回滚

责任人：前端承接方
读者：部署、运维与前端负责人
规范路径：`apps/web/docs/DEPLOYMENT.md`
替换规则：部署方式变化时在本文件原位更新

## 生产构建

```powershell
cd apps\web
npm ci
npm run generate:api
npm run format
npm run lint
npm run typecheck
npm test
npm run build:storybook
npm run build
```

生产产物位于 `apps/web/dist`。部署前设置：

```text
VITE_API_MODE=real
VITE_API_BASE_URL=/api/v2
VITE_RELEASE_VERSION=<发布标识>
```

不要把 `.env.local`、真实教材、签名下载地址、服务密钥或 Mock 数据复制到产物目录。

## Web 服务器要求

- 所有前端路由回退到 `index.html`；
- `/api/v2` 和 SSE 端点反向代理到后端；
- Cookie 保持 `Secure`、`HttpOnly` 和适当的 `SameSite`；
- 服务端认证 bootstrap 必须提供 CSRF token，并由前端以内存读取器注入 `X-CSRF-Token`；未完成该合同前不得开放 Cookie 写操作；
- 静态哈希资源设置长期缓存，`index.html` 不使用长期不可变缓存；
- 保留上一版静态产物和发布标识，以便快速回滚。

## 验证

部署后至少检查：

1. `/app`、项目工作台、创作中心和管理端可直接打开与刷新；
2. 登录 Cookie、项目查询、文件上传会话和短期下载授权可用；
3. 生成任务刷新后继续，SSE 中断后可以恢复；
4. 409 编辑冲突和保存位置占用不会覆盖旧版本；
5. 生产网络请求中不存在 `mockServiceWorker.js` 注册；
6. 浏览器控制台不显示密钥、完整教材或内部供应商响应。

## 回滚

1. 将静态站点指向上一版已验证产物；
2. 恢复上一版 `VITE_RELEASE_VERSION` 对应的错误追踪标识；
3. 不回滚后端数据或内容版本，除非后端有独立迁移回退方案；
4. 验证登录、项目列表、关键直达 URL 和下载；
5. 记录失败版本、影响范围和后续修复任务。
