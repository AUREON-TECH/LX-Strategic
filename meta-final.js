/* META FINAL — DEZEMBRO 2026 · módulo dentro do LX STRATEGIC
   OPERAÇÃO RETA FINAL 2026 — 10 dias. 3 salas. 1 objetivo.
   Editável pelo Gerente Geral (o LX já é exclusivo da conta do proprietário). */
(function(){
'use strict';
if(window.__metaFinalLX)return; window.__metaFinalLX=true;
var KEY='lx-meta-final-dez2026-v1';
var DAYS=['2026-12-22','2026-12-23','2026-12-24','2026-12-25','2026-12-26','2026-12-27','2026-12-28','2026-12-29','2026-12-30','2026-12-31'];
var ROOMS=[
 {id:'dreams',name:'DREAMS HOUSE',color:'#d4af37'},
 {id:'romantic',name:'ROMANTIC',color:'#e8c85a'},
 {id:'capital',name:'CAPITAL',color:'#f5e6b8'}
];
function defaults(){return{
 metas:{dreams:[15,15,20,22,25,20,18,20,20,25],romantic:[8,8,10,12,15,12,10,8,8,10],capital:[0,0,4,4,4,4,0,0,0,4]},
 eficiencia:25,ticket:85000,
 realizado:{dreams:DAYS.map(function(){return{casais:'',vendas:'',vgv:''}}),
            romantic:DAYS.map(function(){return{casais:'',vendas:'',vgv:''}}),
            capital:DAYS.map(function(){return{casais:'',vendas:'',vgv:''}})}
};}
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.metas&&v.realizado)return v;}catch(e){}return defaults();}
var S=load();
 /* Realizado 22-24/12 das planilhas emitidas em 25/12/2026: preenche so o que
    estiver vazio, nunca apaga lancamento do Raphael. DREAMS 22:13/2, 23:20/8,
    24:12/18 (recorde EDSON ADRIANO, 18 cotas em 1 dia); ROMANTIC 22:9/0.
    ROMANTIC/CAPITAL 23-24/12 sem arquivo: ficam pra lancar. */
 (function(){var seed={dreams:[{casais:'13',vendas:'2',vgv:'170000'},{casais:'20',vendas:'8',vgv:'689600'},{casais:'12',vendas:'18',vgv:'1296000'}],
  romantic:[{casais:'9',vendas:'0',vgv:'0'}]};
  Object.keys(seed).forEach(function(id){seed[id].forEach(function(v,i){
   if(S.realizado[id][i].casais===''){S.realizado[id][i]=v;}});});save();})();

function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function n(v){var x=parseFloat(String(v).replace(/\./g,'').replace(',','.'));return isNaN(x)?0:x;}
function fmt(v){return Math.round(v).toLocaleString('pt-BR');}
function money(v){return 'R$ '+fmt(v);}
function pct(v){return (Math.round(v*10)/10).toLocaleString('pt-BR')+'%';}
function dayLabel(d){return d.slice(8,10)+'/'+d.slice(5,7);}
function todayIdx(){var t=new Date();var iso=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
 for(var i=0;i<DAYS.length;i++)if(iso<=DAYS[i])return i;return DAYS.length;}
function roomCalc(id){
 var metas=S.metas[id],real=S.realizado[id],ti=todayIdx();
 var metaTotal=metas.reduce(function(a,b){return a+n(b)},0);
 var casais=0,vendas=0,vgv=0,metaAteHoje=0,restantesDias=0,metaRestanteDias=0;
 real.forEach(function(r,i){casais+=n(r.casais);vendas+=n(r.vendas);vgv+=n(r.vgv);});
 metas.forEach(function(m,i){if(i<ti||(i===ti&&real[i].casais!==''))metaAteHoje+=n(m);if(i>=ti&&n(m)>0){restantesDias++;metaRestanteDias+=n(m);}});
 var faltam=Math.max(0,metaTotal-casais);
 var saldo=casais-metaAteHoje;
 var eff=casais?vendas/casais*100:0;
 var ticketReal=vendas?vgv/vendas:0;
 var vendasProj=Math.round(metaTotal*n(S.eficiencia)/100);
 var vgvProj=vendasProj*n(S.ticket);
 var mediaNec=restantesDias?faltam/restantesDias:0;
 return{metaTotal:metaTotal,casais:casais,vendas:vendas,vgv:vgv,faltam:faltam,
  ating:metaTotal?casais/metaTotal*100:0,saldo:saldo,eff:eff,ticketReal:ticketReal,
  vendasProj:vendasProj,vgvProj:vgvProj,diasRestantes:restantesDias,mediaNec:mediaNec,metaAteHoje:metaAteHoje};
}
function statusColor(ating,fechada){if(fechada)return'#666';if(ating>=100)return'#22c55e';if(ating>=80)return'#eab308';return'#ef4444';}
var css=''
+'#mf-btn{position:fixed;right:16px;bottom:16px;z-index:99998;background:linear-gradient(180deg,#e8c85a,#d4af37);color:#000;border:0;border-radius:999px;padding:14px 20px;font:800 15px system-ui;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.6)}'
+'#mf{position:fixed;inset:0;z-index:99999;background:#000;color:#fff;overflow:auto;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}'
+'#mf *{box-sizing:border-box}#mf .wrap{max-width:1280px;margin:0 auto;padding:20px 16px 60px}'
+'#mf h1{font-size:clamp(24px,4vw,40px);margin:0;letter-spacing:1px}#mf h1 span{color:#d4af37}'
+'#mf .sub{color:#d4af37;font-weight:700;letter-spacing:2px;text-transform:uppercase;font-size:13px;margin:6px 0}'
+'#mf .hero{border:1px solid #2a2a2a;border-top:3px solid #d4af37;border-radius:20px;padding:22px;background:#0a0a0a;margin:14px 0}'
+'#mf .big{font-size:clamp(20px,3.4vw,34px);font-weight:900}#mf .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}'
+'@media(max-width:900px){#mf .grid{grid-template-columns:1fr}}'
+'#mf .card{border:1px solid #2a2a2a;border-radius:18px;padding:18px;background:#0a0a0a}'
+'#mf .card h2{margin:0 0 4px;font-size:20px;letter-spacing:1px}'
+'#mf .bar{height:14px;background:#222;border-radius:999px;overflow:hidden;margin:10px 0}'
+'#mf .bar i{display:block;height:100%;border-radius:999px}'
+'#mf table{width:100%;border-collapse:collapse;font-size:14px}#mf td,#mf th{padding:7px 6px;border-bottom:1px solid #1c1c1c;text-align:right;white-space:nowrap}'
+'#mf td:first-child,#mf th:first-child{text-align:left}'
+'#mf .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}'
+'#mf .kpi{background:#111;border:1px solid #222;border-radius:14px;padding:12px}#mf .kpi b{display:block;font-size:21px}#mf .kpi span{color:#aaa;font-size:12px;text-transform:uppercase;letter-spacing:1px}'
+'#mf button.act{background:#d4af37;color:#000;border:0;border-radius:12px;padding:12px 18px;font-weight:800;cursor:pointer;margin:4px 6px 4px 0}'
+'#mf button.ghost{background:#161616;color:#fff;border:1px solid #333;border-radius:12px;padding:12px 18px;font-weight:700;cursor:pointer;margin:4px 6px 4px 0}'
+'#mf input{background:#111;color:#fff;border:1px solid #333;border-radius:10px;padding:9px;width:86px;font-size:15px;text-align:right}'
+'#mf .scroll{overflow-x:auto}#mf .muted{color:#aaa}#mf .pos{color:#22c55e;font-weight:800}#mf .neg{color:#ef4444;font-weight:800}'
+'#mf .quick{border:1px solid #d4af37;border-radius:16px;padding:16px;margin:14px 0 4px;background:#141003}'
+'#mf .quick h2{margin:0 0 2px;font-size:19px}#mf .qrow{display:grid;grid-template-columns:170px 1fr 1fr 1.4fr;gap:10px;align-items:end;margin-top:12px}'
+'#mf .qrow .qname{font-weight:800;padding-bottom:12px}#mf .qrow label{display:block;color:#aaa;font-size:11px;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}'
+'#mf .qrow input{width:100%;min-height:50px;font-size:18px;font-weight:700;padding:10px}'
+'#mf .qsave{width:100%;min-height:54px;font-size:17px;margin-top:14px}'
+'#mf .ritmo{border:1px solid #333;border-radius:12px;padding:12px 14px;margin:10px 0 0;background:#111;font-weight:700}'
+'#mf .qbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}'
+'#mf .qbtns button,#mf .qbtns a{min-height:52px;display:flex;align-items:center;justify-content:center;text-align:center;text-decoration:none;border-radius:12px;font-weight:800;font-size:15px;padding:10px}'
+'#mf .qbtns button{background:#161616;color:#fff;border:1px solid #d4af37;cursor:pointer}'
+'#mf .qbtns a{background:#052e16;color:#bbf7d0;border:1px solid #22c55e}'
+'#mf .qbtns button:disabled{opacity:.45;cursor:not-allowed}'
+'@media(max-width:640px){#mf .qbtns{grid-template-columns:1fr}}'
+'#mf .warn{background:#2a1d00;border:1px solid #eab308;color:#fde68a;border-radius:12px;padding:12px 14px;font-weight:700;margin:12px 0 0}'
+'#mf .qdays{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}#mf .qdays button{min-height:44px;border-radius:999px;padding:8px 14px;font-weight:800;cursor:pointer;background:#161616;color:#fff;border:1px solid #444}'
+'#mf .qdays button.on{background:#d4af37;color:#000;border-color:#d4af37}'
+'#mf .saved{background:#052e16;border:1px solid #22c55e;color:#bbf7d0;border-radius:12px;padding:12px 14px;font-weight:700;margin:12px 0 0}'
+'@media(max-width:640px){#mf .qrow{grid-template-columns:1fr 1fr 1.3fr}#mf .qrow .qname{grid-column:1/-1;padding-bottom:0}#mf .qrow .qnote{grid-column:1/-1!important;padding-bottom:0!important}}';
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
var btn=document.createElement('button');btn.id='mf-btn';btn.textContent='🎯 META FINAL';
btn.title='META FINAL — DEZEMBRO 2026';document.body.appendChild(btn);
var editing=false;
function countdown(){var end=new Date('2026-12-31T22:00:00-03:00');var ms=end-Date.now();
 if(ms<=0)return'Operação encerrada';
 var d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000);
 return d+'d '+h+'h '+m+'min para o fechamento (31/12)';}
function chart(){
 var ti=todayIdx(),w=720,h=220,max=1;
 DAYS.forEach(function(_,i){ROOMS.forEach(function(r){max=Math.max(max,n(S.metas[r.id][i]),n(S.realizado[r.id][i].casais));});});
 var bw=w/DAYS.length/4,svg='<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;height:auto" role="img" aria-label="Evolução diária">';
 DAYS.forEach(function(d,i){ROOMS.forEach(function(r,j){
  var meta=n(S.metas[r.id][i]),real=n(S.realizado[r.id][i].casais);
  var x=i*(w/DAYS.length)+j*bw+4,mh=meta/max*(h-40),rh=real/max*(h-40);
  var col=i>=ti&&real===0?'#444':statusColor(meta?real/meta*100:100,meta===0);
  svg+='<rect x="'+x+'" y="'+(h-24-mh)+'" width="'+(bw-3)+'" height="'+mh+'" fill="none" stroke="#555" stroke-dasharray="3 3"/>';
  svg+='<rect x="'+x+'" y="'+(h-24-rh)+'" width="'+(bw-3)+'" height="'+rh+'" fill="'+col+'"/>';
 });
 svg+='<text x="'+(i*(w/DAYS.length)+8)+'" y="'+(h-6)+'" fill="#aaa" font-size="12">'+dayLabel(d)+'</text>';});
 return svg+'</svg><p class="muted">Barra cheia = realizado · contorno tracejado = meta do dia · ordem por dia: DREAMS HOUSE, ROMANTIC, CAPITAL. Verde meta atingida, amarelo 80–99%, vermelho abaixo de 80%, cinza futuro ou sala fechada.</p>';
}
function roomCard(r){
 var c=roomCalc(r.id),col=statusColor(c.ating,false);
 var h='<div class="card"><h2 style="color:'+r.color+'">'+r.name+'</h2>'
 +'<div class="big">'+fmt(c.casais)+' <span class="muted" style="font-size:16px">/ '+fmt(c.metaTotal)+' casais · '+pct(c.ating)+'</span></div>'
 +'<div class="bar"><i style="width:'+Math.min(100,c.ating)+'%;background:'+col+'"></i></div>'
 +'<table>'
 +'<tr><td>Restantes</td><td><b>'+fmt(c.faltam)+'</b> casais</td></tr>'
 +'<tr><td>Saldo até hoje</td><td class="'+(c.saldo>=0?'pos':'neg')+'">'+(c.saldo>=0?'+':'')+fmt(c.saldo)+' casais</td></tr>'
 +'<tr><td>Vendas realizadas</td><td><b>'+fmt(c.vendas)+'</b> de '+fmt(c.vendasProj)+' projetadas</td></tr>'
 +'<tr><td>Eficiência real</td><td><b>'+pct(c.eff)+'</b> (meta '+pct(n(S.eficiencia))+')</td></tr>'
 +'<tr><td>Ticket médio real</td><td><b>'+(c.ticketReal?money(c.ticketReal):'—')+'</b></td></tr>'
 +'<tr><td>VGV realizado</td><td><b>'+money(c.vgv)+'</b></td></tr>'
 +'<tr><td>VGV projetado</td><td><b>'+money(c.vgvProj)+'</b></td></tr>'
 +'<tr><td>Dias restantes</td><td><b>'+c.diasRestantes+'</b></td></tr>'
 +'<tr><td>Média necessária/dia</td><td><b>'+(c.diasRestantes?pct(c.mediaNec).replace('%',''):'—')+'</b> casais</td></tr>'
 +'</table></div>';
 return h;
}
function dailyTable(){
 var ti=todayIdx();
 var h='<div class="scroll"><table><tr><th>Data</th>';
 ROOMS.forEach(function(r){h+='<th>'+r.name+' meta</th><th>real</th><th>saldo</th>';});
 h+='<th>Total meta</th><th>Total real</th></tr>';
 DAYS.forEach(function(d,i){var tm=0,tr=0;h+='<tr><td>'+dayLabel(d)+(i===ti?' · hoje':'')+'</td>';
  ROOMS.forEach(function(r){var m=n(S.metas[r.id][i]),v=n(S.realizado[r.id][i].casais);tm+=m;tr+=v;
   var col=m===0?'#666':(i>ti&&v===0?'#666':statusColor(m?v/m*100:100,false));
   h+='<td>'+fmt(m)+'</td><td style="color:'+col+';font-weight:800">'+(S.realizado[r.id][i].casais===''?'—':fmt(v))+'</td><td class="'+(v-m>=0?'pos':'neg')+'">'+(S.realizado[r.id][i].casais===''?'—':(v-m>=0?'+':'')+fmt(v-m))+'</td>';});
  h+='<td><b>'+fmt(tm)+'</b></td><td><b>'+fmt(tr)+'</b></td></tr>';});
 return h+'</table></div>';
}
function editPanel(){
 var h='<div class="card" style="margin:14px 0"><h2>✏️ Editar — somente o Gerente Geral</h2>'
 +'<p class="muted">Metas diárias de casais, eficiência e ticket da projeção, e o realizado de cada dia (casais, vendas, VGV). Salva neste aparelho e recalcula tudo na hora. A meta original só muda se você editar aqui.</p>'
 +'<p>Eficiência projetada % <input id="mf-eff" type="number" step="0.1" value="'+S.eficiencia+'"> Ticket médio R$ <input id="mf-ticket" type="number" step="100" value="'+S.ticket+'" style="width:120px"></p>';
 ROOMS.forEach(function(r){
  h+='<h3 style="color:'+r.color+'">'+r.name+'</h3><div class="scroll"><table><tr><th>Data</th><th>Meta casais</th><th>Real casais</th><th>Real vendas</th><th>Real VGV (R$)</th></tr>';
  DAYS.forEach(function(d,i){var real=S.realizado[r.id][i];
   h+='<tr><td>'+dayLabel(d)+'</td>'
   +'<td><input data-m="'+r.id+':'+i+'" type="number" min="0" value="'+S.metas[r.id][i]+'"></td>'
   +'<td><input data-r="'+r.id+':'+i+':casais" type="number" min="0" value="'+real.casais+'"></td>'
   +'<td><input data-r="'+r.id+':'+i+':vendas" type="number" min="0" value="'+real.vendas+'"></td>'
   +'<td><input data-r="'+r.id+':'+i+':vgv" type="number" min="0" value="'+real.vgv+'" style="width:130px"></td></tr>';});
  h+='</table></div>';});
 h+='<p><button class="act" id="mf-save">Salvar e recalcular</button>'
 +'<button class="ghost" id="mf-export">Exportar dados</button>'
 +'<button class="ghost" id="mf-reset">Restaurar metas originais</button></p></div>';
 return h;
}
var savedMsg='';var warnMsg='';var quickDay=null;
function dayLaunched(i){var ok=false;ROOMS.forEach(function(r){if(n(S.metas[r.id][i])>0&&S.realizado[r.id][i].casais!=='')ok=true;});return ok;}
function conferencias(i){var out=[];
 ROOMS.forEach(function(r){var real=S.realizado[r.id][i],c=n(real.casais),v=n(real.vendas),g=n(real.vgv);
  if(v>c)out.push(r.name+': '+fmt(v)+' vendas para '+fmt(c)+' casais — confira se não trocou os campos.');
  if(g>0&&v===0)out.push(r.name+': VGV de '+money(g)+' sem venda lançada — confira as vendas.');
  if(v>0&&g===0)out.push(r.name+': '+plural(v,'venda','vendas')+' sem VGV — confira o valor.');
  if(real.casais===''&&(v>0||g>0))out.push(r.name+': vendas/VGV lançados sem casais — confira os casais.');});
 return out;}
function plural(v,um,muitos){return fmt(v)+' '+(v===1?um:muitos);}
function fechamentoTexto(dia){
 var ti=(dia==null?todayIdx():dia);if(ti>=DAYS.length)ti=DAYS.length-1;if(ti<0)ti=0;
 var lines=['🏆 FECHAMENTO — '+dayLabel(DAYS[ti])+' · META FINAL'],dm=0,dc=0,dv=0,dvgv=0;
 ROOMS.forEach(function(r){var m=n(S.metas[r.id][ti]),real=S.realizado[r.id][ti];
  if(m===0&&real.casais==='')return;
  dm+=m;dc+=n(real.casais);dv+=n(real.vendas);dvgv+=n(real.vgv);
  lines.push(r.name+': '+fmt(n(real.casais))+'/'+fmt(m)+' casais · '+plural(n(real.vendas),'venda','vendas')+' · '+money(n(real.vgv)));});
 lines.push('Dia: '+fmt(dc)+'/'+fmt(dm)+' casais · '+plural(dv,'venda','vendas')+' · '+money(dvgv));
 var tot={meta:0,casais:0,saldo:0};
 ROOMS.forEach(function(r){var c=roomCalc(r.id);tot.meta+=c.metaTotal;tot.casais+=c.casais;tot.saldo+=c.saldo;});
 lines.push('Acumulado 22/12 a '+dayLabel(DAYS[ti])+': '+fmt(tot.casais)+'/'+fmt(tot.meta)+' casais · saldo '+(tot.saldo>=0?'+':'')+fmt(tot.saldo)+' até hoje · faltam '+fmt(Math.max(0,tot.meta-tot.casais)));
 return lines.join('\n');
}
function ritmoHtml(tot){
 var ti=todayIdx(),esperado=0,lancadoHoje=false;
 ROOMS.forEach(function(r){esperado+=roomCalc(r.id).metaAteHoje;
  if(ti<DAYS.length&&S.realizado[r.id][ti].casais!=='')lancadoHoje=true;});
 if(!esperado)return'';
 var pctEsp=tot.casais/esperado*100,faltam=Math.max(0,tot.meta-tot.casais);
 var dias=ti>=DAYS.length?0:(lancadoHoje?DAYS.length-ti-1:DAYS.length-ti);
 var media=dias?faltam/dias:0;
 var cor=pctEsp>=100?'#22c55e':(pctEsp>=80?'#eab308':'#ef4444');
 return '<p class="ritmo">🎯 Ritmo até hoje: <span style="color:'+cor+'">'+fmt(tot.casais)+' de '+fmt(esperado)+' casais esperados ('+pct(pctEsp)+')</span>'
  +(lancadoHoje?'':' · sem contar hoje, ainda não lançado')
  +(dias>0?' · faltam <b>'+fmt(faltam)+'</b> '+(lancadoHoje?'nos próximos ':'em ')+dias+' '+(dias===1?'dia':'dias')+(lancadoHoje?'':' contando hoje')+' — média de <b>'+pct(media).replace('%','')+'/dia</b> pra bater os '+fmt(tot.meta)+'.'
          :' · faltam <b>'+fmt(faltam)+'</b> pra bater os '+fmt(tot.meta)+'.')
  +'</p>';
}
function quickPanel(){
 var ti=todayIdx();if(ti>=DAYS.length)return'';
 if(quickDay==null||quickDay>ti||quickDay<0)quickDay=ti;
 var qi=quickDay,ehHoje=qi===ti;
 var metaDia=0,realDia=0,lancado=false,pendentes=[];
 ROOMS.forEach(function(r){metaDia+=n(S.metas[r.id][qi]);realDia+=n(S.realizado[r.id][qi].casais);
  if(S.realizado[r.id][qi].casais!=='')lancado=true;});
 for(var i=0;i<ti;i++)if(!dayLaunched(i))pendentes.push(i);
 var h='<div class="quick"><h2>⚡ Lançar '+(ehHoje?'hoje':'dia esquecido')+' — '+dayLabel(DAYS[qi])+'</h2>'
 +'<span class="muted">Meta '+(ehHoje?'do dia':'de '+dayLabel(DAYS[qi]))+': <b style="color:#fff">'+fmt(metaDia)+' casais</b>'
 +(lancado?' · já lançado: <b style="color:#fff">'+fmt(realDia)+'/'+fmt(metaDia)+'</b> — pode corrigir e salvar de novo.':' · ainda não lançado.')
 +(ehHoje?' Só o dia de hoje, sem caçar linha na tabela.':' Lançando o dia que ficou pra trás, sem caçar linha na tabela.')+'</span>';
 if(pendentes.length||!ehHoje){
  h+='<div class="qdays" role="group" aria-label="Dia do lançamento">'
   +'<button data-qday="'+ti+'" class="'+(ehHoje?'on':'')+'">Hoje · '+dayLabel(DAYS[ti])+'</button>';
  pendentes.forEach(function(i){h+='<button data-qday="'+i+'" class="'+(qi===i?'on':'')+'">⚠️ '+(i===ti-1?'Ontem':'Esquecido')+' · '+dayLabel(DAYS[i])+' sem lançar</button>';});
  if(!ehHoje&&pendentes.indexOf(qi)<0)h+='<button data-qday="'+qi+'" class="on">'+dayLabel(DAYS[qi])+'</button>';
  h+='</div>';
  if(ehHoje&&pendentes.length)h+='<p class="warn">⚠️ '+(pendentes.length===1?'Um dia passado ainda não foi lançado: ':'Dias passados ainda não lançados: ')
   +pendentes.map(function(i){return dayLabel(DAYS[i]);}).join(', ')
   +'. Toque no dia acima pra lançar aqui mesmo, sem abrir a edição.</p>';
 }
 ROOMS.forEach(function(r){
  var m=n(S.metas[r.id][qi]),real=S.realizado[r.id][qi];
  if(m===0){h+='<div class="qrow"><div class="qname" style="color:'+r.color+'">'+r.name+'</div>'
   +'<div class="muted qnote" style="grid-column:2/-1;padding-bottom:12px">Sem meta '+(ehHoje?'hoje':'neste dia')+' (funciona de quinta a domingo).</div></div>';return;}
  h+='<div class="qrow"><div class="qname" style="color:'+r.color+'">'+r.name+'<br><span class="muted" style="font-weight:600">meta '+fmt(m)+' casais</span></div>'
  +'<div><label>Casais</label><input data-q="'+r.id+':casais" type="number" inputmode="numeric" min="0" value="'+real.casais+'" placeholder="0"></div>'
  +'<div><label>Vendas</label><input data-q="'+r.id+':vendas" type="number" inputmode="numeric" min="0" value="'+real.vendas+'" placeholder="0"></div>'
  +'<div><label>VGV (R$)</label><input data-q="'+r.id+':vgv" type="number" inputmode="numeric" min="0" value="'+real.vgv+'" placeholder="0"></div></div>';
 });
 h+='<button class="act qsave" id="mf-qsave">💾 Salvar lançamento de '+dayLabel(DAYS[qi])+'</button>'
 +(savedMsg?'<p class="saved">'+savedMsg+'</p>':'')
 +(warnMsg?'<p class="warn">⚠️ Confira antes de mandar pros líderes:<br>'+warnMsg+'<br><span style="font-weight:600">Salvei do jeito que você digitou — se estiver certo, pode seguir.</span></p>':'')
 +'<div class="qbtns"><button id="mf-copy"'+(lancado?'':' disabled')+'>📋 Copiar fechamento de '+dayLabel(DAYS[qi])+'</button>'
 +(lancado?'<a id="mf-wa" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(fechamentoTexto(qi))+'">💬 Mandar no WhatsApp</a>'
          :'<button disabled>💬 Mandar no WhatsApp</button>')
 +'</div>'
 +(lancado?'<p class="muted" style="margin:8px 0 0">Fechamento pronto do lançamento salvo — é só colar ou mandar pros líderes.</p>'
          :'<p class="muted" style="margin:8px 0 0">Salve o lançamento de '+dayLabel(DAYS[qi])+' pra liberar o fechamento pronto pros líderes.</p>')
 +'</div>';
 return h;
}
function render(){
 var old=document.getElementById('mf');if(old)old.remove();
 var calc=ROOMS.map(function(r){return roomCalc(r.id)});
 var tot={meta:0,casais:0,vendas:0,vgv:0,vendasProj:0,vgvProj:0,saldo:0};
 calc.forEach(function(c){tot.meta+=c.metaTotal;tot.casais+=c.casais;tot.vendas+=c.vendas;tot.vgv+=c.vgv;tot.vendasProj+=c.vendasProj;tot.vgvProj+=c.vgvProj;tot.saldo+=c.saldo;});
 var ating=tot.meta?tot.casais/tot.meta*100:0;
 var el=document.createElement('div');el.id='mf';
 el.innerHTML='<div class="wrap">'
 +'<button class="ghost" id="mf-close">← Voltar ao LX</button>'
 +'<a class="ghost" href="https://aureon-tech.github.io/PORTAL-/" style="display:inline-block;text-decoration:none;border-radius:12px;padding:12px 18px;font-weight:700;margin:4px 6px 4px 0;background:#161616;color:#fff;border:1px solid #333">⌂ Portal X</a>'
 +'<p class="sub">Meta Final — Dezembro 2026 · 22 a 31/12 · Raphael Bueno, Gerente Geral de Captação</p>'
 +'<h1>OPERAÇÃO <span>RETA FINAL 2026</span></h1>'
 +'<p class="big">10 dias. 3 salas. 1 objetivo.</p>'
 +'<div class="hero"><div class="big">'+fmt(tot.meta)+' CASAIS &nbsp;|&nbsp; '+fmt(tot.vendasProj)+' VENDAS &nbsp;|&nbsp; '+money(tot.vgvProj)+' EM VGV</div>'
 +'<div class="bar"><i style="width:'+Math.min(100,ating)+'%;background:'+statusColor(ating,false)+'"></i></div>'
 +ritmoHtml(tot)
 +'<div class="kpis">'
 +'<div class="kpi"><span>Casais realizados</span><b>'+fmt(tot.casais)+' / '+fmt(tot.meta)+'</b>'+pct(ating)+'</div>'
 +'<div class="kpi"><span>Restantes</span><b>'+fmt(Math.max(0,tot.meta-tot.casais))+'</b>casais</div>'
 +'<div class="kpi"><span>Saldo até hoje</span><b class="'+(tot.saldo>=0?'pos':'neg')+'">'+(tot.saldo>=0?'+':'')+fmt(tot.saldo)+'</b>casais</div>'
 +'<div class="kpi"><span>Vendas</span><b>'+fmt(tot.vendas)+' / '+fmt(tot.vendasProj)+'</b>eficiência '+(tot.casais?pct(tot.vendas/tot.casais*100):'—')+'</div>'
 +'<div class="kpi"><span>VGV realizado</span><b>'+money(tot.vgv)+'</b>ticket '+(tot.vendas?money(tot.vgv/tot.vendas):'—')+'</div>'
 +'<div class="kpi"><span>Contagem regressiva</span><b style="font-size:17px">'+countdown()+'</b></div>'
 +'</div>'
 +quickPanel()
 +'<button class="act" id="mf-edit">'+(editing?'Fechar edição':'✏️ Editar metas e lançar realizado')+'</button>'
 +'<span class="muted">Capital funciona de quinta a domingo, 4 casais por dia de funcionamento. Só resultados de 22 a 31/12 contam nesta operação.</span></div>'
 +(editing?editPanel():'')
 +'<div class="grid">'+ROOMS.map(roomCard).join('')+'</div>'
 +'<div class="card" style="margin-top:14px"><h2>Evolução diária — meta × realizado</h2>'+chart()+'</div>'
 +'<div class="card" style="margin-top:14px"><h2>Meta diária × realizado</h2>'+dailyTable()+'</div>'
 +'</div>';
 document.body.appendChild(el);
 document.getElementById('mf-close').onclick=function(){el.remove();};
 document.getElementById('mf-edit').onclick=function(){editing=!editing;render();};
 var qsave=document.getElementById('mf-qsave');
 el.querySelectorAll('[data-qday]').forEach(function(b){b.onclick=function(){quickDay=+b.getAttribute('data-qday');savedMsg='';warnMsg='';render();};});
 if(qsave)qsave.onclick=function(){
  var ti=(quickDay==null?todayIdx():quickDay),parts=[],tm=0,tr=0;
  el.querySelectorAll('[data-q]').forEach(function(inp){var p=inp.getAttribute('data-q').split(':');
   S.realizado[p[0]][ti][p[1]]=inp.value;});
  ROOMS.forEach(function(r){var m=n(S.metas[r.id][ti]);if(m===0)return;
   var v=n(S.realizado[r.id][ti].casais);tm+=m;tr+=v;
   parts.push(r.name+' '+fmt(v)+'/'+fmt(m));});
  save();
  savedMsg='✅ Salvo — '+dayLabel(DAYS[ti])+': '+parts.join(' · ')+' · dia '+fmt(tr)+'/'+fmt(tm)+' casais. Tudo recalculado.';
  warnMsg=conferencias(ti).join('<br>');
  render();};
 var copyBtn=document.getElementById('mf-copy');
 if(copyBtn&&!copyBtn.disabled)copyBtn.onclick=function(){
  var texto=fechamentoTexto(quickDay),ok=function(){copyBtn.textContent='✅ Fechamento copiado!';};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(texto).then(ok).catch(function(){fallback();});}
  else fallback();
  function fallback(){var ta=document.createElement('textarea');ta.value=texto;document.body.appendChild(ta);ta.select();
   try{document.execCommand('copy');ok();}catch(e){copyBtn.textContent='Não consegui copiar — tente de novo';}ta.remove();}
 };
 if(editing){
  document.getElementById('mf-save').onclick=function(){
   S.eficiencia=n(document.getElementById('mf-eff').value);S.ticket=n(document.getElementById('mf-ticket').value);
   el.querySelectorAll('[data-m]').forEach(function(inp){var p=inp.getAttribute('data-m').split(':');S.metas[p[0]][+p[1]]=n(inp.value);});
   el.querySelectorAll('[data-r]').forEach(function(inp){var p=inp.getAttribute('data-r').split(':');S.realizado[p[0]][+p[1]][p[2]]=inp.value;});
   save();editing=false;
   var avisos=[];for(var i=0;i<=Math.min(todayIdx(),DAYS.length-1);i++)conferencias(i).forEach(function(a){avisos.push(dayLabel(DAYS[i])+' · '+a);});
   warnMsg=avisos.join('<br>');savedMsg='✅ Edição salva e tudo recalculado.';
   render();};
  document.getElementById('mf-export').onclick=function(){
   var blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});
   var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='meta-final-dezembro-2026.json';a.click();};
  document.getElementById('mf-reset').onclick=function(){if(confirm('Restaurar as metas originais da operação? O realizado lançado é mantido.')){
   var real=S.realizado;S=defaults();S.realizado=real;save();render();}};
 }
}
btn.onclick=render;
})();
