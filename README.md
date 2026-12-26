# dsh-platform-plugins

平台扩展包 `@hep-platform/*` 的源码、声明和测试位于 `packages/<分类>/<包名>/`。程序仓维护 Runtime 和装载器。业务包可依赖的公开模块由[工作区锁](https://github.com/wr5912/hep-lab/blob/feat/PLATFORM-quasi-production-20261122/.hep/workspace.lock.yaml)的 `pluginSources.publicPlatformPackages` 约定。

[release-info](packages/bundle/release-info/package.json) 提供平台包身份读取服务。安装锁定依赖后在仓根运行 `pnpm test`。使用 `pnpm --filter @hep-platform/release-info pack --pack-destination <工作区分配的绝对暂存路径>` 生成归档，在独立环境按公开入口验证安装与装载。

集成检查在控制仓加载 `source ./tools/hep-env.sh --inherit` 后执行 `./tools/hep-lab check --id C-EXT-01`。目录和包来源用 `workspace verify --fast` 核对。发布归档的摘要和原生装载按包交付验证。

合入检查通过后，维护者以签名 tag 签发版本。签发和七仓按需制包采用[工作区插件签发约定](https://github.com/wr5912/hep-lab/blob/feat/PLATFORM-quasi-production-20261122/README.md#插件签发)。
