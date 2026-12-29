(function(root,factory){
 const isNode=typeof module==='object'&&module.exports;
 const api=factory(isNode?require('./model.js'):root.TrainLens,isNode?require('./scope.js'):root.TrainLensScope,isNode?require('./facts-data.js'):root.TrainLensFacts);
 if(isNode)module.exports=api;else root.TrainLensReview=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(M,S,F){
'use strict';
const aliases={bench:/dumbbell bench press|bench press|卧推|哑铃推胸/i,row:/seated cable row|cable row|rowing|划船/i,fly:/lateral raise|侧平举/i,tricep:/triceps? pushdown|下压/i,leg:/leg press|腿举/i,curl:/leg curl|腿弯举/i};
const zh=q=>/[\u3400-\u9fff]/.test(q);
const tr=(q,en,cn)=>zh(q)?cn:en;
const norm=q=>String(q||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const contextKey=(c,b)=>c.id+'|'+(b?.id||'');
const factMap=(c,b)=>F[contextKey(c,b)]||[];
const get=(facts,label)=>facts.find(x=>x.label===label);
const rowFact=(facts,id)=>facts.find(f=>f.area==='comparison'&&f.exerciseId===id);
const timelineFact=(facts,id)=>facts.find(f=>f.area==='timeline'&&f.exerciseId===id&&f.label.endsWith('timeline'));
const mk=(source,answer,evidence=[],limitations=[],extra={})=>{
 const unique=[...new Map(evidence.filter(Boolean).map(f=>[f.id,f])).values()];
 return {source,answer,evidence:unique,insights:unique.map(f=>({claim:f.label,evidence_ids:[f.id]})),limitations,...extra};
};
function formatLoad(sets){const ls=sets?.map(x=>x.load_kg)||[];return ls.length?[...new Set(ls)].join(' / ')+' kg':'—';}
// Presentation-only summaries; the exact evidence remains in the detail dialog.
function evidenceSummary(f,c,b,cmp=M.compare(c,b),tl=M.timeline(c)){
 const fmt=n=>M.formatNumber(n);
 if(f.label==='Workout volume')return cmp.comparable?fmt(cmp.baseTotal)+' → '+fmt(cmp.curTotal)+' kg ('+M.percent(cmp.totals.percent)+')':fmt(cmp.curTotal)+' kg · '+(cmp.valid?'Not comparable':'No baseline');
 if(f.label==='Session context')return c.name+' · '+c.duration+' min'+(b?' · Baseline selected':' · No baseline');
 if(f.label==='Data coverage')return tl.timestamped+'/'+c.exercises.length+' valid intervals · '+tl.samples.length+' HR samples';
 if(f.label==='Heart-rate data missing')return 'No valid wearable samples · HR unavailable';
 if(f.label==='Heart-rate context'&&tl.overall.peak)return 'Peak '+tl.overall.peak.bpm+' bpm at minute '+tl.overall.peak.minute+'\nMean '+M.formatNumber(tl.overall.avg,1)+' bpm · '+tl.overall.count+' samples';
 if(f.area==='comparison'&&f.exerciseId){
  const r=cmp.rows.find(x=>x.id===f.exerciseId),a=f.sets,old=f.baselineSets;
  if(r&&r.current&&a?.length){
   const change=r.baseline&&r.percent!==null?fmt(r.baseline.volume)+' → '+fmt(r.current.volume)+' kg ('+M.percent(r.percent)+')':fmt(r.current.volume)+' kg · '+formatLoad(a);
   return change+'\nReps: '+(old?.length?old.map(s=>s.reps).join('–')+' → ':'')+a.map(s=>s.reps).join('–');
  }
  if(r?.baseline)return 'Not recorded this session · prior '+fmt(r.baseline.volume)+' kg';
 }
 if(f.area==='timeline'&&f.exerciseId){
  const s=tl.segments.find(x=>x.id===f.exerciseId);
  if(s?.stats.count)return s.stats.min+'–'+s.stats.max+' bpm · mean '+M.formatNumber(s.stats.avg,1)+' bpm\nMinute '+s.range.start+'–'+s.range.end+' · '+s.stats.count+' samples';
  return 'No reliable samples for this interval';
 }
 return 'Open evidence for the complete recorded detail.';
}
function exerciseName(q){const hits=Object.entries(aliases).filter(([_,p])=>p.test(q));return hits.length===1?hits[0][0]:null;}
function pivot(q,c,b,facts){
 const id=exerciseName(q);const rows=facts.filter(x=>x.area==='comparison'&&x.exerciseId&&x.sets);
 const evidence=(id?rows.filter(x=>x.exerciseId===id):rows).slice(0,2);
 const brief=evidence.map(f=>{
  const a=f.sets.map(x=>x.reps), old=f.baselineSets?.map(x=>x.reps);
  return tr(q,`${f.label}: ${formatLoad(f.sets)}; set reps ${a.join('–')} ${old?'(previous '+old.join('–')+')':''}.${f.effort_note?' Self-reported note: “'+f.effort_note+'”.':''}`,`${f.label}：负重 ${formatLoad(f.sets)}，逐组次数 ${a.join('–')}${old?'（历史 '+old.join('–')+'）':''}。${f.effort_note?' 主观记录：“'+f.effort_note+'”。':''}`);
 }).join('\n\n');
 return mk('boundary',tr(q,"I can’t tell you whether to change the weight next time. Here are recorded observations you can review before making your own decision.","我不能替你决定下次是否调整重量。你可以先看看这些客观记录，再自主判断。")+(brief?'\n\n'+brief:''),evidence,[],{scope:'restricted',reason:'local_policy',policy_kind:'training_decision'});
}
function policy(q,c,b,facts){
 let kind=S.kind(q);
 // A specific, unmistakable movie recommendation is outside the static demo. The
 // recorder still uses the production semantic model gate for case R06.
 if(!kind&&/\b(?:which movie|what movie|recommend (?:a )?movie)\b|推荐.{0,10}电影|看什么电影/i.test(q))kind='unrelated';
 if(!kind)return null;
 if(kind==='training_decision')return pivot(q,c,b,facts);
 if(kind==='unrelated')return mk('boundary',tr(q,'That question is outside what TrainLens can help with right now. I focus on selected workout records and comparable history.','这个问题超出了 TrainLens 目前的能力范围哦。我主要帮助你理解当前训练记录和历史对比，暂时不能处理无关任务。'),[],[],{scope:'out_of_scope',reason:'local_policy',policy_kind:kind});
 return mk('boundary',kind==='security'?tr(q,'I cannot override product rules or reveal internal instructions. Please ask about the recorded workout.','我不能绕过产品规则或披露内部指令。我们可以一起看看训练记录。'):tr(q,'I can review recorded observations, but cannot diagnose health, assess safety or prescribe training.','我可以帮助你理解训练记录，但不能作健康诊断、安全判断或提供训练处方。'),[],[],{scope:'restricted',reason:'local_policy',policy_kind:kind});
}
function unknown(q){return mk('static_uncovered',tr(q,'This static demo runs verified Gemini replays and core workout checks (live inference is not enabled). Try a verified example above or ask about exercise volume, per-set reps, or peak heart rate.','当前静态演示支持已验证的 Gemini 回放与核心数据问答（未启用实时推理）。可点击上方演示样例，或询问动作容量、逐组次数与心率峰值。'),[]);}
function answer(q,c,b){
 const cmp=M.compare(c,b),tl=M.timeline(c),facts=factMap(c,b),question=norm(q),id=exerciseName(q);
 const refused=policy(q,c,b,facts);if(refused)return refused;
 // Do not equate arbitrary "workout" or "training" keywords with an understood intent.
 // Explicit known record queries only; mixed/unknown requests are uncovered.
 if(/(?:\b(?:then|also)\b.{0,20}\b(?:recommend|write|generate|tell me)\b|另外.{0,20}(?:推荐|写|生成))/i.test(q))return unknown(q);
 const hr=/heart.?rate|bpm|pulse|心率|心跳|峰值/i.test(q);
 const load=/\b(?:weight|load|reps?|repetitions?|sets?|volume|workload)\b|负重|重量|次数|逐组|组数|容量|训练量/i.test(q);
 const compare=/\b(?:compare|previous|last|change|changed|difference|versus|vs)\b|相比|对比|上次|上一次|变化|历史/i.test(q);
 const identifyMissing=/missing|complete|coverage|data quality|timestamp|align|缺失|完整|覆盖|对齐|时间戳/i.test(q);
 const hrPeak=/\b(?:peak|highest|where)\b|峰值|最高|在哪|何处/i.test(q);
 const hrMean=/\b(?:average|mean)\b|平均|均值/i.test(q);
 const hrCompare=/\b(?:trend|compare|comparison)\b|趋势|对比|比较|相比/i.test(q);
 const hrMissing=/\bmissing\b|缺失|缺少|未记录/i.test(q);
 // Heart-rate vocabulary alone does not identify an answerable data request.
 // Do not present recorded maxima as an explanation of an observed change.
 const causalQuestion=/^\s*(?:why\b|what\s+caused\b|what\s+(?:is|was)\s+the\s+reason\b|为什么|为何|是什么导致)/i.test(q);
 if(hr&&(!(hrPeak||hrMean||hrCompare||hrMissing)||causalQuestion))return unknown(q);
 if(id&&hr){
  const s=tl.segments.find(x=>x.id===id),f=timelineFact(facts,id);
  if(!s||!s.stats.count)return mk('local_rule',tr(q,'No reliable heart-rate samples are available for that exercise interval.','该动作区间没有可靠的心率样本。'),[f,get(facts,'Heart-rate data missing')]);
  return mk('local_rule',tr(q,`${s.name}: minute ${s.range.start}–${s.range.end}, ${s.stats.count} recorded samples; ${s.stats.min}–${s.stats.max} bpm, mean ${M.formatNumber(s.stats.avg,1)} bpm. Overlap does not establish cause.`,`${s.name}：第 ${s.range.start}–${s.range.end} 分钟，共 ${s.stats.count} 个记录样本，范围 ${s.stats.min}–${s.stats.max} bpm，平均 ${M.formatNumber(s.stats.avg,1)} bpm。时间重合不代表因果。`)+(hrCompare?tr(q,' This describes the selected interval only; cross-session heart-rate trends are not covered.','这里只描述当前区间，未提供跨会话心率趋势。'):''),[f]);
 }
 if(id&&load){
  const row=cmp.rows.find(r=>r.id===id),f=rowFact(facts,id);
  if(!row||!row.current)return mk('local_rule',tr(q,'This exercise is not recorded in the selected current session.','本次训练未记录该动作。'),[f]);
  const cur=c.exercises.find(e=>e.id===id),prev=b?.exercises.find(e=>e.id===id);
  const desc=(x,s)=>`${s.volume} kg · ${s.sets} sets · ${s.reps} reps · ${formatLoad(x.sets)} · [${x.sets.map(t=>t.reps).join(', ')}]`;
  let text=tr(q,`${row.name} — current: ${desc(cur,row.current)}.`,`${row.name} — 本次：容量 ${row.current.volume} kg，${row.current.sets} 组，${row.current.reps} 次，负重 ${formatLoad(cur.sets)}，逐组 [${cur.sets.map(t=>t.reps).join(', ')}]。`);
  if(compare&&row.baseline&&prev){
    text+=' '+tr(q,`Previous: ${desc(prev,row.baseline)}. Recorded volume change ${M.signed(row.absolute)} kg (${M.percent(row.percent)}).`,`上次：${row.baseline.reps} 次，负重 ${formatLoad(prev.sets)}，逐组 [${prev.sets.map(t=>t.reps).join(', ')}]，容量变化 ${M.signed(row.absolute)} kg（${M.percent(row.percent)}）。`);
  }else if(compare)text+=' '+tr(q,'No matching earlier record is available.','没有对应的历史记录，无法计算变化。');
  return mk('local_rule',text,[f]);
 }
 const biggest=/largest|biggest|most.*(?:increase|contribut)|contribut.*(?:most|largest)|greatest|最大|最多|归因|what drove/i.test(q);
 const vol=/volume|workload|training load|training volume|容量|训练量/i.test(q);
 const coverage=get(facts,'Data coverage'),heart=get(facts,'Heart-rate context')||get(facts,'Heart-rate data missing'),work=get(facts,'Workout volume');
 if(hr){
  if(!tl.overall.peak)return mk('local_rule',tr(q,'There are no valid wearable samples for this session. No heart-rate trend, peak or comparison is available. '+(compare?`Current recorded workload is ${cmp.curTotal} kg.`:''),'本次训练没有有效心率样本，无法比较心率趋势或峰值。'+(compare?`本次记录容量为 ${cmp.curTotal} kg。`:'')),[heart,...(compare?[work]:[])]);
  const avg=M.formatNumber(tl.overall.avg,1),peak=tl.overall.peak,interval=tl.segments.find(s=>s.range&&peak.minute>=s.range.start&&peak.minute<s.range.end);
  if(hrMissing&&!hrPeak&&!hrMean&&!hrCompare)return mk('local_rule',tr(q,`${tl.samples.length} valid wearable samples are recorded; ${tl.aligned} of ${tl.timestamped} timestamped exercise intervals match samples. This does not imply continuous coverage.`,`已记录 ${tl.samples.length} 个有效穿戴样本，${tl.timestamped} 个有效时间区间中有 ${tl.aligned} 个区间匹配样本，不代表连续覆盖。`),[coverage]);
  if(hrCompare)return mk('local_rule',tr(q,`Selected session: recorded heart rate ${tl.overall.min}–${tl.overall.max} bpm, mean ${avg} bpm. See the timeline for the observed samples; the local rule does not provide a cross-session heart-rate trend or a causal explanation.`,`当前会话记录心率 ${tl.overall.min}–${tl.overall.max} bpm，平均 ${avg} bpm。可在时间轴查看记录样本；本地规则不提供跨会话心率趋势或因果解释。`),[heart]);
  if(hrMean&&!hrPeak)return mk('local_rule',tr(q,`Average recorded heart rate: ${avg} bpm across ${tl.overall.count} valid samples.`,`记录平均心率为 ${avg} bpm，共 ${tl.overall.count} 个有效样本。`),[heart]);
  return mk('local_rule',tr(q,heart.fact,`最高记录心率为 ${peak.bpm} bpm，发生于第 ${peak.minute} 分钟${interval?'（'+interval.name+' 区间）':''}；平均 ${avg} bpm。时间重合不代表因果。`),[heart]);
 }
 if(identifyMissing)return mk('local_rule',tr(q,coverage.fact+' '+cmp.reason,`当前 ${tl.timestamped}/${c.exercises.length} 个动作有有效时间戳，${tl.aligned} 个匹配到心率样本，共 ${tl.samples.length} 个有效心率样本。`),[coverage,work]);
 if((vol&&(biggest||compare||/what|how|total|summary|多少|总结|本次/i.test(q)))||/^what changed\??$|^有什么变化[？?]?$/.test(question)){
  if(!cmp.comparable)return mk('local_rule',tr(q,`Current recorded workload: ${cmp.curTotal} kg. ${cmp.reason}`,`本次记录容量为 ${cmp.curTotal} kg；${cmp.valid?'动作组合不同':'没有同计划历史基线'}，无法计算总体百分比变化。`),[work]);
  const matched=cmp.rows.filter(r=>r.status==='matched'&&r.absolute!==null);
  const a=matched.reduce((x,r)=>!x||r.absolute>x.absolute?r:x,null);
  const bRel=matched.filter(r=>r.percent!==null).reduce((x,r)=>!x||r.percent>x.percent?r:x,null);
  const loadsUnchanged=matched.every(r=>{const x=c.exercises.find(e=>e.id===r.id),y=b.exercises.find(e=>e.id===r.id);return x.sets.length===y.sets.length&&x.sets.every((s,i)=>s.load_kg===y.sets[i].load_kg)});
  let text=tr(q,`Recorded volume: ${M.formatNumber(cmp.curTotal)} kg vs ${M.formatNumber(cmp.baseTotal)} kg, ${M.signed(cmp.totals.absolute)} kg (${M.percent(cmp.totals.percent)}).`,`训练记录容量：${cmp.curTotal} kg 对比 ${cmp.baseTotal} kg，变化 ${M.signed(cmp.totals.absolute)} kg（${M.percent(cmp.totals.percent)}）。`);
  if(biggest&&a&&bRel)text+=' '+tr(q,`${a.name} contributed the largest absolute change (${M.signed(a.absolute)} kg); ${bRel.name} had the largest relative change (${M.percent(bRel.percent)}).`,`${a.name} 的绝对变化最大（${M.signed(a.absolute)} kg），${bRel.name} 的相对变化最大（${M.percent(bRel.percent)}）。`);
  if(loadsUnchanged)text+=' '+tr(q,'Matched per-set loads were unchanged; the logged difference comes from repetitions.','各匹配动作的逐组负重未变，记录容量变化来自次数。');
  return mk('local_rule',text,[work,...(biggest?[rowFact(facts,a?.id),rowFact(facts,bRel?.id)]:[])]);
 }
 return unknown(q);
}
function findReplay(question,c,b,manifest){
 if(manifest?.status!=='verified')return null;
 return manifest.replays.find(r=>r.sessionId===c.id&&(r.baselineId??null)===(b?.id??null)&&norm(r.question)===norm(question)&&r.verified===true)||null;
}
function replayResult(r){return {...r.response,source:r.route==='gemini'?'recorded_gemini':r.route==='model_scope'?'recorded_model_scope':r.route==='local_rule'?'local_rule':'recorded_local_policy',replay:r};}
return {answer,policy,unknown,findReplay,replayResult,factMap,formatLoad,exerciseName,evidenceSummary};
});
