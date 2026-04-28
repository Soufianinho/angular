
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/angular"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 4383, hash: 'c342e147c692c6abe8be23ecf80af9f9aebc927e10338984b12306201f568986', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1524, hash: 'ba7b2ef69341d02a423d174ec64a9dedc8b13397b8ccfa2289c259aa064dc373', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 35874, hash: 'f4ef9a6b9cec093b38740c86010704d095144b1e182a14879378103057ea69b9', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-SPBO2ZDT.css': {size: 13546, hash: 'WIvAp3T8M4U', text: () => import('./assets-chunks/styles-SPBO2ZDT_css.mjs').then(m => m.default)}
  },
};
