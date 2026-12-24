# dsh-platform-plugins

平台扩展包 `@hep-platform/*` 的源码、声明和测试位于 `packages/<分类>/<包名>/`。程序仓维护 Runtime 和装载器。业务包可依赖的公开模块由[工作区锁](https://github.com/wr5912/hep-lab/blob/feat/PLATFORM-quasi-production-20261122/.hep/workspace.lock.yaml)的 `pluginSources.publicPlatformPackages` 约定。

[release-info](packages/bundle/release-info/package.json) 提供平台包身份读取服务。安装锁定依赖后在仓根运行 `pnpm test`。使用 `pnpm --filter @hep-platform/release-info pack --pack-destination <已分配的.tmp子目录>` 生成归档，在独立环境按公开入口验证安装与装载。

七仓集成时，先在控制仓执行 `source ./tools/hep-env.sh --inherit`，再运行 `./tools/hep-lab check --id C-EXT-01`。发布按[仓库审查原则](https://github.com/wr5912/hep-lab/blob/feat/PLATFORM-quasi-production-20261122/REVIEW.md)核对来源提交、归档摘要与消费方。
