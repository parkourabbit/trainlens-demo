(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TrainLens = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const isNumber = v => typeof v === 'number' && Number.isFinite(v);
  const sets = (load, reps) => reps.map(r => ({load_kg: load, reps: r}));
  const exercise = (id, name, load, reps, start, end, color, note = '') => ({id, name, sets: sets(load, reps), start, end, color, note});
  const labels = {bench: 'Dumbbell bench press', row: 'Seated cable row', fly: 'Lateral raise', tricep: 'Triceps pushdown', leg: 'Leg press', curl: 'Leg curl'};
  const mint = '#7765dd', amber = '#ce763a', blue = '#4285bd', plum = '#c568a7';

  // All records and measurements are generated fixtures, not real watch readings.
  const sessions = [
    {id:'s20', date:'2026-12-20', startClock:'18:12', routine:'upper-a', name:'Upper body A', duration:44,
      exercises:[exercise('bench',labels.bench,10,[10,10,10,10],5,17,mint,'Felt more controlled than last session'),exercise('row',labels.row,40,[6,6,5,5],20,31,blue,'Completed all logged sets'),exercise('fly',labels.fly,8,[10,10,10,10],34,42,amber,'Similar perceived difficulty')], wearable:true},
    {id:'s18', date:'2026-12-18', startClock:'17:30', routine:'lower-a', name:'Lower body A', duration:38,
      exercises:[exercise('leg',labels.leg,75,[10,10,8],4,18,mint,'Recorded three sets'),exercise('curl',labels.curl,25,[10,10,10],22,34,blue,'Recorded three sets')], wearable:true},
    {id:'s13', date:'2026-12-13', startClock:'18:06', routine:'upper-a', name:'Upper body A', duration:42,
      exercises:[exercise('bench',labels.bench,10,[10,9,9,8],5,16,mint,'Higher perceived difficulty'),exercise('row',labels.row,40,[5,5,5,5],19,30,blue),exercise('fly',labels.fly,8,[10,10,10,10],33,40,amber)], wearable:true},
    {id:'s06', date:'2026-12-06', startClock:'18:15', routine:'upper-a', name:'Upper body A', duration:43,
      exercises:[exercise('bench',labels.bench,10,[9,9,8,8],5,17,mint),exercise('row',labels.row,35,[6,6,5,5],20,31,blue),exercise('tricep',labels.tricep,15,[10,10,10],null,null,plum)], wearable:false}
  ];
  function makeSamples(session) {
    if (!session.wearable) return [];
    const samples = [];
    for(let minute=0; minute<=session.duration;minute++) {
      const idx=session.exercises.findIndex(e=>validRange(e,session.duration)&&minute>=e.start&&minute<e.end);
      const oscillation=Math.sin(minute*1.22)*8 + Math.cos(minute*.47)*5;
      const bpm = Math.round((idx===-1? 94 + (minute>4?8:0) : 132 + idx*4) + oscillation + (session.id==='s13'? -5:0));
      samples.push({minute,bpm});
    }
    return samples;
  }
  sessions.forEach(s=>{s.samples=makeSamples(s);});

  function validRange(e,duration) {
    return isNumber(e?.start) && isNumber(e?.end) && e.start>=0 && e.start<e.end && e.end<=duration;
  }
  function volume(ex) {
    if (!ex || !Array.isArray(ex.sets) || !ex.sets.every(s => isNumber(s.load_kg) && s.load_kg>=0 && Number.isInteger(s.reps) && s.reps>=0)) return null;
    return ex.sets.reduce((acc,s)=>acc+s.load_kg*s.reps,0);
  }
  function summarizeExercise(ex) {
    if(!ex) return null;
    const v=volume(ex);
    if (v===null) return null;
    const loads=ex.sets.map(s=>s.load_kg);
    return {sets:ex.sets.length, reps:ex.sets.reduce((a,s)=>a+s.reps,0), minLoad:loads.length?Math.min(...loads):null, maxLoad:loads.length?Math.max(...loads):null, volume:v};
  }
  function totalVolume(session) {
    if(!session) return null;
    const vols=session.exercises.map(volume);
    return vols.some(v=>v===null)?null:vols.reduce((a,v)=>a+v,0);
  }
  function previousSessions(current, all=sessions) {
    if(!current) return [];
    return all.filter(s=>s.routine===current.routine && s.date<current.date).sort((a,b)=>b.date.localeCompare(a.date));
  }
  function delta(value,baseline) {
    if(!isNumber(value)||!isNumber(baseline)) return {absolute:null,percent:null};
    return {absolute: value-baseline,percent:baseline===0?null:(value-baseline)/baseline*100};
  }
  function compare(current, baseline) {
    const valid = Boolean(current && baseline && current.routine===baseline.routine && baseline.date<current.date);
    const base = valid ? baseline : null;
    const currentMap=new Map(current.exercises.map(e=>[e.id,e]));
    const baseMap=new Map((base?.exercises||[]).map(e=>[e.id,e]));
    const ids=[...currentMap.keys(),...Array.from(baseMap.keys()).filter(id=>!currentMap.has(id))];
    const rows=ids.map(id=>{
      const cur=currentMap.get(id),prev=baseMap.get(id),a=summarizeExercise(cur),b=summarizeExercise(prev);
      const status=!base?'no-baseline':!cur?'not-recorded':!prev?'new':!a||!b?'invalid':'matched';
      return {id,name:(cur||prev).name,color:(cur||prev).color,current:a,baseline:b,exercise:cur||null,status,...(status==='matched'?delta(a.volume,b.volume):{absolute:null,percent:null})};
    });
    const comparable=!!base && rows.length>0 && rows.every(row=>row.status==='matched');
    const curTotal=totalVolume(current),baseTotal=totalVolume(base);
    const totals=comparable?delta(curTotal,baseTotal):{absolute:null,percent:null};
    let reason=!base?'No earlier session for this training plan.':!comparable?'Exercise lists or records differ. Whole-session change is not comparable.':'Same plan and matching exercise list. Recorded loads use the same kg convention.';
    return {valid:!!base,rows,curTotal,baseTotal,comparable,totals,reason,matched:rows.filter(r=>r.status==='matched').length,baseline:base};
  }
  function cleanSamples(session) {
    const groups=new Map();
    for(const s of (session.samples||[])) {
      if(!isNumber(s.minute)||s.minute<0||s.minute>session.duration||!isNumber(s.bpm)||s.bpm<=0)continue;
      const g=groups.get(s.minute)||new Set();g.add(s.bpm);groups.set(s.minute,g);
    }
    // Duplicate identical samples collapse. Conflicting samples at one timestamp are excluded.
    return [...groups].filter(([,values])=>values.size===1).map(([minute,values])=>({minute,bpm:[...values][0]})).sort((a,b)=>a.minute-b.minute);
  }
  function sampleStats(samples) {
    if(!samples.length) return {count:0,avg:null,min:null,max:null,peak:null};
    const peak=samples.reduce((a,b)=>a.bpm>=b.bpm?a:b);
    return {count:samples.length,avg:samples.reduce((a,b)=>a+b.bpm,0)/samples.length,min:Math.min(...samples.map(s=>s.bpm)),max:peak.bpm,peak};
  }
  function rangeForExercise(session,ex) {
    if(!validRange(ex,session.duration))return null;
    const overlaps=session.exercises.some(other=>other!==ex&&validRange(other,session.duration)&&other.start<ex.end&&other.end>ex.start);
    if(overlaps)return null;
    return {start:ex.start,end:ex.end};
  }
  function timeline(session) {
    const samples=cleanSamples(session);
    const segments=session.exercises.map(ex=>{
      const range=rangeForExercise(session,ex);
      const points=range?samples.filter(s=>s.minute>=range.start&&s.minute<range.end):[];
      return {id:ex.id,name:ex.name,color:ex.color,range,stats:sampleStats(points)};
    });
    return {samples,overall:sampleStats(samples),segments,aligned:segments.filter(x=>x.range&&x.stats.count>0).length,timestamped:segments.filter(x=>x.range).length};
  }
  function formatNumber(value, precision=0) {return isNumber(value)?value.toLocaleString('en-US',{maximumFractionDigits:precision,minimumFractionDigits:precision}):'—';}
  function signed(value,precision=0) {return isNumber(value)?`${value>0?'+':value<0?'−':''}${formatNumber(Math.abs(value),precision)}`:'—';}
  function percent(value) {return isNumber(value)?`${signed(value,1)}%`:'—';}
  function evidenceReview(current,cmp,tl) {
    const facts=[];
    if(cmp.comparable && cmp.totals.percent!==null){
      facts.push({label:'Session comparison',text:`Recorded volume is ${formatNumber(cmp.curTotal)} kg vs ${formatNumber(cmp.baseTotal)} kg (${percent(cmp.totals.percent)}). This is a workload-record comparison, not proof of improved fitness.`,evidence:'Comparison · same plan · matching actions'});
    } else if(cmp.valid){facts.push({label:'Comparison limit',text:cmp.reason,evidence:'Exercise list / record coverage'});}
    else{facts.push({label:'Comparison limit',text:'There is no earlier workout for this plan in the sample dataset. Current records can still be reviewed.',evidence:'Session history'});}
    const strongest=cmp.rows.filter(r=>r.status==='matched'&&r.percent!==null).sort((a,b)=>Math.abs(b.percent)-Math.abs(a.percent))[0];
    if(strongest) facts.push({label:'Largest relative change',text:`${strongest.name}: ${formatNumber(strongest.baseline.volume)} to ${formatNumber(strongest.current.volume)} kg (${percent(strongest.percent)}).`,evidence:'Exercise comparison table'});
    const peak=tl.overall.peak;
    if(peak){const seg=tl.segments.find(s=>s.range&&peak.minute>=s.range.start&&peak.minute<s.range.end);facts.push({label:'Recorded heart-rate peak',text:`The highest available sample was ${peak.bpm} bpm at minute ${peak.minute}${seg?`, within the logged ${seg.name} interval`:', outside an aligned exercise interval'}. Time alignment does not establish cause.`,evidence:'Wearable sample + timestamp'});}
    else facts.push({label:'Wearable data missing',text:'No valid wearable samples are available for this session. Heart rate cannot be compared or aligned.',evidence:'Wearable sample coverage'});
    return facts;
  }
  function answerIntent(question,current,cmp,tl) {
    const q=question.trim().toLowerCase();
    if(!q)return '';
    if(/\b(health|safe|unsafe|diagnos|disease|medical|danger|prescri)\w*\b/.test(q))return 'This preview cannot judge health, diagnose a condition or prescribe training. It can describe the available workout records and their limitations.';
    // An explicitly labelled, deterministic preview: only calculate over already matched records.
    const zh=/[\u3400-\u9fff]/.test(q);
    if(/(?:largest|biggest|most|greatest|highest|contribut\w*)[^?.]{0,80}(?:gain|increase|change|volume|workload)|(?:gain|increase|change|volume|workload)[^?.]{0,80}(?:largest|biggest|most|greatest|contribut\w*)|(?:绝对|相对|贡献|容量).{0,25}(?:最多|最大|最高)|(?:最多|最大|最高).{0,25}(?:增加|增长|容量|变化|增幅)/.test(q)){
      const rows=cmp.rows.filter(r=>r.status==='matched'&&r.absolute!==null);
      if(!rows.length)return zh?'没有可比的历史动作，无法判断最大变化。':'No comparable earlier exercise record supports a largest change.';
      const a=rows.reduce((best,r)=>r.absolute>best.absolute?r:best), relatives=rows.filter(r=>r.percent!==null), b=relatives.length?relatives.reduce((best,r)=>r.percent>best.percent?r:best):null;
      return zh?`已匹配动作中，容量绝对变化最大的是 ${a.name}（${signed(a.absolute)} kg）。${b?`相对百分比变化最大的是 ${b.name}（${percent(b.percent)}）。`:''} 这些是模拟记录的比较，不代表体能进步。`:`Among matched exercises, the largest absolute recorded volume change is ${a.name} (${signed(a.absolute)} kg).${b?` The largest relative change is ${b.name} (${percent(b.percent)}).`:''} These are synthetic record comparisons, not proof of improved fitness.`;
    }
    if(zh&&/完整|缺失|覆盖|对齐|时间戳|数据质量/.test(q))return `模拟记录中，${tl.timestamped}/${current.exercises.length} 项动作有有效且不重叠的时间戳，${tl.aligned} 项匹配到心率样本，共有 ${tl.samples.length} 条有效心率样本。缺失数据不能视为零。`;
    if(zh&&/心率|心跳|峰值/.test(q)){const peak=tl.overall.peak;const seg=peak&&tl.segments.find(x=>x.range&&peak.minute>=x.range.start&&peak.minute<x.range.end);return peak?`最高记录心率为 ${peak.bpm} bpm，发生在第 ${peak.minute} 分钟。${seg?'它与 '+seg.name+' 的记录区间重叠。':''} 时间对齐不代表该动作导致心率升高。`:'本次训练没有有效心率样本，因此无法判断心率趋势或峰值。';}
    if(zh&&/容量|变化|对比|训练量/.test(q)){const f=evidenceReview(current,cmp,tl);return cmp.comparable?`本次训练记录容量为 ${formatNumber(cmp.curTotal)} kg，对比记录为 ${formatNumber(cmp.baseTotal)} kg，变化 ${signed(cmp.totals.absolute)} kg（${percent(cmp.totals.percent)}）。模拟记录不能证明体能进步。`:'动作列表或历史数据不满足整体可比条件，不能给出可靠的整体百分比变化。';}
    if(/\b(complete|coverage|missing|data quality|timestamp|align|source)\w*\b/.test(q)) {
      return `${tl.timestamped} of ${current.exercises.length} exercise intervals have valid, non-overlapping timestamps; ${tl.aligned} have matching heart-rate samples. ${tl.samples.length} valid wearable samples are available. ${cmp.valid?cmp.reason:'No earlier same-plan comparison is available.'} The entire dataset is synthetic.`;
    }
    if(/\b(heart|peak|bpm|pulse|highest)\b/.test(q)){
      const f=evidenceReview(current,cmp,tl).find(x=>x.label==='Recorded heart-rate peak'||x.label==='Wearable data missing');return `${f.text} No conclusion about health or exertion follows from a single sample.`;
    }
    if(/\b(change|changed|compare|volume|progress|difference|improve|performance|workout|training)\w*\b/.test(q)){
      const f=evidenceReview(current,cmp,tl);return f.filter(x=>!x.label.includes('heart')&&!x.label.includes('Wearable')).map(x=>x.text).join(' ');
    }
    return zh?'当前为公开静态演示版，未开放实时推理，可点击真实录制样例或查看常见数据问答。':'This is a public static demo; live inference is not enabled. Try a verified recorded example or a suggested data question.';
  }
  return {sessions,volume,summarizeExercise,totalVolume,previousSessions,delta,compare,cleanSamples,sampleStats,timeline,evidenceReview,answerIntent,formatNumber,signed,percent,validRange};
});

