/* Public release notes, shared by signed-in and signed-out visitors. */
(function(root){
 'use strict';
 const version='1.1.0';
 const entries=[{date:'2026-12-25',label:'December 25, 2026',version,title:'Age of Sigmar beta is live!',items:[
  ['Age of Sigmar beta','You can now join the AoS beta from the homepage! Build or import army lists, follow Guided Play and try practice quizzes across 25 factions. Lists save to your account. It’s still a beta, so please send feedback if something looks off.'],
  ['Happy holidays!','Merry Christmas if you celebrate, and happy holidays to everyone! Thanks for being here and helping make Learn Your Rules better.']
 ]},{date:'2026-12-22',label:'December 22, 2026',version:'1.0.2',title:'Core Rules practice is here',items:[
  ['Performance improvements','Made a few behind-the-scenes improvements to help the site load more efficiently.'],
  ['Core Rules quiz','You can now practise the core rules without an army list. Pick from 56 questions on keywords, core Stratagems, tabletop situations and rules that are easy to mix up. Every answer has an explanation and a source link, and you can retry the ones you missed.']
 ]},{date:'2026-12-16',label:'December 16, 2026',version:'1.0.2',title:'Google sign-in is here',items:[
  ['Google sign-in','You can now sign in with Google! Already have an account? Connect Google from My Account to keep using your saved lists and rules.']
 ]},{date:'2026-12-14',label:'December 14, 2026',version:'1.0.1',title:'More allies for your Knights',items:[
  ['Imperial Knights','Running Questor Forgepact? You can now add Tech-Priest Dominus, Tech-Priest Manipulus, Skitarii Marshal, Rangers and Vanguard to your list.'],
  ['Chaos Knights','Iconoclast Fiefdom now lets you bring Cultists, Traitor Guard and other Damned units, including eligible Legends. Both detachments bring along the allies’ datasheets, abilities and attachment options, with reminders for the 500-point limit.']
 ]},{date:'2026-12-13',label:'December 13, 2026',version:'1.0.1',title:'Updated stats, easier imports and quiz fixes',items:[
  ['Updated unit stats','Checked unit profiles across every supported faction, starting with Custodes, and corrected older values used in practice quizzes. Saves that only work in certain situations and minimum movement values won’t show up as simple number questions.'],
  ['GW app imports','Fixed GW app lists that use dots for thousands, like 1.500 points. Attached units, detachments and enhancements now come through correctly in that format too.'],
  ['Fewer quiz giveaways','Quiz clues now hide shortened unit names and aliases too, so a mention of “Stormhawk” won’t hand you the answer. The full wording is still there after you answer.'],
  ['Color-coded PDFs','Printed guides now use colored rule-type labels and borders, making abilities, stratagems and other rules easier to tell apart. White backgrounds keep things easy on the printer.']
 ]},{date:'2026-12-12',label:'December 12, 2026',version:'1.0.1',title:'Knights, Legends and old favourites',items:[
  ['Legends units','Legends are here! Add old favourites to your lists and find their rules in Guided Play. They have a gold Legends tag so they’re easy to spot.'],
  ['Legends practice','Want to quiz yourself on Legends too? Tick Include Legends units in practice setup. It’s off by default and works for your lists, whole factions and opponent practice.'],
  ['A note on older rules','Some Legends wording hasn’t kept up with the main rules. We’ve checked the abilities and attachment options, added notes where the published wording is confusing, and left a few source gaps flagged rather than guessing.'],
  ['Allied Knights','You can now add Imperial Knights to your Imperial lists and Chaos Knights to your Chaos lists. Search for them when adding units, or import a list that includes them. Their own datasheets and abilities come along too.']
 ]},{date:'2026-12-11',label:'December 11, 2026',version:'1.0.0',title:'Guide improvements, report updates and performance refinements',items:[
  ['Chaos Space Marines','Add allied Chaos Daemons through unit search or list import. Allies use their Daemons datasheets and abilities, with Daemonic Pact reminders for points, Battleline requirements, Warlord restrictions, and enhancements.'],
  ['Genestealer Cults','Cult Ambush now has one full reference under Any time this phase, with short, action-based Movement reminders for reserves arrivals, checking markers, and returning units through surviving markers.'],
  ['Clearer Army-rule Reminders','Reviewed 88 faction army-rule entries and streamlined 13 multi-part rules. Full references stay under Any time this phase, with short action-based reminders for the relevant steps, including Observer selection, Gate of Infinity arrivals, Orders, Miracle dice, Pain tokens, and War Cry. Workshop rules and practice quiz timings are unchanged.'],
  ['My Reports & Admin Replies','My Account now includes your rule reports and general feedback, with their current status and any admin reply. Admins can add a reply when approving or rejecting a rule report, or when updating feedback. Reports and replies remain private to the submitter and admins.'],
  ['Site-wide Performance Improvements','Behind-the-scenes updates improve loading speed and reliability across the site.']
 ]},{date:'2026-12-10',label:'December 10, 2026',version:'1.0.0',title:'Learn Your Rules: new name, more ways to learn',items:[
  ['December Rules Update','Faction and core rules are up to date with the December update, with practice quiz content and timing aligned to the revised rules.'],
  ['Learn Your Rules (LYR)','WarPlanner is now Learn Your Rules, with a new lyre-and-sword logo, favicon, and learnyourrules.com address. A big thank-you to Molly for helping with the name!'],
  ['Simpler Homepage & Navigation','Large shortcuts for Guided Play, My Army Lists, Practice Quiz, and My Rules; Getting Started above the shortcuts; dismissible update announcements; and a cleaner sidebar. The header now shows the supported 40K rules edition.'],
  ['Private Homebrew Content','Create custom rules, units, and detachments that belong only to your account. Use custom units and detachments in lists, assign rules to them, and optionally include custom rules in practice quizzes.'],
  ['Guided Play Settings','Show or hide custom rulesets alongside the existing rule-type filters. Settings now open in a scrollable dialog that fits mobile screens, with changes applied through Reload Guide.'],
  ['Clearer Printable Guides','Printer-friendly guide checklists include unit names, rule names, and rule types such as abilities, stratagems, and enhancements.'],
  ['Expanded Getting Started','An eight-topic walkthrough covers army setup, guide modes and settings, practice, custom content, printing, and support, with topic shortcuts.']
 ]},{date:'2026-11-17',label:'November 16–17, 2026',title:'Learn Your Rules feature updates',items:[
  ['Learn to Play','Step-by-step core rules alongside your army’s abilities, with examples, quick questions, and collapsible explanations.'],
  ['Smoother Game Guide','Faster loading and swiping, optional empty-step skipping, an “Any time” rules section, and improved progress saving.'],
  ['More Guide Control','Settings before starting, rule-type filters, a collapsible phase overview, and optional disposition matchup reminders.'],
  ['Better Practice','Opponent faction and detachment quizzes, ability descriptions in answer choices, and redacted unit names to prevent giveaways.'],
  ['Improved Army Lists','Clearer import warnings, grouped factions and units, detachment-specific dispositions, unit duplication, and confirmation when adding units.'],
  ['Print & Save','Export a compact guide checklist for printing, saving as PDF, or viewing offline.'],
  ['Easier Getting Started','A welcome walkthrough with shortcuts to lists, practice, and guided play, plus password confirmation at signup.'],
  ['Better Rules & Feedback','More accurate rule matching, source and timing corrections, searchable rule reporting, and improved admin review tools.'],
  ['Visual Polish','Updated logo and favicon, simpler rule cards, aligned controls, and the restored dark theme.']
 ]}];
 const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function render(){return `<header class="changelog-header"><div><h2 id="changelog-title">Changelog</h2><p class="changelog-current-version">Current version: v${e(version)}</p></div><button type="button" class="icon-button" data-close-changelog aria-label="Close changelog" autofocus>×</button></header>${entries.map(entry=>`<article class="changelog-entry"><time datetime="${e(entry.date)}">${e(entry.label)}</time>${entry.version?`<span class="changelog-version">v${e(entry.version)}</span>`:''}<h3>${e(entry.title)}</h3><ul>${entry.items.map(([name,description])=>`<li><strong>${e(name)}:</strong> ${e(description)}</li>`).join('')}</ul></article>`).join('')}`;}
 if(typeof module!=='undefined'&&module.exports){module.exports={entries,render,version};return;}
 let dialog=null;
 function open(){if(!dialog){dialog=document.createElement('dialog');dialog.className='changelog-dialog';dialog.setAttribute('aria-labelledby','changelog-title');dialog.innerHTML=render();document.body.append(dialog);}if(!dialog.open)dialog.showModal();}
 document.addEventListener('click',event=>{if(event.target.closest?.('[data-open-changelog]')){event.preventDefault();open();}else if(event.target.closest?.('[data-close-changelog]'))dialog?.close();});
 root.WarPlannerChangelog={open};
})(typeof window!=='undefined'?window:globalThis);
