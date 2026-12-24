// The whole story, in order. '@name|' shows that speaker. '!eyes', '!shut' and '!tilt' move the eyes and the camera. 'fight' runs a battle.
const STORY=[
{map:'house',cast:[['luke',2,5,1,0],['elena',5,1,0,-1]],text:[
`You live in a house that is always seen from above and slightly to the side. You cannot say when you first noticed this. The rooms sit at an angle, four walls and only ever two of them visible, and beyond the last floorboard there is no yard and no street, only fog, gray and granular, as though the world had been given a distance and told to stop there.`,
`The house smells of damp velvet and old glue. You have washed the curtains. You have scraped the paper back to plaster. On humid nights the smell comes up through the boards with something under it, faint, like a coin held in the mouth.`,
`The town is called Gross. It has a harbor, a square, and a chapel whose edges do not quite meet. The houses are made of a few large, flat faces, and their windows are painted on. Everything is cold gray and wet porcelain white, and a red that looks as if it has been wiped away and has come back. You were born here. You have never met anyone who arrived.`,
`Your sister Elena is sitting at the mirror, flat and bright against the dark of the room, like a drawing stood upright in a box. Her eyes are large. They have always been large, and glossy, each with its two white points of light, though the room has one lamp. When she lifts the brush her arm bends at the elbow, and then, a little further along, it bends again.`,
`@elena|“No, I'm not tired,” she says. You had not asked. When she speaks, her face lengthens to make room for the words, and shortens again when they are out.`,
`You watch her blink. You watch the mirror. The Elena in the glass blinks half a second late. You tell yourself that it is the lamp. You count it the next time, and the time after that. Half a second. It never varies. An error that never varies is not an error.`,
`Your parents vanished eleven years ago. They left no note. They left a cedar box with a lock and no key, and through the gap beneath the lid, if you hold the lamp low, you can see a jewel lying on velvet, the red of light through an eyelid. That is the whole of the inheritance. You and Elena have agreed not to speak of it, and you do not, several times a day.`,
`At night there is a scraping under the floorboards. It is soft. It is patient. It goes the length of your bed, and stops, and comes back, like someone running a thimble along a seam to be sure that it will hold. You lie with your hands flat on the sheet. The shadow of the bedpost moves across the wall. Nothing else in the room has moved.`]},

{map:'house',cast:[['luke',5,5,1,0],['elena',1,1,0,1]],text:[
`On the ninth night without sleep you open the box. You do not force it. You put your thumb to the lock and the lock gives, softly, the way a stitch gives.`,
`The jewel is warm. You note this. You note that it weighs less than it should, and that it turns in your palm, a quarter turn, so that its one dark facet is facing you. Then it touches the crease at the center of your hand, and your eyes fill with heat.`,
`!eyes @luke|The room, which has been gray for years, goes suddenly and violently to crimson. In the mirror your irises are the color of blood that has just left an artery. They are not bloodshot. There is no damage. They are simply correct, as if the gray ones had been put in to keep the place. ETERNAL EYES, says a line of small neat stitching on the velvet where the jewel had lain. You run a finger along the letters. The thread is hair.`,
`And now you see what has been scraping. They come through the walls. They come the way a needle comes through cloth, first a point, and then all of it. They are small, and they were made to be loved: soft fabric, stubby limbs, round ears, button eyes. Mascots. Things won at a fair. The mouths are sewn shut. The seams along their bellies have split, and what shows there is stuffing in some places, and in other places it is wet, and it contracts.`,
`You know the word for them, though nobody has told you. Mappets.`,
`!tilt One climbs the leg of your bed, hand over hand, porcelain clicking. Another is already at Elena's pillow, stroking the hair back from her mouth. The view of the room slips. It drifts closer than it should, and tilts, as if whatever watches from above had leaned in.`,
`In the cupboard beneath the stairs there are five more. They do not scuttle. They sit in a row with their hands in their laps and their button eyes turned up to yours, and when you look at them with the red eyes open, they stand. You lift your hand. They lift theirs. You think: mine. You are quite calm. You will remember afterwards how calm you were, and wonder who was being calm.`],fight:0},

{map:'street',cast:[['luke',2,7,1,0],['aldous',7,4,-1,0]],text:[
`You sleep, or a stretch of time is removed. When you look out, the street has been laid in squares in the fog, and your neighbor's window is lit.`,
`!eyes Mr. Aldous is asleep in his chair. You have known him all your life. He mends nets. A Mappet the size of a loaf comes down the wall above him, head first, and sits on his chest, and hooks its stubby fingers beneath the edge of his jaw.`,
`The face comes off like wet paper. There is a sound, but it is a small one, a label leaving a jar. Underneath there is no skull and there is no scream. There is a smooth hollow, and batting, and a few red cords that have grown into the batting and are still working. The Mappet holds the face up to the lamp. It presses out a wrinkle with its thumb. Then it climbs into the opening and pulls the face on after it, from the inside, and Mr. Aldous opens his eyes.`,
`They feed as they do it. You can see that too. Something goes out of the old man, thin and bright, a thread drawn from a hem: a boat, a woman's wet hair, the name of a dog. The Mappet winds it up and puts it away.`,
`!shut In the morning he goes to work. He is wearing his own face, a little to the left.`,
`@aldous|“It was a good dog,” he tells you from across the street, though you have not spoken. “Yes, thank you. Eleven years.” Stitches run over his cheek and down under his collar. He waves. The hand goes back and forth on the wrist, and then the wrist goes back and forth on something else.`,
`Behind him the doors are opening, all down the row, at the same moment and at the same angle.`],fight:1},

{map:'house',cast:[['luke',2,4,0,1],['elena',5,5,-1,0]],text:[
`You begin to keep a record, because a record is a thing that is outside you.`,
`Day two. Threads beneath the skin of the left forearm, four of them, parallel, red. They do not hurt. When you press one, the ring finger closes.`,
`Day four. The knees crack on the stairs like hinges in a house where the wood has swollen. The right elbow now bends in two places. The second place is more comfortable.`,
`Day five. A seam has come up from the collar to the hinge of the jaw. The stitches are very good. You would not have done them so evenly.`,
`!tilt When you lie down there are fingers inside your chest. You can count them. There are ten, they are tiny, they are porcelain, and they find the gap between the fourth rib and the fifth and they pry. They are not cruel. They have the manner of someone opening a window that has been painted shut. You feel cold glaze against the soft back of the bone. You feel it rest. You feel it try again.`,
`You have not slept. You have not slept. The Eyes do not close when the lids do.`,
`Elena stands in your doorway. The lamp is behind her, and her shadow lies on the floor in front of her, and it is sitting down.`,
`@elena|“Put the jewel back,” she says. It is your father's voice. Then it is a child's. “Luke, put it back, please, put the jewel back.” Her mouth is moving, but it is not moving to this. It is making other words, slowly, with great care, and you watch the lips and you read them. The lips say: he is almost finished.`,
`So you destroy it. You take it out to the step and put it on a stone and bring the hammer down, and it goes to powder, and the powder is in your pocket, and it is round, and it is warm.`,
`You put it in the stove. It is in your pocket. You give it to the harbor, as far out as the double elbow will throw, and watch the fog take it, and you stand for some time with your hands at your sides, not checking. The cloth of the pocket moves. A quarter turn.`,
`You do it again. You do it again. On the pier the fog has a floor, and the floor is in squares, and they are standing on the squares, waiting for you to take your turn.`],fight:2},

{map:'square',cast:[['luke',5,8,0,-1],['mayor',6,4,0,1],['baker',3,4,0,1],['priest',9,4,0,1],['aldous',2,7,1,0]],text:[
`!eyes The more you look, the less of Gross there is.`,
`The chapel has no back. The shops are fronts, propped from behind with timber, and behind the timber there is fog. The bread in the baker's window is a picture of bread. Above the square, where there ought to be sky, there are boards, and from the boards hang the threads, thousands of them, and down every thread a person. It is a stage. You have lived your whole life on a stage and remarked upon the draft.`,
`You look for one who is not occupied. You go from door to door with the red eyes open. The baker is full. The priest is full, there are two in him, sharing. The children in the school sit in rows with their backs unlaced.`,
`@baker|“She is nearly awake,” the town says. It says so all at once, in one voice, every face in the square stretching to the same length. Then they go back to being separate people, and one of them wishes you a good evening, and it is noon.`,
`!tilt They have a word for it. The Awakening. You find it sewn into hems, into altar cloths, into the lining of your own coat. They have been getting ready. For what, the stitching does not say, only that it was here before the harbor, and before the water in the harbor, and that it has a title in the place of a name. Goddess of Destruction. When you read the words the fog at the edge of the square leans inward. The light changes sides.`,
`@mayor|“It cannot come as it is,” says the Mayor, kindly, answering. He straightens your collar over the seam. “It wants something to look out of. True ones. Nobody here had them. We tried everyone.”`,
`You raise your hand, and your Mappets raise their hands. You have thought of this as command. Now, for the first time, you look up, above yourself. The threads that rise from your wrists go to the same boards as all the rest.`,
`You lower your hand. No. The hand is lowered.`,
`You were never the one who holds the strings. You are the last doll. You have been a long time in the making, and they are so pleased with how you have come out.`],fight:3},

{map:'basement',cast:[['luke',1,8,1,0],['first',7,3,-1,0],['elena',8,5,-1,0]],text:[
`The stairs to the basement go down into water. The water is black and has no surface, only a place where the stairs stop being gray.`,
`You go in to the knee. The hinge of the knee takes water, and stiffens. Damp cloth. Copper. This is where the smell lived, all those years. This is what was coming up through the boards.`,
`!eyes It is standing at the far wall. It is as tall as a person. The others are copies of it, small ones, made by someone with less and less cloth. It has a body of porcelain and gray velvet, and arms with too many elbows, and on its head, crooked, stitched there in haste or in love, is your mother's face.`,
`@first|“You ate your supper,” it says. “Good. Good boy. You ate your supper.” The mouth is your mother's. The pause before each word is not.`,
`Elena is beside it, standing in the water in her nightdress. There is no ripple where she meets it. In the reflection she has already turned to look at you. Then she turns to look at you.`,
`@first|“One or the other,” says the thing with your mother's face. “Come and be worn, and be perfect. Or stay, and watch me empty her first.”`,
`You lift your hand. Somebody lifts your hand.`],fight:4},

{map:'basement',cast:[['luke',4,6,1,0],['first',6,4,-1,0],['elena',7,6,-1,0]],text:[
`!eyes It comes apart. You see it come apart, along every seam, batting and red cord and glaze, and the face slides down into the water and floats there looking up. It is quiet. It is quiet.`,
`Then the needle starts. There is no hand on it. It goes in and out, in and out, and the arms are drawn up out of the water, and the head is set upon the neck, and the face is put back, crooked, a little more to the left.`,
`@first|“One or the other,” it says, in the same tone, as if nothing had been done in between. Perhaps nothing had.`,
`@elena|“It's all right, Luke,” Elena says. “I don't mind. I don't mind. Yes, I'd love to.” A line has opened under her jaw. Small fingers are folded over the edge of it, from the inside, waiting politely.`,
`!tilt You look down, because looking down is still allowed. There is a face in the black water. It got there before you did. It is white, and glazed, and it has begun to crack, from the temple to the eye, from the eye to the corner of the mouth, and the cracks are not cracks. They are too even. They follow the seams. They were always going to go there.`,
`You say yes. You hear it said. You had thought there would be a moment before it, with you inside it, deciding.`,
`It does not hurt. Cold glaze. Soft tissue. A click. A click, and the fourth rib, and the fifth. Something small climbs in out of the wet and shuts the door behind it. It smells of velvet. It is tired too. It has come such a long way up.`,
`In and out. In and out. Hold still. Holding still.`]},

{map:'square',dawn:1,cast:[['luke',5,7,0,-1],['elena',5,3,0,1],['mayor',8,5,-1,0],['baker',2,5,1,0],['priest',8,8,-1,0],['aldous',2,8,1,0]],text:[
`Dawn. The square. Gray, and then a paler gray.`,
`Fog at the edges. The stones in rows. Seen from above, and slightly to the side.`,
`Stands in the center of the square. Good posture. The arm is told to lift. A moment passes, and the arm lifts.`,
`The people come out of their doors. Same moment, same angle. They look, and they are glad, they are all very glad, and they stretch their faces to say so and nothing comes out. They leave a path down the middle. It is wide. It is much wider than a person.`,
`Elena comes along it in her good coat. Her eyes are large. Two white points. There is a ribbon tied at her throat. She does not say what it is for.`,
`@elena|“I slept well,” she says. “Did you?”`,
`Something has been asked. There is a place where the answer goes. It is low down, at the front. Pull here, and here.`,
`Smile at her.`,
`She waits. The light changes sides. A second goes by, the whole of it.`,
`@smile|The smile arrives.`,
`She takes the arm. It bends, and bends again, to let her. Somewhere behind the eyes, in the dark, in the smell of glue, something small and porcelain is sitting with its knees drawn up, learning which thread is the hand and which is the face, which is grief, which is Elena. It is careful. It makes mistakes, and unpicks them. It is getting so much better.`,
`!tilt Above the square the boards creak. Something is leaning in to look out.`,
`And you are still here. You are sure of it. You live in a house that is always seen from above and slightly to the side, and at night you sit down and write all of this out, in your own hand, in your own voice, and it hardly takes any practice now.`]}
];
const plain=s=>s.replace(/^(![a-z]+ )?(@[a-z]+\|)?/,'');
