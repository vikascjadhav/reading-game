export const ruleSections = [
  {
    id: 'letter-sounds',
    title: 'Letters can change their sound',
    summary: 'Look for clues. Sound out the word. Remember that a clue is not always a promise.',
    rules: [
      {
        title: 'C has two common sounds',
        pattern: 'c + a, o, u  →  /k/',
        clue: 'Before a, o or u, c often says the sound at the start of cat.',
        examples: 'cat · cot · cup',
        note: 'Before e, i or y, c often says /s/, as in cent, city and cycle.'
      },
      {
        title: 'C can sound like S',
        pattern: 'c + e, i, y  →  /s/',
        clue: 'Look at the letter right after c. E, i or y is a helpful clue.',
        examples: 'cent · city · cycle',
        note: 'This is a common pattern. Read the whole word and check the sound.'
      },
      {
        title: 'G has two common sounds',
        pattern: 'g + a, o, u  →  /g/',
        clue: 'Before a, o or u, g often says the first sound in goat.',
        examples: 'gap · goat · gum',
        note: 'Before e, i or y, g often sounds like the j at the start of jam.'
      },
      {
        title: 'G can sound like J',
        pattern: 'g + e, i, y  →  /j/',
        clue: 'Look at the letter right after g. E, i or y is a helpful clue.',
        examples: 'gem · giant · gym',
        note: 'Get, give, girl and gift keep the hard g sound. Clues have surprises.'
      },
      {
        title: 'C, K and CK can spell /k/',
        pattern: 'c at the start · k before e, i, y · ck at the end',
        clue: 'These spellings often help us choose letters for the /k/ sound.',
        examples: 'cat · kit · duck',
        note: 'There are other spellings, too. Sound out the whole word.'
      },
      {
        title: 'S can sound like Z',
        pattern: 's  →  /s/ or /z/',
        clue: 'The s at the end of a word can sound like /s/ or /z/.',
        examples: 'cups · dogs',
        note: 'Listen to the final sound in each whole word.'
      },
      {
        title: 'X often spells two sounds',
        pattern: 'x  →  /k/ + /s/',
        clue: 'At the end of a short word, x often spells both sounds together.',
        examples: 'box · six',
        note: 'X can make other sounds in other words.'
      },
      {
        title: 'Y can be a consonant or vowel',
        pattern: 'y at the start → /y/ · y at the end → a vowel sound',
        clue: 'At the start of yes, y is a consonant. At the end, it can be a vowel.',
        examples: 'yes · happy · sky',
        note: 'The y at the end sounds different in happy and sky.'
      }
    ]
  },
  {
    id: 'vowel-sounds',
    title: 'Vowels have different clues',
    summary: 'Listen to the vowel. Check what comes before and after it.',
    rules: [
      {
        title: 'A short vowel in a closed word',
        pattern: 'vowel + consonant often makes a short vowel',
        clue: 'A consonant closes in the vowel, as in cat.',
        examples: 'cat · bed · sit · hop · sun',
        note: 'This is a common clue. Listen to the vowel in the whole word.'
      },
      {
        title: 'A vowel can say its name',
        pattern: 'long vowel = the vowel’s letter name',
        clue: 'Long a, e, i, o and u sound like the names of the letters.',
        examples: 'cake · seed · bike · home · cute',
        note: 'English uses several spellings for a long vowel.'
      },
      {
        title: 'Magic E often helps',
        pattern: 'vowel + consonant + e → first vowel often says its name',
        clue: 'The last e is often quiet. It can change the earlier vowel sound.',
        examples: 'cap → cape · kit → kite · hop → hope',
        note: 'Some words surprise us. Have, give, love and come keep a short vowel.'
      },
      {
        title: 'AI and AY often spell long A',
        pattern: 'ai in the middle · ay often at the end',
        clue: 'These teams often spell the long a sound.',
        examples: 'rain · train · play · tray',
        note: 'These are common places to spot them, with exceptions.'
      },
      {
        title: 'EE and EA can spell long E',
        pattern: 'ee · ea',
        clue: 'Both teams often spell the long e sound.',
        examples: 'seed · feet · each · dream',
        note: 'Ea can spell other sounds, as in head and bread.'
      },
      {
        title: 'OA and OW can spell long O',
        pattern: 'oa · ow',
        clue: 'Oa often comes in the middle. Ow can spell long o at the end.',
        examples: 'boat · coat · snow · grow',
        note: 'Ow also spells the sliding sound in cow.'
      },
      {
        title: 'R changes the vowel sound',
        pattern: 'vowel + r → a new vowel sound',
        clue: 'Say the vowel and r together. They make a different sound.',
        examples: 'car · bird · her · fork · turn',
        note: 'The sound in her, bird and turn can sound alike.'
      },
      {
        title: 'Some vowel sounds slide',
        pattern: 'oi, oy · ou, ow',
        clue: 'Your mouth moves from one vowel sound to another.',
        examples: 'coin · boy · out · cow',
        note: 'Oi and oy often match. Ou and ow can spell different sounds.'
      },
      {
        title: 'An open syllable can have a long vowel',
        pattern: 'syllable ends in a vowel → vowel often says its name',
        clue: 'There is no consonant after the vowel in that syllable.',
        examples: 'he · she · go · hi',
        note: 'This clue helps us read parts inside longer words.'
      }
    ]
  },
  {
    id: 'letter-teams',
    title: 'Letters work together',
    summary: 'A team can make one sound, or a blend can keep both sounds.',
    rules: [
      {
        title: 'SH spells one sound',
        pattern: 'sh → /sh/',
        clue: 'Two letters work together to make one sound.',
        examples: 'ship · shop · fish',
        note: 'Keep sh together as you read.'
      },
      {
        title: 'CH often spells one sound',
        pattern: 'ch → /ch/',
        clue: 'C and h work together in these words.',
        examples: 'chip · chin · much',
        note: 'Ch can sound different in some words, like school.'
      },
      {
        title: 'TH can sound quiet or buzzy',
        pattern: 'th → two sounds',
        clue: 'Put your tongue lightly between your teeth.',
        examples: 'thin · bath · this · them',
        note: 'Your voice stays quiet in thin and buzzes in this.'
      },
      {
        title: 'WH often starts with W',
        pattern: 'wh → /w/',
        clue: 'In many words, the w is the sound you hear.',
        examples: 'when · whip · which',
        note: 'Some speakers say which and witch alike.'
      },
      {
        title: 'PH often sounds like F',
        pattern: 'ph → /f/',
        clue: 'Two letters often work together to spell the f sound.',
        examples: 'phone · dolphin · graph',
        note: 'This pattern often appears in longer words.'
      },
      {
        title: 'NG can make one sound',
        pattern: 'ng → the end of sing',
        clue: 'The back of your tongue lifts for this ending sound.',
        examples: 'sing · ring · song',
        note: 'Keep the letters together when you read.'
      },
      {
        title: 'QU usually starts /kw/',
        pattern: 'qu → /k/ + /w/',
        clue: 'Q is usually followed by u. Together they often start queen.',
        examples: 'queen · quick · quiz',
        note: 'Keep q and u together when you build the word.'
      },
      {
        title: 'A blend keeps its sounds',
        pattern: 'b + l → /b/ + /l/',
        clue: 'Say both consonants. Slide them together without dropping either.',
        examples: 'black · stop · trip · grin',
        note: 'In a blend, you can still hear each consonant.'
      },
      {
        title: 'Two same consonants spell one sound',
        pattern: 'll · ss · bb',
        clue: 'Double letters can work together to spell one consonant sound.',
        examples: 'bell · mess · rabbit',
        note: 'Read the whole word to find the vowel and its sound.'
      }
    ]
  },
  {
    id: 'quiet-letters',
    title: 'Some letters stay quiet',
    summary: 'Read the sounds you hear. Then notice the letters that help spell the word.',
    rules: [
      {
        title: 'E at the end is often quiet',
        pattern: 'cap + e → cape',
        clue: 'The last e often stays quiet and helps the first vowel say its name.',
        examples: 'cap → cape · pet → Pete',
        note: 'Have, give, come, some and love are common surprises.'
      },
      {
        title: 'KN at the start says N',
        pattern: 'kn → /n/',
        clue: 'The k is written, but you do not hear it at the start.',
        examples: 'knee · knot · know',
        note: 'Start reading with the n sound.'
      },
      {
        title: 'WR at the start says R',
        pattern: 'wr → /r/',
        clue: 'The w is written, but you do not hear it at the start.',
        examples: 'write · wrap · wrist',
        note: 'Start reading with the r sound.'
      },
      {
        title: 'MB at the end says M',
        pattern: 'mb → /m/',
        clue: 'At the end of these words, b stays quiet.',
        examples: 'lamb · comb · thumb',
        note: 'Listen all the way to the last sound.'
      },
      {
        title: 'IGH often spells long I',
        pattern: 'igh → long i',
        clue: 'These three letters often work together. G and h stay quiet.',
        examples: 'night · light · right',
        note: 'Read igh as one vowel team.'
      },
      {
        title: 'Some words have a surprising part',
        pattern: 'said → s + ai + d',
        clue: 'In said, ai sounds like the short e in bed.',
        examples: 'said · head · bread',
        note: 'Ea and ai can spell other sounds in other words.'
      },
      {
        title: 'Learn this word family together',
        pattern: 'ould',
        clue: 'The l is quiet in these three words.',
        examples: 'could · would · should',
        note: 'Say the whole word and notice the vowel sound.'
      },
      {
        title: 'One sounds like WON',
        pattern: 'o-n-e → /wun/',
        clue: 'The spelling does not show every sound we hear.',
        examples: 'one · once',
        note: 'Say it, read it and remember the surprising part.'
      }
    ]
  },
  {
    id: 'big-words',
    title: 'Clues inside longer words',
    summary: 'Read one part at a time. Join familiar chunks to make a longer word.',
    rules: [
      {
        title: 'A syllable has a vowel sound',
        pattern: 'clap each spoken beat',
        clue: 'Say a long word slowly and clap its vowel beats.',
        examples: 'rain-bow · pen-cil · fan-tas-tic',
        note: 'Listen for the spoken parts. Letter count alone does not tell the beats.'
      },
      {
        title: 'Two words can join',
        pattern: 'sun + flower → sunflower',
        clue: 'Read both small words, then blend them together.',
        examples: 'sunflower · football · raincoat',
        note: 'A joined word has a new meaning.'
      },
      {
        title: 'A word family keeps its spelling',
        pattern: '-ight',
        clue: 'Keep a familiar word ending. Try a new beginning sound.',
        examples: 'light · night · right',
        note: 'Changing the first sound makes another word.'
      },
      {
        title: 'UN can change the meaning',
        pattern: 'un + happy → unhappy',
        clue: 'Un can mean the opposite of the word that follows.',
        examples: 'unhappy · unfair · unzip',
        note: 'Read un and the small word together.'
      },
      {
        title: 'FUL and LESS are endings',
        pattern: 'help + ful · help + less',
        clue: 'Ful can mean full of. Less can mean without.',
        examples: 'helpful · fearless',
        note: 'Read the small word and its ending.'
      },
      {
        title: 'S can show more than one',
        pattern: 'one cup → two cups',
        clue: 'At the end of a naming word, s or es often means more than one.',
        examples: 'cats · dogs · dishes',
        note: 'S can sound /s/ or /z/. Es adds a syllable in dishes.'
      },
      {
        title: 'ING shows an action happening',
        pattern: 'jump + ing → jumping',
        clue: 'Add ing to show something is happening now.',
        examples: 'jumping · helping · resting',
        note: 'When a word ends in quiet e, we often drop it: hope → hoping.'
      },
      {
        title: 'ED tells us it happened',
        pattern: 'jump + ed → jumped',
        clue: 'The ending ed tells us an action happened already.',
        examples: 'jumped · played · rested',
        note: 'Ed can sound /t/, /d/ or add a beat, as in rested.'
      },
      {
        title: 'Sometimes a letter doubles',
        pattern: 'hop + ing → hopping',
        clue: 'Before ing, a short vowel followed by one consonant often doubles it.',
        examples: 'hop → hopping · run → running',
        note: 'We do not double every ending. Read and check the word.'
      },
      {
        title: 'Quiet E sometimes steps aside',
        pattern: 'hope + ing → hoping',
        clue: 'Before ing, the final e often drops away.',
        examples: 'hope → hoping · make → making',
        note: 'This is a common spelling clue. Some words keep their e.'
      }
    ]
  },
  {
    id: 'sentence-clues',
    title: 'Reading clues on the page',
    summary: 'Use the sentence to know when to pause and how a voice might sound.',
    rules: [
      {
        title: 'A full stop means pause',
        pattern: '.',
        clue: 'Finish the thought. Take a small breath before the next sentence.',
        examples: 'The cat sat. The dog ran.'
      },
      {
        title: 'A question mark asks something',
        pattern: '?',
        clue: 'Read a question as if you are asking someone.',
        examples: 'Can you see the kite?'
      },
      {
        title: 'An exclamation mark sounds excited',
        pattern: '!',
        clue: 'Use a lively voice, but keep the words clear.',
        examples: 'I found it!'
      },
      {
        title: 'Commas give a short pause',
        pattern: ',',
        clue: 'Pause at the comma, then continue the same thought.',
        examples: 'Sam, Meg and Nan read.'
      },
      {
        title: 'Read words in smooth groups',
        pattern: 'read · pause · reread',
        clue: 'Sound out new words. Read the whole sentence smoothly.',
        examples: 'Then he ran to catch up with Jill.',
        note: 'Good readers reread to make sure the sentence makes sense.'
      }
    ]
  }
];
