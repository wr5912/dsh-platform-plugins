# 平台插件研发

七仓集成时，从本仓启动 Codex 先读 `../AGENTS.md` 的「研发任务分流」，按控制仓路径读取相应 Skill。

【判断】在 `packages/<分类>/<包名>/` 同步维护源码、公开导出与测试。平台插件保持独立于业务包。公开接口的增删同步核对控制仓锁和业务消费方。

跨仓替换按[七仓退役治理](https://github.com/wr5912/hep-lab/blob/feat/PLATFORM-quasi-production-20261122/REVIEW.md#架构演进与退役治理)核对消费链、兼容和旧入口。

按[七仓文档原则](https://github.com/wr5912/hep-lab/blob/feat/PLATFORM-quasi-production-20261122/REVIEW.md#文档保留与退役)精简说明。平台公开接口以包导出和测试为准，只补充兼容边界、使用前提和升级风险。按 [README](README.md) 核对包内测试、归档入口和联合来源检查。区分源码工作树与实际装载的发布制品。
