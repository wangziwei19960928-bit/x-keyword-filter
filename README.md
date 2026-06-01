# X Keyword Filter for Shadowrocket

Shadowrocket 小火箭用的 X / Twitter 关键词屏蔽模块。

## 导入链接

https://raw.githubusercontent.com/wangziwei19960928-bit/x-keyword-filter/main/x_keyword_block_ready.module

## 修改关键词

编辑 `x_keyword_filter.js` 里的 `keywords` 数组即可。

```js
const keywords = [
  "马斯克",
  "特朗普",
  "币安",
  "空投",
  "抽奖"
];
```

## 使用方式

1. 把本仓库推送到 GitHub。
2. 在 Shadowrocket 中通过上面的导入链接添加模块。
3. 打开 HTTPS 解密，并确保 MITM hostname 包含 `api.twitter.com` 和 `api.x.com`。
