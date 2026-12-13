# Shared checked source templates, not a permission grant.
def core(r):
 n=r['resolvedName'];p=r['parameter'];d={
 'Deadly Demise':f'After this model is destroyed and any passengers finish emergency disembarking, roll a die. On 6, every unit within 6\" takes {p} mortal wounds. Roll any random damage separately for each affected unit.',
 'Damaged':f'At {p} wounds remaining or fewer, this model suffers -1 to its attack Hit rolls.',
 'Scouts':f'Scouts {p}: before the battle, if every model has Scouts, choose the permitted Scouts option: deploy from Strategic Reserves wholly in your deployment zone, or make a scout move when already wholly there. A Dedicated Transport wholly in your zone may scout only if all its passengers have Scouts. Use the core scout-move restrictions, including mixed Scouts distances.',
 'Leader':'Before the battle, choose a permitted bodyguard unit for this Leader. Normally a bodyguard may have one Leader and one Support unit; check this datasheet’s actual attachment options.',
 'Support':'Before the battle, choose a permitted bodyguard unit for this Support unit. Normally a bodyguard may have one Leader and one Support unit; use the specific attachment options.',
 'Deep Strike':'When every model has Deep Strike, this unit may make its ingress setup anywhere more than 8\" horizontally from every enemy unit, including in the enemy deployment zone. Other arrival restrictions still apply.',
 'Feel No Pain':f'For each wound this model would lose, roll a die. A {p} prevents that wound; this is separate from its saving throw.',
 'Hover':'When this unit takes to the skies, it avoids the usual 2\" reduction to maximum distance.',
 'Infiltrators':'During deployment, a unit whose every model has Infiltrators may set up more than 8\" horizontally from both the enemy deployment zone and every enemy unit.',
 'Lone Operative':'While not attached, this unit is invisible to enemy models beyond its Lone Operative distance (normally 12\"). Indirect Fire also cannot target it from beyond that distance.',
 'Stealth':'If every model has Stealth, this unit benefits from cover when targeted by ranged attacks.',
 'Fights First':'If every model has this ability, the unit is a Fights First unit. Use the core Fight-phase ordering; this does not grant an extra fight.',
 'Firing Deck':f'In your Shooting phase, when this transport is chosen to shoot, select up to {p} embarked models whose units have not shot. Borrow one ranged weapon per selected model, excluding ONE SHOT weapons, for this transport’s attacks. Embarked units then cannot shoot for the rest of the turn.'}
 return d.get(n)
factionNotes={
 'Combat Doctrines':'At your Command phase’s start, choose a doctrine for friendly ADEPTUS ASTARTES units with this ability until your next Command phase starts. Assault permits charging after Advancing; Devastator grants ranged ASSAULT; Tactical permits shooting and charging after Falling Back. Normally each doctrine can be chosen once per battle and only one is active on a unit; a new doctrine replaces its previous one.',
 'Dark Pacts':'When selected to shoot or fight, this HERETIC ASTARTES unit may make a Dark Pact. First take its Leadership test and suffer D3 mortal wounds on failure, then choose LETHAL HITS or SUSTAINED HITS 1 for its weapons for that phase. This requires the army-faction condition.',
 'Voice of Command':'ASTRA MILITARUM Officers with this ability issue their permitted Orders to eligible friendly units within 6\", in your Command phase or at the end of a phase in which they disembarked or were set up. Orders last until your next Command phase starts, normally replace a previous Order and cannot target Battle-shocked units; only ASTRA MILITARUM models benefit. Check the Officer’s Order count, recipient restrictions and the six Order effects in the shared army reference.',
 'Kill Team':'Use the Toughness shared by the largest number of models while resolving an attacker’s attacks; use the highest value if tied. For transport capacity, the listed Terminator, Outrider, Biker and jump-pack models use two spaces. For terrain interactions, every model counts as INFANTRY.',
 'Assigned Agents':'This shared rule controls which Imperial Agent units may join an all-IMPERIUM army, using battle-size limits and separate transport requirements. Refer to the current Assigned Agents army reference before including this unit.'}
