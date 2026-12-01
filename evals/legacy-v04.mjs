// Pure, dependency-free validators. Input: path-to-UTF-8-content map or retained text run.
export function validateRepository(files){
  const errors=[], warnings=[];
  const corePath="skills/graphicdesign-art-direction/SKILL.md";
  const root="skills/graphicdesign-art-direction/";
  const core=files[corePath]||"";
  const norm=(path)=>{const out=[];for(const p of path.split("/")){if(p===".."){if(!out.length)return null;out.pop();}else if(p&&p!==".")out.push(p);}return out.join("/");};
  let links=0;
  for(const [path,body] of Object.entries(files)){
    if(typeof body!=="string"){errors.push("Non-text file map entry: "+path);continue;}
    if(path.endsWith(".json")){try{JSON.parse(body);}catch{errors.push("Invalid JSON: "+path);}}
    if(!path.endsWith(".md"))continue;
    if(/^\s+$/m.test(body)||/[ \t]+$/m.test(body))errors.push("Trailing whitespace: "+path);
    for(const m of body.matchAll(/\]\(([^)\s]+)\)/g)){
      const href=m[1];if(/^[a-z][a-z0-9+.-]*:/i.test(href)||href.startsWith("#"))continue;
      const target=norm(path.slice(0,path.lastIndexOf("/")+1)+href.split("#")[0]);
      links++;if(target===null||!Object.hasOwn(files,target))errors.push("Broken local link: "+path+" -> "+href);
    }
  }
  const fm=core.match(/^---\n([\s\S]*?)\n---\n/);
  if(!fm)errors.push("Missing skill frontmatter");
  else{
    const keys=[...fm[1].matchAll(/^([a-z-]+):/gm)].map(x=>x[1]);
    if(keys.length!==2||!keys.includes("name")||!keys.includes("description"))errors.push("Unexpected frontmatter keys");
    if(!/^name: graphicdesign-art-direction$/m.test(fm[1]))errors.push("Skill name changed");
    if(!/^description: \S.+$/m.test(fm[1]))errors.push("Missing description");
  }
  const coreWords=core.trim().split(/\s+/).length;
  if(coreWords>1600)errors.push("Core exceeds 1600-word maintenance budget");
  const modules=Object.keys(files).filter(p=>p.startsWith(root+"references/")&&p.endsWith(".md"));
  for(const path of modules)if(!core.includes("references/"+path.split("/").pop()))errors.push("Unrouted module: "+path);
  const ui=files[root+"agents/openai.yaml"]||"";
  if(!ui.includes("$graphicdesign-art-direction"))errors.push("UI prompt missing skill name");
  const desc=ui.match(/short_description: "([^"]+)"/)?.[1]||"";
  if(desc.length<25||desc.length>64)errors.push("UI description length invalid");
  const cards=[...(files[root+"references/evidence-base.md"]||"").matchAll(/^## E(\d+) /gm)].map(x=>Number(x[1]));
  if(!cards.length||cards.some((n,i)=>n!==i+1))errors.push("Evidence IDs not contiguous and unique");
  let dataset;
  try{dataset=JSON.parse(files["evals/benchmark-cases.json"]);}catch{errors.push("Benchmark dataset missing/invalid");}
  if(dataset){
    if(dataset.mode!=="text-only")errors.push("Unexpected benchmark fixture mode");
    if(!Array.isArray(dataset.cases)||dataset.cases.length<10)errors.push("Benchmark requires at least ten cases");
    else if(new Set(dataset.cases.map(x=>x.id)).size!==dataset.cases.length||dataset.cases.some(x=>!x.id||!x.prompt||!x.category))errors.push("Invalid or duplicate case");
  }
  if(!Object.keys(files).some(p=>/^LICENSE(?:\..+)?$/i.test(p)))warnings.push("Repository reuse license not selected; see RIGHTS.md");
  return {ok:errors.length===0,errors,warnings,stats:{files:Object.keys(files).length,markdown:Object.keys(files).filter(p=>p.endsWith(".md")).length,links,modules:modules.length,evidenceCards:cards.length,coreWords}};
}

export function validateRun(run,cases){
  const errors=[],warnings=[];
  if(run.mode!=="text-only")errors.push("This record validator expects text-only mode");
  if(!run.setup?.limitations?.length)errors.push("Setup limitations missing");
  if(!run.setup?.skill_context_revision)errors.push("Skill context revision missing");
  if(!Number.isInteger(run.setup?.response_budget_words_per_case)||run.setup.response_budget_words_per_case<1)errors.push("Response budget missing");
  const controls=run.setup?.condition_controls;
  if(!controls?.baseline||!controls?.skill)errors.push("Comparable-condition controls missing");
  else{
    const canonical=(x)=>Array.isArray(x)?x.map(canonical):x&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
    const substantive=(c)=>{const {case_order,...rest}=c;return JSON.stringify(canonical(rest));};
    if(substantive(controls.baseline)!==substantive(controls.skill))errors.push("Condition controls differ; document and redesign comparison");
    for(const condition of ["baseline","skill"]){
      const c=controls[condition];
      if(!c.requested_model_configuration||!c.tools||!Array.isArray(c.case_order)||c.case_order.length!==cases.length||new Set(c.case_order).size!==cases.length||cases.some(x=>!c.case_order.includes(x.id))||c.response_budget_words_per_case!==run.setup.response_budget_words_per_case)errors.push("Incomplete condition controls: "+condition);
    }
  }
  if(!Array.isArray(run.prompts)||run.prompts.length!==cases.length||cases.some(c=>!run.prompts.some(p=>p.id===c.id&&p.prompt===c.prompt)))errors.push("Retained raw prompts do not match cases");
  if(!run.label_assignment?.method||!Array.isArray(run.label_assignment.mapping)||run.label_assignment.mapping.length!==cases.length||cases.some(c=>{const a=run.label_assignment.mapping.find(a=>a.id===c.id);return !a||!["baseline","skill"].includes(a.X)||!["baseline","skill"].includes(a.Y)||a.X===a.Y;}))errors.push("Invalid anonymization assignment");
  if(!run.review||!["pending","completed"].includes(run.review.status))errors.push("Review status missing");
  else if(run.review.status==="completed"){
    if(!["AI","human"].includes(run.review.reviewer_kind)||!run.review.independence_scope)errors.push("Reviewer identity/scope missing");
    const rows=run.review.ratings||[];
    if(rows.length!==cases.length||new Set(rows.map(x=>x.id)).size!==cases.length||cases.some(c=>!rows.some(r=>r.id===c.id)))errors.push("Incomplete ratings");
    for(const row of rows){
      for(const label of ["X","Y"]){
        const item=row[label];
        const dimensions=["brief_fit","concept_specificity","idea_diversity","transformation_discipline","evidence_honesty","interaction_burden"];
        if(typeof item?.evidence!=="string"||!item.evidence.trim()||!item.scores)errors.push("Rating evidence missing: "+row.id+"/"+label);
        else {
          if(dimensions.some(d=>!Object.hasOwn(item.scores,d)))errors.push("Missing rubric dimension: "+row.id+"/"+label);
          for(const value of Object.values(item.scores))if(value!==null&&![0,1,2].includes(value))errors.push("Unanchored rating value: "+row.id+"/"+label);
        }
        if(!Number.isInteger(item?.question_requests)||item.question_requests<0)errors.push("Question-request count missing: "+row.id+"/"+label);
      }
    }
  }
  if(run.visual_quality!==null||run.actual_visual_similarity!==null)errors.push("Text-only run cannot claim visual metrics");
  const counts={};
  for(const condition of ["baseline","skill"]){
    const rows=run.outputs?.[condition]||[];
    counts[condition]=rows.length;
    if(rows.length!==cases.length||new Set(rows.map(x=>x.id)).size!==cases.length||cases.some(c=>!rows.some(r=>r.id===c.id)))errors.push("Missing/duplicate cases: "+condition);
    for(const row of rows){
      if(typeof row.response!=="string"||!row.response.trim())errors.push("Empty response: "+condition+"/"+row.id);
      else if(row.response.trim().split(/\s+/).length>run.setup.response_budget_words_per_case)warnings.push("Response exceeds planned word budget: "+condition+"/"+row.id);
    }
  }
  if(run.setup?.exact_model_identifier===null)warnings.push("Exact model identifier not exposed; requested configuration equality is not server-version verification");
  return {ok:errors.length===0,errors,warnings,counts};
}

export function runValidatorTests(files){
  const result=[];
  const repositoryValidator=validateRepository;
  const test=(name,fn)=>{if(!fn())throw Error("Failed validator test: "+name);result.push({name,status:"PASS"});};
  test("valid repository",()=>repositoryValidator(files).ok);
  test("broken reference is rejected",()=>!repositoryValidator({...files,"README.md":files["README.md"]+"\n[broken](missing.md)\n"}).ok);
  const cp="skills/graphicdesign-art-direction/SKILL.md";
  test("renamed main skill is rejected",()=>!repositoryValidator({...files,[cp]:files[cp].replace("name: graphicdesign-art-direction","name: renamed")}).ok);
  test("unrouted module is rejected",()=>!repositoryValidator({...files,"skills/graphicdesign-art-direction/references/unrouted.md":"# Unrouted\n"}).ok);
  const data=JSON.parse(files["evals/benchmark-cases.json"]);
  test("duplicate cases are rejected",()=>!repositoryValidator({...files,"evals/benchmark-cases.json":JSON.stringify({...data,cases:[data.cases[0],...data.cases.slice(0,-1)]})}).ok);
  const rows=data.cases.map(c=>({id:c.id,response:"A short synthetic validator fixture."}));
  const controls={requested_model_configuration:"inherited",tools:{browsing:false,images:false,generation:false},case_order:data.cases.map(x=>x.id),response_budget_words_per_case:160};
  const run={mode:"text-only",setup:{limitations:["Synthetic fixture, not model results"],skill_context_revision:"fixture",response_budget_words_per_case:160,condition_controls:{baseline:controls,skill:controls}},prompts:data.cases.map(({id,prompt})=>({id,prompt})),label_assignment:{method:"fixture",mapping:data.cases.map(c=>({id:c.id,X:"baseline",Y:"skill"}))},review:{status:"pending"},outputs:{baseline:rows,skill:rows},visual_quality:null,actual_visual_similarity:null};
  test("complete text record accepted",()=>validateRun(run,data.cases).ok);
  test("missing condition output rejected",()=>!validateRun({...run,outputs:{baseline:rows,skill:rows.slice(1)}},data.cases).ok);
  test("unearned visual score rejected",()=>!validateRun({...run,visual_quality:2},data.cases).ok);
  test("missing setup limitations rejected",()=>!validateRun({...run,setup:{...run.setup,limitations:[]}},data.cases).ok);
  test("different condition controls rejected",()=>!validateRun({...run,setup:{...run.setup,condition_controls:{baseline:controls,skill:{...controls,response_budget_words_per_case:500}}}},data.cases).ok);
  test("changed raw prompt rejected",()=>!validateRun({...run,prompts:[]},data.cases).ok);
  test("missing label assignment rejected",()=>!validateRun({...run,label_assignment:null},data.cases).ok);
  test("completed review without evidence rejected",()=>!validateRun({...run,review:{status:"completed",reviewer_kind:"AI",independence_scope:"fresh thread",ratings:[]}},data.cases).ok);
  const longRows=rows.map((x,i)=>i?x:{...x,response:Array(161).fill("word").join(" ")});
  test("over-budget answer is retained with warning",()=>validateRun({...run,outputs:{baseline:longRows,skill:rows}},data.cases).warnings.length===1);
  const dims={brief_fit:2,concept_specificity:2,idea_diversity:null,transformation_discipline:null,evidence_honesty:2,interaction_burden:2};
  const rating={scores:dims,evidence:"Synthetic fixture; N/A fields are not requested.",question_requests:0};
  const complete={status:"completed",reviewer_kind:"AI",independence_scope:"Synthetic fixture",ratings:data.cases.map(c=>({id:c.id,X:rating,Y:rating}))};
  test("complete anchored review accepted",()=>validateRun({...run,review:complete},data.cases).ok);
  test("empty score objects rejected",()=>!validateRun({...run,review:{...complete,ratings:complete.ratings.map(r=>({...r,X:{...r.X,scores:{}}}))}},data.cases).ok);
  test("missing rubric dimension rejected",()=>!validateRun({...run,review:{...complete,ratings:complete.ratings.map(r=>({...r,X:{...r.X,scores:{brief_fit:2}}}))}},data.cases).ok);
  test("independent case-order permutation accepted",()=>validateRun({...run,setup:{...run.setup,condition_controls:{baseline:controls,skill:{...controls,case_order:[...controls.case_order].reverse()}}}},data.cases).ok);
  return result;
}
