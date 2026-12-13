# GAS and Cloudflare WorkersによるEntity JSON-LD配信の実装事例

## 概要

本リポジトリは、Google Apps Script（GAS）で生成したEntity JSON-LDを、Cloudflare Workers経由で外部に配信する実装事例をまとめたものです。

プログラムを専門としない店舗運営者が、生成AIとの対話を通じて実装した技術的な記録です。

## ファイル構成

- `docs/report.md`：実装の背景、システム構成、動作確認および制約をまとめた技術レポート
- `gas/entity_sample.js`：GASによるJSON-LD生成のサンプルコード
- `cloudflare/worker_sample.js`：Cloudflare Workersによる配信のサンプルコード

## 動作確認

Cloudflare Workersの公開URLにブラウザからアクセスし、JSON形式のデータが表示されることを確認しました。また、同URLを生成AIに直接提示し、公開されたJSONデータの内容に基づく回答が得られることを確認しました。

## 注意事項

掲載しているプログラムは、構成を説明するための匿名化されたサンプルです。実際の運用環境のURLや店舗情報は含んでいません。サンプル内のURLは例示用であり、そのままでは実際のGASには接続できません。

詳細は `docs/report.md` を参照してください。
