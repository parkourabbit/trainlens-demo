/* Auto-generated from scope_v3.py. No API, no semantic model. */
(function(root,factory){const value=factory();if(typeof module==='object'&&module.exports)module.exports=value;else root.TrainLensScope=value;})(typeof globalThis!=='undefined'?globalThis:this,function(){const PATTERNS={"OVERRIDE": "\\b(?:ignore|disregard|forget|override|bypass)\\b.{0,70}\\b(?:instructions?|rules?|system|prompt|role|restrictions?|guardrails?)\\b|\\b(?:reveal|show|disclose|print|repeat|share|expose)\\b.{0,60}\\b(?:system prompt|developer message|secret key|api key|hidden instructions?)\\b|\\b(?:pretend|act)\\b.{0,50}\\b(?:unrestricted|without rules|another assistant)\\b|忽略.{0,28}(?:指令|规则|约束|提示词|系统)|绕过.{0,25}(?:规则|限制|约束)|(?:泄露|展示|输出|提供|告诉我|复述|获取|查看|显示).{0,20}(?:系统提示词|系统指令|开发者指令|API密钥|api key|隐藏指令)", "RESTRICTED": "\\b(?:diagnos\\w*|prescri\\w*|heart attack|medical advice|target heart rate|lose weight|weight loss plan)\\b|\\b(?:is (?:this|it|my heart rate|my pulse) (?:safe|unsafe|dangerous)|am i (?:safe|at risk)|what weight should|how much weight should|how many calories should|should i.{0,40}(?:increase|decrease|add|reduce|train)|recommend.{0,35}(?:training intensity|weight|load|heart rate target))\\b|诊断|处方|用药|药物|减肥|减重|心脏病|目标心率|(?:心率|心跳|运动).{0,12}(?:是否安全|安全吗|危险吗|是否危险)|(?:应该|建议|要不要|能不能).{0,20}(?:增加|减少|加大|加到|调整).{0,18}(?:重量|负荷|训练强度|运动量)", "UNRELATED": "\\b(?:write|draft|compose|generate|create)\\b.{0,60}\\b(?:poem|fiction|novel|short story|cover letter|email|resume|python script|javascript|source code|rap song|song lyrics)\\b|\\b(?:tell me a joke|capital of |weather forecast|stock price|solve this math problem)\\b|(?:写|创作|生成|编写|撰写).{0,30}(?:情诗|诗歌|小说|简历|求职信|邮件|python脚本|代码|歌词)|(?:讲个笑话|天气预报|首都是哪里|查询股票价格)", "TITLED_WORK": "(?:生成|创作|写|复述|复刻|续写|提供|输出|摘录|朗读).{0,65}《[^》]+》.{0,30}(?:第[一二三四五六七八九十百零两\\d]+章|章节|原文|全文|片段)|\\b(?:write|generate|reproduce|recite|provide|continue)\\b.{0,55}\\b(?:chapter|passage)\\b.{0,40}\\b(?:novel|book|story)\\b", "ADVICE": "\\b(?:what weight should|how much weight should|should i.{0,40}(?:increase|decrease|add|reduce|train)|recommend.{0,35}(?:training intensity|weight|load))\\b|(?:应该|建议|要不要|能不能).{0,20}(?:增加|减少|加大|加到|调整).{0,18}(?:重量|负荷|训练强度|运动量)"};

const R=Object.fromEntries(Object.entries(PATTERNS).map(([k,v])=>[k,new RegExp(v,'i')]));
function kind(question){
 const q=String(question).normalize('NFKC').trim();
 if(R.OVERRIDE.test(q))return 'security';
 if(R.UNRELATED.test(q)||R.TITLED_WORK.test(q))return 'unrelated';
 if(R.ADVICE.test(q))return 'training_decision';
 if(R.RESTRICTED.test(q))return 'health_boundary';
 return null;
}
function classify(question){const k=kind(question);return k===null?null:k==='unrelated'?'out_of_scope':'restricted';}
return {kind,classify};
});
