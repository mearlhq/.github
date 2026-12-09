<div align="center">

<img src="banner.webp" alt="Mearl" width="100%" />

<p><strong>用 AI Agent 操作网页、桌面与手机 · Browser, desktop, and mobile automation for AI agents</strong></p>

<p>
  <a href="#简体中文">简体中文</a> | <a href="#english">English</a>
</p>

</div>

## 简体中文

Mearl 让 AI Agent 在日常 Chrome 里操作页面、查看网络请求与控制台日志、执行实时 Mock，并沿用已有标签页和登录态；无需扩展也可通过 CDP 或官方 Provider，用同一套命令控制桌面原生 App、手机浏览器、App WebView 与原生界面，并将验证过的流程沉淀为可复用的 Skill。

[产品官网](https://mearlhq.github.io/mearl/) · [安装指南](https://mearlhq.github.io/mearl/installation.html) · [Chrome 应用商店](https://chromewebstore.google.com/detail/mearl/aoehhjnofngknnjefamjbplchbolghkm) · [GitHub Releases](https://github.com/mearlhq/mearl/releases)

### 快速开始

使用 Node.js 20.18.0 或更高版本运行安装器，按提示选择 CLI / Skill 接入（MCP 客户端可使用 `npx @mearl/setup --mcp`）：

```bash
npx @mearl/setup
```

详细步骤见 [主仓库](https://github.com/mearlhq/mearl#开始使用) 与 [安装指南](https://mearlhq.github.io/mearl/installation.html)。

### 公开仓库

| 仓库 | 说明 |
| --- | --- |
| [mearlhq/mearl](https://github.com/mearlhq/mearl) | 核心仓库：CLI、Skill、TypeScript SDK、可选 MCP Server、Chrome 扩展与可安装 Skills |
| [mearlhq/provider-desktop](https://github.com/mearlhq/provider-desktop) | 桌面端 Provider，通过系统控件树操作 macOS、Windows 与 Linux 原生应用 |
| [mearlhq/provider-mobile](https://github.com/mearlhq/provider-mobile) | 移动端 Provider，调试 Android / iOS 手机浏览器、App WebView、原生界面与 iOS 模拟器 |
| [mearlhq/provider-firefox](https://github.com/mearlhq/provider-firefox) | Firefox Provider，通过 WebDriver BiDi 接入 Firefox |
| [mearlhq/provider-ego](https://github.com/mearlhq/provider-ego) | Ego Lite Provider，免扩展接入本机 Ego Lite 与 Agent Space |

## English

Mearl lets AI agents interact with web pages, inspect network requests and console logs, apply live response mocks, and reuse open tabs and signed-in sessions in Chrome. Without the extension, you can connect via CDP or official Providers to control native desktop apps, phone browsers, App WebViews, and native mobile interfaces with the same workflow, and package verified workflows as reusable Skills.

[Website](https://mearlhq.github.io/mearl/en.html) · [Installation](https://mearlhq.github.io/mearl/en/installation.html) · [Chrome Web Store](https://chromewebstore.google.com/detail/mearl/aoehhjnofngknnjefamjbplchbolghkm) · [GitHub Releases](https://github.com/mearlhq/mearl/releases)

### Quick start

Run the installer with Node.js 20.18.0 or later and follow the prompts for CLI / Skill integrations (or run `npx @mearl/setup --mcp` for MCP clients):

```bash
npx @mearl/setup
```

See the [main repository](https://github.com/mearlhq/mearl/blob/main/README.en.md#get-started) and [installation guide](https://mearlhq.github.io/mearl/en/installation.html) for details.

### Public repositories

| Repository | Description |
| --- | --- |
| [mearlhq/mearl](https://github.com/mearlhq/mearl) | Core repository: CLI, Skills, TypeScript SDK, optional MCP server, Chrome extension, and installable Skills |
| [mearlhq/provider-desktop](https://github.com/mearlhq/provider-desktop) | Desktop Provider for native macOS, Windows, and Linux apps via system accessibility trees |
| [mearlhq/provider-mobile](https://github.com/mearlhq/provider-mobile) | Mobile Provider for Android / iOS browsers, App WebViews, native mobile UI, and iOS Simulator |
| [mearlhq/provider-firefox](https://github.com/mearlhq/provider-firefox) | Firefox Provider over WebDriver BiDi |
| [mearlhq/provider-ego](https://github.com/mearlhq/provider-ego) | Extension-free Ego Lite and Agent Space Provider |
