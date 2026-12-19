# dsh-platform-plugins

本仓维护平台域 Cordis 插件和组合包。`@hep-platform/release-info` 提供发布身份读取服务，获准业务插件可以通过其公开模块读取所使用的平台包身份。

源码按 `packages/<分类>/<包名>/` 组织。发布使用冻结 Git 提交和工作区批准的制品摘要，包内 `files` 决定运行制品内容。

使用 `pnpm test` 核对服务与包身份，使用 `pnpm --filter @hep-platform/release-info pack --pack-destination <暂存目录>` 生成归档。
