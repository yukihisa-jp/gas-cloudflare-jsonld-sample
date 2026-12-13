# Google Apps Scriptで生成したEntity JSON-LDをCloudflare Workers経由で配信する実装事例

## 1. 開発の背景

本取り組みは、小規模な実店舗における情報発信のあり方を模索するなかで始まった。

生成AIの普及により、利用者が情報を取得する方法にも変化が生じると考え、店舗自身が保有する情報を、AIなどの外部システムが取得しやすい形式で提供することに関心を持った。

そこで、ウェブサイト上の情報を構造化データとして整理し、機械可読な形式で公開する仕組みの構築を試みた。

本取り組みは、プログラミングを専門としない店舗運営者が、生成AIとの対話を通じて技術を学びながら実装したものである。

## 2. システム構成

本システムは、Google Apps Script（GAS）とCloudflare Workersを組み合わせて構成した。

GASでは、JavaScriptオブジェクトとして定義した店舗情報をJSON-LD形式で生成し、HTTPレスポンスとして返す。

Cloudflare Workersは、外部からのリクエストを受け付け、アクセスされたパスに応じて接続先のGASを振り分ける。GASから取得したデータは、Workersを経由してJSON形式で外部に返却される。

この構成により、外部のアクセス元にはCloudflare Workersの公開URLを提供し、Workersを入口としてデータを取得できる仕組みとした。

## 3. Google Apps ScriptによるJSON-LD生成

JSON-LDの生成には、Google Apps Script（GAS）を使用した。

店舗に関する情報は、JavaScriptオブジェクトとしてGASのスクリプト内に定義した。このオブジェクトには、店舗名、所在地、連絡先、事業内容、提供サービスなどの情報を記述している。

GASの`doGet(e)`関数を利用し、外部からのアクセスを受けると、定義したオブジェクトを`JSON.stringify()`によってJSON形式の文字列に変換する。

さらに、`ContentService.createTextOutput()`と`setMimeType(ContentService.MimeType.JSON)`を使用し、JSON形式のデータとして返す仕組みとした。

## 4. Cloudflare Workersによる配信

Cloudflare Workersを、GASと外部のアクセス元をつなぐ中継処理として使用した。

Workersでは、リクエストされたURLのパスを取得し、`/entity.json`、`/sitemap.json`、`/reserve.json`の3つのパスに応じて、接続先となるGASのURLを振り分ける。

接続先のGASに対して`fetch()`を実行し、`redirect: "follow"`を指定することで、GAS側のリダイレクトに追従してデータを取得する。

取得したデータは、Workersで新たなHTTPレスポンスとして返す。その際、レスポンスヘッダーにJSON形式を示す`Content-Type`、クロスオリジンアクセスを許可する`Access-Control-Allow-Origin`、キャッシュを保存しないことを示す`Cache-Control: no-store`を設定した。

また、定義されていないパスへのアクセスには、HTTPステータスコード404を返す処理を設けた。

## 5. 動作確認と結果

実装したCloudflare Workersの公開URLにブラウザからアクセスし、JSON形式のデータが正常に表示されることを確認した。

また、同URLを生成AIに直接提示し、公開されたJSONデータの内容に基づく回答が得られることを確認した。

以上から、GASで生成したJSON-LDをCloudflare Workers経由で外部に配信できることを確認した。

## 6. 制約と今後の課題

本システムでは、JSON-LDのデータをGASのスクリプト内にJavaScriptオブジェクトとして直接記述している。Googleスプレッドシートや外部データベースなどは使用していない。そのため、掲載情報を変更する場合は、GASのスクリプトを修正する必要がある。

また、Cloudflare WorkersはGASからデータを取得して中継する構成であるため、データの配信はGAS側の応答に依存する。

なお、Workers側ではGASからの応答内容を取得して返却しているが、GAS側のHTTPステータスコードを判定する処理や、取得したデータが正しいJSON形式であることを検証する処理は実装していない。

今後は、運用を継続するなかで、情報の更新方法や配信の安定性について検討する余地がある。
