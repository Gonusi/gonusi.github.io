import { readFileSync } from 'node:fs';

// The async renderer preserves binary PNG output in Eleventy 3.
// All files live under this guide. Keep the blog and its global build unchanged.
const path = '/apps/face-confetti/how_to_create_stickers/';
const artifacts = ['index.html', 'ja/index.html', 'agents.md', 'ja/agents.md', 'Face-Confetti-5x2.png', 'Friends.png'];

export default class Guides {
  data() {
    return {
      artifacts,
      pagination: { data: 'artifacts', size: 1, alias: 'item' },
      permalink: ({ item }) => path + item,
      eleventyExcludeFromCollections: true,
    };
  }
  async render({ item }) {
    const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
    if (item.endsWith('.png')) return readFileSync(new URL(item, import.meta.url));
    if (item.endsWith('.md')) return read(item.replace('agents.md', 'agents.txt'));
    const ja = item.startsWith('ja/');
    const copy = ja ? {
      LANG: 'ja', LOCALE: '<a href="../" lang="en">English</a>', ROOT: '../',
      TITLE: 'スタンプの作り方', LEAD: '10個の顔を1枚の透過PNGに。テンプレートを使って、自分だけのスタンプセットを作りましょう。',
      AGENTLINK: 'AIエージェント向けの作成手順', DOWNLOAD: 'テンプレートをダウンロード',
      FRIENDS: '柴犬、魚、恐竜など10個のスタンプの完成例', SAMPLE: '完成例を保存',
    } : {
      LANG: 'en', LOCALE: '<a href="ja/" lang="ja">日本語</a>', ROOT: '',
      TITLE: 'Make your own sticker pack', LEAD: 'Draw ten faces on a single transparent PNG. Try the sample on your next group photo or start with the template.',
      AGENTLINK: 'AI agent? Get the instructions', DOWNLOAD: 'Download template',
      FRIENDS: 'Ten finished stickers including a dog, a pink fish and a dinosaur', SAMPLE: 'Download sample',
    };
    copy.GUIDE = read(ja ? 'ja/page.txt' : 'page.txt');
    return read('layout.txt').replace(/LANG|LOCALE|ROOT|TITLE|LEAD|AGENTLINK|DOWNLOAD|FRIENDS|SAMPLE|GUIDE/g, key => copy[key]);
  }
}
