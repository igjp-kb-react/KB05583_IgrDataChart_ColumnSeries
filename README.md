# IgrDataChart 棒グラフのサンプル

IgrDataChart で、日本の人口の推移を棒グラフで表示するサンプルです。
`IgrDataChart` に、カテゴリ軸 `IgrCategoryXAxis`、数値軸 `IgrNumericYAxis`、棒グラフのシリーズ `IgrColumnSeries` を子要素として配置すると、棒グラフになります。

詳しい解説は、KB 記事「[IgrDataChart 棒グラフのサンプル](https://kb.jp.infragistics.com/?p=5583)」を参照してください。

## ポイント

- [src/App.tsx](src/App.tsx): 人口のデータを `IgrDataChart` の `dataSource` に指定し、`IgrColumnSeries` の `valueMemberPath` で棒の高さに使うプロパティを指定しています。
- [src/main.tsx](src/main.tsx): チャートに必要なモジュールを登録しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
