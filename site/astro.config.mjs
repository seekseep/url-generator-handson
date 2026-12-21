import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/url-generator-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/url-generator-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          zipRoot: 'url-generator',
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'URL生成ページを作るハンズオン',
      description: 'HTML と JavaScript だけで、入力欄から検索URLを組み立てるページを作る',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: 'このハンズオンについて', link: '/' },
        { label: '進め方', link: '/getting-started/' },
        {
          // セットアップ用ページ（sections/*.md）。
          label: 'セットアップ',
          items: [
            { label: '開発ツール', link: '/tools/' },
          ],
        },
        // 章を追加したらここに足す。
        // Starlight v0.39+ では autogenerate を items 配列に入れる（label と autogenerate を同階層に書けない）。
        { label: '第1章 IDを使った入力と出力', items: [{ autogenerate: { directory: '01-input-output' } }] },
        { label: '第2章 文字列結合でURLを作る', items: [{ autogenerate: { directory: '02-build-url' } }] },
        { label: '第3章 よりよく書く', items: [{ autogenerate: { directory: '03-better' } }] },
        { label: '第4章 複数のフォームを並べる', items: [{ autogenerate: { directory: '04-multiple-forms' } }] },
      ],
    }),
  ],
});
