// Rhymes and boombox artwork from the original Birthday Beatbox.
const BANK={
 zebra:["Zebras are cool 'cause they go to school,","their stripes help them hide, and that's the rule!","Every zebra's stripes are one of a kind,","just like {name}, the best you'll find!"],
 cat:["Cats are cool and cats are smart,","a purr's a happy rumble from the heart!","They nap all day, then they're up to play,","{name}'s got cat vibes every day!"],
 dog:["Dogs are loyal, dogs are fun,","they wag their tails when the day's begun!","Every dog's nose print is one of a kind,","the best best friend you'll ever find!"],
 horse:["Horses gallop, horses run,","racing through the fields in the sun!","Horses can snooze standing up, it's true,","{name}, you're strong and graceful too!"],
 unicorn:["Unicorns sparkle, unicorns shine,","a magic horn and a rainbow mane, so fine!","The unicorn's Scotland's national animal, it's true,","and {name}, the magic is inside of you!"],
 panda:["Pandas munch bamboo all day long,","black and white and big and strong!","They eat for hours, then roll around,","the cuddliest bear that can be found!"],
 dolphin:["Dolphins jump and dolphins splash,","through the waves they make a dash!","Each one has its own whistle for a name,","{name}, your name's in the rap hall of fame!"],
 penguin:["Penguins waddle, penguins slide,","on their tummies, what a ride!","Emperor penguins huddle to stay warm,","teamwork wins in any storm!"],
 rabbit:["Bunnies hop and bunnies bounce,","jumping high with every pounce!","A happy bunny jump is called a binky, it's true,","{name}, do a happy binky too!"],
 lion:["Lions roar, lions are proud,","a lion's roar is super loud!","You can hear it from eight kilometres away,","{name}, give a big roar today!"],
 tiger:["Tigers are stripy, tigers are bold,","a stripy coat in black and gold!","Even their skin has stripes, it's true,","{name}, be brave, the tiger's in you!"],
 elephant:["Elephants are big and elephants are wise,","with giant ears and gentle eyes!","They use their trunk to smell and spray,","and they remember friends for many a day!"],
 giraffe:["Giraffes are tall, they reach the sky,","nibbling leaves up way up high!","Their tongue is longer than a ruler, what a laugh,","{name}, you're as cool as a giraffe!"],
 monkey:["Monkeys swing from tree to tree,","cheeky and clever and full of glee!","Some use their tails like an extra hand,","the coolest acrobats in the land!"],
 owl:["Owls are wise and owls can see,","in the dark from the top of a tree!","They turn their heads almost all the way round,","and fly through the night without a sound!"],
 butterfly:["Butterflies flutter in the sky,","colours flashing as they fly by!","They taste with their feet, now isn't that neat,","{name}, you're super sweet!"],
 shark:["Sharks swim deep and sharks swim fast,","they've been around since the distant past!","Sharks were here before the trees,","the oldest swimmers in the seas!"],
 octopus:["Octopus, octopus, eight arms wide,","changing colours so it can hide!","It's got three hearts and it's super smart,","{name}, you're a work of art!"],
 hamster:["Hamsters run round and round,","the speediest little wheel in town!","They stuff their cheeks with snacks to go,","{name}, you steal the show!"],
 dinosaur:["Dinosaurs stomp, dinosaurs roar,","they ruled the earth long, long before!","Birds are dinosaurs, flying free,","the coolest fact there could ever be!"],
 fox:["Foxes are clever, foxes are quick,","a bushy tail is their favourite trick!","They wrap it round to stay warm at night,","{name}, you're shining bright!"],
 frog:["Frogs go hop and frogs go leap,","jumping from the shallow to the deep!","Frogs drink water through their skin,","{name}, jump in, let's begin!"],
 turtle:["Turtles are steady, turtles are slow,","but they always get where they want to go!","Sea turtles swim across the sea,","{name}, go at your own speed, be free!"],
 koala:["Koalas cuddle up in a tree,","snoozing as long as long can be!","They can sleep for twenty hours a day,","then wake up munching leaves, hooray!"],
 flamingo:["Flamingos stand on one leg with ease,","balancing gently in the breeze!","They turn pink from the shrimp they eat,","{name}, that pick can't be beat!"],
 kangaroo:["Kangaroos bounce across the land,","their mighty tail helps them stand!","A baby kangaroo is called a joey, it's true,","snuggled in the pouch, peekaboo!"],
 wombat:["Wombats dig with super-strong paws,","burrowing tunnels without a pause!","Snug underground, cosy and round,","{name}'s the coolest digger around!"],
 platypus:["A platypus has a duck-like bill,","it swims through rivers with super skill!","It's a mammal that lays eggs, it's true,","the funniest mix, just made for you!"],
 emu:["Emus are tall and emus run fast,","zooming over the outback grass!","They can't fly but they sure can race,","{name}, you've got a winning pace!"],
 quokka:["Quokkas smile with the happiest face,","hopping round their island place!","They live on Rottnest, near Perth, it's true,","and they're smiling back at you!"],
 cow:["Cows go moo and cows munch grass,","chilling in the field, they're top class!","Cows have best friends, it's true, they do,","{name}, your friends are cheering for you!"],
 pink:["Pink is happy, pink is bright,","like a sunset glowing in the light!","Flamingos turn pink from the food they eat,","{name}'s colour can't be beat!"],
 purple:["Purple's royal, purple's grand,","the colour of kings across the land!","Long ago purple dye cost more than gold,","{name}, you're brave and bold!"],
 blue:["Blue like the sky and blue like the sea,","the colour of calm, as cool as can be!","The sky looks blue 'cause the air scatters light,","{name}, your future is bright!"],
 red:["Red is strong and red is bold,","like a ladybird, a sight to behold!","Strawberries, fire engines, a big red heart,","{name}, you're super smart!"],
 green:["Green like the grass and green like the trees,","green like a frog and the summer leaves!","Plants are green 'cause they catch the sun,","{name}, you're second to none!"],
 yellow:["Yellow's sunny, yellow's bright,","like a bumblebee buzzing in the light!","The sun is really white, it's true,","but yellow's a happy colour, just like you!"],
 orange:["Orange! Nothing rhymes, they say,","but {name} makes it rhyme anyway!","The colour was named after the fruit, it's true,","orange you glad that it's picked by you!"],
 rainbow:["Rainbows shine when the sun meets rain,","stretching colours across the plain!","Red, orange, yellow, green and blue,","indigo, violet, {name}, that's you!"],
 gold:["Gold is shiny, gold is bright,","gold never rusts, it stays just right!","{name} picked gold, what a shining choice,","everybody cheer with your loudest voice!"],
 black:["Black is cool like the night-time sky,","where the stars and the moon go floating by!","{name} picked black, so sleek and smart,","a colour with a starry heart!"],
 white:["White like snow and fluffy clouds,","{name}, you make us proud!","Mix every colour of light and see,","you get white, as bright as can be!"],
 pizza:["Pizza, pizza, cheesy and hot,","{name} loves pizza a lot!","Margherita's colours match Italy's flag,","red, white and green, now that's a fact to brag!"],
 pasta:["Spaghetti, spaghetti, twirl it round,","the slurpiest noodles to be found!","There are hundreds of pasta shapes, it's true,","{name}, there's a shape for you!"],
 chocolate:["Chocolate, chocolate, yummy and sweet,","a birthday treat that can't be beat!","It's made from beans that grow on a tree,","the cacao tree, as cool as can be!"],
 icecream:["Ice cream, ice cream, cold and sweet,","the perfect birthday party treat!","Scoop it up, one, two, three,","sprinkles for you and sprinkles for me!"],
 strawberry:["Strawberries red, strawberries sweet,","juicy and yummy and fun to eat!","They wear their seeds on the outside, it's true,","about two hundred each, woo hoo!"],
 pancake:["Pancakes, pancakes, flip them high,","stack them up into the sky!","Add some fruit or a drizzle of honey,","{name}'s breakfast is fun and sunny!"],
 samosa:["Samosa, samosa, a triangle treat,","crispy and golden and yummy to eat!","Filled with potato and peas inside,","{name}, take a bite and enjoy the ride!"],
 crisps:["Crisps, crisps, crunch crunch crunch,","the noisiest snack in your packed lunch!","Ready salted, cheese and onion too,","{name}, there's a flavour just for you!"],
 sausage:["Sausages sizzle in the pan,","{name}'s the number one sausage fan!","With mash and gravy, yum yum yum,","a happy dinner for your tum!"],
 fishfingers:["Fish fingers, crispy and gold,","the tastiest teatime, so I'm told!","With chips and peas upon your plate,","{name}, that dinner's really great!"],
 beans:["Beans on toast, warm and yummy,","a happy feeling in your tummy!","Pop them on bread with a cheesy top,","{name}, that's a tasty stop!"],
 chips:["Chips, chips, crispy and gold,","warm and yummy, so I'm told!","There are thousands of kinds of potato, it's true,","{name}, that's a tasty pick for you!"],
 cake:["Birthday cake with candles bright,","make a wish and blow with all your might!","Frosting, sprinkles, a slice for all,","{name}, we're having a ball!"],
 banana:["Bananas are berries, isn't that wild,","the funniest fruit for every child!","Peel it, eat it, share it around,","{name}'s got the coolest sound!"],
 apple:["Apples are crunchy, apples are sweet,","red or green, they're fun to eat!","Apples float, they're a quarter air,","bobbing for apples, if you dare!"],
 cheese:["Cheese, cheese, say cheese and smile,","{name}'s got the coolest style!","There are over a thousand kinds of cheese,","hard or soft, whatever you please!"],
 popcorn:["Popcorn pops when it gets hot,","water turns to steam, pop pop pop!","Fluffy and crunchy, a movie treat,","{name}, that's a tasty beat!"],
 watermelon:["Watermelon, juicy and sweet,","a big green stripy summer treat!","It's mostly water, so it's super refreshing,","{name}, your rhymes are a blessing!"],
 sushi:["Sushi rolls all neat and round,","the tastiest bites that can be found!","Rice and seaweed rolled up tight,","{name}, that's a choice just right!"],
 dancing:["Dancing, dancing, move your feet,","{name}'s got the rhythm and the beat!","Dancing makes you happy, that's a fact,","so spin around and bring it back!"],
 singing:["Singing, singing, sing it loud,","{name}'s voice will wow the crowd!","Singing makes you happy inside,","so sing along and enjoy the ride!"],
 drawing:["Drawing, drawing, pencils out,","that's what imagination's all about!","Every doodle is a brand new start,","{name}, you're making art!"],
 swimming:["Swimming, swimming, in the pool,","{name} in the water is super cool!","Kick your legs and splash around,","the happiest swimmer to be found!"],
 football:["Football, football, kick the ball,","{name} is having a ball!","Passing, teamwork, having fun,","together everybody's number one!"],
 reading:["Reading, reading, open a book,","a brand new world in every nook!","Stories take you far away,","{name}, read on, hip hooray!"],
 gymnastics:["Cartwheels, handstands, roly-polies too,","{name} can twist and tumble through!","Stretch up high and spin around,","flipping and flying off the ground!"],
 gaming:["Gaming, gaming, press start,","{name}'s got a gamer's heart!","Build a world or race a car,","level up, you're a superstar!"],
 riding:["Riding, riding, saddle up,","giddy-up, giddy-up, up up up!","Trotting along with a happy horse,","{name}, you're a natural, of course!"],
 music:["Music, music, feel the beat,","tap your hands and stomp your feet!","Music makes the whole world sing,","{name}, you can do anything!"],
 flying:["Flying, flying, way up high,","{name} zooming through the sky!","Birds and planes all wave hello,","up, up and away we go!"],
 invisible:["Invisible! Now you see me, now you don't,","{name} is hiding, will they find you? They won't!","Tiptoe, tiptoe, quiet as a mouse,","then pop out, surprise, all over the house!"],
 strength:["Super strength, lift a car,","{name} is a mighty star!","Strong and kind, that's the way,","helping everyone every day!"],
 speed:["Super speed, zoom zoom zoom,","{name} races round the room!","Faster than a cheetah, quick as light,","zipping round the world in a single night!"],
 teleport:["Teleport! Blink and you're there,","the beach, the moon, or anywhere!","Breakfast in Paris, lunch by the sea,","{name}, how fun would that be!"],
 magic:["Magic powers, wave your hand,","{name}'s the coolest wizard in the land!","Sparkles, rainbows, a puff of smoke,","magic and kindness, that's no joke!"],
 animals:["Talking to animals, what a treat,","chatting with every cat you meet!","Ask the owl and ask the bee,","{name}, what would they say to me?"]
};
const ALIAS={zebras:'zebra',kitten:'cat',kitty:'cat',cats:'cat',puppy:'dog',doggy:'dog',dogs:'dog',pony:'horse',kangaroos:'kangaroo',roo:'kangaroo',joey:'kangaroo',wombats:'wombat',platypuses:'platypus',emus:'emu',quokkas:'quokka',horses:'horse',unicorns:'unicorn',bunny:'rabbit',bunnies:'rabbit',rabbits:'rabbit',pandas:'panda',dolphins:'dolphin',penguins:'penguin',lions:'lion',tigers:'tiger',elephants:'elephant',giraffes:'giraffe',monkeys:'monkey',owls:'owl',butterflies:'butterfly',sharks:'shark',dinosaurs:'dinosaur',dino:'dinosaur',trex:'dinosaur',foxes:'fox',frogs:'frog',turtles:'turtle',tortoise:'turtle',koalas:'koala',flamingos:'flamingo',cows:'cow',
 violet:'purple',lilac:'purple',spaghetti:'pasta',noodles:'pasta',macaroni:'pasta','ice cream':'icecream',icecream:'icecream',strawberries:'strawberry',pancakes:'pancake',fries:'chips',samosas:'samosa',samoosa:'samosa','fish and chips':'chips','fish n chips':'chips',sausages:'sausage',hotdog:'sausage','hot dog':'sausage','fish fingers':'fishfingers','fish finger':'fishfingers','beans on toast':'beans','baked beans':'beans','birthday cake':'cake',bananas:'banana',apples:'apple',dance:'dancing',sing:'singing',draw:'drawing',painting:'drawing',paint:'drawing',swim:'swimming',soccer:'football',read:'reading',books:'reading',gymnastic:'gymnastics',cartwheels:'gymnastics',games:'gaming','video games':'gaming',horseriding:'riding','horse riding':'riding',fly:'flying',invisibility:'invisible','super strength':'strength',strong:'strength','super speed':'speed',fast:'speed',teleporting:'teleport','talk to animals':'animals','talking to animals':'animals',lego:'drawing'};
// Rhyme families for ANY name or answer: line ends with the first line that matches
const FAM=[
 [/een$/,"the best we've ever seen!"],[/(ine|yne)$/,"let your light shine!"],[/(ain|ane|aine)$/,"dancing in the rain!"],
 [/(a|ah|ar|arr)$/,"you're a superstar, ooh la la!"],[/(ee|ie|y|ey|i|ea)$/,"the coolest thing there could ever be!"],
 [/(ay|ae|ai)$/,"hip hip hooray!"],[/(oo|ue|ew|ou|u)$/,"dreams come true, woo hoo!"],[/(o|oe)$/,"now on with the show, here we go!"],
 [/(el|elle|ell)$/,"ring the birthday bell!"],[/(ace|ase)$/,"a great big smile on your face!"],[/(ose|oes|oze)$/,"strike a pose!"],
 [/(ack|ac|ak)$/,"bring the beat back!"],[/(um|om|iam|dam|ham)$/,"bang the birthday drum!"],[/am$/,"wham bam, grand slam!"],
 [/(ed|ead)$/,"full steam ahead!"],[/ad$/,"super rad!"],[/(et|ette|ett)$/,"the best rap yet!"],[/(all|aul|awl)$/,"having a ball!"],
 [/ing$/,"you can do anything!"],[/(ight|ite)$/,"shining super bright!"],[/ark$/,"glowing in the dark!"],[/og$/,"hop like a frog, jog jog jog!"],[/at$/,"how cool is that!"],
 [/ish$/,"make a birthday wish!"],[/ake$/,"let's eat birthday cake!"],[/ink$/,"quicker than a wink!"],[/it$/,"that's a hit!"],
 [/(er|or|our)$/,"rapping together, forever and ever!"],[/(an|en|in|on|un|yn|ann|enn)$/,"count to ten and rap it again!"]
];
const COLS=[['#ff7cbc','#e0247f'],['#6ff0cf','#14a882'],['#ffe27a','#eaa800'],['#b99bff','#7444ec'],['#ffb27a','#ee6a12'],['#7cc8ff','#1d78dc']],PITCH=[1.05,1.3,.88,1.2,.96,1.4];
function boxSVG(i,legs){const [a,b]=COLS[i%6];return `<svg viewBox="0 0 320 ${legs?312:272}" aria-hidden="true"><defs>
<linearGradient id="bg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<linearGradient id="ch${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f9"/><stop offset=".45" stop-color="#b9bfc9"/><stop offset=".55" stop-color="#8d94a1"/><stop offset="1" stop-color="#dfe3e9"/></linearGradient>
<radialGradient id="cg${i}"><stop offset="0" stop-color="#5a5a6e"/><stop offset=".6" stop-color="#22222e"/><stop offset="1" stop-color="#0e0e16"/></radialGradient></defs>
<line x1="262" y1="98" x2="308" y2="12" stroke="#1d1d26" stroke-width="7" stroke-linecap="round"/><line x1="262" y1="98" x2="308" y2="12" stroke="#d9dde3" stroke-width="3.5" stroke-linecap="round"/><circle cx="308" cy="12" r="5" fill="#d9dde3" stroke="#1d1d26" stroke-width="2"/>
<path d="M66 100V54Q66 42 78 42H242Q254 42 254 54V100" fill="none" stroke="#1d1d26" stroke-width="17" stroke-linejoin="round"/>
<path d="M66 100V54Q66 42 78 42H242Q254 42 254 54V100" fill="none" stroke="url(#ch${i})" stroke-width="10" stroke-linejoin="round"/>
<rect x="112" y="35" width="96" height="14" rx="7" fill="#1d1d26"/>
<g class="hat"><polygon points="160,0 139,34 181,34" fill="#ffd23f" stroke="#1d1d26" stroke-width="2"/><polygon points="160,0 150,17 170,17" fill="#3ee0b5"/><circle cx="160" cy="3" r="6" fill="#fff"/></g>
<rect x="8" y="94" width="304" height="170" rx="16" fill="url(#bg${i})" stroke="#1d1d26" stroke-width="4"/>
<rect x="14" y="99" width="292" height="8" rx="4" fill="#fff" opacity=".3"/>
<rect x="16" y="104" width="288" height="40" rx="8" fill="url(#ch${i})" stroke="#1d1d26" stroke-width="2"/>
${[38,64].map(x=>`<circle cx="${x}" cy="124" r="10" fill="url(#ch${i})" stroke="#1d1d26" stroke-width="2"/><line x1="${x}" y1="124" x2="${x}" y2="116" stroke="#1d1d26" stroke-width="2.5"/>`).join('')}
<rect x="88" y="109" width="144" height="30" rx="4" fill="#0d241d" stroke="#1d1d26" stroke-width="2"/>
<text class="nm" x="160" y="131" text-anchor="middle">?</text>
${[246,258,270,282,294].map((x,k)=>`<rect x="${x}" y="${116+(k%3)*3}" width="7" height="${16-(k%3)*3}" rx="2" fill="${k<3?'#3ee0b5':'#ff4fa3'}"/>`).join('')}
<g class="eleven"><polygon points="290.0,66.0 300.6,85.4 322.3,89.5 307.1,105.6 310.0,127.5 290.0,118.0 270.0,127.5 272.9,105.6 257.7,89.5 279.4,85.4" fill="#ffd23f" stroke="#1d1d26" stroke-width="2.5" stroke-linejoin="round"/><text x="290" y="109" text-anchor="middle" style="font:400 22px Bungee,Impact,sans-serif;fill:#2a1040">★</text></g>
${[76,244].map(x=>`<g class="spk"><circle cx="${x}" cy="202" r="56" fill="url(#ch${i})" stroke="#1d1d26" stroke-width="3"/><circle cx="${x}" cy="202" r="47" fill="#14141c"/><circle cx="${x}" cy="202" r="39" fill="none" stroke="#2c2c3a" stroke-width="3"/><circle cx="${x}" cy="202" r="30" fill="url(#cg${i})"/><circle cx="${x}" cy="202" r="11" fill="url(#ch${i})"/><circle cx="${x}" cy="202" r="5" fill="${b}"/></g>`).join('')}
<rect x="136" y="150" width="48" height="92" rx="7" fill="#1d1d26" stroke="url(#ch${i})" stroke-width="3"/>
<rect x="140" y="156" width="40" height="30" rx="4" fill="#33334a"/>
${[150,170].map(x=>`<g class="reel"><circle cx="${x}" cy="171" r="9" fill="#fff"/><path d="M${x} 162v18M${x-7.8} 166.5l15.6 9M${x-7.8} 175.5l15.6-9" stroke="#2a1040" stroke-width="2.2"/><circle cx="${x}" cy="171" r="3" fill="#2a1040"/></g>`).join('')}
<rect class="mouth" x="146" y="196" width="28" height="18" rx="6" fill="#ff4fa3" stroke="#fff" stroke-width="3"/>
${[142,151,160,169,178].map((x,k)=>`<rect x="${x-2}" y="222" width="4" height="14" rx="2" fill="#555"/><rect x="${x-4}" y="${224+((k*7)%9)}" width="8" height="4" rx="1.5" fill="#d9dde3"/>`).join('')}
${legs?[96,224].map((x,k)=>`<g class="leg${k}"><rect x="${x-6}" y="262" width="12" height="30" rx="5" fill="#1d1d26"/><path d="M${x-22} 306Q${x-22} 288 ${x-4} 288H${x+8}Q${x+26} 290 ${x+26} 300V306Z" fill="#fff" stroke="#1d1d26" stroke-width="3"/><path d="M${x-14} 296H${x+16}" stroke="${b}" stroke-width="4"/></g>`).join(''):`<rect x="30" y="262" width="34" height="8" rx="3" fill="#1d1d26"/><rect x="256" y="262" width="34" height="8" rx="3" fill="#1d1d26"/>`}</svg>`}
export { BANK, ALIAS, FAM, COLS, boxSVG };
