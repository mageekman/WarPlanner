(function(root){
  'use strict';
  const phases=['Command','Movement','Shooting','Charge','Fight'];
  const roster=[['Asurmen',135,'leader','1'],['Dire Avengers',70,'bodyguard','1'],['Jain Zar',105,'leader','2'],['Howling Banshees',85,'bodyguard','2'],['Autarch',85,'leader','3'],['Howling Banshees',85,'bodyguard','3'],['Avatar of Khaine',250],['Eldrad Ulthran',120],['Wave Serpent',115],['Dark Reapers',95],['Dark Reapers',95],['Falcon',130],['Fire Dragons',110],['Fire Dragons',110],['Swooping Hawks',95],['Swooping Hawks',95],['War Walkers',80],['Warp Spiders',105]];
  const sample={name:'Aspect Host',faction:'Aeldari',detachment:'Aspect Host',disposition:'Priority Assets',points:1965,limit:2000,version:'v2.8.1 (149) · Data v995',units:roster.map(([name,points,role,group],i)=>({id:'sample-'+i,name,points,role:role||'',group:group||'',details:name==='Autarch'?['Enhancement: Aspect of Murder']:name==='Eldrad Ulthran'?['Warlord']:[]}))};
  const normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  function resolveDetachmentNames(names,available=[],{knownOnly=false}={}){
    const canonical=name=>available.find(d=>normalize(d.name||d)===normalize(name)),display=d=>d.name||d;
    const resolved=[];
    for(const raw of names){
      const name=String(raw).replace(/^Detachments?\s*:\s*/i,'').replace(/\s*\([^)]*\bDetachment Points?\b[^)]*\)/gi,'').trim();if(!name||/^Detachments?$/i.test(name))continue;
      const exact=canonical(name);if(exact){resolved.push(display(exact));continue;}
      let parts=name.split(/\s*(?:[,;+\/|]|\s&\s)\s*/).filter(Boolean);
      if(parts.length===1){const and=name.split(/\s+and\s+/i);if(and.length>1&&and.every(canonical))parts=and;}
      if(parts.length>1)parts=parts.map(part=>part.replace(/^and\s+/i,''));
      if(knownOnly&&!parts.every(canonical))parts=[name];
      resolved.push(...parts.map(part=>canonical(part)?display(canonical(part)):part.trim()));
    }
    return [...new Map(resolved.filter(Boolean).map(name=>[normalize(name),name])).values()];
  }
  function listForgeText(text){
    // ListForge puts roster metadata in the title and may flatten indentation into spaces.
    const source=text.replace(/&#(?:x20|32);|&nbsp;/gi,' ').replace(/\r/g,'').replace(/\\(?=\s*(?:\n|$))/g,'').trimStart(),header=source.match(/^(?:\d+[.)]\s+)?(.+?)\s*\(([\d,]+)\s+(?:points?|pts\.?)\)/i);
    if(!header)return null;
    const parts=header[1].split(/\s+[-–—]\s+/);if(parts.length<4)return null;
    const [faction,disposition,detachments]=parts.slice(-3),name=parts.slice(0,-3).join(' - ');
    const categories='Attached Units?|Epic Hero(?:es|s)?|Characters?|Battle ?line|Infantry|Mounted|Beasts?|Monsters?|Vehicles?|Dedicated Transports?|Other Datasheets|Fortifications?|Aircraft|Swarms?';
    const body=source.slice(header[0].length).replace(/[\u00a0\t]/g,' ').replace(/[ ]{2,}/g,'\n')
      .replace(new RegExp('(?:^|\\n)\\s*\\d+[.)]\\s*(?=(?:'+categories+'):)', 'gi'),'\n')
      .replace(new RegExp('(^|\\n|\\s)('+categories+'):\\s*','gi'),'\n$2:\n').replace(/[•●]/g,'\n• ');
    const lines=[name+' ('+header[2]+' points)',faction,'Detachments: '+detachments,disposition];let attached=false,members=[],group=0;
    for(const raw of body.split('\n')){
      const line=raw.trim();if(!line)continue;
      if(new RegExp('^(?:'+categories+'):$','i').test(line)){
        attached=/^Attached Units?:$/i.test(line);members=[];lines.push('OTHER DATASHEETS');continue;
      }
      const unit=line.match(/^(.+?)\s*\(([\d,]+)\s+(?:points?|pts\.?)\)$/i);
      if(unit&&!/^[•●]/.test(line)){
        if(attached&&unit[1].includes('+')){members=unit[1].split(/\s*\+\s*/).map(normalize);lines.push('Attached Unit '+(++group));continue;}
        if(members.length&&!members.includes(normalize(unit[1]))){members=[];lines.push('OTHER DATASHEETS');}
        lines.push(unit[1]+' ('+unit[2]+' points)');
        if(members.length)lines.push('Attached as: '+(normalize(unit[1])===members[0]?'Leader':'Bodyguard'));
      }else lines.push(line.replace(/^([•\s]*)E:\s*/i,'$1Enhancement: '));
    }
    return lines.join('\n');
  }
  function shortText(text,options={}){
    const lines=text.replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean),header=lines[0]?.split(/\s+[-–—]\s+/);
    if(!header||header.length<3||!['xenos','imperium','chaos'].includes(normalize(header[0]))||/\([\d,]+\s*(?:pts?\.?|points?)\)/i.test(lines[0]))return null;
    const faction=header[1],detachment=header.slice(2).join(' - '),unitPattern=/^(?:(\d+)x\s+)?(.+?)\s*\(([\d,]+)\s*(?:pts?\.?|points?)\)(?::\s*(.*))?$/i;
    const disposition=lines[1]&&!unitPattern.test(lines[1])?lines[1]:'',body=lines.slice(disposition?2:1),units=[];let total=0,unmatched=false;
    const same=options.factionMatches||((a,b)=>normalize(a)===normalize(b)),enhancements=(options.enhancements||[]).filter(e=>!e.faction||same(e.faction,faction));
    for(const line of body){
      const m=line.match(unitPattern);if(!m)throw Error('Could not read a unit line in this short export: '+line+'. Paste the complete text export and review its formatting.');
      const cost=Number(m[3].replace(/,/g,''));total+=cost;units.push(m[2].trim()+' ('+cost+' points)');if(m[1])units.push('Model count: '+m[1]);
      for(const selection of (m[4]||'').split(/,\s*/).map(s=>s.trim()).filter(Boolean)){
        if(/^Warlord$/i.test(selection)){units.push('Warlord');continue;}
        const name=selection.replace(/^Enhancement:\s*/i,'').replace(/\s*\(Upgrade\)$/i,'').trim(),known=enhancements.find(e=>normalize(e.name)===normalize(name));
        if(known||/^Enhancement:/i.test(selection)||/\(Upgrade\)$/i.test(selection))units.push('Enhancement: '+(known?.name||name));
        else{units.push(selection);unmatched=true;}
      }
    }
    if(!units.length)throw Error('No units found in the short export. Paste the complete text export.');
    const warnings=['This short export has no army title or declared total. A list name was generated and '+total+' points were calculated from its unit entries; there is no independent header total to check.'];
    if(unmatched)warnings.push('Some inline selections were kept as details because they were not recognised as enhancements. Review those selections in the list editor.');
    return {text:[faction+' imported list ('+total+' points)',faction,'Detachments: '+detachment,...(disposition?[disposition]:[]),...units].join('\n'),version:'New Recruit short text export',warnings};
  }
  function newRecruitText(text,options={}){
    const lines=text.replace(/\r/g,'').split('\n'),header=lines.findIndex(l=>/^.+?\s*\([\d,]+\s*(?:points?|pts?)\)$/i.test(l.trim()));
    // This export has an ordinary roster header, unlike the + FACTION KEYWORD form.
    if(header<0||!lines.some(l=>/^Char\d+:\s*\d+x\s+/i.test(l.trim()))||!lines.some(l=>/^Created with newrecruit\.eu\b/i.test(l.trim())))return null;
    const unitPattern=/^(?:(Char\d+):\s*)?(\d+)x\s+(.+?)\s*\(([\d,]+)\s*(?:pts?\.?|points?)\)(?::\s*(.*))?$/i;
    const first=lines.findIndex(l=>unitPattern.test(l.trim()));if(first<=header)return null;
    const metadata=lines.slice(header+1,first).map(l=>l.trim()).filter(Boolean),chapter=normalize(metadata[0])==='spacemarines'&&/^(?:Ultramarines|Blood Angels|Dark Angels|Space Wolves|Black Templars|Deathwatch|Imperial Fists|Iron Hands|Raven Guard|Salamanders|White Scars)$/i.test(metadata[1]||'')?metadata[1]:null;
    const out=[lines[header].trim(),...(chapter?metadata.slice(1):metadata)],entries=[];let current=null;
    for(const raw of lines.slice(first)){
      const line=raw.trim();if(/^Created with newrecruit\.eu\b/i.test(line))break;if(!line)continue;
      const m=unitPattern.exec(line);
      if(m){current={name:m[3].trim(),relations:[]};entries.push(current);out.push(current.name+' ('+m[4]+' points)','Model count: '+m[2]);if(m[5]){out.push(m[5]);if(/(?:^|,\s*)Warlord(?:,|$)/i.test(m[5]))out.push('Warlord');for(const selection of m[5].split(/,\s*/)){const name=selection.replace(/^Enhancement:\s*/i,'').replace(/\s*\(Upgrade\)$/i,'').trim(),known=(options.enhancements||[]).find(e=>normalize(e.name)===normalize(name)&&(!e.faction||(options.factionMatches||((a,b)=>normalize(a)===normalize(b)))(e.faction,chapter||metadata[0])));if(known||/^Enhancement:/i.test(selection))out.push('Enhancement: '+(known?.name||name));}}continue;}
      if(!current)continue;
      const relation=line.match(/^(Leading|Supporting|Attached to)\s+(.+)$/i);
      if(relation)current.relations.push({kind:relation[1].toLowerCase(),target:relation[2].trim()});
      out.push(line.replace(/^(Enhancement:\s*.+?)\s*\(\+?[\d,]+\s*pts?\.?\)$/i,'$1'));
    }
    return {text:out.join('\n'),entries,version:lines.find(l=>/^Created with newrecruit\.eu\b/i.test(l.trim()))?.trim().replace(/^Created with /i,''),chapter};
  }
  function connectNewRecruit(units,entries,warnings){
    const matches=target=>{const m=target.match(/^(.*?)\s*\[(\d+)\]$/),name=m?m[1]:target,found=units.filter(u=>normalize(u.name)===normalize(name));return m?[found[Number(m[2])-1]].filter(Boolean):found;};
    const proposed=[];
    for(let i=0;i<entries.length;i++){
      const leader=units[i],forward=entries[i].relations.filter(r=>r.kind!=='attached to'),reverse=[];
      for(let j=0;j<entries.length;j++)if(entries[j].relations.some(r=>r.kind==='attached to'&&matches(r.target).length===1&&matches(r.target)[0]===leader))reverse.push(units[j]);
      if(!forward.length&&!reverse.length)continue;
      const candidates=forward.map(r=>matches(r.target));let body;
      if(reverse.length===1&&candidates.every(c=>c.includes(reverse[0])))body=reverse[0];
      else if(!reverse.length&&candidates.length&&candidates.every(c=>c.length===1&&c[0]===candidates[0][0]))body=candidates[0][0];
      if(!body||body===leader){warnings.push('Could not confidently match the attachment for '+leader.name+'. Review it in the list editor.');continue;}
      proposed.push({leader,body,role:forward.some(r=>r.kind==='supporting')?'support':'leader'});
    }
    for(const link of proposed){
      if(proposed.some(other=>other.leader===link.body||other.body===link.leader)){warnings.push('Conflicting attachment for '+link.leader.name+'. Review it in the list editor.');continue;}
      const group='attached-'+link.body.id;link.body.group=group;link.body.role='bodyguard';link.leader.group=group;link.leader.role=link.role;
    }
    for(let i=0;i<entries.length;i++)for(const r of entries[i].relations.filter(r=>r.kind==='attached to'))if(!proposed.some(p=>p.body===units[i]&&matches(r.target).includes(p.leader)))warnings.push('Could not confidently match “Attached to '+r.target+'” for '+units[i].name+'. Review it in the list editor.');
  }
  function compatibleText(text){
    const lines=text.replace(/\r/g,'').split('\n'),clean=line=>line.trim().replace(/^\+\s*/,'').replace(/\s*\+$/,'').trim();
    const structured=lines.some(l=>/^FACTION KEYWORD\s*:/i.test(clean(l))),bracket=lines.map(l=>l.trim()).find(l=>/^\+\+.*\[[^\]]*\d[\d,]*\s*pts?[^\]]*\].*\+\+$/i.test(l)&&!/Total:/i.test(l));
    if(!structured&&!bracket)return null;
    let title='Imported army',faction='',detachment='',points='',version=structured?'New Recruit-style text export':'BattleScribe-style text export';
    if(structured){
      faction=clean(lines.find(l=>/^FACTION KEYWORD\s*:/i.test(clean(l)))||'').replace(/^FACTION KEYWORD\s*:\s*/i,'');
      detachment=clean(lines.find(l=>/^DETACHMENT\s*:/i.test(clean(l)))||'').replace(/^DETACHMENT\s*:\s*/i,'');
      points=(clean(lines.find(l=>/^TOTAL ARMY POINTS\s*:/i.test(clean(l)))||'').match(/([\d,]+)\s*pts?/i)||[])[1];
    }else{
      const header=bracket.match(/^\+\+\s*(.*?)\s*\[([^\]]+)\]/),total=header?.[2].match(/([\d,]+)\s*pts?/i),identity=header?.[1].match(/^(.*?)\s*\((.+)\)$/);
      points=total?.[1];title=identity?.[1]||header?.[1]||title;faction=identity?.[2]||'';
      detachment=(lines.map(clean).find(l=>/^Detachment(?: Choice)?\s*:/i.test(l))||'').replace(/^Detachment(?: Choice)?\s*:\s*/i,'');
    }
    if(!points||!faction)return null;
    faction=faction.split(/\s+-\s+/).at(-1).trim();
    const out=[title+' ('+points+' points)',faction,'Detachments: '+(detachment||'Custom roster')];
    const size=lines.map(clean).join('\n').match(/(?:Battle Size:.*)?(Strike Force|Incursion|Onslaught)\s*\(([\d,]+)\s*(?:Point limit|points?|pts?)\)/i);if(size)out.push(size[1]+' ('+size[2]+' points)');
    const enhancements=new Map(),warlord=(lines.map(clean).find(l=>/^WARLORD:/i.test(l))||'').match(/Char\d+/i)?.[0]?.toLowerCase();
    for(const line of lines.map(clean)){const m=line.match(/^ENHANCEMENT:\s*(.+?)\s*\(on\s+(Char\d+):[^)]*\)$/i);if(m){const key=m[2].toLowerCase();if(!enhancements.has(key))enhancements.set(key,[]);enhancements.get(key).push(m[1]);}}
    let hasUnit=false;
    for(const raw of lines){
      const line=raw.trim();if(!line||/^[+]/.test(line)||/^(?:FACTION KEYWORD|DETACHMENT|TOTAL ARMY POINTS|WARLORD|ENHANCEMENT|NUMBER OF UNITS|SECONDARY|Created with|Battle Size|Detachment Choice)\s*:/i.test(line))continue;
      if(/^(?:[.•●-]|\s)/.test(raw)){if(hasUnit)out.push('• '+line.replace(/^[.•●-]\s*/,''));continue;}
      const unit=line.match(/^(?:(Char\d+):\s*)?(?:(\d+)x\s+)?(.+?)\s*(?:\[([^\]]+)\]|\(([\d,]+)\s*(?:pts?\.?|points?)\))(?::\s*(.*))?$/i);
      const cost=unit?.[4]?.match(/(?:^|,\s*)([\d,]+)\s*pts?\b/i)?.[1]||unit?.[5];
      if(unit&&cost&&!/^(?:Total|Configuration|Battle Size)$/i.test(unit[3])){
        hasUnit=true;out.push(unit[3].trim()+' ('+cost+' points)');if(unit[2])out.push('Model count: '+unit[2]);if(unit[6]){out.push(unit[6]);if(/(?:^|,\s*)Warlord(?:,|$)/i.test(unit[6]))out.push('Warlord');const enhancement=unit[6].match(/Enhancement:\s*([^,]+)/i);if(enhancement)out.push('Enhancement: '+enhancement[1].trim());}
        const ref=unit[1]?.toLowerCase();if(ref===warlord)out.push('Warlord');for(const name of enhancements.get(ref)||[])out.push('Enhancement: '+name);
      }else if(hasUnit)out.push(line);
    }
    return {text:out.join('\n'),version};
  }
  function parseArmy(text,options={}){
    const originalExport=text;
    // GW exports localise thousands separators; normalize point values before format detection.
    text=text.replace(/(\(\s*)(\d{1,3}(?:[., \u00a0\u202f]\d{3})+)(?=\s*(?:points?|pts\.?)\))/gi,(_match,start,value)=>start+value.replace(/[., \u00a0\u202f]/g,''));
    text=text.replace(/&#(?:x20|32);|&nbsp;/gi,' ').replace(/\\(?=\r?\n|$)/g,'');const battleBase=/^Exported with BattleBase\b/im.test(text),compatible=newRecruitText(text,options)||shortText(text,options)||compatibleText(text),listForge=compatible?null:listForgeText(text);if(compatible)text=compatible.text;else if(listForge)text=listForge;
    text=text.replace(/\(([\d,]+)\s*(?:pts?\.?|points?)\)/gi,'($1 points)');
    const lines=text.replace(/\r/g,'').split('\n');const units=[];const warnings=[...(compatible?.warnings||[])];let current=null,group='';let first=-1,firstUnit=-1;
    for(let i=0;i<lines.length;i++){
      const line=lines[i].trim();if(!line)continue;
      if(/^Exported with\b|^View this roster on\b/i.test(line)){current=null;group='';continue;}
      if(/^Attached Unit\s+\d+$/i.test(line)){group=line.match(/\d+/)[0];current=null;continue;}
      if(/^[A-Z][A-Z\s]+$/.test(line)&&line.length>3){group='';current=null;continue;}
      const m=!/^[•●.]/.test(line)&&line.match(/^(.+?)\s*\(([\d,]+)\s+points?\)$/i);
      if(m){
        if(first<0){first=i;continue;}
        if(/^(Strike Force|Incursion|Onslaught|Combat Patrol)$/i.test(m[1]))continue;
        if(firstUnit<0)firstUnit=i;
        current={id:'import-'+units.length,name:m[1],points:Number(m[2].replace(/,/g,'')),group,role:'',details:[]};units.push(current);continue;
      }
      if(current){const count=line.match(/^Model count:\s*(\d+)$/i);if(count)current.modelCount=Number(count[1]);const role=line.match(/Attached as:\s*(Leader|Bodyguard|Support)/i);if(role)current.role=role[1].toLowerCase();current.details.push(line.replace(/^[•●◦\s]+/,'').replace(/^Enhancements\s*:\s*(.*?)(?:\s*\(Upgrade\))?$/i,'Enhancement: $1'));}
    }
    if(compatible?.entries)connectNewRecruit(units,compatible.entries,warnings);
    if(battleBase)for(const unit of units){const count=unit.name.match(/^(.+?)\s+x(\d+)$/i);if(count){unit.name=count[1];unit.modelCount=Number(count[2]);}}
    if(first<0||!units.length)throw new Error('No units found. Paste the full text export, including the army title and unit point values.');
    const heading=lines[first].trim().match(/^(.+?)\s*\(([\d,]+)\s+points?\)$/i);
    const metadata=lines.slice(first+1,firstUnit).map(l=>l.trim()).filter(l=>l&&!/^(?:Attached Unit(?:s|\s+\d+)?|CHARACTERS|BATTLELINE|OTHER DATASHEETS|DEDICATED TRANSPORTS)$/i.test(l));
    const declared=Number(heading[2].replace(/,/g,''));const sum=units.reduce((s,u)=>s+u.points,0);if(sum!==declared)warnings.push('Listed units total '+sum+' points; the export header says '+declared+'. Check the import.');
    warnings.push('Import is not army legality validation. Rules, equipment, and attachments need review.');
    const faction=metadata[0]||'Imported army',same=options.factionMatches||((a,b)=>normalize(a)===normalize(b));
    const available=(options.detachments||[]).filter(d=>!d.faction||same(d.faction,faction));
    const marked=metadata.filter(l=>/Detachment Points?\b/i.test(l)||/^Detachments?\s*:/i.test(l));
    const known=metadata.slice(1).filter(l=>{const names=resolveDetachmentNames([l],available);return names.length&&names.every(n=>available.some(d=>normalize(d.name||d)===normalize(n)));});
    const detachmentLines=[...new Set([...marked,...known])];
    if(!detachmentLines.length)detachmentLines.push(metadata[1]||'Custom roster');
    const detachmentNames=resolveDetachmentNames(detachmentLines,available);if(!detachmentNames.length)detachmentNames.push('Custom roster');
    for(const name of detachmentNames)if(available.length&&!available.some(d=>normalize(d.name||d)===normalize(name)))warnings.push('Detachment “'+name+'” was not found in this faction’s catalog. Review its name in the list editor.');
    const limit=text.match(/(?:Strike Force|Incursion|Onslaught)\s*\(([\d,]+) points?\)/i);const version=text.match(/Exported with App Version:\s*(.+)/i),battleBaseVersion=text.match(/Exported with BattleBase(?:,\s*Data Version:\s*([^\n]+))?/i);
    return {army:{name:heading[1],faction,detachment:detachmentNames[0],detachments:detachmentNames,disposition:(metadata.find(l=>l!==metadata[0]&&!detachmentLines.includes(l)&&!/^Detachments?$/i.test(l)&&!/Detachment Points?|Strike Force|Incursion|Onslaught|Combat Patrol/i.test(l))||'').replace(/^(?:Force )?Disposition\s*:\s*/i,''),points:declared,limit:limit?Number(limit[1].replace(/,/g,'')):null,version:version?version[1]:battleBaseVersion?'BattleBase'+(battleBaseVersion[1]?' · Data Version: '+battleBaseVersion[1].trim():' text export'):compatible?compatible.version:listForge?'ListForge text export':'Version not provided',units,originalExport},warnings};
  }
  function next(s){const t={...s};if(t.phase<4)t.phase++;else{t.phase=0;const first=t.firstPlayer||'you';if(t.turn===first)t.turn=first==='you'?'opponent':'you';else{t.turn=first;t.round++;}}return t;}
  const api={phases,sample,resolveDetachmentNames,parseArmy,next};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlan=api;
})(typeof window!=='undefined'?window:globalThis);
