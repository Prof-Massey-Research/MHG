/* Coach mental health literacy survey: the portal's "Coach survey" tab.
 *
 * Holds the wording and layout only. NO RESULTS BELONG IN THIS FILE: it is
 * public to anyone who can open the site. Each organization's group totals live
 * in the survey_results table, where row level security returns only the
 * signed-in person's own organization. They are loaded by
 * scripts/dashboard/build_sql.py, which never shows a group under 5 coaches.
 */
(function () {
'use strict';

var ORDER=['info','prof','self','att'];
var DOMS={info:'Knowledge of how to seek mental health information',prof:'Knowledge of professional help available',self:'Knowledge of self-treatment',att:'Attitudes that promote recognition and appropriate help-seeking'};
/* Survey wording. Each group is labelled with the responses its percentage counts. */
var Q={
 info:[['% who agree or strongly agree',{AS:'I am confident that I know where to seek information about mental illness.',AT:'I am confident using the computer or telephone to seek information about mental illness.',AU:'I am confident attending face to face appointments to seek information about mental illness.',AV:'I am confident I have access to resources that I can use to seek information about mental illness.'}]],
 prof:[['% who said likely or very likely',{AP:'Cognitive Behavior Therapy (CBT) is a therapy based on challenging negative thoughts and increasing helpful behaviors.',AQ:'A mental health professional could break confidentiality if you are at immediate risk of harm to yourself or others.'}],
       ['% who said unlikely or very unlikely',{AR:'A mental health professional could break confidentiality if your problem is not life-threatening and they want to assist others to better support you.'}]],
 self:[['% who said helpful or very helpful',{AN:'To improve their quality of sleep, if someone is having difficulties managing their emotions.'}],
       ['% who said unhelpful or very unhelpful',{AO:'To avoid all activities or situations that made them feel anxious, if someone is having difficulties managing their emotions.'}]],
 att:[['% who disagree or strongly disagree',{AW:'People with a mental illness could snap out of it if they wanted.',AX:'A mental illness is a sign of personal weakness.',AY:'A mental illness is not a real medical illness.',AZ:'People with a mental illness are dangerous.',BA:'It is best to avoid people with a mental illness so that you don’t develop this problem.',BB:'If I had a mental illness I would not tell anyone.',BC:'Seeing a mental health professional means you are not strong enough to manage your own difficulties.',BD:'If I had a mental illness, I would not seek help from a mental health professional.',BE:'I believe treatment for a mental illness, provided by a mental health professional, would not be effective.'}],
      ['% who are probably or definitely willing to…',{BF:'Move next door to someone with a mental illness',BG:'Spend an evening socializing with someone with a mental illness',BH:'Make friends with someone with a mental illness',BI:'Have someone with a mental illness start working closely with you on a job',BJ:'Have someone with a mental illness marry into your family',BK:'Vote for a politician if you knew they had suffered a mental illness',BL:'Employ someone if you knew they had a mental illness'}]]};
/* Text copied from the guideline pages. Which guideline shows depends on the scores: see recs(). */
var STEPS=[
 {g:'Guideline 4',t:'Require mental health literacy training for coaches',l:['All coaches complete mental health literacy training before beginning their roles or within their first season.','Provide refresher training every 2–3 years, plus brief annual updates on new resources or policy changes.'],a:[['Mental Health Literacy Training','guidelines/mental-health-literacy.html']]},
 {g:'Guideline 6',t:'Identify local mental health resources',l:['Maintain an updated list of local crisis hotlines, mobile crisis teams, licensed mental health professionals willing to consult, hospitals with psychiatric emergency services, and community-based crisis response programs.'],a:[['Mapping Your Referral Network','toolbox/referral-network.html'],['Provider List Template (Excel)','assets/files/youth-mental-health-provider-list.xlsx']]},
 {g:'Guideline 6',t:'Make the information easily accessible to families and athletes',l:['Include the directory in preseason packets for parents/guardians and in coach onboarding materials.','Review contact details at least annually — numbers and providers change.'],a:[['Bathroom Stall Poster','toolbox/bathroom-poster.html'],['Website “Get Help” Widget','toolbox/get-help-widget.html']]}];
var ENDS={info:['Not confident','Very confident'],prof:['Low knowledge','High knowledge'],self:['Low knowledge','High knowledge'],att:['Negative attitudes','Positive attitudes']};
/* Will's rule, 2026-12-18. Uses the score as displayed, so a 4.0 on screen is never treated as below 4. */
var RULE=[{g:'Guideline 6',n:'Locating Resources & Services',k:['info','prof']},{g:'Guideline 4',n:'Mental Health Literacy Training',k:['self','att']}];
var TEAM='All of your scores are 4 or higher. Work with the MHG team to determine your next steps.';
function recs(d){return RULE.map(function(r){return {g:r.g,n:r.n,low:r.k.filter(function(k){return d.dom[k]<4}),s:STEPS.filter(function(s){return s.g===r.g})}}).filter(function(r){return r.low.length})}
function why(r){return 'Recommended because your score is below 4 for '+r.low.map(function(k){return DOMS[k].charAt(0).toLowerCase()+DOMS[k].slice(1)}).join(' and ')+'.'}
function notes(){return '<section class="portal-section"><h2>About these results</h2><ul class="cs-notes"><li>Scores are averages on a scale of 1 to 5. A 1 is the lowest possible score and a 5 is the highest. Higher scores mean greater mental health literacy. There is no pass mark.</li><li>Results are shown only for groups of 5 or more coaches, and single questions only for 10 or more, to protect privacy. Please do not try to work out who said what.</li><li>Questions are from the Mental Health Literacy Scale (O’Connor &amp; Casey, 2015). The survey included four of its six areas. Questions with four response choices were converted to the 5-point scale, and negatively worded questions were reverse-scored.</li></ul></section>'}

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function bar(w,label,name){return '<div class="cs-bar" role="img" aria-label="'+esc(name)+'"><div class="cs-bar__fill" style="width:'+w+'%"></div><span class="cs-bar__val">'+label+'</span></div>'}
function score(k,v){return '<div>'+bar((v-1)/4*100,v.toFixed(1),DOMS[k]+': average '+v.toFixed(1)+' on a scale of 1 to 5')+'<div class="cs-ends"><span>1 = '+ENDS[k][0]+'</span><span>5 = '+ENDS[k][1]+'</span></div></div>'}
var AX='<div class="cs-axrow" aria-hidden="true"><span></span><div class="cs-ax"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div></div>';

function steps(d){
  var R=recs(d);
  return '<section class="portal-section"><h2>Recommended next steps</h2>'+(R.length?R.map(function(r){
    return '<h3 class="cs-guide">'+esc(r.g+': '+r.n)+'</h3><p class="muted cs-why">'+why(r)+'</p><div class="cs-acts">'+r.s.map(function(s){
      return '<div class="cs-act"><h4>'+s.t+'</h4><ul>'+s.l.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><p>'+
        s.a.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>'}).join(' &nbsp;&middot;&nbsp; ')+'</p></div>'}).join('')+'</div>'}).join('')
    :'<p style="max-width:62ch">'+TEAM+'</p>')+'</section>';
}

/* The row from the database, as numbers. Null if it is not usable. */
function clean(x){
  if(!x||!x.dom||!(+x.n>=5))return null;
  var d={n:+x.n,dom:{},item:null},ok=true;
  ORDER.forEach(function(k){d.dom[k]=+x.dom[k];if(!(d.dom[k]>=1&&d.dom[k]<=5))ok=false});
  if(!ok)return null;
  if(x.item&&d.n>=10){
    d.item={};Object.keys(x.item).forEach(function(c){d.item[c]=+x.item[c]});
    d.trained=+x.trained;d.head=+x.head;d.exp=+x.exp;
  }
  return d;
}

function screen(d,wave){
  var det=!!d.item;
  function stat(v,l){return '<div><b>'+v+'</b>'+l+'</div>'}
  return '<p class="eyebrow">Coach survey &middot; '+esc(wave)+'</p><h1>Coach mental health literacy</h1>'+
    '<div class="cs-who">'+stat(d.n,'coaches answered')+(det?stat(d.trained+'%','have completed formal mental health training')+stat(d.head+'%','are head coaches')+stat(d.exp+'%','have coached 11 years or more'):'')+'</div>'+
    '<p style="margin:1.5rem 0 0"><button class="btn btn--ghost btn--sm" type="button" data-print>Print one-page summary</button></p>'+
    '<section class="portal-section"><h2>Your results</h2><p class="muted" style="font-size:.9rem;max-width:62ch">Average score in each area, from 1 to 5. '+
    (det?'Open an area to see its questions.':'Single questions are not shown for groups under 10, to protect privacy.')+'</p>'+AX+
    ORDER.map(function(k){
      var row='<h3>'+DOMS[k]+'</h3>'+score(k,d.dom[k]);
      if(!det)return '<div class="cs-dom cs-dom--flat"><div class="cs-sum">'+row+'</div></div>';
      return '<details class="cs-dom"><summary class="cs-sum">'+row+'</summary><div class="cs-items">'+Q[k].map(function(g){
        return '<p class="cs-grp">'+g[0]+'</p>'+Object.keys(g[1]).map(function(c){
          return '<div class="cs-it"><div>'+g[1][c]+'</div>'+bar(d.item[c],d.item[c]+'%',d.item[c]+g[0].slice(1))+'</div>'}).join('')}).join('')+'</div></details>'}).join('')+
    '</section>'+steps(d)+notes();
}

/* What the print button produces. Hidden on screen. */
function sheet(org,d,wave){
  return '<div class="cs-page printonly"><p class="eyebrow">Coach mental health literacy &middot; '+esc(wave)+'</p><h1>'+esc(org)+'</h1><p>'+d.n+' coaches answered.'+
    (d.item?' '+d.trained+'% have completed formal mental health training.':'')+'</p><h2>Average scores, 1 to 5</h2>'+AX+
    ORDER.map(function(k){return '<div class="cs-row"><div>'+DOMS[k]+'</div>'+score(k,d.dom[k])+'</div>'}).join('')+'<h2>Recommended next steps</h2>'+
    (recs(d).map(function(r){return '<p><b>'+esc(r.g+': '+r.n)+'.</b> '+why(r)+'</p><ul>'+r.s.map(function(s){return '<li><b>'+s.t+'.</b> '+s.l.join(' ')+'</li>'}).join('')+'</ul>'}).join('')||'<p>'+TEAM+'</p>')+
    '<p class="cs-foot">Higher scores mean greater mental health literacy. There is no pass mark. Four of the six areas of the Mental Health Literacy Scale (O\u2019Connor &amp; Casey, 2015), converted to a 5-point scale. Mental Health Guidelines for Youth Sport.</p></div>';
}

function message(text){return '<p class="eyebrow">Coach survey</p><h1>Coach mental health literacy</h1><p class="lede" style="max-width:56ch">'+text+'</p>'}

window.MHG_COACH_SURVEY={
  key:'coach-survey',
  /* survey: {wave, data}, null when there are no results, or {error:true}. */
  view:function(org,survey){
    if(survey&&survey.error)return message('Your survey results could not be loaded. Reload the page to try again.');
    var d=survey&&clean(survey.data);
    if(!d)return message('There are no results to show yet. They appear here once at least 5 of your coaches have completed the survey.');
    return '<div class="noprint">'+screen(d,survey.wave)+'</div>'+sheet(org,d,survey.wave);
  }
};
}());
