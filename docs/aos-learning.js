/* Original AoS teaching notes, based on the guide's reviewed 4th-edition baseline. */
(function(root){
 'use strict';
 const source='https://wahapedia.ru/aos4/the-rules/the-core-rules/';
 const lessons={
  deployment:{
   title:'Set up a game you both understand',
   intro:'The battlepack explains the format of your game. The battleplan provides the map, objectives, deployment and scoring. Read both before moving any models.',
   actions:['Agree the battlepack, battleplan, points limit and terrain with your opponent.','Show each other your army, general, regiments, formation and important selections. Check the deployment and reserve instructions before setting up units.','Resolve deployment abilities and record pre-battle choices. Check objective control after deployment abilities, then move on to deciding the first turn.'],
   opponent:['Deployment is a shared setup step. Confirm what is on the battlefield and what is in reserve for both armies.'],
   example:'A Stormcast unit waiting in the Celestial Realm is in reserve. It is not standing on the battlefield just because it appears on your army list.',
   question:'Does a unit on your army list automatically start on the battlefield?',answer:'No. Follow deployment and reserve rules, and record where each unit starts.',
   glossary:[['Battlepack','The rules for the kind of game you are playing.'],['Battleplan','The individual scenario, including its battlefield and scoring.'],['Reserve','A unit waiting to enter the battlefield under its applicable rules.']],
   sections:'Core Rules 9–10, 24.1; Army Composition'
  },
  round:{
   title:'Decide the order for this battle round',
   intro:'A battle round contains one turn for each player. The order can change between rounds, so a player can sometimes take the last turn of one round and the first turn of the next.',
   actions:['In round one, use the deployment and battlepack instructions to determine who chooses the first player.','In later rounds, resolve the priority roll. The winner chooses who goes first; on a tie, the previous round’s first player chooses. Set that choice below.','Determine the underdog from victory points: fewer points means underdog; a tie has none. Gain command points and resolve start-of-round abilities, first player before the other player.'],
   opponent:['Priority is not automatically yours because your opponent went first last round. Resolve the choice for this round before either player starts their turn.'],
   example:'You take the second turn in round one. If you are chosen to go first in round two, you take two consecutive turns across that round boundary.',
   question:'Do the players automatically swap who goes first each round?',answer:'No. Determine the first player each round using priority and the battlepack.',
   glossary:[['Active player','The player whose turn is currently being played.'],['Priority','The decision that determines which player takes the first turn of a round.'],['Underdog','The player with fewer victory points; neither player if tied.']],
   sections:'Core Rules 11–12; Commands 1'
  },
  start:{
   title:'Resolve the beginning of the turn',
   intro:'Start-of-turn abilities have their own window. Resolve them before moving into the hero phase; an ability that expired at this timing is no longer available later in the turn.',
   actions:['Confirm whose turn it is. The active player resolves their eligible start-of-turn abilities first.','Check your battlepack for battle-tactic choices and any other decisions at this timing.','Review effects that expire now, then resolve your army’s applicable start-of-turn abilities.'],
   opponent:['Your opponent is the active player and acts first. After their applicable start-of-turn abilities, check your Enemy Turn and Any Turn abilities.','For Seraphon, Heed the Stars is a start-of-either-turn check; only complete a chosen Great Plan stage whose condition has actually been met.'],
   example:'An effect lasting until the start of your next turn ends when that timing arrives. Do not keep its bonus throughout the new hero phase.',
   question:'Can a start-of-turn ability normally wait until the shooting phase?',answer:'No. Use an ability at its printed timing unless another rule explicitly changes that timing.',
   glossary:[['Timing','The phase, window or trigger when an ability can be used.'],['Duration','How long an effect remains in force.']],
   sections:'Core Rules 13, 28.1, 30'
  },
  hero:{
   title:'Use your magic, prayers and support abilities',
   intro:'Many support abilities happen here. Wizards cast spells, priests chant prayers, and commands such as Rally may help eligible units. Check the printed timing rather than treating every support ability as a hero-phase action.',
   actions:['Plan eligible spells, prayers and other hero-phase abilities. Check the unit’s power, known lores, ranges and target requirements.','For each ability, resolve its declaration first. Give both players a chance to use applicable reactions, then resolve the effect.','Track command costs and ability limits. A reviewed checkbox in this guide does not spend CP, cast a spell or resolve an ability.'],
   opponent:['Your opponent uses their eligible hero-phase abilities first, apart from reactions at their own triggers.','Check your wizards for unbinding opportunities when an enemy spell is declared. Magical Intervention can allow an eligible spell, prayer or banishment in this phase, with its stated cost and modifiers.','When it is your opportunity to act, check Any Hero Phase abilities such as Rally and applicable army support.'],
   example:'A Slann in your list does not mean every spell is available. Use its warscroll and the lores actually selected for your game.',
   question:'Is unbinding something you wait to do after a spell’s effect has resolved?',answer:'No. Check the unbinding reaction when the enemy spell is declared, before its effect resolves.',
   glossary:[['Wizard','A unit that can use eligible spell abilities.'],['Priest','A unit that can use eligible prayer abilities.'],['Reaction','An ability used at a stated trigger during another ability’s sequence.']],
   sections:'Core Rules 5–6, 13; Magic 1–4; Commands 2'
  },
  movement:{
   title:'Move with the rest of the turn in mind',
   intro:'A unit’s position affects objectives, visibility, ranges and later charges. Decide what each unit needs to achieve before you move it.',
   actions:['Check whether the unit is in combat, then choose an eligible movement ability: a normal move, run or retreat.','Measure the permitted distance and keep the unit coherent. Observe terrain, combat-range and movement-path restrictions.','Before running or retreating, check what that will prevent the unit from doing later. Resolve any arrivals from reserve using their setup rules, not normal movement.'],
   opponent:['Watch your opponent’s movement and check the rules for their reserve arrivals. Your own units do not receive ordinary movement activations in their turn.','Consider Redeploy for an eligible friendly unit when you have the opportunity to use enemy movement-phase abilities. Check its cost and restrictions; it is not a reaction to every enemy move.'],
   example:'A run can help reach an objective but normally limits later shooting and charging. A conditional rule such as witnessed Rays of Chotec can change that; check its timing and targets first.',
   question:'Does being set up from reserve count as making a normal move?',answer:'No. Setting up and using a movement ability are different processes, with their own restrictions.',
   glossary:[['Coherency','The formation requirements that keep models together as a unit.'],['Combat range','The distance used to determine engagement with enemy units.'],['Setup','Placing a unit on the battlefield under a rule that allows it.']],
   sections:'Core Rules 14.1, 15, 24; Commands 3'
  },
  shooting:{
   title:'Resolve ranged attacks in order',
   intro:'Use each eligible unit’s ranged weapon profiles and target restrictions. Work through the attack and damage sequences rather than skipping straight from hits to removing models.',
   actions:['Choose an eligible shooting unit and legal targets. Check range, visibility, combat and earlier movement restrictions.','Read the weapon profile and applicable abilities. Resolve hit rolls, wound rolls and saves with the relevant modifiers.','Resolve damage, wards and allocation using the damage sequence. Pause at reaction windows before the attack ability resolves.'],
   opponent:['Check your defensive reactions when an enemy attack ability targets your unit. All-out Defence has a cost and must be used at the stated trigger.','When eligible enemy shooting-phase abilities are available to you, consider Covering Fire. It has target, movement, combat and hit-modifier restrictions.'],
   example:'Before shooting at a unit behind terrain, check whether it is a visible and legal target. Being within the weapon’s range is only one part of target eligibility.',
   question:'Is a target automatically legal if it is inside your weapon’s range?',answer:'No. Visibility and other target or shooting restrictions also matter.',
   glossary:[['Hit and wound','Separate stages of resolving an attack, using the weapon profile.'],['Rend','A weapon characteristic that affects the target’s save roll.'],['Ward','A separate opportunity to prevent damage when a rule grants it.']],
   sections:'Core Rules 14.2, 16–18; Commands 4, 6–7'
  },
  charge:{
   title:'Get an eligible unit into combat',
   intro:'Charging is a separate ability, not extra movement that every unit automatically receives. Check eligibility and the legal path before committing a unit.',
   actions:['Choose an eligible unit that can charge. Check combat status and restrictions from running, retreating, arriving or special rules.','Declare the charge ability, resolve reactions and make the charge roll. Plan the move using the permitted distance.','Resolve a legal charge move and then any abilities triggered by charging. Record which units actually charged this turn.'],
   opponent:['Your opponent resolves their charges; watch for abilities that apply when your units are charged.','Consider Counter-charge for an eligible unengaged friendly unit at the enemy charge-phase opportunity. It costs 2 CP in this baseline, and its charge still follows the appropriate charge rules.'],
   example:'For a normal charge, a roll of 7 allows up to 7" of movement before relevant modifiers. The move must still meet the charge ability’s ending-position requirements.',
   question:'Does a high charge roll let a unit ignore terrain or ending-position requirements?',answer:'No. The roll sets a distance; it does not remove the other requirements of the charge move.',
   glossary:[['Charge roll','The roll used to determine permitted charge-move distance.'],['Charged this turn','A condition other abilities may require after a charge is successfully completed.']],
   sections:'Core Rules 14.3, 15.6; Commands 5'
  },
  combat:{
   title:'Resolve support abilities, then alternate fights',
   intro:'Both armies can fight in either player’s combat phase. Combat does not mean that the active player fights with every unit before their opponent gets a turn.',
   actions:['Resolve eligible combat-phase abilities without the Fight keyword: active player first, then the opponent.','Apply Strike-first and Strike-last ordering. Otherwise alternate eligible Fight abilities, starting with the active player.','For a unit using Fight, follow its declaration, pile-in, target and attack instructions. Resolve attacks and damage, then check after-fighting effects before continuing.'],
   opponent:['You still fight in your opponent’s combat phase. Check your defensive and non-Fight abilities before the alternating fights begin.','Track which units have fought and the strike-order rules. You do not normally wait for every enemy unit to fight before choosing one of your own.'],
   example:'If neither side has a special strike-order effect, the active player picks an eligible unit to fight, then the other player picks one, and so on.',
   question:'Does making a charge automatically give a unit Strike-first?',answer:'No. Strike-first needs an applicable rule. Follow the AoS combat sequence and any actual strike-order abilities.',
   glossary:[['Fight ability','An ability that resolves a unit’s combat attacks.'],['Pile-in','A move made under the applicable Fight instructions, with its own limits.'],['Strike-first / Strike-last','Rules that change the order in which eligible units fight.']],
   sections:'Core Rules 13.1, 14.4, 15.3, 19'
  },
  end:{
   title:'Finish the turn before moving on',
   intro:'The end of the turn is a rules window, not just a bookkeeping break. Resolve abilities before determining objective control and scoring as instructed by the battleplan.',
   actions:['Resolve end-of-turn abilities: active player first, then the opponent’s eligible end-of-turn abilities.','Determine objective control and score at the battleplan’s stated timing. A unit can count toward only one objective for determining control; follow the selection sequence if it contests more than one.','Check effects that expire at the end of this turn. After the second turn of the round, resolve round-end effects and discard unspent command points.'],
   opponent:['You may have End of Enemy Turn or End of Any Turn abilities after the active player’s end-of-turn abilities. Check them before scoring is finalised.','Confirm objective control and your opponent’s scoring together. The next step is either your turn in this round or priority for a new battle round.'],
   example:'Swiftfeather Warhost’s end-of-your-turn movement can change positions before objective control is determined. Resolve it at its proper timing rather than after scoring.',
   question:'Can you carry unspent command points into the next battle round?',answer:'No. Under this baseline, unspent CP are lost at the end of the battle round.',
   glossary:[['Control score','The value used to compare each army’s control of an objective.'],['Victory points','Points earned according to the battleplan and battlepack.']],
   sections:'Core Rules 31–33; Commands 1'
  }
 };
 function lesson(session){const base=lessons[session.phase];if(!base)return null;return {...base,source,phase:session.phase,perspective:session.turn==='opponent'&&!['deployment','round'].includes(session.phase)?'Your opponent is the active player. You still have decisions to make.':'Work through the sequence, then check the relevant army reminders below.',actions:session.turn==='opponent'&&!['deployment','round'].includes(session.phase)?base.opponent:base.actions};}
 const api={lessons,lesson};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.WarPlannerAosLearning=api;
})(typeof window!=='undefined'?window:globalThis);
