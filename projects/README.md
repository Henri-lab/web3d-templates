# Client Projects

客户项目通过以下命令生成：

```bash
npm run create:client -- project-name
```

生成结果位于 `projects/project-name/`，默认不纳入素材库 Git 仓库。客户项目确认成熟后，可以把通用组件抽回 `src/components/`，把可复用素材抽回 `assets/`。
