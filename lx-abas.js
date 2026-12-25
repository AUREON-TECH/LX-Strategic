/* LX X SIMPLES — abas grandes e claras por cima do LX STRATEGIC.
   Não apaga nada: Board, Mapas e o resto continuam no LX completo (aba Mais).
   Dados: RAIO X dezembro até 24/12/2026 (529 casais · 102 vendas · R$ 8.548.437). */
(function(){
'use strict';
if(window.__lxAbas)return; window.__lxAbas=true;
var css=''
+'#lxa{position:fixed;inset:0;z-index:99990;background:#000;color:#fff;overflow:auto;font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}'
+'#lxa *{box-sizing:border-box}'
+'#lxa .top{position:sticky;top:0;background:#000;border-bottom:2px solid #d4af37;padding:14px 16px 0;z-index:2}'
+'#lxa .brand{font-size:22px;font-weight:900;letter-spacing:1px}#lxa .brand span{color:#d4af37}'
+'#lxa .brand small{display:block;font-size:13px;color:#aaa;font-weight:600;letter-spacing:0;margin-top:2px}'
+'#lxa .tabs{display:flex;gap:8px;overflow-x:auto;padding:12px 0;-webkit-overflow-scrolling:touch;scrollbar-width:none}'
+'#lxa .tabs::-webkit-scrollbar{display:none}'
+'#lxa .tab{flex:0 0 auto;border:1px solid #333;background:#141414;color:#fff;border-radius:999px;padding:12px 20px;font:800 16px system-ui;cursor:pointer;min-height:50px}'
+'#lxa .tab.on{background:linear-gradient(180deg,#e8c85a,#d4af37);color:#000;border-color:#d4af37}'
+'#lxa .wrap{max-width:1100px;margin:0 auto;padding:20px 16px 70px}'
+'#lxa h1{font-size:clamp(28px,6vw,42px);margin:0 0 4px;line-height:1.15}#lxa h1 span{color:#d4af37}'
+'#lxa .sub{color:#bbb;margin:0 0 16px;font-size:16px}'
+'#lxa .kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}'
+'@media(max-width:640px){#lxa .kpis{grid-template-columns:1fr 1fr 1fr;gap:8px}#lxa .kpi b{font-size:19px!important}}'
+'#lxa .kpi{background:#0d0d0d;border:1px solid #2a2a2a;border-top:3px solid #d4af37;border-radius:16px;padding:14px 12px;text-align:center}'
+'#lxa .kpi b{display:block;font-size:26px;line-height:1.15}#lxa .kpi span{color:#aaa;font-size:12px;text-transform:uppercase;letter-spacing:1px}'
+'#lxa .card{background:#0a0a0a;border:1px solid #2a2a2a;border-radius:18px;padding:18px;margin:14px 0}'
+'#lxa .card h2{margin:0 0 8px;font-size:21px}#lxa .card h2 span{color:#d4af37}'
+'#lxa .card p{margin:6px 0;color:#ddd}'
+'#lxa .row{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid #1c1c1c;flex-wrap:wrap}'
+'#lxa .row:last-child{border-bottom:0}#lxa .row>span{flex:1 1 140px}#lxa .row>b{flex:1 1 160px;text-align:right;overflow-wrap:anywhere}#lxa .gold{color:#d4af37;font-weight:800}'
+'#lxa .pos{color:#22c55e;font-weight:800}#lxa .warn{background:#1a1200;border:1px solid #d4af37;border-radius:14px;padding:14px 16px;margin:14px 0}'
+'#lxa .warn b{color:#e8c85a}'
+'#lxa button.big{display:block;width:100%;background:linear-gradient(180deg,#e8c85a,#d4af37);color:#000;border:0;border-radius:14px;padding:16px;font:900 17px system-ui;cursor:pointer;margin:10px 0;min-height:56px}'
+'#lxa button.ghost{display:block;width:100%;background:#161616;color:#fff;border:1px solid #333;border-radius:14px;padding:15px;font:800 16px system-ui;cursor:pointer;margin:10px 0;min-height:54px}'
+'#lxa .medal{font-size:20px}'
+'#lxa-btn{position:fixed;left:16px;bottom:16px;z-index:99991;background:linear-gradient(180deg,#e8c85a,#d4af37);color:#000;border:0;border-radius:999px;padding:14px 20px;font:900 15px system-ui;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.6);display:none}';
var TABS=[['inicio','🏠 Início'],['planejamento','🗓️ Planejamento'],['premiacao','🏆 Premiação'],['meta','🎯 Meta Final'],['lideres','👥 Líderes'],['equipe','⭐ Equipe'],['mais','••• Mais']];
function kpis(a,b,c){return '<div class="kpis"><div class="kpi"><b>'+a[0]+'</b><span>'+a[1]+'</span></div><div class="kpi"><b>'+b[0]+'</b><span>'+b[1]+'</span></div><div class="kpi"><b>'+c[0]+'</b><span>'+c[1]+'</span></div></div>';}
function rows(list){return list.map(function(r){return '<div class="row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';}).join('');}
var PAGES={
inicio:function(){return '<h1>🏠 <span>Início</span></h1><p class="sub">Resumo rápido da operação · dezembro até 24/12</p>'
 +kpis(['529','casais no mês'],['102','vendas / cotas'],['R$ 8,55 mi','VGV do mês'])
 +'<div class="card"><h2>🏆 Recorde do mês</h2><p><b class="gold">EDSON ADRIANO — 18 cotas em 1 dia</b> (24/12, DREAMS HOUSE, R$ 1.296.000).</p></div>'
 +'<div class="card"><h2>📅 Hoje e amanhã</h2>'+rows([['Hoje, 25/12','Todos na DREAMS HOUSE'],['Amanhã, 26/12','Meta: <span class="gold">44 casais</span>'],['Salas no mês','DREAMS 418 · ROMANTIC 96 · CAPITAL 12']])+'</div>'
 +'<button class="big" data-go="planejamento">🗓️ Ver o Planejamento</button>'
 +'<button class="big" data-go="premiacao">🏆 Ver a Premiação</button>'
 +'<button class="ghost" data-go="meta">🎯 Lançar resultado na Meta Final</button>';},
planejamento:function(){return '<h1>🗓️ <span>Planejamento</span></h1><p class="sub">Cronograma de fim de ano · 23 a 31/12</p>'
 +kpis(['44','meta de casais 26/12'],['321','meta 22–31/12'],['3','salas em operação'])
 +'<div class="card"><h2>📅 Cronograma</h2>'+rows([
  ['23/12 · quarta','DREAMS: 20 casais · 8 cotas <span class="pos">✓ feito</span>'],
  ['24/12 · quinta','DREAMS: 12 casais · 18 cotas <span class="pos">✓ recorde</span>'],
  ['<b>25/12 · hoje</b>','<span class="gold">Todos na DREAMS HOUSE</span>'],
  ['26 a 30/12','CAPITAL de manhã · DREAMS o dia todo (com lanche) · ROMANTIC tarde/noite'],
  ['31/12 · quinta','<span class="gold">Todos na DREAMS HOUSE</span>']])+'</div>'
 +'<div class="card"><h2>🏠 As salas</h2>'+rows([
  ['DREAMS HOUSE','418 casais · 93 vendas no mês'],
  ['ROMANTIC','96 casais · 8 vendas no mês'],
  ['SALA CAPITAL','12 casais · 1 venda no mês'],
  ['Horário da sala','Seg–Qui 16:30 · Sex–Dom 15:30 · até 22:00']])+'</div>'
 +'<p class="sub">ROMANTIC e CAPITAL de 23–24/12 ainda não entraram (sem arquivo dessas salas).</p>';},
premiacao:function(){return '<h1>🏆 <span>Premiação</span></h1><p class="sub">Premiação de dezembro · captadores, consultores e closers</p>'
 +kpis(['R$ 18.000','total da premiação'],['R$ 10.800','DREAMS HOUSE'],['R$ 7.200','ROMANTIC'])
 +'<div class="card"><h2>🎁 Como está dividido</h2>'+rows([
  ['DREAMS HOUSE','<span class="gold">R$ 10.800</span>'],
  ['ROMANTIC','<span class="gold">R$ 7.200</span>'],
  ['Quem concorre','Captadores · Consultores · Closers'],
  ['Total de premiações','18']])+'</div>'
 +'<div class="card"><h2>🥇 Quem está na frente hoje</h2><p class="sub" style="margin:0 0 6px">Pelo RAIO X de dezembro até 24/12 (VGV geral):</p>'+rows([
  ['<span class="medal">🥇</span> Adriano','R$ 1.799.000 · 24 cotas'],
  ['<span class="medal">🥈</span> Marlon','R$ 800.700 · 9 vendas'],
  ['<span class="medal">🥉</span> Renan Marques','R$ 771.837 · 52 casais'],
  ['4º Pedro Henrique','R$ 756.000 · 9 vendas'],
  ['5º Ana Caroline','R$ 726.800 · 9 vendas']])+'</div>'
 +'<div class="card"><h2>👥 Casais por sala</h2>'+rows([
  ['DREAMS HOUSE','Renan Marques 52 · Tamara 43 · Vinicius 41'],
  ['ROMANTIC','Renan Marcondes 23 · Sheila 17 · Ricardo 16']])+'</div>'
 +'<div class="warn"><b>⚠️ Ainda falta você fechar:</b> período que vale, critério (casais, vendas ou VGV), se cancelamento tira, regra de empate e dia do pagamento. Enquanto não fechar, quem está na frente é só a foto de hoje — não é resultado final.</div>';},
meta:function(){return '<h1>🎯 <span>Meta Final</span></h1><p class="sub">Reta final de dezembro · 22 a 31/12</p>'
 +kpis(['321','meta de casais'],['80','vendas projetadas'],['R$ 6,8 mi','VGV projetado'])
 +'<div class="card"><h2>📈 Onde estamos</h2>'+rows([
  ['Realizado 22–24/12','57 casais lançados'],
  ['Meta de amanhã, 26/12','<span class="gold">44 casais</span>'],
  ['Projeção','25% de eficiência · ticket R$ 85.000']])+'</div>'
 +'<button class="big" id="lxa-open-meta">🎯 Abrir a Meta Final e lançar hoje</button>'
 +'<p class="sub">Só você altera as metas. O lançamento do dia fica salvo neste aparelho.</p>';},
lideres:function(){return '<h1>👥 <span>Líderes</span></h1><p class="sub">Quem responde por cada sala</p>'
 +kpis(['Felipe','DREAMS HOUSE'],['Paulo','ROMANTIC'],['3','salas'])
 +'<div class="card"><h2>👤 Líderes das salas</h2>'+rows([
  ['Felipe Ribeiro','DREAMS HOUSE · meta 20 + Felipe'],
  ['Paulo Victor','ROMANTIC · meta 8 + Paulo'],
  ['Josyene','Liderança · CAPTA EVOLVE']])+'</div>'
 +'<div class="card"><h2>📝 Acompanhamento</h2><p>Tudo que você dita sobre os líderes fica registrado na tela <b>Acompanhamento de líderes</b> do LX completo.</p>'
 +'<button class="ghost" data-close="1">Abrir o LX completo</button></div>';},
equipe:function(){return '<h1>⭐ <span>Equipe</span></h1><p class="sub">Ranking de casais · dezembro até 24/12 · 23 profissionais</p>'
 +kpis(['52','Renan Marques'],['47','Vinicius'],['45','Tamara'])
 +'<div class="card"><h2>🏆 Top 5 do mês</h2>'+rows([
  ['🥇 Renan Marques','52 casais · 9 vendas'],
  ['🥈 Vinicius','47 casais · 8 vendas'],
  ['🥉 Tamara','45 casais · 6 vendas'],
  ['4º Sheila','41 casais'],
  ['4º Renan Marcondes','41 casais']])+'</div>'
 +'<a href="https://aureon-tech.github.io/RAIO-X/" style="text-decoration:none"><button class="big">📊 Ver ranking completo no RAIO X</button></a>';},
mais:function(){return '<h1>••• <span>Mais</span></h1><p class="sub">O resto do LX continua aqui, sem apagar nada</p>'
 +'<div class="card"><h2>🗂️ No LX completo</h2>'+rows([
  ['Board operacional','Equipes por sala'],
  ['Mapas inteligentes','Mapas da operação'],
  ['Meu caderno','Suas anotações'],
  ['Salas & operação','Detalhe das salas'],
  ['Profissionais','Cadastro da equipe'],
  ['Planos & metas','Planos antigos'],
  ['Acompanhamento de líderes','Registros dos líderes'],
  ['Agenda executiva','Compromissos'],
  ['Novas contratações','Vagas e seletiva'],
  ['Reuniões','Registros de reunião']])+'</div>'
 +'<button class="big" data-close="1">Abrir o LX completo</button>'
 +'<p class="sub">Pra voltar pras abas simples, toca no botão dourado “☰ LX simples” no canto da tela.</p>';}
};
var root=document.createElement('div');root.id='lxa';
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
var btn=document.createElement('button');btn.id='lxa-btn';btn.textContent='☰ LX simples';
function render(tab){
 root.innerHTML='<div class="top"><div class="brand">LX <span>X</span><small>Planejamento, premiação e meta — simples, em abas</small></div>'
  +'<div class="tabs">'+TABS.map(function(t){return '<button class="tab'+(t[0]===tab?' on':'')+'" data-tab="'+t[0]+'">'+t[1]+'</button>';}).join('')+'</div></div>'
  +'<div class="wrap">'+PAGES[tab]()+'</div>';
 root.scrollTop=0;
 var on=root.querySelector('.tab.on');if(on&&on.scrollIntoView)on.scrollIntoView({inline:'center',block:'nearest'});
 root.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){render(b.getAttribute('data-tab'));};});
 root.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){render(b.getAttribute('data-go'));};});
 root.querySelectorAll('[data-close]').forEach(function(b){b.onclick=close;});
 var m=root.querySelector('#lxa-open-meta');
 if(m)m.onclick=function(){var mf=document.getElementById('mf-btn');if(mf)mf.click();};
}
function open(){root.style.display='block';btn.style.display='none';render('inicio');}
function close(){root.style.display='none';btn.style.display='block';}
btn.onclick=open;
function mount(){document.body.appendChild(root);document.body.appendChild(btn);open();}
if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
