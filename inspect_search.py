# 📘 使用設計: /Users/kent/Adry_Project/adry-company-site/public_information_usage_design.md
"""Search Console URL Inspection APIを最大7 URLだけ読み取る。登録要求・設定更新なし。"""
import argparse
import json
import os
import sys
import urllib.request
import urllib.error
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--site-url', default='sc-domain:adry.jp')
    parser.add_argument('--deployed-at', help='公開完了日時 ISO8601（タイムゾーン必須）')
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    profile = json.loads((ROOT / 'product-profile.json').read_text())
    urls = [profile['organization']['url']] + [v['url'] for v in profile['locales'].values()] + [v['url'] for v in profile['exif']['locales'].values()]
    deployed = datetime.fromisoformat(args.deployed_at.replace('Z', '+00:00')) if args.deployed_at else None
    if deployed and deployed.tzinfo is None:
        parser.error('--deployed-atはタイムゾーン必須')
    if args.dry_run:
        print(json.dumps({'siteUrl': args.site_url, 'urls': urls, 'requests': len(urls), 'writes': 0}, ensure_ascii=False))
        return 0
    token = os.environ.get('SEARCH_CONSOLE_ACCESS_TOKEN')
    if not token:
        parser.error('SEARCH_CONSOLE_ACCESS_TOKEN が必要（webmasters.readonly権限）。値は出力しません')
    results = []
    for url in urls:
        request = urllib.request.Request(
            'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
            data=json.dumps({'inspectionUrl': url, 'siteUrl': args.site_url, 'languageCode': 'ja-JP'}).encode(),
            headers={'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(request, timeout=20) as response:
                data = json.load(response)['inspectionResult']['indexStatusResult']
        except urllib.error.HTTPError as error:
            print(f'❌ Search Console HTTP {error.code}。権限・プロパティ・トークンを確認してください', file=sys.stderr)
            return 2
        except (urllib.error.URLError, TimeoutError):
            print('❌ Search Console 接続失敗。後で再実行してください', file=sys.stderr)
            return 2
        crawl = data.get('lastCrawlTime')
        fresh = datetime.fromisoformat(crawl.replace('Z', '+00:00')) >= deployed if crawl and deployed else None
        results.append({'url': url, **{k: data.get(k) for k in ['verdict', 'coverageState', 'indexingState', 'robotsTxtState', 'pageFetchState', 'googleCanonical', 'userCanonical', 'lastCrawlTime']}, 'crawledAfterDeployment': fresh})
    print(json.dumps({'checkedAt': datetime.now(timezone.utc).isoformat(), 'results': results,
                     'manualChecks': ['生成AI検索への掲載設定', 'スニペット許可', '公開URLテストのレンダリングHTML', 'インデックス登録リクエスト']}, ensure_ascii=False, indent=2))
    return 0 if all(r['verdict'] == 'PASS' and r['googleCanonical'] == r['url'] and (not deployed or r['crawledAfterDeployment']) for r in results) else 1


if __name__ == '__main__':
    raise SystemExit(main())
