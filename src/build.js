const fs = require('fs');
let html = fs.readFileSync(__dirname + '/laotoule-template.html', 'utf8');
html = html.replace('%%PLEX600%%', fs.readFileSync(__dirname + '/plex600.b64', 'utf8'));
const OG = '<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect x=%2226%22 y=%2216%22 width=%2248%22 height=%2268%22 rx=%2212%22 fill=%22%23e05a52%22/><rect x=%2234%22 y=%2226%22 width=%2232%22 height=%2218%22 rx=%226%22 fill=%22%23bfe3ee%22/><rect x=%2230%22 y=%2250%22 width=%2240%22 height=%2226%22 rx=%226%22 fill=%22%23f0b13c%22/></svg>">' +
  '<meta name="description" content="老头乐方程式:大厂都没去参赛,老头乐代表出战。对手全是PPT车,撞碎+1。反正冠军是你的——全场只有你一辆真车。">' +
  '<meta property="og:title" content="老头乐方程式 · 一个人的上海大奖赛">' +
  '<meta property="og:description" content="他们不来,我们来。3圈冲线,冠军保底。">' +
  '<meta property="og:image" content="https://narra-data.github.io/laotoule-gp/share-thumb.png">' +
  '<meta property="og:url" content="https://narra-data.github.io/laotoule-gp/">' +
  '<meta property="og:type" content="website">';
const WXIMG = '<img class="wx-thumb" src="https://narra-data.github.io/laotoule-gp/share-thumb.png" alt="" width="300" height="300" style="position:absolute;left:-9999px;top:0">';
fs.writeFileSync(__dirname + '/../app.html', html);
const standalone = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">' + OG + html.replace(/^(<title>.*<\/title>)/, '$1</head><body>' + WXIMG) + '</body></html>';
fs.writeFileSync(__dirname + '/../index.html', standalone);
console.log('built');
