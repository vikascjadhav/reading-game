const rule = (label, rows, note = '') => ({ label, rows, note });
const show = (title, note, words, readingRule = null) => ({ type: 'show', title, note, words, rule: readingRule });
const pick = (title, options, answer, hint, success, word) =>
  ({ type: 'pick', title, options, answer, hint, success, word });
const paired = (first, second) => ({ type: 'paired', title: 'Compare the sounds', questions: [first, second] });
const change = (base, ending, note) => ({ type: 'change', title: 'Tap the e to change the word', base, ending, note });
const quiet = (word, letter, note) => ({ type: 'quiet', title: 'Tap the quiet letter', word, letter, note });
const build = (word, pieces, bank, note) => ({ type: 'build', title: 'Build the word', word, pieces, bank, note });
const split = (word, pieces, note) => ({ type: 'split', title: 'Tap each part in order', word, pieces, note });
const read = (lines, note = 'Read it aloud. Then listen and read it once more.') =>
  ({ type: 'read', title: 'Read it aloud', lines, note });
const lesson = (id, name, ...steps) => ({ id, name, steps, rule: steps.find(step => step.rule)?.rule });
const guidedLesson = (id, name, readingRule, ...steps) => ({ ...lesson(id, name, ...steps), rule: readingRule });

const cRule = rule('Look at the letter after c', [
  { before: 'C like cat', says: 'Before a, o or u, c often says /k/.', examples: 'cat · cot · cup' },
  { before: 'C like city', says: 'Before e, i or y, c often says /s/.', examples: 'cent · city · cycle' }
], 'A common clue, not a promise. Say the word and listen.');

const gRule = rule('Look at the letter after g', [
  { before: 'G like goat', says: 'Before a, o or u, g often says /g/.', examples: 'gap · goat · gum' },
  { before: 'G like giant', says: 'Before e, i or y, g often sounds like /j/.', examples: 'gem · giant · gym' }
], 'Get, give, girl and gift keep the /g/ sound. Clues can have surprises.');

export const worlds = [
  { id: 'magic', name: 'Magic E Lab', theme: 'sun', group: 'sounds', description: 'Add an e and watch a word change!', lessons: [
    lesson('a-e', 'From cap to cape',
      show('Meet magic e', 'A final e is often quiet. It can help a say its name, like in cape.', ['c|*a|p', 'c|*a|p|*e'],
        rule('A handy spelling clue', [
          { before: 'vowel + consonant + e', says: 'The last e is often quiet.', examples: 'cap → cape · kit → kite' },
          { before: 'the first vowel', says: 'It often says its name.', examples: 'cape · kite' }
        ], 'This is a common pattern. Some words, like have, surprise us.')),
      change('cap', 'e', 'A cape is cloth that hangs from your shoulders.'),
      build('tape', ['t', 'a', 'p', 'e'], ['p', 'e', 't', 's', 'a'], 'Listen for the long a in tape.'),
      read(['Sam has a cap.', 'Sam has a cape.'])),
    lesson('i-e', 'From kit to kite',
      show('Let i say its name', 'A final e often helps i sound like the i in kite.', ['k|*i|t', 'k|*i|t|*e'],
        rule('Try the vowel–consonant–e clue', [
          { before: 'i + consonant + e', says: 'i often says its name.', examples: 'kit → kite · pin → pine' },
          { before: 'o + consonant + e', says: 'o often says its name.', examples: 'hop → hope' }
        ])),
      change('kit', 'e', 'A kit is a set of things you use together.'),
      change('hop', 'e', 'This time o says its name, like in hope.'),
      pick('Try this word. Which one rhymes with it?', ['ride', 'pin', 'hot'], 0, 'Look at the i and the last e.', 'Hide and ride rhyme.', 'hide'),
      read(['I can ride a bike.', 'I can fly a kite.'])),
    lesson('exceptions', 'A surprise for magic e',
      show('Some words surprise us', 'The last e is quiet in have. The a still sounds like the a in cat.', ['h|*a|v|e', 'c|*a|v|e'],
        rule('Magic e is a clue, not a promise', [
          { before: 'cape and wave', says: 'a often says its name.', examples: 'cape · wave' },
          { before: 'have', says: 'a keeps its short sound.', examples: 'have · hand' }
        ], 'We look for a pattern, then check the whole word.')),
      pick('Which word has short a?', ['cave', 'have', 'wave'], 1, 'Say the word in “I have a hat.”', 'Have has the short a sound.'),
      read(['I have a red hat.', 'I wave to Sam.']))
  ] },
  { id: 'c', name: 'The Two Sounds of C', theme: 'mint', group: 'sounds', description: 'Meet a cat and take a trip to the city.', lessons: [
    guidedLesson('hard-c', 'C like in cat', cRule,
      show('Compare the two sounds', 'C often sounds like k before a, o or u, and like s before e, i or y. Tap each word and listen.', ['*c|at', '*c|up', '*c|ent', '*c|ity'],
        cRule),
      pick('Which word starts like cat?', ['sun', 'cup', 'fan'], 1, 'Look for the c and say the word.', 'Cup and cat start with the same sound.'),
      pick('Which word starts like city?', ['cup', 'cat', 'cent'], 2, 'Look at the letter after c.', 'Cent and city start with the same sound.'),
      build('cot', ['c', 'o', 't'], ['t', 'a', 'o', 'c'], 'A cot is a small bed.'),
      read(['The cat sat on a cot.'])),
    guidedLesson('soft-c', 'C like in city', cRule,
      show('Compare the two sounds', 'C often sounds like k before a, o or u, and like s before e, i or y. Tap each word and listen.', ['*c|at', '*c|up', '*c|ent', '*c|ity'],
        cRule),
      pick('Where does c sound like s?', ['cup', 'cat', 'cell'], 2, 'Look at the letter right after c.', 'The e in cell is a clue.'),
      pick('Which word starts like cat?', ['city', 'cent', 'cup'], 2, 'Look at the letter after c.', 'Cup and cat start with the same sound.'),
      pick('Try a new word. How does it start?', ['Like cat', 'Like sun'], 1, 'The c is right before i.', 'Circle starts with the same sound as sun.', 'circle'),
      read(['I can see a cat in the city.']))
  ] },
  { id: 'syllables', name: 'Syllable Safari', theme: 'rose', group: 'words', description: 'Break big words into little beats.', lessons: [
    lesson('beats', 'Find the beats',
      show('Big words have beats', 'A syllable is a beat with a vowel sound. Say each word and clap its beats.', ['rain|bow', 'pen|cil', 'pic|nic'],
        rule('Find each spoken beat', [
          { before: 'one mouth beat', says: 'listen for one vowel sound.', examples: 'sun · clap' },
          { before: 'a longer word', says: 'clap each spoken part.', examples: 'rain-bow · pen-cil · pic-nic' }
        ], 'Listen for the spoken parts. Letter count alone cannot tell you how many beats.')),
      split('rainbow', ['rain', 'bow'], 'Clap once for rain and once for bow.'),
      split('picnic', ['pic', 'nic'], 'A picnic is a meal you take outdoors.'),
      pick('How many beats do you hear?', ['1', '2', '3'], 1, 'Say pen-cil. Clap each part.', 'Pencil has two beats.', 'pencil'),
      read(['We had a picnic.', 'I saw a rainbow.'])),
    lesson('chunks', 'Read a longer word',
      split('sunset', ['sun', 'set'], 'Say both parts. Slide them together.'),
      split('fantastic', ['fan', 'tas', 'tic'], 'Say three little parts, then join them. Fantastic means very good.'),
      pick('Find the word with three beats', ['sun', 'napkin', 'fantastic'], 2, 'Say each word slowly. Clap the beats.', 'Fan-tas-tic has three beats.'),
      read(['We sat at sunset.', 'The sky was fantastic.']))
  ] },
  { id: 'stories', name: 'Story Land', theme: 'sky', group: 'stories', description: 'Read a little story and find its clues.', lessons: [
    lesson('kite', 'The runaway kite',
      show('Get ready to read', 'A gust is a sudden push of wind. To tug is to pull.', ['gust', 'tug']),
      read(['Sam and Meg had a red kite.', 'A gust sent it up to a tree.', 'Meg got a long stick.', 'Sam gave the kite a tug. Down it fell!'], 'Read first. Listen when you want help.'),
      pick('Where did the kite get stuck?', ['In a tree', 'On a roof', 'In a pond'], 0, 'Read the story again with Back. Look for where the gust sent the kite.', 'The gust sent the kite into the tree.'),
      pick('How did the stick help?', ['It made a kite', 'It held the wind', 'It reached up high'], 2, 'Think about why Meg chose a long stick.', 'The long stick could reach up to the kite.')),
    lesson('shell', 'A shell for Nia',
      show('Get ready to read', 'A shore is land beside the water. A tide is the rise and fall of the sea.', ['shore', 'tide']),
      read(['Nia ran to the shore.', 'She saw a pink shell in the sand.', 'The tide came in and hid the shell.', 'Nia put a flat rock near the spot.'], 'Read the story. Notice what changed.'),
      pick('What hid the shell?', ['A crab', 'The tide', 'The rock'], 1, 'Look at the sentence after Nia sees the shell.', 'The tide came in and hid it.'),
      pick('Why did Nia put down a rock?', ['To mark the spot', 'To fill a shell', 'To catch a fish'], 0, 'Think about what the rock could help Nia find again.', 'The rock can help her find the spot again.'))
  ] },
  { id: 'g', name: 'The Two Sounds of G', theme: 'lilac', group: 'sounds', description: 'A goat and a giant sound different.', lessons: [
    guidedLesson('hard-g', 'G like in goat', gRule,
      show('Compare the two sounds', 'G often sounds like g in goat before a, o or u, and like j in giant before e, i or y. Tap and listen.', ['*g|oat', '*g|um', '*g|em', '*g|iant'],
        gRule),
      pick('Which word starts like goat?', ['jam', 'gum', 'jet'], 1, 'Say all three words and listen at the start.', 'Gum and goat start the same way.'),
      pick('Which word starts like giant?', ['goat', 'gum', 'gem'], 2, 'Look at the letter after g.', 'Gem and giant start with the same sound.'),
      read(['Gus the goat can jump a gap.'])),
    guidedLesson('soft-g', 'G like in giant', gRule,
      show('Compare the two sounds', 'G often sounds like g in goat before a, o or u, and like j in giant before e, i or y. Tap and listen.', ['*g|oat', '*g|um', '*g|em', '*g|iant'],
        gRule),
      pick('Which word starts like jam?', ['goat', 'gap', 'gem'], 2, 'Check what comes after the g.', 'Gem starts with the j sound. A gem is a pretty stone.'),
      pick('Which word starts like goat?', ['giant', 'gem', 'gum'], 2, 'Look at the letter after g.', 'Gum and goat start with the same sound.'),
      show('Meet a few surprises', 'Get and give keep the hard g sound, like goat.', ['*g|et', '*g|ive']),
      read(['The giant has a red gem.', 'Can I get a gem?']))
  ] },
  { id: 'vowels', name: 'Vowel Adventure', theme: 'peach', group: 'sounds', description: 'Find short vowels and their long sounds.', lessons: [
    lesson('short', 'Short vowel warm-up',
      show('Hear five short vowels', 'Say the middle sound in each word.', ['c|*a|t', 'p|*e|n', 's|*i|t', 'h|*o|p', 'c|*u|p'],
        rule('Listen to the middle', [
          { before: 'a', says: 'short a.', examples: 'cat · map' },
          { before: 'e', says: 'short e.', examples: 'pen · hen' },
          { before: 'i', says: 'short i.', examples: 'sit · pin' },
          { before: 'o', says: 'short o.', examples: 'hop · pot' },
          { before: 'u', says: 'short u.', examples: 'cup · sun' }
        ])),
      pick('Which word has the vowel in sit?', ['set', 'sun', 'pin'], 2, 'Say sit slowly. Listen in the middle.', 'Sit and pin both have short i.'),
      build('hen', ['h', 'e', 'n'], ['a', 'e', 'n', 'h'], 'A hen is a female chicken.'),
      read(['The hen sat in the pen.'])),
    lesson('long', 'Vowels that say their names',
      show('Say the vowel name', 'A long vowel sounds like its letter name. English has several ways to spell long vowels.', ['c|*a|ke', 's|*ee|d', 'b|*i|ke', 'h|*o|me', 'c|*u|te'],
        rule('A vowel can say its name', [
          { before: 'a, e, i, o or u', says: 'can make its long sound.', examples: 'cake · seed · bike · home · cute' }
        ], 'There are different spelling clues for long vowels. Read the whole word.')),
      pick('Find the word with long o', ['hop', 'home', 'him'], 1, 'Listen for the o sound in go.', 'Home has the long o sound.'),
      read(['June can ride home on a bike.'])),
    lesson('teams', 'Vowel teams',
      show('Two letters can team up', 'Ai often spells long a. Ee often spells long e. Oa often spells long o.', ['r|*ai|n', 's|*ee|d', 'b|*oa|t'],
        rule('Vowel teams are spelling clues', [
          { before: 'ai', says: 'often spells long a.', examples: 'rain · train' },
          { before: 'ee', says: 'often spells long e.', examples: 'seed · feet' },
          { before: 'oa', says: 'often spells long o.', examples: 'boat · coat' }
        ], 'A team can spell other sounds in other words.')),
      build('goat', ['g', 'oa', 't'], ['ai', 't', 'g', 'oa'], 'Use one tile for the long o sound.'),
      paired(pick('Which word has ai like rain?', ['train', 'seed', 'boat'], 0, 'Look for ai.', 'Train has ai like rain.'),
        pick('Which word has oa like boat?', ['rain', 'coat', 'seed'], 1, 'Look for oa.', 'Coat has oa like boat.')),
      read(['The rain fell on a boat.', 'A goat was on the boat.'])),
    lesson('r', 'When r joins a vowel',
      show('Listen to the vowel and r', 'R can change the sound of the vowel next to it. Read these parts together.', ['c|*ar', 'b|*ir|d', 'f|*or|k'],
        rule('Vowel + r makes a new sound', [
          { before: 'ar', says: 'say the joined sound.', examples: 'car · star' },
          { before: 'ir, er or ur', says: 'can sound alike.', examples: 'bird · her · turn' },
          { before: 'or', says: 'say the joined sound.', examples: 'fork · storm' }
        ], 'The vowel sound changes when r comes after it.')),
      build('star', ['s', 't', 'ar'], ['or', 'ar', 't', 's'], 'Listen for the part that sounds like the end of car.'),
      read(['A bird sat in the yard.'])),
    lesson('glides', 'Gliding sounds',
      show('Feel your mouth move', 'Oi and oy can spell the sound in toy. Ow and ou can spell the sound in cow.', ['c|*oi|n', 'b|*oy', 'c|*ow', 'l|*ou|d'],
        rule('Some vowel sounds glide', [
          { before: 'oi, oy', says: 'often spell the sound in toy.', examples: 'coin · boy' },
          { before: 'ou, ow', says: 'can spell the sound in cow.', examples: 'loud · cow' }
        ], 'Listen for the sound. English spellings have exceptions.')),
      paired(pick('Which word has the sound in boy?', ['cow', 'coin', 'boat'], 1, 'Listen for the oi sound.', 'Coin and boy have the same vowel sound.'),
        pick('Which word rhymes with loud?', ['load', 'cloud', 'cold'], 1, 'Listen for the sound in cow.', 'Cloud and loud both end with the same sounds.')),
      read(['A boy saw a cow.', 'The cow made a loud sound.']))
  ] },
  { id: 'buddies', name: 'Sound Buddies', theme: 'aqua', group: 'sounds', description: 'Join letters to make a single sound.', lessons: [
    lesson('sh-ch', 'SH and CH',
      show('One sound from two letters', 'Keep s and h together in ship. Keep c and h together in chip.', ['*sh|ip', '*ch|ip', 'fi|*sh'],
        rule('Two letters can spell one sound', [
          { before: 'sh', says: 'says /sh/.', examples: 'ship · fish' },
          { before: 'ch', says: 'says /ch/.', examples: 'chip · chin' }
        ])),
      build('shop', ['sh', 'o', 'p'], ['ch', 'o', 'sh', 'p'], 'Keep sh on one tile.'),
      pick('Which word starts like chip?', ['ship', 'chin', 'thin'], 1, 'Say chip and listen for its first sound.', 'Chin starts with ch too.'),
      read(['Chip got a fish at the shop.'])),
    lesson('th-ck', 'TH and CK',
      show('Try the two sounds of th', 'Put your tongue lightly between your teeth. Your voice buzzes in this and stays quiet in thin. Ck together sounds like k.', ['*th|is', '*th|in', 'du|*ck'],
        rule('Two letters can work together', [
          { before: 'th', says: 'can say /th/ in thin or this.', examples: 'thin · this' },
          { before: 'ck at the end', says: 'says /k/.', examples: 'duck · back' }
        ], 'Feel the buzz in this. Thin starts with a quiet breath.')),
      build('duck', ['d', 'u', 'ck'], ['ch', 'u', 'ck', 'd'], 'Use both letters on one tile for the last sound.'),
      pick('Find the word ending like duck', ['dish', 'back', 'bath'], 1, 'Look for ck at the end.', 'Back and duck both end with the k sound.'),
      read(['This duck is in the bath.'])),
    lesson('ph-qu', 'PH and QU',
      show('Meet ph and qu', 'Ph often sounds like f. Qu often spells the two sounds at the start of queen, k then w.', ['*ph|one', 'dol|*ph|in', '*qu|een', '*qu|ick'],
        rule('Look for these letter teams', [
          { before: 'ph', says: 'often says /f/.', examples: 'phone · dolphin' },
          { before: 'qu', says: 'usually says /kw/.', examples: 'queen · quick' }
        ])),
      build('quiz', ['qu', 'i', 'z'], ['p', 'qu', 'z', 'i'], 'A quiz is a game with questions.'),
      pick('Which word starts like fish?', ['quick', 'phone', 'pink'], 1, 'Try the ph sound.', 'Phone and fish start with the f sound.'),
      read(['The queen had a quick quiz.']))
  ] },
  { id: 'builder', name: 'Word Builder', theme: 'leaf', group: 'words', description: 'Snap letter tiles together to make words.', lessons: [
    lesson('blends', 'Blend and build',
      show('Keep both sounds', 'Say each sound in a blend. Start slowly, then slide the sounds together.', ['*bl|ack', '*st|op', '*tr|ip', '*gr|in'],
        rule('A blend keeps both sounds', [
          { before: 'b + l', says: 'say each sound, then slide.', examples: 'black · blink' },
          { before: 's + t, t + r, g + r', says: 'hear both sounds.', examples: 'stop · trip · grin' }
        ], 'In a blend, you can hear each consonant.')),
      build('stop', ['s', 't', 'o', 'p'], ['p', 's', 'o', 't', 'n'], 'Say s and t in order.'),
      build('grin', ['g', 'r', 'i', 'n'], ['n', 'l', 'g', 'i', 'r'], 'To grin is to smile wide.'),
      read(['I can grin on the trip.'])),
    lesson('doubles', 'Double letters',
      show('Two of the same letter', 'In these words, two of the same consonant work together to spell one sound.', ['be|*ll', 'me|*ss', 'ra|*bb|it'],
        rule('A double consonant', [
          { before: 'll, ss or bb', says: 'shows two letters spelling one sound.', examples: 'bell · mess · rabbit' }
        ], 'Rabbit has a double b in the middle.')),
      build('bell', ['b', 'e', 'll'], ['ss', 'e', 'b', 'll'], 'Use the double l tile at the end.'),
      read(['A rabbit sat by the bell.'])),
    lesson('families', 'Word families',
      show('Change the start', 'Keep ight the same and try a new first sound.', ['l|*ight', 'n|*ight', 'r|*ight'],
        rule('Keep the word family together', [
          { before: 'ight', says: 'keeps the same sound.', examples: 'light · night · right' }
        ], 'Changing the first sound makes a new word.')),
      build('bright', ['b', 'r', 'ight'], ['ight', 'r', 'n', 'b'], 'Bright can mean full of light.'),
      pick('Which word belongs with light?', ['late', 'sight', 'seat'], 1, 'Look for the same ending.', 'Sight and light both end in ight.'),
      read(['The light was bright at night.'])),
    lesson('compounds', 'Put two words together',
      show('Two words make a new word', 'Read the first word. Read the next word. Then say them together.', ['sun|flower', 'foot|ball'],
        rule('A compound word joins two words', [
          { before: 'sun + flower', says: 'makes one new word.', examples: 'sunflower' },
          { before: 'foot + ball', says: 'makes one new word.', examples: 'football' }
        ], 'Read both familiar parts, then join them.')),
      build('sunset', ['sun', 'set'], ['set', 'sand', 'sun', 'sit'], 'Sunset is when the sun goes down.'),
      split('raincoat', ['rain', 'coat'], 'A raincoat helps you stay dry in the rain.'),
      read(['I put on my raincoat.', 'I ran to get the football.'])),
    lesson('endings', 'Little endings',
      show('Read the base and the ending', 'Jump stays the same. In these words, s is for what someone does, ing shows it happening and ed shows it already happened.', ['jump|*s', 'jump|*ing', 'jump|*ed'],
        rule('Keep the base word', [
          { before: 'jump + s', says: 'someone does it now.', examples: 'jumps' },
          { before: 'jump + ing', says: 'it is happening.', examples: 'jumping' },
          { before: 'jump + ed', says: 'it already happened.', examples: 'jumped' }
        ], 'Ed can sound different in different words.')),
      build('jumped', ['jump', 'ed'], ['ing', 'ed', 'jump', 's'], 'Make the word that tells what happened yesterday.'),
      show('Ed can sound different', 'Hear ed in jumped, played and rested. Its sound changes, but it still tells about the past.', ['jump|*ed', 'play|*ed', 'rest|*ed'],
        rule('Ed has three sounds', [
          { before: 'jumped', says: 'ed sounds like /t/.', examples: 'jumped · helped' },
          { before: 'played', says: 'ed sounds like /d/.', examples: 'played · rained' },
          { before: 'rested', says: 'ed sounds like an extra beat.', examples: 'rested · landed' }
        ], 'All three endings tell us it happened already.')),
      read(['The frog jumped.', 'Now it is resting.'])),
    lesson('affixes', 'Change a word’s meaning',
      show('Add a part at either end', 'Un can mean the opposite. Ful can mean full of. Read the parts together.', ['*un|happy', 'help|*ful', '*un|fair'],
        rule('Little word parts change meaning', [
          { before: 'un + a word', says: 'can mean the opposite.', examples: 'happy → unhappy' },
          { before: 'a word + ful', says: 'can mean full of.', examples: 'help → helpful' }
        ], 'The spelling can change a little when word parts join.')),
      build('helpful', ['help', 'ful'], ['un', 'ful', 'help', 'fair'], 'Make a word for someone who gives help.'),
      pick('Which word means the opposite of fair?', ['helpful', 'happy', 'unfair'], 2, 'Try adding un before fair.', 'Unfair means something is not fair.'),
      read(['I felt unhappy.', 'My helpful pal sat with me.']))
  ] },
  { id: 'silent', name: 'Silent Letter Mystery', theme: 'lavender', group: 'sounds', description: 'Spot the letters that stay quiet.', lessons: [
    lesson('kn-wr', 'Quiet letters at the start',
      show('Listen: quiet or heard?', 'Tap each pair. In knee, k is quiet; in kite, you hear k. In write, w is quiet; in wet, you hear w.', ['*k|nee', '*k|ite', '*w|rite', '*w|et'],
        { ...rule('Look and listen to the first letter', [
          { before: 'Quiet letter', says: 'In knee and knot, k is quiet. In write and wrap, w is quiet.', examples: 'knee · knot · write · wrap' },
          { before: 'Letter you can hear', says: 'In kite and kid, you hear k. In wet and win, you hear w.', examples: 'kite · kid · wet · win' }
        ], 'At the start of these words, kn spells /n/ and wr spells /r/. Listen to the whole word.'), comparisonPairs: [['knee', 'kite'], ['knot', 'kid'], ['write', 'wet'], ['wrap', 'win']] }),
      paired(pick('Which word has a quiet k?', ['knee', 'kite'], 0, 'Listen to the first sound.', 'The k in knee is quiet.'),
        pick('Which word lets you hear k?', ['knee', 'kite'], 1, 'Listen for k at the start.', 'You can hear k in kite.')),
      paired(pick('Which word has a quiet w?', ['write', 'wet'], 0, 'Listen to the first sound.', 'The w in write is quiet.'),
        pick('Which word lets you hear w?', ['write', 'wet'], 1, 'Listen for w at the start.', 'You can hear w in wet.')),
      build('knot', ['kn', 'o', 't'], ['wr', 'o', 't', 'kn'], 'A knot holds a string or rope together.'),
      read(['I can tie a knot.', 'I can write my name.'])),
    lesson('mb', 'A quiet letter at the end',
      show('Listen at the end', 'At the end of lamb and comb, mb spells the m sound. A lamb is a young sheep.', ['la|*mb', 'co|*mb', 'thu|*mb'],
        rule('Mb at the end', [
          { before: 'm then b', says: 'you hear /m/.', examples: 'lamb · comb · thumb' }
        ], 'The b stays quiet at the end of these words.')),
      quiet('lamb', 'b', 'Your voice stops after the m sound. The b stays quiet.'),
      pick('Which letter stays quiet?', ['l', 'm', 'b'], 2, 'Say lamb slowly. It ends like ham.', 'The b stays quiet in lamb.', 'lamb'),
      read(['I can comb my doll’s hair.']))
  ] },
  { id: 'treasure', name: 'Tricky Word Treasure', theme: 'gold', group: 'words', description: 'Find the surprising part of a word.', lessons: [
    lesson('said', 'Said and one',
      show('Find the tricky part', 'In said, s and d sound as you expect. Ai is the surprise. It sounds like the e in bed.', ['s|*ai|d', 'b|*e|d'],
        rule('Some words have surprising spellings', [
          { before: 'ai in said', says: 'sounds like short e.', examples: 'said · head' },
          { before: 'learned spelling pattern', says: 'helps you notice the surprise.', examples: 'said · says' }
        ], 'Say the word. Notice which part follows its usual sound clue.')),
      pick('Which letters are the surprise?', ['s', 'ai', 'd'], 1, 'Listen to the middle of said.', 'Ai spells the short e sound in said.', 'said'),
      show('One is another surprise', 'One sounds like won. The spelling is different.', ['one', 'won'],
        rule('This is a word to remember', [
          { before: 'o-n-e', says: 'sounds like “won”.', examples: 'one · done · once' }
        ], 'Say it, read it and meet the surprising part.')),
      read(['“I have one red pen,” said Meg.'])),
    lesson('could', 'Could, would and should',
      show('These three words rhyme', 'The ou spells the vowel in put and the l stays quiet. Keep ould together as you read.', ['c|*ould', 'w|*ould', 'sh|*ould'],
        rule('Learn this word family together', [
          { before: 'ould', says: 'often sounds alike in these words.', examples: 'could · would · should' },
          { before: 'the l', says: 'stays quiet.', examples: 'could · would · should' }
        ])),
      pick('Which letter stays quiet?', ['c', 'l', 'd'], 1, 'Listen to the end of could. You can hear the d.', 'The l stays quiet in these three words.', 'could'),
      read(['“Could you help me?” said Sam.', '“I would like to help,” said Meg.']))
  ] },
  { id: 'challenge', name: 'Reading Challenge', theme: 'orange', group: 'stories', description: 'Try new words and read with expression.', lessons: [
    lesson('decode', 'Try a word on your own',
      show('Look for parts you know', 'Spot a team of letters. Say the parts. Blend them. Try saying the whole word before you tap it.', ['ch|i|m|e', 'f|l|oa|t', 'sh|ar|k'],
        rule('Try these steps with a new word', [
          { before: 'find letter teams', says: 'say each sound and blend.', examples: 'ch in chime · oa in float' },
          { before: 'read the whole word', says: 'then check if it makes sense.', examples: 'chime · float · shark' }
        ])),
      pick('Read this word. Which one rhymes with it?', ['light', 'bit', 'let'], 0, 'The final e helps i say its name.', 'Kite and light rhyme even though their spellings differ.', 'kite'),
      split('dishpan', ['dish', 'pan'], 'A dishpan is a tub for washing dishes.'),
      read(['I can float a little boat in the dishpan.'])),
    lesson('fluency', 'Make it sound like talking',
      read(['“Can you see the moon?” asked Jill.', '“Yes!” said Max. “It is big and bright.”'], 'Read slowly for accuracy. Listen, then reread in a talking voice. Let your voice show the question and the excitement.'),
      pick('Which mark tells you to read a question?', ['.', '!', '?'], 2, 'Look at the end of “Can you see the moon?”', 'A question mark shows someone is asking.'),
      read(['Max shut the gate.', 'Then he ran to catch up with Jill.'], 'Try “Then he ran” in one smooth group. Pause at the full stop.'))
  ] },
  { id: 'pairing', name: 'Pairing Pals', theme: 'ice', group: 'words', description: 'Match words that share a spelling sound.', lessons: [
    lesson('sound-twins', 'Find the sound twins',
      { type: 'match', title: 'Match these vowel teams', note: 'Read each word. Connect words with the same vowel team.', pairs: [
        { id: 'ai', left: 'rain', right: 'train' },
        { id: 'oa', left: 'boat', right: 'float' },
        { id: 'ee', left: 'seed', right: 'green' }
      ] },
      { type: 'match', title: 'Find the ai team', note: 'Connect words with the ai team. It often spells long a.', pairs: [
        { id: 'ai-tail', left: 'tail', right: 'mail' },
        { id: 'ai-paint', left: 'paint', right: 'chain' },
        { id: 'ai-brain', left: 'brain', right: 'train' }
      ] },
      { type: 'match', title: 'Find the oa team', note: 'Connect words with oa. It often spells long o.', pairs: [
        { id: 'oa-road', left: 'road', right: 'toad' },
        { id: 'oa-coast', left: 'coast', right: 'roast' },
        { id: 'oa-goat', left: 'goat', right: 'float' }
      ] },
      { type: 'match', title: 'Find the ee team', note: 'Connect words with ee. It often spells long e.', pairs: [
        { id: 'ee-feet', left: 'feet', right: 'sheet' },
        { id: 'ee-sleep', left: 'sleep', right: 'cheep' },
        { id: 'ee-been', left: 'green', right: 'queen' }
      ] },
      { type: 'match', title: 'Meet the sh team', note: 'Connect words with sh. The two letters make one sound.', pairs: [
        { id: 'sh-ship', left: 'ship', right: 'shop' },
        { id: 'sh-shed', left: 'shed', right: 'shut' },
        { id: 'sh-fish', left: 'fish', right: 'dish' }
      ] },
      { type: 'match', title: 'Meet the ch team', note: 'Connect words with ch. The two letters often make one sound.', pairs: [
        { id: 'ch-chin', left: 'chin', right: 'chop' },
        { id: 'ch-chat', left: 'chat', right: 'chip' },
        { id: 'ch-rich', left: 'rich', right: 'much' }
      ] },
      { type: 'match', title: 'Find ck at the end', note: 'Connect words that end with ck. The letters work as a team.', pairs: [
        { id: 'ck-duck', left: 'duck', right: 'neck' },
        { id: 'ck-pack', left: 'pack', right: 'back' },
        { id: 'ck-sick', left: 'sick', right: 'lock' }
      ] },
      { type: 'match', title: 'Find the igh team', note: 'Connect words with igh. It often spells long i.', pairs: [
        { id: 'igh-light', left: 'light', right: 'night' },
        { id: 'igh-right', left: 'right', right: 'bright' },
        { id: 'igh-high', left: 'high', right: 'sigh' }
      ] },
      { type: 'match', title: 'Find the a-e clue', note: 'Connect words with a consonant between a and quiet e.', pairs: [
        { id: 'ae-cake', left: 'cake', right: 'lake' },
        { id: 'ae-game', left: 'game', right: 'name' },
        { id: 'ae-shape', left: 'shape', right: 'tape' }
      ] },
      { type: 'match', title: 'Find the ar sound', note: 'Connect words with ar. The r changes the vowel sound.', pairs: [
        { id: 'ar-farm', left: 'farm', right: 'park' },
        { id: 'ar-star', left: 'star', right: 'car' },
        { id: 'ar-card', left: 'card', right: 'hard' }
      ] },
      { type: 'match', title: 'Spot the ing ending', note: 'Connect words that end with ing. Read the whole word, too.', pairs: [
        { id: 'ing-jump', left: 'jumping', right: 'hopping' },
        { id: 'ing-look', left: 'looking', right: 'cooking' },
        { id: 'ing-read', left: 'reading', right: 'feeding' }
      ] })
  ] },
  { id: 'motion', name: 'Word Flow Studio', theme: 'lilac', group: 'words', description: 'Watch little word parts join and make a big word.', lessons: [
    lesson('sunflower', 'Make a sunflower',
      { type: 'animate', title: 'Slide the word parts together', note: 'Read each part. Tap the button and watch them join.', parts: ['sun', 'flower'], word: 'sunflower' })
  ] },
  { id: 'practice', name: 'Practice Playground', theme: 'lime', group: 'words', description: 'Play a little mix of things you’ve tried.', lessons: [] },
  { id: 'warmup', name: 'Alphabet Warm-up', theme: 'ice', group: 'sounds', description: 'A little letter and short-word refresher.', lessons: [
    lesson('letters', 'Letter shapes',
      show('Match big and little letters', 'Say the letter names and look at the tall lines and curves.', ['B|b', 'D|d', 'P|p', 'Q|q'],
        rule('Big and little letters match', [
          { before: 'B and b', says: 'are the same letter.', examples: 'B b' },
          { before: 'D, P and Q', says: 'have little-letter partners too.', examples: 'D d · P p · Q q' }
        ], 'The shape can change. The letter stays the same.')),
      pick('Find the little letter d', ['b', 'd', 'p'], 1, 'Look for a tall line on the right.', 'Little d has its tall line on the right.'),
      build('map', ['m', 'a', 'p'], ['p', 'n', 'm', 'a'], 'Say the sounds and slide them together.'),
      read(['I can see a map.']))
  ] }
];

// Keep both sounds and their practice together in one lesson per letter.
for (const [worldId, title] of [['c', 'C like cat and city'], ['g', 'G like goat and giant']]) {
  const world = worlds.find(item => item.id === worldId);
  const [first, second] = world.lessons;
  first.name = title;
  first.steps.push(...second.steps.filter((step, index) => index !== 0));
  first.steps.splice(1, 2, paired(first.steps[1], first.steps[2]));
  for (let index = 2; index < first.steps.length - 1; index++) {
    if (first.steps[index].type === 'pick' && first.steps[index + 1].type === 'pick') {
      first.steps.splice(index, 2, paired(first.steps[index], first.steps[index + 1]));
    }
  }
  world.lessons = [first];
}

for (const [id, extra] of [
  ['sh-ch', pick('Which word starts like ship?', ['chip', 'shop', 'thin'], 1, 'Look for sh at the start.', 'Shop and ship start with sh.')],
  ['th-ck', pick('Which word starts like thin?', ['chin', 'thin', 'ship'], 1, 'Look for th at the start.', 'Thin starts with th.')],
  ['ph-qu', pick('Which word starts like queen?', ['phone', 'quick', 'fish'], 1, 'Look for qu at the start.', 'Quick and queen start with qu.')]
]) {
  const item = worlds.find(world => world.id === 'buddies').lessons.find(lesson => lesson.id === id);
  const index = item.steps.findIndex(step => step.type === 'pick');
  item.steps.splice(index, 1, paired(extra, item.steps[index]));
}

export const sequence = [
  'c/hard-c', 'g/hard-g', 'builder/blends', 'buddies/sh-ch',
  'buddies/th-ck', 'builder/doubles', 'magic/a-e', 'magic/i-e',
  'vowels/long', 'vowels/teams', 'vowels/r',
  'magic/exceptions', 'buddies/ph-qu', 'vowels/glides', 'builder/families',
  'treasure/said', 'silent/kn-wr', 'silent/mb', 'builder/compounds',
  'syllables/beats', 'syllables/chunks', 'builder/endings', 'builder/affixes',
  'treasure/could', 'challenge/decode', 'challenge/fluency', 'stories/kite', 'stories/shell'
];
