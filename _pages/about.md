---
permalink: /
title: "把长任务 Agent 做成可验证的系统与可交付的产品"
author_profile: true
layout: single
---

我是梁迪臻，求职意向 **AI 工程师 / AI 产品经理**。两个身份是我做同一件事的两个面：让长任务 Agent 的「做完了」变成可查询、可回放、可判断的事实。

工程上，我关心执行权威只有一个、崩溃后可确定性重放、并发写入只有一个口径；产品上，我关心用户能不能看见进度、在关键处插入判断、拿到能验收的交付。中间那条线是评测——没有可复算的判据，两边的结论都站不住。

## 代表性项目 {#projects}

### [Apex-Agent：长任务 Agent 运行时与评测体系](/production.html)

*2026.03 – 至今 · 作者 · 私有项目，可邮件索取演示*

从零搭的一套运行时：执行权威只有一个（Temporal Workflow），PostgreSQL 只做可从 History 重建的读模型，看板、轨迹与 Live Canvas 都从同一权威投影。写权限收敛到单文件、由静态卡口钉死；判活只认取活线程心跳，端口在听不算活着。评测侧跑前锁口径、跑后逐格复算——宣称交付而零落盘直接 0 分。

<small>1,211 commits · 258,283 LOC · 61 API routes · 162 test files · 76 guards　（工作区 HEAD 复算，2026-11-02）</small>

[介绍片 79.8s](https://dizhenliang.github.io/assets/apex-agent-promo.mp4) · [技术档案](/production.html) · [评测方法](/eval.html) · [在线体验（需登录）](https://apexagent.cc.cd)

### 端到端质量数据分析平台 · 蔡司光学

*2025.07 – 至今 · 数据分析工程师*

把 Cpk / Ppk 算法与数据血缘收敛为单一事实来源，统一各部门的别名口径；用 JSONB + GIN 宽表零停机入库，异步增量切片只算新增。看板刷新与人工审查从 10–20 分钟降到秒级，覆盖百万级测量记录。

[简历中的完整项目描述](https://dizhenliang.github.io/assets/resume-engineer.pdf)

## 技术档案 {#archive}

把上面两个项目拆开讲透的五个展开页：具体约束、失败边界与取舍，而不是结论。

- **生产级线上设施** — [部署拓扑、故障域与观测分层](/production.html)
- **部署全流程** — [从零把整套栈拉起来，以及每一步为什么这样选](/deploy.html)
- **优化方案** — [优化不是调参，是换约束](/optimize.html)
- **评测全流程** — [判分权外置、口径跑前锁定、未达即声明未达](/eval.html)
- **实操心得** — [范式无关的方法：计数法、写通道、外部判据](/lessons.html)

## 联系 {#contact}

- **求职意向：** AI 工程师 / AI 产品经理
- **Email：** [liangdizhen@qq.com](mailto:liangdizhen@qq.com)　**GitHub：** [@DizhenLiang](https://github.com/DizhenLiang)
- **简历：** [AI 工程师](https://dizhenliang.github.io/assets/resume-engineer.pdf) · [AI 产品经理](https://dizhenliang.github.io/assets/resume-pm.pdf)
- **介绍片：** [Apex-Agent 79.8s](https://dizhenliang.github.io/assets/apex-agent-promo.mp4)

---

<small>版式参考 [Academic Pages](https://github.com/academicpages/academicpages.github.io)（MIT）。项目仓库保持私有；公开的是架构事实、介绍片与体验入口。</small>
