// Every number that decides a fight.
const ST={exposed:'Exposed Seam',unraveling:'Unraveling',smile:'Forced Smile',borrowed:'Borrowed Face',stringbound:'Stringbound',bleed:'Eye Bleed',lock:'Joint Lock',strong:'Strengthened',skip:'Held'};
const WEP={shears:{n:"Tailor's Shears",t:'sword',r:[1,1],atk:9,seam:.1},needle:{n:'Long Needle',t:'spear',r:[1,2],atk:7,seam:.18},bow:{n:'Threaded Bow',t:'bow',r:[3,5],atk:7,seam:.13}};
const ACC={none:{n:'Nothing'},thimble:{n:"Father's Thimble",def:4},ribbon:{n:"Elena's Ribbon",eva:10},button:{n:"Mother's Button",hp:15}};
const ITEM={spool:{n:'Spool of Thread',d:'Mends 35 HP',hp:35},glue:{n:'Old Glue',d:'Ends every status',cure:1},vial:{n:'Vial of Memory',d:'Returns 15 MP',mp:15}};
const JC={red:'#e02838',blue:'#4088e0',green:'#48b058',yellow:'#e8c840',pink:'#f088b0',white:'#f0f0f4'};
const JW={red:['ignite','hemorrhage','crimson'],blue:['drown','flood','echo'],green:['root','bloom','living'],yellow:['jolt','shock','stitch'],pink:['soften','smile','embrace'],white:['seal','purify','control']};
// k: foe, ally, tile, husk or self. p: power. st: [status, turns, chance]
const SP={
 ignite:{n:'Ignite Seam',mp:4,r:3,p:1.15,j:'red'},hemorrhage:{n:'Hemorrhage',mp:5,r:3,p:.75,st:['unraveling',3,.9],j:'red'},crimson:{n:'Crimson Thread',mp:6,r:3,p:1,drain:1,j:'red'},
 drown:{n:'Drown Memory',mp:4,r:3,p:.95,mem:6,j:'blue'},flood:{n:'Flood the Joints',mp:6,r:3,p:.8,area:1,water:1,j:'blue'},echo:{n:'Echo of the Doll',mp:7,r:3,p:.8,hits:2,j:'blue'},
 root:{n:'Root the Limbs',mp:5,r:3,p:.6,st:['lock',2,.8],j:'green'},bloom:{n:'Bloom of Rot',mp:6,r:3,p:.85,area:1,j:'green'},living:{n:'Living Thread',mp:5,r:3,k:'ally',heal:1.7,j:'green'},
 jolt:{n:'Jolt the Strings',mp:4,r:4,p:1.05,j:'yellow'},shock:{n:'Puppet Shock',mp:6,r:3,p:.7,st:['stringbound',1,.45],j:'yellow'},stitch:{n:'Static Stitch',mp:7,r:3,p:.95,area:1,j:'yellow'},
 soften:{n:'Soften Skin',mp:3,r:3,p:.4,st:['exposed',3,1],j:'pink'},smile:{n:'Forced Smile',mp:4,r:3,p:.35,st:['smile',3,.9],j:'pink'},embrace:{n:'Embrace the Needle',mp:6,r:1,p:1.75,j:'pink'},
 seal:{n:'Seal the Eyes',mp:4,r:4,p:.35,st:['borrowed',3,.9],j:'white'},purify:{n:'Purify Seam',mp:5,r:3,k:'ally',heal:1.1,cure:1,j:'white'},control:{n:'Absolute Control',mp:10,r:3,p:0,st:['stringbound',1,.8],j:'white'},
 unravel:{n:'Unravel',mp:6,r:3,p:0,pct:.15,st:['exposed',3,1],h:1},wear:{n:'Wear Face',mp:5,r:3,p:0,wear:1,h:1},puppet:{n:'String Puppet',mp:6,r:4,p:0,pull:1,h:1},leak:{n:'Stuffing Leak',mp:4,r:3,k:'tile',leak:1,h:1},joint:{n:'Joint Lock',mp:6,r:2,p:.3,st:['lock',4,1],h:1},
 face:{n:'Turn the Head',mp:3,r:4,p:0,turn:1,o:1},hold:{n:'Hold the Strings',mp:6,r:4,p:0,st:['skip',1,.85],o:1},
 cradle:{n:'Open the Cradle',mp:7,r:1,k:'tile',born:'minion',o:1},burst:{n:'Come Apart',mp:0,r:1,p:1.5,area:1,die:1,o:1},
 swallow:{n:'Swallow',mp:6,r:1,p:.8,eat:1,o:1},strengthen:{n:'Strengthen',mp:5,r:0,k:'self',buff:2,o:1},birth:{n:'Birth a Seamling',mp:8,r:1,k:'tile',born:'seamling',o:1},box:{n:'Open the Box',mp:5,r:3,p:.85,area:1,o:1},
 take:{n:'Take the Strings',mp:5,r:7,p:0,st:['stringbound',1,.6],o:1},claim:{n:'Claim the Fallen',mp:5,r:9,k:'husk',claim:1,o:1}};
const KIND={
 seamling:{n:'Seamling',hp:34,mp:16,atk:9,def:4,mag:9,eva:14,mv:6,a:'Needle stab',on:['exposed',2,1],h:['unravel','leak'],role:'Fast scout and debuffer. Its touch leaves an Exposed Seam.',w:'When it moves, you can hear the sound of a needle being pulled through cloth.'},
 needlekin:{n:'Needlekin',hp:38,mp:16,atk:12,def:5,mag:8,eva:8,mv:4,crit:.3,a:'Needle stab',on:['unraveling',3,.35],h:['unravel','wear'],role:'Physical attacker with many critical hits. May cause Unraveling.',w:'The needles in its face twitch independently when it stares at someone.'},
 heart:{n:'Stuffing Heart',hp:66,mp:16,atk:8,def:9,mag:8,eva:0,mv:3,a:'Fabric tendril',regen:.07,h:['leak','joint'],role:'Tank that mends itself. Sometimes bursts when hit and heals nearby allies.',w:'Every time it takes a hit, a little more real blood seeps through the fabric.'},
 watcher:{n:'Button-Eye Watcher',hp:40,mp:24,atk:8,def:5,mag:10,eva:6,mv:3,r:2,a:'Fabric tendril',own:['face','hold'],h:['puppet','wear'],role:'Controller. Turns a target to face any way it likes, or makes it miss a turn.',w:'Its button eyes sometimes reflect a different room than the one it is standing in.'},
 cradle:{n:'Mouth-Sewn Cradle',hp:46,mp:24,atk:9,def:6,mag:10,eva:3,mv:3,a:'Bite',own:['cradle'],h:['leak','unravel'],role:'Summoner. Lets the smaller doll out, and it explodes into threads.',w:"Soft crying can be heard coming from the cradle even though the smaller doll's mouth is sewn closed."},
 minion:{n:'Cradle Doll',hp:14,mp:0,atk:5,def:2,mag:12,eva:8,mv:4,a:'Fabric tendril',own:['burst'],h:[],role:'Temporary. Explodes into threads.',w:'Its mouth is sewn closed.'},
 snapper:{n:'Joint-Snapper',hp:52,mp:12,atk:14,def:7,mag:5,eva:0,mv:3,a:'Claw',on:['lock',4,.5],h:['joint','puppet'],role:'Heavy bruiser. Often causes Joint Lock.',w:'After it attacks, one of its own limbs occasionally falls off and then crawls back to reattach itself.'},
 maw:{n:'Velvet Maw',hp:54,mp:20,atk:12,def:6,mag:11,eva:4,mv:4,a:'Bite',own:['swallow'],h:['joint','unravel'],role:'Close ambusher. Swallows a unit for one turn and damages it all the while.',w:'The zipper teeth are real human teeth that have been sewn into the fabric.'},
 mirror:{n:'Mirror-Skin Doll',hp:36,mp:18,atk:10,def:4,mag:9,eva:30,mv:4,a:'Claw',ward:.6,h:['wear','unravel'],role:'Hard to hit. Whoever attacks it is likely to get a Borrowed Face.',w:'Sometimes the reflection in its body shows Luke already fully transformed into a doll.'},
 mother9:{n:'Threadmother',hp:78,mp:40,atk:11,def:8,mag:11,eva:0,mv:2,a:'Fabric tendril',own:['strengthen','birth'],h:['puppet','leak'],role:'Leader. Strengthens nearby Mappets and births Seamlings.',w:"The dangling limbs occasionally twitch and try to grab at Luke's clothes."},
 prophet:{n:'Porcelain Prophet',hp:36,mp:30,atk:6,def:4,mag:13,eva:6,mv:3,a:'Bite',own:['drown','smile'],h:['wear','puppet'],role:'Mage. Memory magic and Forced Smile.',w:"When it speaks, the threads form words in Luke's own handwriting."},
 hollow:{n:'Hollow-Child',hp:38,mp:22,atk:9,def:5,mag:10,eva:8,mv:4,a:'Claw',own:['box','living'],h:['unravel','joint'],role:'Attacker and support. Opens its box to release a cloud of needle fragments.',w:"The whispering from the box is always in Elena's voice."},
 first:{n:'The First Seam',hp:150,mp:90,atk:14,def:8,mag:13,eva:0,mv:3,r:2,a:'Fabric tendril',own:['take','claim','unravel'],h:[],role:'Controls other Mappets, turns Luke on his own allies, and claims the fallen.',w:"Every time it takes damage, the stitched face smiles wider, and the real mother's voice can be heard faintly thanking Luke."}};
const EVO=[2,4]; // level needed for each evolution
// enemy: [kind, x, z, level, townsperson worn over it]
const FIGHTS=[
 {n:'The House',map:'house',hard:1.25,luke:[1,4],spots:[[0,6],[2,6],[1,7]],foes:[['seamling',6,2,1],['seamling',4,1,1],['hollow',6,4,1]],gain:{j:['red','green','pink'],i:['spool'],acc:'ribbon'}},
 {n:'The Street',map:'street',hard:1.6,luke:[1,5],spots:[[0,4],[0,6],[1,7]],foes:[['watcher',8,4,1,'aldous'],['mirror',6,2,1,'wife'],['needlekin',8,6,1]],gain:{j:['blue','yellow','white'],i:['spool','glue'],acc:'thimble'}},
 {n:'The Pier',map:'pier',hard:1.3,limit:10,luke:[4,8],spots:[[3,8],[5,8],[4,9]],foes:[['snapper',5,3,2,'sailor'],['maw',2,3,2],['mirror',8,4,2,'wife'],['seamling',4,2,2]],gain:{j:['pink','red','green'],i:['spool','vial'],acc:'button'}},
 {n:'The Square',map:'square',hard:1.65,luke:[5,10],spots:[[4,10],[6,10],[7,10]],foes:[['mother9',6,1,3,'mayor',1],['heart',4,5,3,'baker'],['prophet',8,4,3,'priest'],['hollow',3,3,3,'aldous']],gain:{j:['white','blue','yellow'],i:['spool','glue','vial']}},
 {n:'The Basement',map:'basement',luke:[2,7],spots:[[1,7],[2,8],[3,8]],foes:[['first',6,2,3,0,1],['cradle',7,4,3],['watcher',4,2,3],['maw',8,3,3]],gain:{j:[],i:[]}}];
const P={luke:{lv:1,xp:0,w:'shears',acc:'none'},accs:['none'],team:['seamling','needlekin','heart','snapper','prophet'].map((kind,i)=>({kind,lv:1,xp:0,stage:0,jew:[['pink'],['red'],['green'],['yellow'],['blue']][i],down:0,out:i<3?1:0})),bag:{red:1,blue:1,green:0,yellow:0,pink:0,white:0},items:{spool:3,glue:1,vial:1}};
const spellsOf=j=>{const n={},o=[];for(const c of j){n[c]=(n[c]||0)+1;if(n[c]<4)o.push(JW[c][n[c]-1])}return o};
