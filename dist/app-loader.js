/* Load the study tools only after account verification. Scripts download together and execute in dependency order. */
(function(root){
 'use strict';
 const scripts=["game-system.js", "usage.js", "email-updates.js", "aos-beta.js", "core.js", "aeldari-data.js", "allies.js", "lessons.js", "activations.js", "list-builder.js", "admech-notes.js", "rule-notes.js", "rule-summaries.js", "aeldari-audit.js", "mechanics.js", "unit-profiles.js", "runtime-cache.js", "content.js", "personal-rules.js", "rule-reports.js", "report-ui.js", "report-picker.js", "study-cards.js", "practice.js", "practice-ui.js", "navigation.js", "dispositions.js", "workshop-loader.js", "onboarding.js", "import-review.js", "guide-print.js", "account-service.js", "account.js", "aos-coverage-data.js", "aos-unit-index.js", "aos-faction-selections.js", "aos-army-selections.js", "aos-list-core.js", "aos-import.js", "aos-lists.js", "aos-foundation-abilities.js", "aos-second-abilities.js", "aos-order-abilities.js", "aos-final-abilities.js", "aos-fourth-expansion.js", "aos-fifth-expansion.js", "aos-sixth-expansion.js", "aos-rule-overrides.js", "aos-guide-core.js", "aos-learning.js", "aos-guide.js", "aos-practice.js", "aos-practice-ui.js", "app.js", "cloud-lists.js"];
 let pending;
 root.loadWarPlannerApp=()=>{
  if(!pending)pending=new Promise((resolve,reject)=>{
   let remaining=scripts.length;
   const completed=()=>{if(--remaining===0)resolve();};
   for(const src of scripts){
    const script=document.createElement('script');script.src=src;script.async=false;
    script.onload=completed;
    script.onerror=()=>{if(src==='usage.js'||src==='email-updates.js')completed();else reject(Error('Could not load the app. Please reload the page and try again.'));};
    document.head.append(script);
   }
  });
  return pending;
 };
})(window);
