(function(root,factory){const value=factory();if(typeof module==='object'&&module.exports)module.exports=value;else root.TrainLensUX=value;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function contextKey(current,baseline){return (current?.id||'')+'|'+(baseline?.id||'');}
function draftAfterSwitch(draft,activeQuestion){const q=String(draft||'');return q.trim()&&q.trim()!==String(activeQuestion||'').trim()?q:'';}
function questionFor(kind,cmp,tl){
 if(kind==='volume')return cmp.comparable&&cmp.totals.percent!==null
 ? {label:'Ask about volume changes',question:'Which recorded exercise contributed most to the training volume change?'}
 : {label:'Ask about training volume',question:'What can I learn from the recorded training volume, and what cannot be compared?'};
 return tl.overall.peak
 ? {label:'Ask about the heart-rate peak',question:'Where was the highest recorded heart rate, and what can the aligned exercise record tell me?'}
 : {label:'Ask about missing heart-rate data',question:'What heart-rate data is missing in this session, and what can still be reviewed?'};
}
function evidenceTarget(f,current,cmp,tl){
 const label=String(f?.label||'');
 const row=cmp.rows.find(r=>r.name===label);
 if(row)return {area:'comparison',exerciseId:row.exercise?row.id:null,label:'View in exercise comparison'};
 const seg=tl.segments.find(s=>label===s.name+' timeline');
 if(seg)return {area:'timeline',exerciseId:seg.id,label:'View in workout timeline'};
 if(['Workout volume','Session comparison','Comparison limit'].includes(label))return {area:'comparison',exerciseId:null,label:'View in exercise comparison'};
 if(label==='Largest relative change'){
  const r=cmp.rows.filter(x=>x.status==='matched'&&x.percent!==null).sort((a,b)=>Math.abs(b.percent)-Math.abs(a.percent))[0];
  return {area:'comparison',exerciseId:r?.exercise?r.id:null,label:'View in exercise comparison'};
 }
 if(['Heart-rate context','Recorded heart-rate peak','Heart-rate data missing','Wearable data missing','Data coverage'].includes(label)){
  const peak=tl.overall.peak;
  const p=peak&&tl.segments.find(s=>s.range&&peak.minute>=s.range.start&&peak.minute<s.range.end);
  return {area:'timeline',exerciseId:label==='Data coverage'?null:(p?.id||null),label:'View in workout timeline'};
 }
 if(label==='Session context')return {area:'summary',exerciseId:null,label:'View session summary'};
 return null;
}
function suggestions(current,cmp,tl){
 const ex=current.exercises[0]?.name||'Exercise';
 const first=cmp.comparable?'Which recorded exercise contributed most to the training volume change?':cmp.valid?'What can I compare when exercise lists differ? What is the recorded volume?':'What is my recorded volume without a baseline?';
 return [first,ex+' — what are my recorded weight and reps?',tl.overall.count?'Where was my highest recorded heart rate?':'What heart-rate data is missing in this session?'];
}
return {contextKey,draftAfterSwitch,questionFor,evidenceTarget,suggestions};
});

