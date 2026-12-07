<p align="center">
  <a>
    <img alt="defsite" width="85" height="85" src="./defsite.png">
  </a>
</p>

<p align="center">
D E F S I T E
</p>

<div align="center">

[![GitHub](https://img.shields.io/github/license/LF112/defsite?style=flat-square)](https://github.com/LF112/defsite/blob/master/LICENSE)

</div>

>

![Snipaste_2020-07-19_15-42-04.png](https://i.loli.net/2020/07/19/S46PMJBNhmbaDKe.png)

## 开发与构建

需要 Node.js 20.19+（20.x）或 22.12+。项目使用 Vue 3 和 Vite。

```sh
npm ci
npm run serve
npm run build
```

生产构建输出在 `dist/`，保留原有 CDN 前缀
`https://cdn.lfio.net/site/static/404/`。发布时请同时上传入口 HTML、
favicon 和 `assets/`；不要只替换 HTML。自定义错误页仍通过
`#LF112` 元素上的 `futi-json` 属性传入状态码及文案。
