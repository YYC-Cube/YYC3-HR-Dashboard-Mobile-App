# YYC3-HR-Dashboard-Mobile-App — 移动端 HR 管理面板

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-HR-Dashboard-Mobile-App/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-HR-Dashboard-Mobile-App/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vitest](https://img.shields.io/badge/tested_with-Vitest_5.0.3-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-88%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

移动端 HR 管理面板——覆盖员工管理、考勤与请假、薪酬、AI 助手等 HR 场景的移动端仪表盘原型，基于 React 19 + Vite 8 + Tailwind CSS 4 + shadcn/radix-ui（Figma Make 导出工程），由 **YYC³ Team** · YYC³ (YanYuCloudCube™) 开发。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **仪表盘概览**（`DashboardOverview`）：KPI 卡片与统计图表（recharts）
- **员工管理**（`EmployeeManagement`）：员工列表与管理操作
- **考勤与请假**（`AttendanceLeave`）：考勤记录与请假流程视图
- **AI 助手**（`AIAssistant`）：内置 AI 助手面板
- **薪酬管理**（`PayrollManagement`）：薪酬总额、处理人数、待审批与月度薪酬成本图表（模拟数据）
- **移动端布局**（`DashboardLayout`）：适配移动端的导航与布局
- **shadcn/ui 组件库**：`src/app/components/ui` 提供 Card、Badge、Button、Progress 等基础组件

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/app/App.tsx<br/>模块路由与切换"]
    C --> D["DashboardLayout<br/>移动端导航布局"]
    C --> E["业务模块<br/>Overview / Employees / Attendance / Payroll / AI"]
    C --> F["ui 组件库<br/>Card / Badge / Button / Progress"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` / `src/main.tsx` | 应用入口，挂载至 `#root` |
| `src/app/App.tsx` | 顶层模块切换：概览、员工、考勤请假、薪酬、AI 助手 |
| `src/app/components/DashboardLayout.tsx` | 移动端仪表盘布局与导航 |
| `src/app/components/DashboardOverview.tsx` | KPI 与统计概览 |
| `src/app/components/EmployeeManagement.tsx` | 员工管理模块 |
| `src/app/components/AttendanceLeave.tsx` | 考勤与请假模块 |
| `src/app/components/AIAssistant.tsx` | AI 助手面板 |
| `src/app/components/ui/` | shadcn 风格基础 UI 组件（基于 radix-ui 别名包） |
| `vite.figma.config.ts` | Figma Make 导出的构建配置 |

## 安全 / 隐私

- 无账号、付费、追踪或上传：员工与考勤均为演示/模拟数据，留在应用内
- 不含真实员工记录；表单输入经 react-hook-form 校验
- 用户内容不执行任意代码，UI 仅按纯文本渲染
- 安全漏洞请勿公开提交 issue，遵循 [SECURITY.md](SECURITY.md) 私下报告

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-hr-dashboard-mobile-app/README.md) · [架构说明](./docs/yyc3-hr-dashboard-mobile-app/yyc3-hr-dashboard-mobile-app-架构说明.md) · [快速开始与构建测试](./docs/yyc3-hr-dashboard-mobile-app/yyc3-hr-dashboard-mobile-app-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-hr-dashboard-mobile-app/yyc3-hr-dashboard-mobile-app-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [src/app/Attributions.md](src/app/Attributions.md) | 素材/组件署名 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 详见 [LICENSE](LICENSE)。

---

## English

# YYC3-HR-Dashboard-Mobile-App — Mobile HR Dashboard

> **_YYC³_**（YanYuCloudCube™ · Registered Trademark）
> _Words Initiate Quadrants, Language Serves as Core for Future_
> _All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_

**English** | [中文](#中文)

A mobile HR dashboard prototype covering employee management, attendance & leave, payroll and an AI assistant, built with React 19 + Vite 8 + Tailwind CSS 4 + shadcn/radix-ui (exported from Figma Make). Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## Features

- **Dashboard overview** (`DashboardOverview`): KPI cards and charts (recharts)
- **Employee management** (`EmployeeManagement`): employee list and management actions
- **Attendance & leave** (`AttendanceLeave`): attendance records and leave workflow views
- **AI assistant** (`AIAssistant`): built-in AI assistant panel
- **Payroll management** (`PayrollManagement`): total payroll, processed employees, pending approvals and monthly payroll cost charts (mock data)
- **Mobile layout** (`DashboardLayout`): mobile-first navigation and layout
- **shadcn/ui kit**: `src/app/components/ui` provides Card, Badge, Button, Progress and more

## Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## Architecture

```mermaid
flowchart LR
    A["index.html<br/>#root"] --> B["src/main.tsx"]
    B --> C["src/app/App.tsx<br/>module switching"]
    C --> D["DashboardLayout<br/>mobile navigation"]
    C --> E["Business modules<br/>Overview / Employees / Attendance / Payroll / AI"]
    C --> F["UI kit<br/>Card / Badge / Button / Progress"]
```

See the Chinese section above for the module responsibility table.

## Security / Privacy

- No accounts, payments, tracking, or uploads: employee and attendance data are demo/mock data kept in the app
- No real employee records; form inputs are validated via react-hook-form
- User content never executes arbitrary code; UI renders plain text only

## Documentation

| Document | Description |
| --- | --- |
| [中文](#中文) | Chinese README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct |
| [SECURITY.md](SECURITY.md) | Security policy |

## License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
