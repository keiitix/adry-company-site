# 公開情報CIの使用設計

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: public-information.yml / 変更理由: 公開原稿の不一致をpush/PR時に検出 / 変更内容: 既存コードを読み取り検査し不一致時に失敗。公開やデータ操作なし、contents:readだけ / 補足: 正本は /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md。Web単独CIは別repoの未公開差分まで比較できない。会社側は生成物/原稿/メタデータの破損と計測の限定テストも実行。

実装担当AI: Codex / 日付時間: 2026-12-09 JST / 変更箇所: public-information.yml / 変更理由: 今回追加したworkflowの可変タグ2箇所にSemgrep指摘 / 変更内容: 公式actionsリポジトリのv4参照をgit ls-remoteで確認し、checkout/setup-nodeを完全40桁commit SHAへ固定 / 補足: 公開アプリ実装・権限・実行内容は変更なし。既存の別workflowの指摘は今回の対象外。WebはCI/記録だけの追記コミット末尾へ[skip-cd]を付け、Amplify Hostingの同じアプリを再ビルドしない。https://docs.aws.amazon.com/amplify/hosting/userguide/edit-build-settings.html を確認済み。
