// The sea as it really is, and everyone who gets it wrong.
// One unit is a day's sailing. x goes east, y goes south.
const r=Math.SQRT1_2;
export const W=17,H=11.4;
export const TRUE={
 vlies:[2,6],
 dog:[2+2*r+2,6-2*r],
 smoke:[4+5*r,6+r],
 bird:[6+5*r,6+r],
 sisters:[6+5*r,6-(4+5*r)*Math.tan(Math.PI/8)],
 teeth:[4+3*r,6+3*r],
 nutmeg:[6+3*r,7+3*r],
 lantern:[0,0],
 ring:[0,0],sleeper:[0,0],home:[0,0]};
// three days from the Dog, five from the fort, north-west of Bird Rock: any two of those leave a doubt
TRUE.lantern=[TRUE.bird[0]-7.06*r,TRUE.bird[1]-7.06*r];
TRUE.ring=[TRUE.sisters[0]+3+2*r,TRUE.sisters[1]+2*r];
TRUE.sleeper=[TRUE.sisters[0]+3*r,TRUE.sisters[1]+3*r];
TRUE.home=[TRUE.ring[0]-2*r,TRUE.ring[1]+3+2*r];
export const NAMES={vlies:'Fort Vlies',dog:'Dog Island',smoke:'The Smoke',bird:'Bird Rock',sisters:'Three Sisters',teeth:'The Teeth',nutmeg:'Nutmeg Island',lantern:'Lantern Rock',ring:'The Ring',sleeper:'The Sleeper',home:'',monster:''};
// how near a ship may come, and how wide she keeps from what you drew
export const HAZARD={teeth:{hit:.45,keep:1.25},sleeper:{hit:.65,keep:1.45}};

export const PEOPLE={
 bram:{name:'Bram Pot',role:'ship’s cook',note:'Cooks one supper a day. Never goes on deck.'},
 captain:{name:'Adriaen Roemer',role:'captain',note:'Said “north-east one day, east one day” to the Dog. Bram cooked four suppers on the way.'},
 wouter:{name:'Wouter',role:'ship’s draughtsman',note:'Draws exactly what he saw.'},
 surgeon:{name:'Master Quast',role:'ship’s surgeon',note:'Keeps his compass among the saws. Bird Rock is due south of the Sisters. He said south-west.'},
 tevu:{name:'Tevu',role:'navigator',note:'The canoe sits still. The islands move.'},
 clerk:{name:'Mr Hooft',role:'clerk of the Company',note:''},
 father:{name:'Pieter Vos',role:'my father',note:''},
 joris:{name:'Joris Vos',role:'my brother',note:''}};

// *stars* mark the words that matter
export const CHAPTERS=[
{id:'cook',title:'The cook',year:'October 1655',song:'cook',
 scene:[['room','Amsterdam, 1655. The house on the Water.','My father drew the sea for forty years. He has never been on it. He says it makes no difference.','Last winter his eyes went. The Company still wants its chart of the Quiet Sea.','So now I draw. He feels the copper with his fingers and tells me where I was careless.','There is nothing on the new plate yet except Fort Vlies. The rest has to come from people who were there.']],
 tellers:[{who:'bram',lines:[
  'Where it lies? Girl, I never go on deck. I cook.',
  'But I can count suppers. One a day, whatever the weather.',
  'We left Fort Vlies and ran *north-east*. Pea soup. Next day, *pea soup*.',
  'Then the helm went over and we ran *east*. Salt pork. And then *the last of the salt pork*.',
  'I was scraping the pot when somebody shouted land. An island like a dog lying down. We rowed over for water. Nice beach.']}],
 items:['dog'],route:['vlies','dog'],ship:'Swallow',
 hints:['One supper is one day. How many suppers did he cook before the helm went over?','Pea soup twice: two days north-east. Pork twice: two days east. Start at Fort Vlies.'],
 done:['The *Swallow* came home in spring with full water casks. The skipper said the dog lay where I had put it.','So I was allowed to colour it. That is the rule of this house: we only colour what has been seen.']},

{id:'captain',title:'The captain',year:'May 1656',song:'captain',
 scene:[['quay','My brother Joris went out with the spring fleet. He keeps the books on a Company ship.','He has written once so far. It was mostly about the food.'],['room','Today the Company sent us a captain.']],
 tellers:[{who:'captain',lines:[
  'Twelve years a captain, and never once late. Write that down first.',
  'Fort Vlies to Dog Island? *North-east one day, east one day.* My ship does not dawdle.',
  'From the Dog I ran *south-east, a day and a half*. There stands a mountain with a fire in it. My men prayed. I did not.',
  'From the mountain, *one day east*. Bare rock, white with birds. You may name it after me.']}],
 items:['smoke','bird'],route:['vlies','dog','smoke','bird'],ship:'Patience',
 hints:['Bram needed four suppers to reach the Dog, on that same course. Did the captain fly?','A proud man. Whatever number he gives you, it took him twice that.','South-east three days from the Dog. Then east two days.'],
 done:['The captain came by to tell us it had taken him two days.','I coloured the fire in red lead and said nothing. I did not name the rock after him.']},

{id:'mute',title:'The one who draws',year:'February 1657',song:'mute',
 scene:[['night','Some of them come at night, when nobody can see them on our step.','Wouter has not said a word since the *Patience* came home. The mate talked for him.','There is a new island, the mate said, with three peaks. Three sisters. They lost two boats there. Then he left us alone with the boy.']],
 tellers:[{who:'wouter',lines:[
  '(He puts two drawings on the table. He made them both standing on the beach of the new island.)',
  '(Under the first he has written *south*. He looked south and saw this.)',
  '(On the second the wind is gone. Something wet stood on it. He taps the dog, and then what stands *behind* the dog.)'],
  views:[['south','south'],['dogview','']]}],
 items:['sisters'],route:['vlies','dog','sisters'],ship:'Three Herrings',
 hints:['Tell me what is in the first one. If Bird Rock lies south of him, where is he?','What stands behind the Dog? A flag, a church tower, a flat mountain? I know only one flag on that sea.','Fort Vlies, the Dog and the boy are on one line. Draw it from the fort, right through the Dog. Then draw north from Bird Rock.'],
 done:['Wouter came to look at the sheet. He put his finger on the beach.','“There,” he said. It was the first word in a year. Father pretended he had something in his eye.']},

{id:'surgeon',title:'The surgeon',year:'June 1658',song:'surgeon',
 scene:[['quay','Joris’s ship came home this morning. Joris was not on it.','He walked off it, they said, at an island in the south, with his coat and his books. Nobody stopped him.'],['room','The surgeon of that ship is on our step. He has brought his own ink.']],
 tellers:[{who:'surgeon',lines:[
  'I am a man of science, miss. I trust my own compass and nobody else’s. I keep it *in my chest, among the saws*, where no one can meddle with it.',
  'Three Sisters to Bird Rock: *four days, south-west*. I wrote it down. The skipper wrote something else. The skipper drinks.',
  'From Bird Rock, *south-west one day, then west two days*. An island that smells like a kitchen. Nutmeg! I filled my pockets.',
  'And mark this. From the Smoke, *west, two days*, we struck. Rocks like teeth, just under the water. I was busy for a week.']}],
 items:['nutmeg','teeth'],route:['vlies','nutmeg'],ship:'Good Intent',aboard:'bram',
 hints:['Where does he keep that compass? Iron saws. A needle loves iron.','You know how Bird Rock lies from the Sisters: due south. His needle said south-west. So it is wrong, and always by the same amount.','Turn everything he says back by one eighth. South-west is south. West is south-west.'],
 done:['The *Good Intent* came home so full of nutmeg that you could smell her from the Dam. The Company sent us a ham.','Father bought new copper. I bought good yellow.']},

{id:'quarrel',title:'The quarrel',year:'November 1658',song:'quarrel',
 scene:[['night','Three men on our step at once, all of them wet, all of them talking.','They had been arguing since the tavern about where one rock is. A rock with a hole in it, and at sunset the light comes through.','Father said: let them all in. Not one of them knows where it is. All three of them might.']],
 tellers:[
  {who:'bram',lines:['Which way? How should I know which way. I was below, with the beans.','But we took on water at *Dog Island*, and then I cooked *three suppers*, and then somebody shouted that there was a light in a rock.'],gone:['Bram went down with the *Good Intent*. The others had put his supper-book on his chair, with his spoon on it.','“*Dog Island*. Beans. Beans. Beans.” That is *three suppers*. Under it he had drawn a rock with a hole in it. He had not written down which way. He never knew.']},
  {who:'captain',lines:['Beans! I was on deck, miss. I had come straight out of *Fort Vlies*. *Two days and a half*, and I had time for a nap.','My course? A captain does not discuss his course in front of the cook.']},
  {who:'surgeon',lines:['Gentlemen, gentlemen. Science.','I stood on *Bird Rock*, rinsing my saws, and there it was, a light, *due north*. I looked at my own compass twice.','How far? My dear miss, a light does not come with a number on it.']}],
 items:['lantern'],route:['vlies','dog','lantern'],ship:'Swallow',
 hints:['Two of them know how far and not which way. Take the dividers. Every place on the circle is that many days from the middle.','Two circles cross twice, so that is still a quarrel. The surgeon’s line has to settle it. But remember who these men are. You have caught all three of them out before.','Three days round the Dog. Five round the fort, because he is who he is. And from Bird Rock north-west, because of the saws.'],
 done:['Two circles and a line, and one place where all three of them were right. They stood looking at it for a while.','“As I said,” said all three of them.']},

{id:'navigator',title:'The navigator',year:'April 1660',song:'navigator',
 scene:[['clerk'],['nutmeg','There had been fifteen thousand people living on Nutmeg Island.','I know because Joris counted them. It was in his books. The Company had kept the books.','Now there was a fort, and the new number was one thousand. They had needed the trees and not the people.','Our chart had been very good.'],['night','The man who sits at our table tonight was born there. The Company wants to know what else he knows.']],
 tellers:[
  {who:'tevu',lines:[
   'You people move the ship. That is why you get lost.',
   'I sit. The canoe is still. The sea goes by, and the islands go by with it.',
   'Sit at Bird Rock. Bird Rock goes *north, one sleep*. It goes *north-east, two sleeps*. Then my island comes. You have drawn it very well.',
   'Now sit at the Sisters. The Sisters go *west, three sleeps*. They go *north-west, two sleeps*. Then comes a ring of sand with sweet water in it. Nobody lives there. That is why I tell you.']},
  {who:'captain',lines:[
   'An island with trees on it, miss. I had the boat halfway there when it *breathed in*.',
   'From the Sisters, *south-east, a day and a half*. Write down: monster. Write it large.'],after:'tevu',
   extra:['tevu','(Tevu, about the monster:) Every song has one. My grandmother put one in wherever there was something she did not want found. But that one? That one is real. Go round.']}],
 items:['ring','sleeper'],route:['vlies','smoke','bird','ring'],ship:'Three Herrings',aboard:'captain',
 hints:['He sits still and Bird Rock goes north. Then which way has he gone, really?','Turn every wind around. If the Sisters go west, he goes east. And the captain you know.','From the Sisters: east three days, then south-east two. The monster: south-east three days.'],
 done:['The Ring was where he said. They filled their casks and went on. Nobody was harmed, because nobody was there.','“You listened,” said Tevu. He did not sound pleased. He sounded like someone doing a sum.']},

{id:'brother',title:'The letter',year:'January 1661',song:'brother',
 scene:[['night','Tevu came back when the canal was frozen. He had sewn something into his coat.','“He asked me to wait,” he said, “until I knew what kind of mapmaker you were.”']],
 tellers:[{who:'tevu',letter:true,lines:[
  'Dear Maritge,',
  'I am well. I write this at *the Ring*, by the sweet water. Tomorrow I go on.',
  'They read the letters before you do, so I shall only write about home.',
  'I think of our evening walk. *From our door to the herring tower. From the herring tower to the weigh house*, where there was always a lamp, and somebody who had kept soup for us.',
  'You two dawdled so. *Every bridge took a day*, Father used to say.',
  'I have found that lamp again. I would like to keep it.',
  'You will know what to put on the chart.   Joris']}],
 items:['cross'],quarter:true,
 hints:['Joris hated walking. Why would he write about a walk? Fetch the print of our quarter.','Count the bridges he crosses. From our door to the tower, and from the tower to the weigh house. A bridge is a day.','Look at the compass on that print. On every map of this city, south is at the top. I engraved it myself.','From the Ring: south three days, then south-west two.']}
];

export const TEVU_YES=['Tevu looked at the cross for a long time.','“He has a garden,” he said. “There are forty people, and a school, and his goats are terrible.”','“You can’t send a ship to be sure,” he said. “That is the trouble with this one.”'];
export const TEVU_NO=['“I have slept on that water,” said Tevu. “It is only water.”','“No,” said Tevu. “Read it again. He was always careful with numbers.”','“There is nobody there,” said Tevu. “Ask your father about the walk.”'];

export const CLERK={year:'March 1661',who:'clerk',lines:[
 'The directors are delighted, miss. It is the best chart anyone has made of anything.',
 'There is only this corner. It is *empty*. Our captains see birds come out of it in the evening.',
 'It goes to the printer tomorrow, and then to every ship we have. So. *What is there?*']};

export const ENDINGS={
 home:{scene:['night','I drew what was there. That is what we do in this house.','Mr Hooft was so pleased that he shook my father’s hand twice.','Joris came home in the autumn, in irons, on a ship that smelled of nutmeg. He never asked me about it. He was always kind.','Father felt the copper that evening. He found the new island, and the flag that somebody had already added.','“It is very accurate,” he said, and went to bed.'],
  label:'The island at lower right was unknown to Europeans until this chart. It was renamed Fort Roemer in 1662. Nothing is recorded of the people who lived there before.'},
 empty:{scene:['night','I left it empty. I told Mr Hooft that nobody had told me anything.','“An empty place,” he said. He wrote that down. He underlined it.','Father ran his fingers over the copper and stopped where there was nothing.','“A hole in a chart is a question,” he said. “Somebody always goes to look.”','They went eleven years later. It was enough time to move a school, and the goats.'],
  label:'The blank area at lower right was first explored in 1672. The expedition reported fruit trees standing in rows, a well, and nobody.'},
 monster:{scene:['night','I drew them a monster. I gave it tusks, two spouts and a bad temper. Mr Hooft took a step back from the paper.','“Dear God,” he said. “We shall go round.”','That evening Father ran his fingers over the copper. At the corner he stopped, and he was quiet for a long time.','All my life there has been a monster on his old chart, on the wall above the table. When I was small I asked him if he had seen it. No, he said. I drew it.','“Maritge,” he said. “What is under yours?”','I told him. And then he told me what was under his. I am not going to write it down.'],
  label:'The sea monster at lower right has never been explained. The chart is otherwise remarkably accurate for its time.'}};

const FIRST=['Jan','Claes','Pieter','Dirck','Hendrick','Cornelis','Gerrit','Willem','Jacob','Symon','Teunis','Evert','Lubbert','Harmen','Barent','Joost','Reyer','Adam','Floris','Govert','Wybrand','Sander','Krijn','Marten'];
const LAST=['Pietersz','Jansz','Claesz','Dircksz','van Hoorn','de Boer','Gerritsz','van Edam','Willemsz','Hendricksz','from Bergen','from Danzig','Symonsz','Blauw','Kist','Visser','de Lange','Teunisz','van Texel','Bakker'];
export const sailor=n=>FIRST[(n*7+3)%FIRST.length]+' '+LAST[(n*11+Math.floor(n/24)*3+5)%LAST.length];
export const SHIPS=['Swallow','Patience','Three Herrings','Good Intent','White Lamb','Green Parrot','Widow’s Son','Sunday','Red Heifer','Concord','Little Moon','Long Goodbye'];
export const WINDS=['north','north-north-east','north-east','east-north-east','east','east-south-east','south-east','south-south-east','south','south-south-west','south-west','west-south-west','west','west-north-west','north-west','north-north-west'];
export const wind=(dx,dy)=>((Math.round(Math.atan2(dx,-dy)/(Math.PI/8))%16)+16)%16;
export const wind8=(dx,dy)=>WINDS[((Math.round(Math.atan2(dx,-dy)/(Math.PI/4))%8+8)%8)*2];
