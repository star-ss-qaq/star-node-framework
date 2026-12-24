# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.7.4](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.7.3...%40thestarweb%2Fstar-framework-app-web%401.7.4) (2026-12-24)

### Bug Fixes

* 修复解析json数据字符串时“\"”被识别为异常的问题 ([e8c895d](https://github.com/star-ss-qaq/star-node-framework/commit/e8c895d804e39f889a4e70fff2169d247fa6d4ec))


## [1.7.3](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.7.2...%40thestarweb%2Fstar-framework-app-web%401.7.3) (2026-12-17)

### Bug Fixes

* 优化数据 ([23f7200](https://github.com/star-ss-qaq/star-node-framework/commit/23f720096043919854b89e65658668136f10bada))
* 修复vue热更新中一些原本的自定义事件没有被正确转发的问题 ([e47bd67](https://github.com/star-ss-qaq/star-node-framework/commit/e47bd6749ac900f6fe6d68d8947bdaa5ce4784c5))
* 参数解析拦截器化，同时让错误可被view捕获 ([ee89d94](https://github.com/star-ss-qaq/star-node-framework/commit/ee89d9450c96e8a7d8a13cf14e85b5c9d99bc717))
* 将服务器的错误状态返回view ([f69b75d](https://github.com/star-ss-qaq/star-node-framework/commit/f69b75d499983ea482456cab238730e1560c5244))


## [1.7.2](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.7.1...%40thestarweb%2Fstar-framework-app-web%401.7.2) (2026-12-15)

### Bug Fixes

* layout也应该要可以拿到原始数据 ([d20dbe3](https://github.com/star-ss-qaq/star-node-framework/commit/d20dbe3067d689ed48d3b4854a7ad73b27a89fe2))


## [1.7.1](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.7.0...%40thestarweb%2Fstar-framework-app-web%401.7.1) (2026-12-14)

### Bug Fixes

* 修复node端获取错误UA的问题 ([43bd0bf](https://github.com/star-ss-qaq/star-node-framework/commit/43bd0bf4f5a46ca8e7ff3c2588d232925a426c60))


# [1.7.0](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.6.0...%40thestarweb%2Fstar-framework-app-web%401.7.0) (2026-12-13)

### Bug Fixes

* 接管vite的ws服务，修复热更新问题&不再使用vite导出的中间件，只返回模块避免不必要的副作用 ([8ddeeec](https://github.com/star-ss-qaq/star-node-framework/commit/8ddeeece31b404b65b8943729d58708291f7daa4))

### Features

* 增加websocket支持 ([34bfaf9](https://github.com/star-ss-qaq/star-node-framework/commit/34bfaf9b25a1cd59f1fa9b17b4acf344ad9e04c6))
* 增加统一UA获取 ([0394a4e](https://github.com/star-ss-qaq/star-node-framework/commit/0394a4e7de7170cbb7b13db1d5da1bc6cca5aff9))
* 增加请求上下文 ([badc6c3](https://github.com/star-ss-qaq/star-node-framework/commit/badc6c30caf1806a9c1d2e7202fa322f5d97eb7e))


# [1.6.0](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.5.0...%40thestarweb%2Fstar-framework-app-web%401.6.0) (2026-12-08)

### Bug Fixes

* 解决replaceState没有被监听的问题并支持重新导出重新匹配路有及参数的方法（主要用于刷新数据） ([949d627](https://github.com/star-ss-qaq/star-node-framework/commit/949d62788c9fd32bfb0ba7bef74b30bcd27651e6))

### Features

* 解决跨项目跳转被错误拦截的问题 ([8cee1f4](https://github.com/star-ss-qaq/star-node-framework/commit/8cee1f49089ff2ced715e83aaffa79eda658d8e8))


# [1.5.0](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.4.1...%40thestarweb%2Fstar-framework-app-web%401.5.0) (2026-12-02)

### Bug Fixes

* 支持且有限读取过滤掉代理之后的IP ([417ce44](https://github.com/star-ss-qaq/star-node-framework/commit/417ce4449d255a1e6ee45b66fb13d9ff002adad7))

### Features

* request增加错误拦截功能 ([095a21e](https://github.com/star-ss-qaq/star-node-framework/commit/095a21e2565b05ae523cc51e59677cfe6903215d))
* 优化服务身份信息 ([cd829b2](https://github.com/star-ss-qaq/star-node-framework/commit/cd829b237339d3b661357e72286307b0437b2546))
* 支持服务内部传递IP ([f04fa66](https://github.com/star-ss-qaq/star-node-framework/commit/f04fa666f9338a3f1f4c09ef57543b07cd582911))


## [1.4.1](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.4.0...%40thestarweb%2Fstar-framework-app-web%401.4.1) (2026-11-29)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





# [1.4.0](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.3.2...%40thestarweb%2Fstar-framework-app-web%401.4.0) (2026-11-29)

### Bug Fixes

* **app-web:** 修复由于默认代理没有正确unmount子render，导致layout rerender后子render仍然挂载在之前的element上的问题 ([4c3e3af](https://github.com/star-ss-qaq/star-node-framework/commit/4c3e3af9318766f5ec1bd8a9be937847d63d092d))

### Features

* **app-web:** 优化请求错误的情况 ([b711992](https://github.com/star-ss-qaq/star-node-framework/commit/b711992411bb71ba8d085e4e6ae4932b9da7e644))
* **app-web:** 优化错误处理 ([081486d](https://github.com/star-ss-qaq/star-node-framework/commit/081486d1b273e0250299165aebb54e95b625cefd))
* **app-web:** 支持服务元数据以便不同服务之间互相识别 ([7e21e89](https://github.com/star-ss-qaq/star-node-framework/commit/7e21e89d9ba55f2110cae5e5e8b4e6fc27464ba1))


## [1.3.2](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.3.1...%40thestarweb%2Fstar-framework-app-web%401.3.2) (2026-11-26)

### Bug Fixes

* **cli&app-web:** 优化路径前缀的一些问题 ([0f83c36](https://github.com/star-ss-qaq/star-node-framework/commit/0f83c3658bff658fed1e0b6e2e9ebef3ba387ab7))


## [1.3.1](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.3.0...%40thestarweb%2Fstar-framework-app-web%401.3.1) (2026-11-25)

### Bug Fixes

* **app-web:** ServerSideRequest无法正确处理ResponseBody为null的情况 ([3b63ec4](https://github.com/star-ss-qaq/star-node-framework/commit/3b63ec49e070761f16863a32fd194a9fc4de1019))
* **app-web:** 修复后端未返回undidfined时，request会报错的问题 ([052e175](https://github.com/star-ss-qaq/star-node-framework/commit/052e1756582bef301c9f2d4b114b46b2691c54fa))


# [1.3.0](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.2.9...%40thestarweb%2Fstar-framework-app-web%401.3.0) (2026-11-25)

### Bug Fixes

* **app-web-runtrime:** 修复由于appName为作用域包时无法被调用的问题 ([f917baf](https://github.com/star-ss-qaq/star-node-framework/commit/f917baf9d2ebb1c763ac569d7733dfbf17521fbc))

### Features

* **app-web:** 优化prefix ([d639262](https://github.com/star-ss-qaq/star-node-framework/commit/d6392622222acdb67b448f6ebe0d0e0e48a7f3a9))


## [1.2.9](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.2.8...%40thestarweb%2Fstar-framework-app-web%401.2.9) (2026-11-25)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.2.8](https://github.com/star-ss-qaq/star-node-framework/compare/%40thestarweb%2Fstar-framework-app-web%401.2.7...%40thestarweb%2Fstar-framework-app-web%401.2.8) (2026-11-25)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.2.7](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.6...@thestarweb/star-framework-app-web@1.2.7) (2026-11-25)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.2.6](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.5...@thestarweb/star-framework-app-web@1.2.6) (2026-11-25)


### Bug Fixes

* **app-web:** 前缀支持 ([fb30500](https://github.com/star-ss-qaq/star-node-framework/commit/fb305000679246dde31eea0d29edf6b818f3f0fb))





## [1.2.5](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.4...@thestarweb/star-framework-app-web@1.2.5) (2026-11-21)


### Bug Fixes

* **app-web:** 修复开发服务器端口配置失效的问题 ([8785c0d](https://github.com/star-ss-qaq/star-node-framework/commit/8785c0d74a8df1362483243360d2b838c6b82746))
* **app-web:** 修复一些情况下，输出的接口类型会导致原本包的类型定义失效的问题 ([53c94a9](https://github.com/star-ss-qaq/star-node-framework/commit/53c94a9b56c74cea5b66bafb7d4786ef331db7c2))





## [1.2.4](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.2...@thestarweb/star-framework-app-web@1.2.4) (2026-11-20)


### Bug Fixes

* **app-web-vue:** 解决多个layout嵌套的问题（但也失去了嵌套异步渲染方法的能力，后续回统一添加异步文本替换的功能） ([51e36dc](https://github.com/star-ss-qaq/star-node-framework/commit/51e36dcd6dc89acd2d98590eebb156d4d2295204))
* **app-web:** 生成api定义时，header参数始终未可选（通常是浏览器再带，不适合作为强制传递的字段） ([b78130f](https://github.com/star-ss-qaq/star-node-framework/commit/b78130f59756c741f6fac62eae58169c2a2a160d))





## [1.2.3](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.2...@thestarweb/star-framework-app-web@1.2.3) (2026-11-19)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.2.2](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.1...@thestarweb/star-framework-app-web@1.2.2) (2026-11-19)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.2.1](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.2.0...@thestarweb/star-framework-app-web@1.2.1) (2026-11-19)


### Bug Fixes

* **cli&app-web:** 将AddInterceptor配置为仅服务器侧添加 ([3c7cd35](https://github.com/star-ss-qaq/star-node-framework/commit/3c7cd35e40a8133bdf8b32165b4912a243aa664f))





# [1.2.0](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.1.4...@thestarweb/star-framework-app-web@1.2.0) (2026-11-17)


### Bug Fixes

* 修复合并冲突 ([249661a](https://github.com/star-ss-qaq/star-node-framework/commit/249661a8881f0c6763d63f2e7f61465a881f71ae))
* **app-web:** 生成接口定义时，指定文件夹不存在时报错问题&非必要的项目依赖问题 ([8c317dd](https://github.com/star-ss-qaq/star-node-framework/commit/8c317dda7d9910d3934e0d289f884f8d39f45f1f))
* **app-web:** 现在支持view捕获页面中的异常等情况，以便页面能正确处理错误或由layout截断渲染 ([cbd57c1](https://github.com/star-ss-qaq/star-node-framework/commit/cbd57c14f45abd91617d3988b0606ff66ab7c2d7))
* **app-web:** 修复多api时类型定义无法正确给出类型提示的问题 ([dd27428](https://github.com/star-ss-qaq/star-node-framework/commit/dd27428ea7b49cf5b954bee7e6b72da308793654))
* **app-web:** 修复类型定义在特定场景下报错的问题 ([50fafea](https://github.com/star-ss-qaq/star-node-framework/commit/50fafeaeef181b70f5ea1916aedd9ec0fbaf6c7a))
* **app-web:** 修复query解析问题 ([761d2c1](https://github.com/star-ss-qaq/star-node-framework/commit/761d2c1c10b7f2bfe19171aa3f671bb5e9874089))
* **app-web:** 修复ssr html组件没有正确渲染子路由的问题 ([4effe76](https://github.com/star-ss-qaq/star-node-framework/commit/4effe76a223a39bb6c40b87954c1c34cee088890))


### Features

* **app-web&app-web-runntime:** 增加IP及上下文数据的传递 ([492d9d2](https://github.com/star-ss-qaq/star-node-framework/commit/492d9d202adfd5f0cfd2a3f5837a602852939388))
* **app-web&app-web-runntime:** 支持内部调用 ([8d8c0b6](https://github.com/star-ss-qaq/star-node-framework/commit/8d8c0b65a680c288fd5a6f0f8f409924671a2bbf))
* **app-web&app-web-runtime:** 初步支持服务器内自调用&api调整，请注意更新依赖库。 ([4545a14](https://github.com/star-ss-qaq/star-node-framework/commit/4545a141b3fa242858dad8cb549a7ab7b41290f0))
* **app-web:** 切换到新运行时 ([8a9d330](https://github.com/star-ss-qaq/star-node-framework/commit/8a9d330e09014c3f018025853ee524acdc354270))
* **app-web:** 优化dump api类型的配置 ([837e20e](https://github.com/star-ss-qaq/star-node-framework/commit/837e20ef77a917806fec7b8b0ae672b91d0afbe1))
* **app-web:** 运行时适配 ([2a00443](https://github.com/star-ss-qaq/star-node-framework/commit/2a004439b4231a798e72ac6d851e4c5b97fad4d1))
* **app-web:** 增加AbortSignal ([aecc07d](https://github.com/star-ss-qaq/star-node-framework/commit/aecc07d5fd46aa43d66ca5a3c6c8d680df221b0d))





## [1.1.4](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.1.3...@thestarweb/star-framework-app-web@1.1.4) (2026-11-03)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.1.3](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.1.2...@thestarweb/star-framework-app-web@1.1.3) (2026-11-03)


### Features

* 增加加载进度 ([f90531d](https://github.com/star-ss-qaq/star-node-framework/commit/f90531da1725f8da50a6d9ae675c5216dc3e51ea))





## [1.1.2](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.1.0...@thestarweb/star-framework-app-web@1.1.2) (2026-11-01)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.1.1](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.1.0...@thestarweb/star-framework-app-web@1.1.1) (2026-11-01)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





# [1.1.0](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.0.2...@thestarweb/star-framework-app-web@1.1.0) (2026-11-01)


### Bug Fixes

* **app-web:** 修复a标签包裹其他元素时未被本地路由正确识别的问题 ([547be67](https://github.com/star-ss-qaq/star-node-framework/commit/547be677b8a50c389db57163e072043bf1283afd))
* **app-web:** 增加解除context监听注册功能，而不是只能等卸载时被动删除 ([8728c21](https://github.com/star-ss-qaq/star-node-framework/commit/8728c21028b6289e62284dc24c21809ac541090e))


### Features

* **app-web:** RenderContext.warpRenderToString不再将非异步的renderToString包装成异步方法 ([d30cb0b](https://github.com/star-ss-qaq/star-node-framework/commit/d30cb0b93cc7290cda7eb3628d04900b37f528da))





## [1.0.2](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.0.1...@thestarweb/star-framework-app-web@1.0.2) (2026-10-27)

**Note:** Version bump only for package @thestarweb/star-framework-app-web





## [1.0.1](https://github.com/star-ss-qaq/star-node-framework/compare/@thestarweb/star-framework-app-web@1.0.0...@thestarweb/star-framework-app-web@1.0.1) (2026-10-27)


### Bug Fixes

* **app-web:** 修复包格式 ([c053139](https://github.com/star-ss-qaq/star-node-framework/commit/c05313928d7046f8a526a4928718f566abc41527))





# 1.0.0 (2026-10-22)


### Bug Fixes

* **app-web:** 模拟res上实现一个已知需要被使用的方法 ([be8164d](https://github.com/star-ss-qaq/star-node-framework/commit/be8164d3eca78c761459d30e3448d840e09c2071))
* **app-web:** 修复编码问题 ([702a352](https://github.com/star-ss-qaq/star-node-framework/commit/702a3527346caa6b1d62e9ff1212f2c3f273079d))
* **app-web:** 修复错误引入多个vite客户端问题 ([98c530c](https://github.com/star-ss-qaq/star-node-framework/commit/98c530ce21b7a79e7235912b9589c996e4272330))
* **app-web:** 修复路由跳转时 父子渲染器重复渲染、挂载信息未正确清除导致重复挂载等问题 ([8b6f226](https://github.com/star-ss-qaq/star-node-framework/commit/8b6f2267cd5a31f542d041f9bd7b8591d5ff97d8))
* **app-web:** 增加数据上下文监听的移除工作 ([bfbf435](https://github.com/star-ss-qaq/star-node-framework/commit/bfbf435b4276fddc3c95176577783c17c0522b2c))
* **app-web:** 增加Param参数的导出 ([47af9a3](https://github.com/star-ss-qaq/star-node-framework/commit/47af9a3479c7f3b63fff19cadb95f6ae2b506eb6))


### Features

* 初步完成http到web应用的数据转换 ([bf6fd0e](https://github.com/star-ss-qaq/star-node-framework/commit/bf6fd0e3f3ed6fb722d77a71ec4ab08098f30ce5))
* 发布准备 ([2e4f171](https://github.com/star-ss-qaq/star-node-framework/commit/2e4f17163dca5e2fee8312825f1483e464ffa1f0))
* 解决编译问题 ([341ae39](https://github.com/star-ss-qaq/star-node-framework/commit/341ae39d3f028bb1dd6f61dc04469e34c414fd1e))
* 优化web route部分 ([440cda2](https://github.com/star-ss-qaq/star-node-framework/commit/440cda2203414b9441e7d857d6b4e053b5ddedca))
* 增加html解析能力 ([d976db0](https://github.com/star-ss-qaq/star-node-framework/commit/d976db03c4e1a55a37f2bb224c8e6a8961046803))
* 增加json格式的body解析 ([95e679f](https://github.com/star-ss-qaq/star-node-framework/commit/95e679f797cb4793fccd3737872e08a04c481b06))
* 重新将类型调整为数字类型枚举提高运行时匹配效率 ([88a7b74](https://github.com/star-ss-qaq/star-node-framework/commit/88a7b7459720041a45dc0e10a15d0027d98ad3ef))
* **apo-web:** 将运行环境与编译等环境分开，确保服务端只需安装最基础代码，其余代码由项目提供 ([158386f](https://github.com/star-ss-qaq/star-node-framework/commit/158386fdf22e19ad02dafa362bf004c6e3773aa1))
* **app-web&app-web-vue:** 增加request等基础能力 ([acdc52d](https://github.com/star-ss-qaq/star-node-framework/commit/acdc52d6e554d2e9943a66d2924b7e3d432ae824))
* **app-web&route:** 增加静态数据路由 ([5057566](https://github.com/star-ss-qaq/star-node-framework/commit/50575667aad7fab5931a5cd991203f5cf97b3f87))
* **app-web&utils:** 增加查找整个原型链上的元数据，appweb支持注释和手动添加过滤器，dev模式不再依赖特有全局过滤器而是直接向根对象注册 ([823916d](https://github.com/star-ss-qaq/star-node-framework/commit/823916d650fb0ecbd92071de7683904653bf79b3))
* **app-web:** 初步完成ssr时后端数据同步给前端的工作 ([faa4065](https://github.com/star-ss-qaq/star-node-framework/commit/faa406530ddab9fbaf55f887612c9e019d83e80c))
* **app-web:** 初步增加view功能 ([123c06b](https://github.com/star-ss-qaq/star-node-framework/commit/123c06bd1949fcfb3e8c8f3f359b9d0bedf79c20))
* **app-web:** 使用原生TransformStream接口替换Nodestream的内容以便能够兼容跨平台并避免这些被浏览器引入导致报错 ([9fa8fd8](https://github.com/star-ss-qaq/star-node-framework/commit/9fa8fd840205d172e08e59cac144d8cfc8b4d9eb))
* **app-web:** 完成客户端激活逻辑 ([405d8e9](https://github.com/star-ss-qaq/star-node-framework/commit/405d8e9c1503a53b80865ecba7f23b12a747efe4))
* **app-web:** 完善返回类型 ([1967892](https://github.com/star-ss-qaq/star-node-framework/commit/19678925cadb14b89014e0423798949143efb58b))
* **app-web:** 增加接口类型定义文件 ([db0ae87](https://github.com/star-ss-qaq/star-node-framework/commit/db0ae879fcb706668328c84619777b63f42eb634))
* **app-web:** 增加拦截器功能 ([efa084a](https://github.com/star-ss-qaq/star-node-framework/commit/efa084aa024f09a7fb18bde49e401ae3c13b1281))
* **app-web:** 增加渲染数据上下文 ([940211a](https://github.com/star-ss-qaq/star-node-framework/commit/940211a0a2c77f73a052b024e98c032a2c79eb6f))
* **app-web:** 增加a标签的点击拦截 ([6035a0b](https://github.com/star-ss-qaq/star-node-framework/commit/6035a0b97dc72fc2d865522154bea45aa4b1f2f4))
* **app-web:** 增加param支持 ([4bfe89b](https://github.com/star-ss-qaq/star-node-framework/commit/4bfe89bf1001a76a7018cb1ff5aa638ad85681c5))
* **app-web:** 增加view-meta提供title及meta的注入 ([37e9b4b](https://github.com/star-ss-qaq/star-node-framework/commit/37e9b4b10285e88fedd9213e8da08a39d3d7e387))
* **cli&app-web:** 更新规则 ([24a99df](https://github.com/star-ss-qaq/star-node-framework/commit/24a99dfab4a5a57ccbc776e231546db0b2a36eda))
* **cli&app-web:** 增加修饰器规则 将接口代码从前端移除 ([d5633ca](https://github.com/star-ss-qaq/star-node-framework/commit/d5633caeb6218db7f96fcf56b6b09cd8d4fb761c))
* **cli&app-web:** dev命令的应用实例创建现在交给cli ([7d2c409](https://github.com/star-ss-qaq/star-node-framework/commit/7d2c409e7f66f2e28ed460e79f55ca063ec43b1e))
* **cli&web:** 支持web程序dev命令 ([f4f25b6](https://github.com/star-ss-qaq/star-node-framework/commit/f4f25b611ec3865091b7ae16c29422fe01646fca))
* **cli:** 调整dev插件钩子名称 ([349fc7b](https://github.com/star-ss-qaq/star-node-framework/commit/349fc7bb1879024bd4b9b5d4da4494b9290926c5))
* **cli:** 完成环境分隔和side获取等基本配置 ([722e4c9](https://github.com/star-ss-qaq/star-node-framework/commit/722e4c96199db00143f1ac02af46814f6d192fc7))
* **cli:** 支持编译项目 ([ac6de0a](https://github.com/star-ss-qaq/star-node-framework/commit/ac6de0afa3c377426be3770144e2a595cac380dd))
* **web-app-vue:** 增加app-web-vue ([9559078](https://github.com/star-ss-qaq/star-node-framework/commit/95590783de1dd117e752c47bdbfa6f543ecbb94b))
* **web-app:** 支持跳转 ([31b357e](https://github.com/star-ss-qaq/star-node-framework/commit/31b357e208f00fa734b9d69487f6e2521a0eb628))
* **web:** 初步打通浏览器加载 ([c49c468](https://github.com/star-ss-qaq/star-node-framework/commit/c49c4687ff6eb1afeb505d6920eb59bd3bad1108))





# 1.0.0 (2026-10-22)


### Bug Fixes

* **app-web:** 模拟res上实现一个已知需要被使用的方法 ([be8164d](https://github.com/star-ss-qaq/star-node-framework/commit/be8164d3eca78c761459d30e3448d840e09c2071))
* **app-web:** 修复编码问题 ([702a352](https://github.com/star-ss-qaq/star-node-framework/commit/702a3527346caa6b1d62e9ff1212f2c3f273079d))
* **app-web:** 修复错误引入多个vite客户端问题 ([98c530c](https://github.com/star-ss-qaq/star-node-framework/commit/98c530ce21b7a79e7235912b9589c996e4272330))
* **app-web:** 修复路由跳转时 父子渲染器重复渲染、挂载信息未正确清除导致重复挂载等问题 ([8b6f226](https://github.com/star-ss-qaq/star-node-framework/commit/8b6f2267cd5a31f542d041f9bd7b8591d5ff97d8))
* **app-web:** 增加数据上下文监听的移除工作 ([bfbf435](https://github.com/star-ss-qaq/star-node-framework/commit/bfbf435b4276fddc3c95176577783c17c0522b2c))
* **app-web:** 增加Param参数的导出 ([47af9a3](https://github.com/star-ss-qaq/star-node-framework/commit/47af9a3479c7f3b63fff19cadb95f6ae2b506eb6))


### Features

* 初步完成http到web应用的数据转换 ([bf6fd0e](https://github.com/star-ss-qaq/star-node-framework/commit/bf6fd0e3f3ed6fb722d77a71ec4ab08098f30ce5))
* 发布准备 ([2e4f171](https://github.com/star-ss-qaq/star-node-framework/commit/2e4f17163dca5e2fee8312825f1483e464ffa1f0))
* 解决编译问题 ([341ae39](https://github.com/star-ss-qaq/star-node-framework/commit/341ae39d3f028bb1dd6f61dc04469e34c414fd1e))
* 优化web route部分 ([440cda2](https://github.com/star-ss-qaq/star-node-framework/commit/440cda2203414b9441e7d857d6b4e053b5ddedca))
* 增加html解析能力 ([d976db0](https://github.com/star-ss-qaq/star-node-framework/commit/d976db03c4e1a55a37f2bb224c8e6a8961046803))
* 增加json格式的body解析 ([95e679f](https://github.com/star-ss-qaq/star-node-framework/commit/95e679f797cb4793fccd3737872e08a04c481b06))
* 重新将类型调整为数字类型枚举提高运行时匹配效率 ([88a7b74](https://github.com/star-ss-qaq/star-node-framework/commit/88a7b7459720041a45dc0e10a15d0027d98ad3ef))
* **apo-web:** 将运行环境与编译等环境分开，确保服务端只需安装最基础代码，其余代码由项目提供 ([158386f](https://github.com/star-ss-qaq/star-node-framework/commit/158386fdf22e19ad02dafa362bf004c6e3773aa1))
* **app-web&app-web-vue:** 增加request等基础能力 ([acdc52d](https://github.com/star-ss-qaq/star-node-framework/commit/acdc52d6e554d2e9943a66d2924b7e3d432ae824))
* **app-web&route:** 增加静态数据路由 ([5057566](https://github.com/star-ss-qaq/star-node-framework/commit/50575667aad7fab5931a5cd991203f5cf97b3f87))
* **app-web&utils:** 增加查找整个原型链上的元数据，appweb支持注释和手动添加过滤器，dev模式不再依赖特有全局过滤器而是直接向根对象注册 ([823916d](https://github.com/star-ss-qaq/star-node-framework/commit/823916d650fb0ecbd92071de7683904653bf79b3))
* **app-web:** 初步完成ssr时后端数据同步给前端的工作 ([faa4065](https://github.com/star-ss-qaq/star-node-framework/commit/faa406530ddab9fbaf55f887612c9e019d83e80c))
* **app-web:** 初步增加view功能 ([123c06b](https://github.com/star-ss-qaq/star-node-framework/commit/123c06bd1949fcfb3e8c8f3f359b9d0bedf79c20))
* **app-web:** 使用原生TransformStream接口替换Nodestream的内容以便能够兼容跨平台并避免这些被浏览器引入导致报错 ([9fa8fd8](https://github.com/star-ss-qaq/star-node-framework/commit/9fa8fd840205d172e08e59cac144d8cfc8b4d9eb))
* **app-web:** 完成客户端激活逻辑 ([405d8e9](https://github.com/star-ss-qaq/star-node-framework/commit/405d8e9c1503a53b80865ecba7f23b12a747efe4))
* **app-web:** 完善返回类型 ([1967892](https://github.com/star-ss-qaq/star-node-framework/commit/19678925cadb14b89014e0423798949143efb58b))
* **app-web:** 增加接口类型定义文件 ([db0ae87](https://github.com/star-ss-qaq/star-node-framework/commit/db0ae879fcb706668328c84619777b63f42eb634))
* **app-web:** 增加拦截器功能 ([efa084a](https://github.com/star-ss-qaq/star-node-framework/commit/efa084aa024f09a7fb18bde49e401ae3c13b1281))
* **app-web:** 增加渲染数据上下文 ([940211a](https://github.com/star-ss-qaq/star-node-framework/commit/940211a0a2c77f73a052b024e98c032a2c79eb6f))
* **app-web:** 增加a标签的点击拦截 ([6035a0b](https://github.com/star-ss-qaq/star-node-framework/commit/6035a0b97dc72fc2d865522154bea45aa4b1f2f4))
* **app-web:** 增加param支持 ([4bfe89b](https://github.com/star-ss-qaq/star-node-framework/commit/4bfe89bf1001a76a7018cb1ff5aa638ad85681c5))
* **app-web:** 增加view-meta提供title及meta的注入 ([37e9b4b](https://github.com/star-ss-qaq/star-node-framework/commit/37e9b4b10285e88fedd9213e8da08a39d3d7e387))
* **cli&app-web:** 更新规则 ([24a99df](https://github.com/star-ss-qaq/star-node-framework/commit/24a99dfab4a5a57ccbc776e231546db0b2a36eda))
* **cli&app-web:** 增加修饰器规则 将接口代码从前端移除 ([d5633ca](https://github.com/star-ss-qaq/star-node-framework/commit/d5633caeb6218db7f96fcf56b6b09cd8d4fb761c))
* **cli&app-web:** dev命令的应用实例创建现在交给cli ([7d2c409](https://github.com/star-ss-qaq/star-node-framework/commit/7d2c409e7f66f2e28ed460e79f55ca063ec43b1e))
* **cli&web:** 支持web程序dev命令 ([f4f25b6](https://github.com/star-ss-qaq/star-node-framework/commit/f4f25b611ec3865091b7ae16c29422fe01646fca))
* **cli:** 调整dev插件钩子名称 ([349fc7b](https://github.com/star-ss-qaq/star-node-framework/commit/349fc7bb1879024bd4b9b5d4da4494b9290926c5))
* **cli:** 完成环境分隔和side获取等基本配置 ([722e4c9](https://github.com/star-ss-qaq/star-node-framework/commit/722e4c96199db00143f1ac02af46814f6d192fc7))
* **cli:** 支持编译项目 ([ac6de0a](https://github.com/star-ss-qaq/star-node-framework/commit/ac6de0afa3c377426be3770144e2a595cac380dd))
* **web-app-vue:** 增加app-web-vue ([9559078](https://github.com/star-ss-qaq/star-node-framework/commit/95590783de1dd117e752c47bdbfa6f543ecbb94b))
* **web-app:** 支持跳转 ([31b357e](https://github.com/star-ss-qaq/star-node-framework/commit/31b357e208f00fa734b9d69487f6e2521a0eb628))
* **web:** 初步打通浏览器加载 ([c49c468](https://github.com/star-ss-qaq/star-node-framework/commit/c49c4687ff6eb1afeb505d6920eb59bd3bad1108))
