/* Build a self-contained preview. This is a preview builder, not the full Harness. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const json = p => JSON.parse(read(p));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const core = json('themes/core.json');
const defaultTheme = json('themes/default.json').defaultTheme;
const themes = ['dark','light','trend'].map(id => {
  const source = json(`themes/${id}.json`);
  const tokens = source.kind === 'classic' ? {...core.foundations[source.mode],...source.tokens,...core.status[source.mode]} : {...source.tokens,...core.status[source.mode]};
  return {id, label:source.label, edition:source.edition, mode:source.mode, tokens};
});
const selected = themes.find(t => t.id === defaultTheme);
if (!selected) throw Error('Invalid default theme');
const old = json('archives/2026-11.json').trend;
const oldTheme = {id:'previous',label:old.label,edition:old.edition,tokens:{...old.tokens,...core.status[old.mode]}};
const pairs = ['text','textMuted','success','warning','danger'].flatMap(fg => ['background','surface','surfaceMuted'].map(bg => [fg,bg])).concat([['onAccent','accent'],['text','accentSoft']]);
function luminance(hex) {
  const c = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255).map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4);
  return c[0]*.2126+c[1]*.7152+c[2]*.0722;
}
function audit(theme) {
  return pairs.map(([foreground,background]) => {
    const a=luminance(theme.tokens[foreground]),b=luminance(theme.tokens[background]);
    const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    return {foreground,background,foregroundHex:theme.tokens[foreground],backgroundHex:theme.tokens[background],ratio,threshold:4.5,pass:ratio>=4.5};
  });
}
for (const theme of [...themes,oldTheme]) theme.checks=audit(theme);
const passCount = theme => theme.checks.filter(c=>c.pass).length;
const reports = [themes[0],themes[1],oldTheme,themes[2]];
const data = {scope:'Pure-color text contrast only; not full Harness, browser accessibility certification, or release approval.', source:'Active theme JSON, configured default, and archived November Trend.', defaultTheme, themes:reports};
const state = theme => theme.id==='light'?'Core 升级待修复':theme.id==='previous'?'旧主题 · 不通过':'文字对比度通过';
const table = theme => `<div class="table-scroll" role="region" aria-label="${esc(theme.label)} 对比度明细" tabindex="0"><table class="check-table"><caption class="sr-only">${esc(theme.label)} 的 17 组文字对比度，门槛 4.5:1</caption><thead><tr><th scope="col">前景 / 背景</th><th scope="col">比值</th><th scope="col">结果</th></tr></thead><tbody>${theme.checks.map(c=>`<tr class="${c.pass?'':'failed'}"><th scope="row"><code>${c.foreground}<br><span>/ ${c.background}</span></code></th><td>${c.ratio.toFixed(3)}:1</td><td>${c.pass?'✓ PASS':'! FAIL'}</td></tr>`).join('')}</tbody></table></div>`;
const statuses = theme => ['background','surface','surfaceMuted'].map(bg=>`<div class="status-sample" style="background:var(--${bg})"><span class="sample-caption">${bg}</span><div class="status-items">${[['success','✓','成功'],['warning','!','警告'],['danger','×','危险']].map(([fg,icon,label])=>{const c=theme.checks.find(c=>c.foreground===fg&&c.background===bg);return `<span style="color:var(--${fg})">${icon} ${label}${!c.pass?'<sup title="该组合未达到 4.5:1">未通过</sup>':''}</span>`}).join('')}</div></div>`).join('');
const cards=themes.map((theme,i)=>`<article class="theme-panel" id="theme-${theme.id}" aria-labelledby="title-${theme.id}" style="${Object.entries(theme.tokens).map(([k,v])=>`--${k}:${v}`).join(';')};color-scheme:${theme.mode}">
  <header class="theme-head"><div><span class="eyebrow">${['01 / CLASSIC DARK','02 / CLASSIC LIGHT','03 / MONTHLY TREND'][i]}</span><h3 id="title-${theme.id}">${theme.label}</h3><span class="edition">${theme.edition}${theme.id===defaultTheme?' · 默认主题':''}</span></div><span class="score ${passCount(theme)<17?'score-warning':''}" aria-label="${passCount(theme)} 组通过，共 17 组">${passCount(theme)}<small>/17</small></span></header>
  <div class="sample-app"><div class="app-top"><span class="app-mark" aria-hidden="true">◈</span><span>每日空间</span><span class="app-demo">交互样例</span></div><div class="sample-body"><div class="demo-heading"><div><span class="sample-caption">MONDAY / 09:41</span><h4>专注今日。</h4></div><span class="avatar" aria-hidden="true">H</span></div><p class="demo-muted">留一点空间，给重要的事。</p><div class="metric"><span>已完成任务</span><strong>24 <small>/ 32</small></strong><div class="progress" aria-hidden="true"><span></span></div><span class="metric-note">今日进度 75%</span></div><label class="input-label" for="note-${theme.id}">今日的一件小事</label><input id="note-${theme.id}" placeholder="写下你的专注目标" maxlength="60"><div class="demo-actions"><button class="primary demo-save" type="button" data-theme="${theme.id}">保存目标 <span aria-hidden="true">↗</span></button><button class="secondary-button" type="button" disabled>稍后同步</button></div><p class="demo-message" id="message-${theme.id}" role="status">仅在此页演示，不会上传。</p><div class="selected-item"><span aria-hidden="true">✓</span><span>为下一段灵感留白</span><span class="selected-label">已选择</span></div></div></div>
  <details class="theme-details"><summary>状态色与 17 项检查 <span aria-hidden="true">＋</span></summary><div class="status-samples">${statuses(theme)}</div>${table(theme)}</details>
</article>`).join('');
const overview=reports.map(theme=>`<tr><th scope="row"><span>${theme.label}</span><small>${theme.id==='previous'?'旧潮流主题 · 历史参照':theme.id==='trend'?'月度潮流 · '+theme.edition:theme.id==='dark'?'经典深色 · '+theme.edition:'经典浅色 · '+theme.edition}</small></th><td><strong>${passCount(theme)}</strong><span class="muted"> / 17</span></td><td><span class="result-pill ${passCount(theme)<17?'needs-work':''}">${passCount(theme)===17?'✓':'!'} ${state(theme)}</span></td></tr>`).join('');
const palette=[['background','Glacial mist','冰川雾'],['decorative','Sea glass','海玻璃'],['accent','Deep tide','深潮'],['accentSoft','Soft current','浅流'],['secondary','Blue hour','蓝调时刻'],['text','Dark fjord','深峡湾']].map(([token,name,zh])=>`<div class="swatch"><div class="swatch-color" style="background:${themes[2].tokens[token]}" aria-hidden="true"></div><div class="swatch-copy"><span>${zh}</span><small>${name}</small><code>${themes[2].tokens[token]}</code></div></div>`).join('');
const template=read('previews/candidate-preview.template.html');
const passed=themes.reduce((sum,theme)=>sum+passCount(theme),0);
const metrics=[['主题轨道','3','经典深色 / 浅色 / 月度潮流'],['本次文字检查',`${passed} / 51`,'当前三轨的纯色文字组合'],['经典待修复',`${17-passCount(themes[1])} 项`,'纳入下一次 Core 版本升级'],['设计系统','v1.1.0','应用壳独立于月度配色']].map(([label,value,note])=>`<article class="stat-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join('');
const mapping={ink:'text',muted:'textMuted',paper:'background',surface:'surface',teal:'accent','on-accent':'onAccent',line:'border',soft:'accentSoft'};
const defaultCss=Object.entries(mapping).map(([css,token])=>`--${css}:${selected.tokens[token]}`).join(';');
const options=themes.map(t=>`<option value="${t.id}"${t.id===defaultTheme?' selected':''}>${esc(t.label)}${t.id===defaultTheme?' · 默认':''}</option>`).join('');
const html=template.replace('<!-- THEME_OPTIONS -->',options).replace('/* WORKSPACE_CSS */',read('previews/workspace.css')+`
:root{${defaultCss};color-scheme:${selected.mode}}
`).replace('/* WORKSPACE_SCRIPT */',read('previews/workspace.js')).replace('<!-- SUMMARY_METRICS -->',metrics).replace('<!-- PALETTE -->',palette).replace('<!-- THEME_CARDS -->',cards).replace('<!-- OVERVIEW -->',overview).replace('<!-- LEGACY_CHECKS -->',table(oldTheme)).replace('/* EMBEDDED_REPORT */',JSON.stringify(data).replace(/</g,'\\u003c'));
fs.writeFileSync(path.join(root,'previews/candidate-preview.html'),html);
fs.writeFileSync(path.join(root,'reports/candidate-preview-contrast.json'),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({output:'previews/candidate-preview.html',results:reports.map(t=>({theme:t.label,passed:passCount(t),total:17}))},null,2));
