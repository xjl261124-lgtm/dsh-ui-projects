# PROJECT_STATE — dsh-ui-projects 插件

> 最后更新：2026-12-14 | 当前状态：维护中 | 最近执行 Agent：DeepSeek Harness

## 1. 路径与仓库
- **工作区 / Git 根目录**：`E:\dsh\plugins\dsh-ui-projects`
- **GitHub 仓库**：`https://github.com/xjl261124-lgtm/dsh-ui-projects`
- **构建 / 安装命令**：参见 `package.json` scripts 与 `install.ps1`

## 2. 目标与不可违背的铁律
- **核心定位**：DeepSeek Harness 项目管理 UI 插件，提供多套视觉皮肤（如 `glass`、`signal`、`strata`）及首帧零白屏/零闪烁（`boot-css.js`）启动渲染能力。
- **架构与安全红线**：
  - `node_modules/`、`lib/`（构建产物，按 `.gitignore` 规则）、临时快照与调试探针文件不入 Git。
  - 修改任何一套皮肤 Token 或首屏样式注入时，必须确保所有皮肤首帧均能一致无闪烁上屏。

## 3. 已完成进度与关键决定
- 已累计 154 次提交，完成多皮肤体系（`glass` / `signal` / `strata`）及全皮肤首屏即时绘制修复（`Give every skin a first paint`）。
- 代码托管已从旧远端切换至 `xjl261124-lgtm/dsh-ui-projects`。

## 4. 已知问题与外部阻塞
- 暂无。

## 5. 下一步任务单
- [ ] 随 DeepSeek Harness 宿主新版本升级按需适配 `cordis.patch.yml` 与皮肤样式。
