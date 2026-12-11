/* ════════════════════════════════════════
   schAisseeEn.js — AISSEE Class 6 (exam key 'aissee6'), Section A in English for the English-medium course aissee6-en.
   Job J6 (2026-12-11): own a6e_* kinds for all 9 English lessons. Plan: E:\AISSEE PAPERS\ENGINE_PLAN_C6.md, LESSONS_C6.md.
   Loads after schFig.js and aisseeData.js, before schAissee.js (which puts these kinds into the lessons).

   English only: no Devanagari anywhere (the English-medium course never shows Marathi; the Marathi course has no English).
   Own writing only: 66 passages / letters / notices / poems, word bank, grammar sentences, idioms — nothing copied from
   a paper or a book (owner 2026-12-06). PYQ forms (Data/pyq_map, 100 keyed items 2021–2025 + 2026): comprehension (fact,
   NOT true, why, word meaning, part of speech, fill), synonyms / antonyms, tenses (fill, name, improve), articles,
   prepositions, conjunctions, question tags, spellings, confusing words, adjectives (degree), nouns, pronouns, plurals,
   gender, collective nouns, idioms, jumbled phrases, interjections, subject–verb agreement, similes.
   "Exactly one right option": every bank keeps the facts that decide the answer (all accepted collectives of a noun, all
   words of one sense, near senses, ungrammatical-only wrong verb forms); S.AIS_EN exposes the banks so aissee-gate can
   re-check every option set.
════════════════════════════════════════ */
(function (root) {
  'use strict';
  const S = root.SCH; if (!S || !S.T) return;
  const OPT = ['A', 'B', 'C', 'D'];
  // one question: answer a + 3 wrong options (or a fixed order in keep) + steps
  function q4(R, q, a, wrong, steps, keep) {
    a = String(a);
    if (keep) { const i = keep.indexOf(a); if (i < 0 || new Set(keep).size !== 4) return null;
      return { q, fig: '', sfig: '', keepOrder: true, options: { A: keep[0], B: keep[1], C: keep[2], D: keep[3] }, answer: OPT[i], steps }; }
    const ws = [...new Set(wrong.map(String).filter(w => w && w !== a))];
    if (ws.length < 3) return null;
    const opts = R.shuffle([a, ...R.shuffle(ws).slice(0, 3)]);
    return { q, fig: '', sfig: '', options: { A: opts[0], B: opts[1], C: opts[2], D: opts[3] }, answer: OPT[opts.indexOf(a)], steps };
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const qt = s => `‘${s}’`;
  const others = (R, arr, bad, n = 3) => R.shuffle(arr.filter(x => !bad(x))).slice(0, n);
  const K = {};   // key → [name, gen(R, L), weight]

  /* ═════════════ 1. a6e_comp — Reading comprehension: 66 own passages (stories, facts, letters, notices, diary, dialogues, poems) ═════════════ */
  const PASS = [];
  const P = (type, text, qs, tf) => PASS.push({ type, text, qs, tf });
  /* ── passage bank 1: stories (own writing, Class 5 level) ── [type, text, questions [q, answer, [3 wrong], why], statements [text, true?]] */
  P('story', `Ravi lived in a small village near a forest. Every morning he took his goats to the hills. One day, a thick fog covered the hills, and Ravi could not see the path home. He sat under a tree and thought for a while. Then he remembered that the stream near his village always flowed down the hill. He followed the sound of the water. Slowly, step by step, he walked along the stream with his goats. After an hour, he saw the roofs of his village. His mother was waiting at the gate with a lamp. “You were wise to follow the stream,” she said, and hugged him.`, [
    ['Where did Ravi take his goats every morning?', 'To the hills', ['To the river bank', 'To the market', 'To the school ground'], '“Every morning he took his goats to the hills.”'],
    ['Why could Ravi not see the path home?', 'A thick fog covered the hills', ['It was a dark night', 'Heavy rain was falling', 'His goats ran away'], '“…a thick fog covered the hills, and Ravi could not see the path home.”'],
    ['How did Ravi find his way back?', 'He followed the sound of the stream', ['He climbed a tall tree', 'He asked a woodcutter', 'His dog showed him the way'], '“He followed the sound of the water.”'],
    ['Who was waiting for Ravi at the gate?', 'His mother', ['His father', 'His teacher', 'His friend'], '“His mother was waiting at the gate with a lamp.”'],
    ['Which word in the passage means ‘a small river’?', 'stream', ['forest', 'fog', 'path'], 'A stream is a small river.'],
    ['Which quality of Ravi does the story show?', 'Clever thinking', ['Laziness', 'Greed', 'Anger'], 'He thought calmly and used the stream to find the way.'],
    ['Which is the best title for the story?', 'Lost in the Fog', ['The Hungry Goats', 'A Day at School', 'The Broken Lamp'], 'The story is about Ravi finding his way home through the fog.'],
  ], [['Ravi lived in a village near a forest.', 1], ['Ravi’s goats were lost in the fog.', 0], ['The stream flowed down the hill.', 1], ['Ravi reached home after three hours.', 0]]);
  P('story', `Meena wanted to win the drawing competition at her school. For two weeks, she practised every evening after finishing her homework. Her little brother Arjun often spilled water on her paper, but Meena never shouted at him. On the day of the competition, the teacher gave the topic “My Favourite Season”. Meena drew a rainy day with children making paper boats. She did not win the first prize; she won the second. Meena was a little sad, but her teacher said, “Your colours are lovely. Keep practising.” That evening, Meena smiled and pinned her certificate on the wall.`, [
    ['What did Meena want to win?', 'The drawing competition', ['A running race', 'A singing contest', 'A quiz'], '“Meena wanted to win the drawing competition…”'],
    ['For how long did Meena practise?', 'Two weeks', ['Two days', 'Two months', 'One week'], '“For two weeks, she practised every evening…”'],
    ['What was the topic of the competition?', 'My Favourite Season', ['My School', 'My Family', 'A Village Fair'], 'The teacher gave the topic “My Favourite Season”.'],
    ['Which prize did Meena win?', 'The second prize', ['The first prize', 'The third prize', 'No prize'], '“She did not win the first prize; she won the second.”'],
    ['What did Meena draw?', 'A rainy day with children making paper boats', ['A sunny beach', 'A snowy mountain', 'A spring garden'], '“Meena drew a rainy day with children making paper boats.”'],
    ['How did Meena behave when Arjun spilled water?', 'She did not shout at him', ['She shouted at him', 'She told her mother', 'She stopped drawing'], '“…Meena never shouted at him.”'],
  ], [['Meena practised after finishing her homework.', 1], ['Arjun helped Meena with her drawing.', 0], ['Meena pinned her certificate on the wall.', 1], ['Meena won the first prize.', 0]]);
  P('story', `A crow was very thirsty on a hot afternoon. It flew from place to place looking for water. At last, it saw a pot in a garden. There was a little water at the bottom, but the crow’s beak could not reach it. The crow did not give up. It looked around and saw some small pebbles. It picked up the pebbles one by one and dropped them into the pot. Slowly, the water rose to the top. The crow drank the water happily and flew away.`, [
    ['Why was the crow flying from place to place?', 'It was looking for water', ['It was looking for food', 'It was looking for its nest', 'It was playing'], '“It flew from place to place looking for water.”'],
    ['Where did the crow find the pot?', 'In a garden', ['In a kitchen', 'Near a river', 'On a roof'], '“…it saw a pot in a garden.”'],
    ['What did the crow drop into the pot?', 'Pebbles', ['Leaves', 'Sticks', 'Seeds'], '“…dropped them into the pot.” — them = the pebbles'],
    ['What happened when the pebbles fell into the pot?', 'The water rose', ['The pot broke', 'The water dried up', 'The pot fell over'], '“Slowly, the water rose to the top.”'],
    ['The words ‘did not give up’ mean that the crow ________.', 'kept on trying', ['went to sleep', 'became angry', 'flew away at once'], 'To give up is to stop trying; it did not stop.'],
    ['Which lesson does the story teach?', 'Where there is a will, there is a way', ['Do not trust strangers', 'Slow and steady wins the race', 'Never tell a lie'], 'The crow found a way because it did not stop trying.'],
  ], [['The crow was thirsty.', 1], ['The pot was full of water.', 0], ['The crow used pebbles to raise the water.', 1], ['The crow broke the pot to drink.', 0]]);
  P('story', `Grandfather Kishan had a small shop that sold umbrellas. Every year, he waited for the rains. But one year the rains came late, and nobody bought umbrellas. Kishan’s granddaughter Pooja had an idea. “Grandpa, people need shade from the hot sun too,” she said. She painted bright flowers on some umbrellas and wrote “Sun Umbrella” on a board. The next day, many people stopped at the shop. Some liked the flowers, and some wanted protection from the heat. By evening, half the umbrellas were sold. Grandfather Kishan laughed and said, “A good idea is worth more than gold.”`, [
    ['What did Grandfather Kishan sell?', 'Umbrellas', ['Raincoats', 'Flowers', 'Paints'], '“…a small shop that sold umbrellas.”'],
    ['Why did nobody buy umbrellas that year at first?', 'The rains came late', ['The shop was closed', 'The umbrellas were old', 'The prices were high'], '“…the rains came late, and nobody bought umbrellas.”'],
    ['Whose idea was the “Sun Umbrella”?', 'Pooja’s', ['Grandfather’s', 'A customer’s', 'A painter’s'], 'Pooja had the idea and wrote “Sun Umbrella” on a board.'],
    ['What did Pooja paint on the umbrellas?', 'Bright flowers', ['Birds', 'Stars', 'Her name'], '“She painted bright flowers on some umbrellas…”'],
    ['How many umbrellas were sold by evening?', 'Half of them', ['All of them', 'None of them', 'Only one'], '“By evening, half the umbrellas were sold.”'],
    ['In the passage, the word ‘protection’ means ________.', 'keeping safe', ['selling', 'painting', 'laughing'], 'Protection from the heat = being kept safe from it.'],
  ], [['Pooja is Kishan’s granddaughter.', 1], ['The umbrellas were sold for the rain.', 0], ['People also use umbrellas for shade.', 1], ['Grandfather was angry with Pooja.', 0]]);
  P('story', `It was the last day of school before the summer holidays. The children of Class 5 planned a surprise for their teacher, Mrs. Fernandes. They collected small coins and bought a pot with a little rose plant in it. Sana made a card, and Kabir wrote a short poem on it. When Mrs. Fernandes entered the class, everyone stood up and sang a song. Then Sana gave her the plant and the card. Mrs. Fernandes read the poem aloud, and her eyes became wet. “I will look after this plant as I looked after all of you,” she said.`, [
    ['When did the children plan the surprise?', 'On the last day before the summer holidays', ['On the first day of school', 'On Teachers’ Day', 'On Mrs. Fernandes’s birthday'], '“It was the last day of school before the summer holidays.”'],
    ['What did the children buy?', 'A pot with a rose plant', ['A bunch of flowers', 'A book of poems', 'A box of sweets'], '“…bought a pot with a little rose plant in it.”'],
    ['Who wrote the poem?', 'Kabir', ['Sana', 'Mrs. Fernandes', 'The whole class'], '“Kabir wrote a short poem on it.”'],
    ['What did the children do when the teacher entered?', 'They stood up and sang a song', ['They clapped silently', 'They hid behind the door', 'They ran outside'], '“…everyone stood up and sang a song.”'],
    ['‘Her eyes became wet’ shows that the teacher was ________.', 'deeply moved', ['angry', 'bored', 'sleepy'], 'Tears here come from strong, happy feelings.'],
    ['Which of these did the children NOT give the teacher?', 'A pen', ['A plant', 'A card', 'A poem'], 'They gave a plant and a card with a poem; no pen.'],
  ], [['The children collected coins to buy the gift.', 1], ['Sana made the card.', 1], ['The teacher threw the plant away.', 0], ['The children bought a box of sweets.', 0]]);
  P('story', `A lion was sleeping under a tree when a little mouse ran over his face. The lion woke up and caught the mouse in his big paw. “Please let me go,” cried the mouse. “One day I may help you.” The lion laughed at the idea, but he let the mouse go. A few days later, the lion was caught in a hunter’s net. He roared loudly, but he could not get out. The mouse heard the roar and came running. It cut the ropes of the net with its sharp teeth. The lion was free. “Thank you, little friend,” said the lion. “Now I know that even the small can help the great.”`, [
    ['What woke the lion up?', 'A mouse ran over his face', ['A hunter shouted', 'A bird sang', 'Rain fell on him'], '“…a little mouse ran over his face. The lion woke up…”'],
    ['Why did the lion laugh?', 'He did not believe a mouse could help him', ['The mouse told a joke', 'He was very happy', 'He saw a funny monkey'], 'He laughed at the idea that a mouse could help him.'],
    ['Who caught the lion in a net?', 'A hunter', ['A farmer', 'A woodcutter', 'Another lion'], '“…caught in a hunter’s net.”'],
    ['How did the mouse free the lion?', 'It cut the ropes with its teeth', ['It called other animals', 'It untied the knot with its paws', 'It frightened the hunter'], '“It cut the ropes of the net with its sharp teeth.”'],
    ['Which word in the passage is the opposite of ‘trapped’?', 'free', ['loudly', 'sharp', 'great'], '“The lion was free.” Free is the opposite of caught.'],
    ['Put the events in order: (1) The mouse cut the net. (2) The lion let the mouse go. (3) The lion was caught in a net. (4) The mouse ran over the lion’s face.', '4, 2, 3, 1', ['2, 4, 3, 1', '4, 3, 2, 1', '3, 4, 2, 1'], 'Face → let go → net → cut the net.'],
    ['What is the moral of the story?', 'Even small friends can be a great help', ['Lions are lazy', 'Never sleep under a tree', 'Mice are afraid of lions'], '“…even the small can help the great.”'],
  ], [['The lion let the mouse go.', 1], ['The mouse was caught in the net.', 0], ['The mouse heard the lion roar.', 1], ['The hunter freed the lion.', 0]]);
  P('story', `Tara loved to read, but her village had no library. One Sunday, she put a table outside her house and placed her ten storybooks on it. She wrote on a board: “Free books. Read and return.” At first, only two children came. They took a book each and brought it back after a week. Soon, more children came. Some of them also brought their own old books to share. In three months, Tara’s table had more than a hundred books. The village head was so pleased that he gave her a room in the village hall. Now it is called “Tara’s Library”.`, [
    ['What did Tara’s village not have?', 'A library', ['A school', 'A market', 'A playground'], '“…her village had no library.”'],
    ['How many books did Tara put on the table at first?', 'Ten', ['Two', 'Hundred', 'Twenty'], '“…placed her ten storybooks on it.”'],
    ['What did the board say?', 'Free books. Read and return.', ['Books for sale.', 'Library closed.', 'Do not touch.'], 'She wrote: “Free books. Read and return.”'],
    ['How many books were there after three months?', 'More than a hundred', ['Exactly fifty', 'Only ten', 'About twenty'], '“In three months… more than a hundred books.”'],
    ['Who gave Tara a room?', 'The village head', ['Her teacher', 'Her father', 'A shopkeeper'], '“The village head… gave her a room in the village hall.”'],
    ['Why did the number of books grow?', 'Children brought their own old books to share', ['Tara bought new books every day', 'The school sent books', 'A publisher gave books'], '“…also brought their own old books to share.”'],
  ], [['At first only two children came.', 1], ['Tara sold her books.', 0], ['The library is in the village hall now.', 1], ['Tara’s library opened on a Monday.', 0]]);
  P('story', `Arun and his friend Imran were walking home from school when they saw an old woman trying to cross a busy road. Cars and buses were rushing past. The woman was carrying a heavy bag, and she looked afraid. Arun said, “Let us help her.” Imran took her bag, and Arun held her hand. They waited for the signal to turn red. When the traffic stopped, they helped her cross safely. The woman thanked them and gave each of them a banana from her bag. The boys laughed and walked home, feeling very happy.`, [
    ['Where were Arun and Imran going?', 'Home from school', ['To school', 'To the market', 'To a park'], '“…walking home from school…”'],
    ['What was the old woman carrying?', 'A heavy bag', ['An umbrella', 'A basket of flowers', 'A small child'], '“The woman was carrying a heavy bag…”'],
    ['Who took the woman’s bag?', 'Imran', ['Arun', 'A policeman', 'A bus driver'], '“Imran took her bag, and Arun held her hand.”'],
    ['When did they cross the road?', 'When the traffic stopped at the red signal', ['When no one was looking', 'When the bus came', 'Late at night'], 'They waited for the signal to turn red; then the traffic stopped.'],
    ['What did the woman give the boys?', 'A banana each', ['Some money', 'Sweets', 'Her bag'], '“…gave each of them a banana from her bag.”'],
    ['In the passage, the word ‘rushing’ means ________.', 'moving very fast', ['stopping', 'parking', 'turning back'], 'Cars and buses were rushing past = going past very fast.'],
  ], [['The road was busy.', 1], ['The woman was not afraid.', 0], ['The boys waited for the signal.', 1], ['Arun carried the bag.', 0]]);
  P('story', `Once a farmer had a hen that laid one golden egg every day. The farmer sold the eggs and became rich. But he was greedy. “If the hen lays one golden egg each day, she must have many eggs inside her,” he thought. “Why should I wait?” So one morning he killed the hen and cut her open. There were no eggs inside. The farmer cried, but it was too late. He had lost his hen and his daily golden egg because of his greed.`, [
    ['How many golden eggs did the hen lay each day?', 'One', ['Two', 'Five', 'Many'], '“…laid one golden egg every day.”'],
    ['How did the farmer become rich?', 'By selling the golden eggs', ['By selling the hen', 'By farming wheat', 'By finding gold'], '“The farmer sold the eggs and became rich.”'],
    ['Why did the farmer kill the hen?', 'He wanted all the eggs at once', ['The hen was ill', 'The hen stopped laying eggs', 'He wanted to cook her'], 'He thought she had many eggs inside and did not want to wait.'],
    ['What did the farmer find inside the hen?', 'No eggs', ['Many golden eggs', 'One golden egg', 'Silver coins'], '“There were no eggs inside.”'],
    ['Which word best describes the farmer?', 'Greedy', ['Generous', 'Patient', 'Brave'], '“But he was greedy.”'],
    ['‘It was too late’ means ________.', 'nothing could be done now', ['it was night', 'he was late for work', 'he slept late'], 'The hen was already dead; he could not undo it.'],
  ], [['The farmer was greedy.', 1], ['The hen laid silver eggs.', 0], ['The farmer lost his daily golden egg.', 1], ['The farmer waited patiently.', 0]]);
  P('story', `Neha’s family moved to a new city. On her first day at the new school, she felt shy and lonely. During the lunch break, she sat alone on a bench. A girl named Priya came up to her and said, “Would you like to share my lunch? I have lemon rice.” Neha smiled and opened her own box of idlis. They shared their food and talked about their favourite games. Both of them loved playing badminton. By the end of the day, Neha did not feel lonely any more. She had found her first friend in the new city.`, [
    ['Why did Neha go to a new school?', 'Her family moved to a new city', ['She failed her exams', 'Her old school closed', 'She wanted a bigger school'], '“Neha’s family moved to a new city.”'],
    ['How did Neha feel on her first day?', 'Shy and lonely', ['Happy and proud', 'Angry and tired', 'Excited and noisy'], '“…she felt shy and lonely.”'],
    ['What did Priya have for lunch?', 'Lemon rice', ['Idlis', 'Chapati and dal', 'Sandwiches'], '“I have lemon rice.”'],
    ['Which game did both girls love?', 'Badminton', ['Cricket', 'Chess', 'Kho-kho'], '“Both of them loved playing badminton.”'],
    ['Which word in the passage means ‘feeling alone and sad’?', 'lonely', ['shy', 'favourite', 'new'], 'Lonely = sad because one is alone.'],
    ['Which is the best title for the passage?', 'A New Friend', ['The Lunch Box', 'Moving House', 'A Badminton Match'], 'The story ends with Neha finding her first friend.'],
  ], [['Neha brought idlis for lunch.', 1], ['Neha and Priya liked different games.', 0], ['Neha sat alone in the lunch break.', 1], ['Neha still felt lonely at the end of the day.', 0]]);
  P('story', `Deepak was the fastest runner in his class. Before the school race, he boasted, “No one can beat me.” On the day of the race, he started very fast and soon left everyone behind. Halfway through, he looked back and saw the others far away. “I have plenty of time,” he thought, and slowed down to wave at his friends in the crowd. Meanwhile, Salim, who was running at a steady speed, came closer and closer. Just before the finishing line, Salim passed Deepak and won the race. Deepak learnt that being fast is not enough; one must also keep going.`, [
    ['Who was the fastest runner in the class?', 'Deepak', ['Salim', 'The teacher', 'Deepak’s friend'], '“Deepak was the fastest runner in his class.”'],
    ['What did Deepak do halfway through the race?', 'He slowed down to wave at his friends', ['He fell down', 'He stopped to drink water', 'He ran faster'], '“…slowed down to wave at his friends in the crowd.”'],
    ['How did Salim run?', 'At a steady speed', ['Very fast at the start', 'Very slowly', 'With a limp'], '“…Salim, who was running at a steady speed…”'],
    ['Who won the race?', 'Salim', ['Deepak', 'Both of them', 'Nobody'], '“Salim passed Deepak and won the race.”'],
    ['In the passage, ‘boasted’ means ________.', 'talked proudly about himself', ['cried loudly', 'ran slowly', 'asked for help'], '“No one can beat me” is boasting.'],
    ['What lesson did Deepak learn?', 'One must keep going till the end', ['Running is bad for health', 'Never race with friends', 'Always start slowly'], '“…being fast is not enough; one must also keep going.”'],
  ], [['Deepak boasted before the race.', 1], ['Deepak never slowed down.', 0], ['Deepak was ahead halfway through.', 1], ['Deepak won the race.', 0]]);
  P('story', `Little Anu found a baby bird lying on the ground under the neem tree. It had fallen from its nest and could not fly. Anu wanted to keep it in a box as a pet, but her father said, “Its mother will be looking for it.” They found a long ladder. Father climbed up carefully and placed the baby bird back in its nest, while Anu held the ladder. A few minutes later, the mother bird flew back with a worm in her beak. Anu watched from the window as the mother fed her baby. She was glad that the bird was back with its family.`, [
    ['Where did Anu find the baby bird?', 'Under the neem tree', ['In the kitchen', 'On the roof', 'In a box'], '“…lying on the ground under the neem tree.”'],
    ['What did Anu want to do at first?', 'Keep the bird in a box as a pet', ['Give it to a doctor', 'Leave it on the ground', 'Sell it'], '“Anu wanted to keep it in a box as a pet…”'],
    ['Who put the bird back in the nest?', 'Anu’s father', ['Anu', 'Anu’s mother', 'A neighbour'], 'Father climbed up and placed the bird back.'],
    ['What was Anu doing while her father climbed?', 'Holding the ladder', ['Looking for a worm', 'Calling her mother', 'Reading a book'], '“…while Anu held the ladder.”'],
    ['What did the mother bird bring?', 'A worm', ['A seed', 'A leaf', 'A twig'], '“…with a worm in her beak.”'],
    ['Why did Anu’s father not let her keep the bird?', 'Its mother would be looking for it', ['Birds bite children', 'They had no box', 'The bird was ill'], '“Its mother will be looking for it.”'],
  ], [['The baby bird could not fly.', 1], ['Anu kept the bird as a pet.', 0], ['Father used a ladder.', 1], ['The bird’s nest was in a mango tree.', 0]]);
  P('story', `Every year, the people of Rampur held a fair on the river bank. This year, Sonu and his sister Rani went with their uncle. There were giant wheels, toy shops and stalls selling hot jalebis. Rani wanted a red balloon, and Sonu wanted to ride the giant wheel. Uncle bought them both. While Sonu was on the wheel, Rani’s balloon slipped from her hand and flew into the sky. She began to cry. Sonu came down, took a coin from his pocket and bought her a new balloon. This time, he tied its string to her wrist so that it could not fly away.`, [
    ['Where was the fair held?', 'On the river bank', ['In the school ground', 'In the temple', 'In the market'], '“…held a fair on the river bank.”'],
    ['Who took Sonu and Rani to the fair?', 'Their uncle', ['Their father', 'Their teacher', 'Their grandmother'], '“…went with their uncle.”'],
    ['What did Rani want?', 'A red balloon', ['A jalebi', 'A toy car', 'A ride on the giant wheel'], '“Rani wanted a red balloon…”'],
    ['What happened to the first balloon?', 'It flew into the sky', ['It burst', 'Sonu took it', 'Uncle lost it'], '“…slipped from her hand and flew into the sky.”'],
    ['Why did Sonu tie the string to Rani’s wrist?', 'So that the balloon could not fly away', ['So that she could not run away', 'Because it looked pretty', 'Because Uncle told him to'], '“…so that it could not fly away.”'],
    ['Which quality does Sonu show?', 'Care for his sister', ['Selfishness', 'Fear', 'Laziness'], 'He used his own coin to buy her a new balloon.'],
  ], [['There were stalls selling jalebis.', 1], ['Sonu’s balloon flew away.', 0], ['Sonu used his own coin.', 1], ['The fair was held once in five years.', 0]]);
  P('story', `In a forest lived a proud peacock who always showed off his beautiful feathers. One day, he laughed at a crane. “Your feathers are dull and grey,” he said. “Look at my bright colours!” The crane replied calmly, “Your feathers are lovely, but can you fly high above the clouds as I can?” Then the crane spread its wings and rose high into the blue sky. The peacock tried to fly too, but he could only reach the branch of a nearby tree. He felt ashamed. From that day on, he never laughed at anyone.`, [
    ['What did the peacock always show off?', 'His beautiful feathers', ['His loud voice', 'His long legs', 'His fast running'], '“…always showed off his beautiful feathers.”'],
    ['How did the peacock describe the crane’s feathers?', 'Dull and grey', ['Bright and colourful', 'Long and shiny', 'White and soft'], '“Your feathers are dull and grey.”'],
    ['How did the crane reply?', 'Calmly', ['Angrily', 'Rudely', 'Sadly'], '“The crane replied calmly…”'],
    ['How high could the peacock fly?', 'Only to the branch of a nearby tree', ['Above the clouds', 'Over the mountains', 'Not at all'], '“…he could only reach the branch of a nearby tree.”'],
    ['Which word in the passage means ‘feeling bad about something one has done’?', 'ashamed', ['proud', 'calmly', 'lovely'], '“He felt ashamed.”'],
    ['What is the lesson of the story?', 'Everyone has some special gift', ['Peacocks are the best birds', 'Cranes are lazy', 'Never fly high'], 'The peacock had colours; the crane could fly high.'],
  ], [['The peacock was proud.', 1], ['The crane laughed at the peacock.', 0], ['The crane flew above the clouds.', 1], ['The peacock flew higher than the crane.', 0]]);
  P('story', `Mohan’s grandmother lived in a small house in Ratnagiri. During the Diwali holidays, Mohan went to stay with her. She woke up before sunrise, drew a rangoli at the door and made hot poha for breakfast. In the afternoon, she told him stories about her childhood, when there was no electricity in the village and children studied under lanterns. In the evening, they lit clay lamps together. When it was time to go back, Mohan hugged her tightly. “I will come again in the summer,” he promised. Grandmother smiled and packed a box of laddoos for his journey.`, [
    ['Where did Mohan’s grandmother live?', 'In Ratnagiri', ['In Mumbai', 'In Pune', 'In Nagpur'], '“…lived in a small house in Ratnagiri.”'],
    ['When did Mohan visit her?', 'During the Diwali holidays', ['During the summer holidays', 'On his birthday', 'In the rainy season'], '“During the Diwali holidays…”'],
    ['What did Grandmother make for breakfast?', 'Poha', ['Idli', 'Upma', 'Paratha'], '“…made hot poha for breakfast.”'],
    ['What did children use for light in Grandmother’s childhood?', 'Lanterns', ['Electric bulbs', 'Torches', 'Candles only'], '“…children studied under lanterns.”'],
    ['What did Grandmother pack for Mohan?', 'A box of laddoos', ['A box of poha', 'Clay lamps', 'A storybook'], '“…packed a box of laddoos for his journey.”'],
    ['What did Mohan promise?', 'To come again in the summer', ['To write a letter every week', 'To study hard', 'To draw a rangoli'], '“I will come again in the summer.”'],
  ], [['Grandmother woke up before sunrise.', 1], ['Mohan lit clay lamps with Grandmother.', 1], ['There was always electricity in Grandmother’s village.', 0], ['Grandmother packed a box of poha for Mohan.', 0]]);
  P('story', `Two friends, Raju and Shyam, were walking through a forest. Suddenly they saw a bear coming towards them. Raju quickly climbed a tree and hid among the leaves. He did not help Shyam. Shyam could not climb trees, so he lay down on the ground and held his breath. The bear came near, smelt his face and went away, thinking he was dead. When the bear had gone, Raju came down and asked with a laugh, “What did the bear whisper in your ear?” Shyam replied, “It told me never to trust a friend who leaves you in danger.”`, [
    ['What did the friends see in the forest?', 'A bear', ['A tiger', 'A snake', 'An elephant'], '“…they saw a bear coming towards them.”'],
    ['What did Raju do when he saw the bear?', 'He climbed a tree', ['He fought the bear', 'He ran to the village', 'He lay on the ground'], '“Raju quickly climbed a tree…”'],
    ['Why did Shyam lie on the ground?', 'He could not climb trees', ['He was tired', 'He fell down', 'He wanted to sleep'], '“Shyam could not climb trees, so he lay down…”'],
    ['Why did the bear go away?', 'It thought Shyam was dead', ['It was afraid of Shyam', 'It saw Raju', 'It found some honey'], '“…went away, thinking he was dead.”'],
    ['What kind of friend was Raju?', 'A selfish friend', ['A brave friend', 'A helpful friend', 'A true friend'], 'He saved himself and did not help Shyam.'],
    ['Which is the best title for the story?', 'A Friend in Need', ['The Kind Bear', 'Climbing Trees', 'A Walk in the Garden'], 'The story is about who is a true friend in danger.'],
  ], [['Raju helped Shyam climb the tree.', 0], ['Shyam held his breath.', 1], ['The bear smelt Shyam’s face.', 1], ['Shyam climbed the tree with Raju.', 0]]);
  P('story', `Kavya’s school started a “Save Water” club. The members made a list of ways to save water at home. Kavya noticed that the tap in her bathroom kept dripping all day. She put a bucket under it and found that it filled up in one day! She told her father, who called a plumber to fix the tap. Kavya also started using a mug instead of a running tap while brushing her teeth. She used the water from washing vegetables to water the plants. At the end of the month, her family’s water bill was smaller. Kavya got a badge from the club for her good work.`, [
    ['What was the name of the club?', 'Save Water', ['Green Earth', 'Clean School', 'Plant a Tree'], 'Her school started a “Save Water” club.'],
    ['What did Kavya notice in her bathroom?', 'A dripping tap', ['A broken mirror', 'A leaking bucket', 'A blocked drain'], '“…the tap in her bathroom kept dripping all day.”'],
    ['How long did the dripping tap take to fill the bucket?', 'One day', ['One hour', 'One week', 'One month'], '“…it filled up in one day!”'],
    ['Who fixed the tap?', 'A plumber', ['Kavya', 'Her father', 'Her teacher'], 'Her father called a plumber to fix the tap.'],
    ['What did Kavya do with the water from washing vegetables?', 'Watered the plants', ['Threw it away', 'Washed the car', 'Gave it to the cow'], '“…used the water from washing vegetables to water the plants.”'],
    ['Which of these did Kavya NOT do?', 'She stopped taking baths', ['She used a mug while brushing', 'She told her father about the tap', 'She watered plants with used water'], 'The passage does not say she stopped bathing.'],
    ['What did Kavya get from the club?', 'A badge', ['A certificate', 'A cup', 'A book'], '“Kavya got a badge from the club…”'],
  ], [['The family’s water bill became smaller.', 1], ['Kavya brushed her teeth with a running tap.', 0], ['The plumber was called by Kavya’s father.', 1], ['The club was started by Kavya’s father.', 0]]);
  P('story', `Rahul’s father was a fisherman in a village on the Konkan coast. One morning, the radio warned that a big storm was coming. Many fishermen wanted to go out to sea, because the fish market paid well that week. Rahul’s father said, “No catch is worth a life,” and stayed at home. He also went from house to house and asked the others not to go. By noon, the sky turned black and huge waves hit the shore. The storm lasted the whole night. The next morning, all the boats were safe on the beach, and everyone thanked Rahul’s father.`, [
    ['What was Rahul’s father?', 'A fisherman', ['A farmer', 'A teacher', 'A shopkeeper'], '“Rahul’s father was a fisherman…”'],
    ['How did the people learn about the storm?', 'From the radio', ['From a newspaper', 'From the sky', 'From a teacher'], '“…the radio warned that a big storm was coming.”'],
    ['Why did many fishermen want to go to sea?', 'The fish market paid well that week', ['The sea was calm', 'They had no food', 'They did not hear the warning'], '“…because the fish market paid well that week.”'],
    ['When did the sky turn black?', 'By noon', ['At sunrise', 'At midnight', 'The next morning'], '“By noon, the sky turned black…”'],
    ['‘No catch is worth a life’ means ________.', 'life is more important than money from fish', ['fishing is easy', 'fish are not tasty', 'storms are good for fishing'], 'No amount of fish is worth losing a life.'],
    ['Why did everyone thank Rahul’s father?', 'He saved them by asking them not to go to sea', ['He gave them fish', 'He fixed their boats', 'He bought a new radio'], 'Because of him, all the boats and people were safe.'],
  ], [['The storm lasted the whole night.', 1], ['All the fishermen went out to sea.', 0], ['Rahul’s village is on the Konkan coast.', 1], ['Some boats were lost in the storm.', 0]]);
  P('story', `A young elephant named Gajju lived with his herd near a lake. He was very curious and always wandered away to explore. One day he went too far and got stuck in deep mud. He trumpeted for help. His mother heard him and came running with the other elephants. The bigger elephants stood around him and pulled him out with their trunks. Gajju’s mother was worried but not angry. She said, “It is good to explore, but always tell someone where you are going.” Gajju nodded his big head and never wandered off alone again.`, [
    ['Where did Gajju’s herd live?', 'Near a lake', ['On a mountain', 'In a zoo', 'In a desert'], '“…lived with his herd near a lake.”'],
    ['What kind of elephant was Gajju?', 'Curious', ['Lazy', 'Angry', 'Shy'], '“He was very curious…”'],
    ['What happened when Gajju went too far?', 'He got stuck in deep mud', ['He fell into the lake', 'He met a tiger', 'He lost his trunk'], '“…got stuck in deep mud.”'],
    ['How did the elephants pull Gajju out?', 'With their trunks', ['With a rope', 'With their tails', 'With their legs'], '“…pulled him out with their trunks.”'],
    ['What did Gajju’s mother advise?', 'Always tell someone where you are going', ['Never go near water', 'Stay inside the herd forever', 'Do not trumpet'], '“…always tell someone where you are going.”'],
    ['In the passage, a ‘herd’ means ________.', 'a group of elephants', ['a young elephant', 'a lake', 'a loud sound'], 'A herd is a group of animals such as elephants or cattle.'],
  ], [['Gajju trumpeted for help.', 1], ['Gajju’s mother was very angry.', 0], ['The bigger elephants helped Gajju.', 1], ['Gajju kept wandering off alone after that.', 0]]);
  P('story', `Simran found a purse on the school bus. Inside it, there were five hundred rupees and a library card with the name “Aditi, Class 7”. Simran thought for a moment. Five hundred rupees could buy the paint box she wanted. But she remembered how sad she had felt when she had lost her own lunch box last year. In the morning, she went to Class 7 and gave the purse to Aditi. Aditi was so happy that she told the principal. In the assembly, the principal praised Simran for her honesty, and all the children clapped for her.`, [
    ['Where did Simran find the purse?', 'On the school bus', ['In the library', 'In the playground', 'At home'], '“Simran found a purse on the school bus.”'],
    ['How much money was in the purse?', 'Five hundred rupees', ['Fifty rupees', 'Five thousand rupees', 'One hundred rupees'], '“…there were five hundred rupees…”'],
    ['How did Simran know whose purse it was?', 'From the library card in it', ['Aditi told her', 'The bus driver told her', 'It had a photo'], 'The library card had the name “Aditi, Class 7”.'],
    ['What did Simran want to buy?', 'A paint box', ['A lunch box', 'A purse', 'A storybook'], '“…could buy the paint box she wanted.”'],
    ['Why did Simran return the purse?', 'She remembered how sad she felt when she lost something', ['The teacher saw her', 'Aditi asked her for it', 'She did not like the purse'], 'She remembered losing her lunch box last year.'],
    ['Which quality was Simran praised for?', 'Honesty', ['Bravery', 'Speed', 'Neatness'], '“…praised Simran for her honesty…”'],
  ], [['Aditi studies in Class 7.', 1], ['Simran kept the money.', 0], ['The principal praised Simran in the assembly.', 1], ['Simran lost her paint box last year.', 0]]);
  P('story', `The ant worked hard all summer, carrying grains of wheat to its home under the ground. The grasshopper sat on a leaf and sang all day. “Why do you work so hard?” he laughed. “There is plenty of food everywhere.” The ant replied, “I am storing food for the winter. You should do the same.” The grasshopper did not listen. When winter came, the fields were covered with snow, and there was no food anywhere. The hungry grasshopper went to the ant and begged for food. The ant shared a little, but said, “Next time, work while there is time.”`, [
    ['What did the ant carry in summer?', 'Grains of wheat', ['Leaves', 'Seeds of flowers', 'Pieces of bread'], '“…carrying grains of wheat to its home…”'],
    ['What did the grasshopper do all day?', 'He sang', ['He worked', 'He slept under the ground', 'He stored food'], '“The grasshopper sat on a leaf and sang all day.”'],
    ['Why was the ant storing food?', 'For the winter', ['To sell it', 'For a party', 'For the grasshopper'], '“I am storing food for the winter.”'],
    ['What covered the fields in winter?', 'Snow', ['Water', 'Flowers', 'Grass'], '“…the fields were covered with snow…”'],
    ['Which pair of words is opposite in meaning in the passage?', 'summer – winter', ['food – grains', 'sang – laughed', 'fields – home'], 'Summer and winter are opposites.'],
    ['What is the moral of the story?', 'Work hard and plan for the future', ['Singing is a waste of time', 'Ants are greedy', 'Winter is the best season'], 'The ant planned ahead; the grasshopper did not.'],
  ], [['The ant’s home was under the ground.', 1], ['The grasshopper stored food for winter.', 0], ['The ant shared some food with the grasshopper.', 1], ['There was plenty of food in winter.', 0]]);
  P('story', `Aman was afraid of the dark. Every night he kept the light on while sleeping. One evening there was a power cut in the whole town. Aman’s little cousin Chiku, who was only four, began to cry. Aman forgot his own fear. He found a torch, sat beside Chiku and made shadow animals on the wall with his hands: a dog, a rabbit and a flying bird. Chiku stopped crying and started laughing. When the lights came back an hour later, Aman realised that he had not been afraid at all. Helping Chiku had made him brave.`, [
    ['What was Aman afraid of?', 'The dark', ['Dogs', 'Water', 'Thunder'], '“Aman was afraid of the dark.”'],
    ['How old was Chiku?', 'Four', ['Six', 'Two', 'Ten'], '“…Chiku, who was only four…”'],
    ['What did Aman use to make shadows?', 'A torch and his hands', ['A candle and paper', 'A lamp and toys', 'The moonlight'], 'He found a torch and made shadow animals with his hands.'],
    ['Which shadow animal is NOT named in the passage?', 'A cat', ['A dog', 'A rabbit', 'A bird'], 'Dog, rabbit and flying bird are named; no cat.'],
    ['How long did the power cut last?', 'About an hour', ['A whole night', 'Ten minutes', 'Two days'], '“…when the lights came back an hour later…”'],
    ['What made Aman brave?', 'Helping Chiku', ['The torch', 'The power cut', 'His mother’s advice'], '“Helping Chiku had made him brave.”'],
  ], [['Aman slept with the light on.', 1], ['Chiku was afraid of shadows.', 0], ['The power cut was in the whole town.', 1], ['Aman cried during the power cut.', 0]]);
  /* ── passage bank 2: factual pieces (animals, places, science, India, sports, heroes) — own words; facts checked against common school knowledge ── */
  P('fact', `The camel is often called the “ship of the desert”. It can walk for many days on hot sand without drinking water. Its hump does not store water, as many people think; it stores fat. When food is scarce, the camel uses this fat for energy. A camel has long eyelashes and can close its nostrils to keep out sand during a sandstorm. Its wide, padded feet do not sink into the soft sand. People in deserts use camels to carry goods and to travel from one place to another.`, [
    ['What is the camel often called?', 'The ship of the desert', ['The king of the desert', 'The horse of the hills', 'The friend of farmers'], '“The camel is often called the ‘ship of the desert’.”'],
    ['What does the camel’s hump store?', 'Fat', ['Water', 'Sand', 'Milk'], '“…it stores fat.”'],
    ['Why can a camel close its nostrils?', 'To keep out sand', ['To keep out cold air', 'To smell food', 'To drink water'], '“…close its nostrils to keep out sand during a sandstorm.”'],
    ['Why do the camel’s feet not sink into the sand?', 'They are wide and padded', ['They are very small', 'They have sharp nails', 'They are hard like stone'], '“Its wide, padded feet do not sink into the soft sand.”'],
    ['In the passage, ‘scarce’ means ________.', 'not easy to find', ['very tasty', 'very cheap', 'easy to find'], 'When food is scarce, there is very little of it.'],
    ['Which statement is NOT true according to the passage?', 'The camel’s hump stores water', ['Camels carry goods', 'Camels have long eyelashes', 'Camels can go without water for many days'], 'The passage says the hump stores fat, not water.'],
  ], [['A camel can close its nostrils.', 1], ['The hump stores water.', 0], ['Camels are used to carry goods.', 1], ['A camel’s feet sink into the sand.', 0]]);
  P('fact', `Honeybees live together in large groups called colonies. Each colony has one queen bee, a few hundred drones and thousands of worker bees. The queen lays all the eggs. The worker bees are the busiest of all. They collect nectar from flowers, make honey, clean the hive and look after the young bees. They also guard the hive from enemies. When a worker bee finds a field of flowers, it goes back to the hive and does a special dance to tell the others where the flowers are. Bees also help plants by carrying pollen from one flower to another.`, [
    ['What is a large group of honeybees called?', 'A colony', ['A herd', 'A pack', 'A flock'], '“Honeybees live together in large groups called colonies.”'],
    ['How many queen bees are there in a colony?', 'One', ['Two', 'A few hundred', 'Thousands'], '“Each colony has one queen bee…”'],
    ['Who lays all the eggs?', 'The queen bee', ['The worker bees', 'The drones', 'All the bees'], '“The queen lays all the eggs.”'],
    ['How does a worker bee tell others about flowers?', 'By doing a special dance', ['By buzzing loudly', 'By bringing a flower', 'By flying in a circle around the queen'], '“…does a special dance to tell the others…”'],
    ['Which of these is NOT a job of the worker bees?', 'Laying eggs', ['Making honey', 'Cleaning the hive', 'Guarding the hive'], 'Only the queen lays eggs.'],
    ['How do bees help plants?', 'They carry pollen from flower to flower', ['They water the plants', 'They eat harmful insects', 'They make the soil soft'], '“…carrying pollen from one flower to another.”'],
  ], [['Worker bees collect nectar.', 1], ['A colony has many queen bees.', 0], ['Bees guard their hive from enemies.', 1], ['Drones are the busiest bees.', 0]]);
  P('fact', `The Taj Mahal stands on the bank of the river Yamuna in Agra. It was built by the Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. About twenty thousand workers worked on it for more than twenty years. The Taj Mahal is made of white marble, and its walls are decorated with beautiful designs and precious stones. It looks different at different times of the day: pinkish in the morning, white at noon and golden in the moonlight. Today, it is one of the most famous buildings in the world, and lakhs of tourists visit it every year.`, [
    ['On which river’s bank does the Taj Mahal stand?', 'The Yamuna', ['The Ganga', 'The Narmada', 'The Godavari'], '“…on the bank of the river Yamuna in Agra.”'],
    ['Who built the Taj Mahal?', 'Shah Jahan', ['Akbar', 'Babur', 'Aurangzeb'], '“It was built by the Mughal emperor Shah Jahan…”'],
    ['In whose memory was it built?', 'Mumtaz Mahal', ['Shah Jahan’s mother', 'Akbar', 'Noor Jahan'], '“…in memory of his wife Mumtaz Mahal.”'],
    ['What is the Taj Mahal made of?', 'White marble', ['Red sandstone', 'Bricks', 'Granite'], '“The Taj Mahal is made of white marble…”'],
    ['How does the Taj Mahal look in the moonlight?', 'Golden', ['Pinkish', 'White', 'Grey'], '“…golden in the moonlight.”'],
    ['In the passage, ‘precious’ means ________.', 'of great value', ['very cheap', 'very heavy', 'broken'], 'Precious stones are costly, valuable stones.'],
  ], [['The Taj Mahal is in Agra.', 1], ['It was built in two years.', 0], ['Lakhs of tourists visit it every year.', 1], ['It is made of red bricks.', 0]]);
  P('fact', `Plants make their own food. This process is called photosynthesis. The green leaves of a plant contain a substance called chlorophyll, which gives them their green colour. Chlorophyll traps the energy of sunlight. Using this energy, the leaves make food from water and carbon dioxide. The roots take in water from the soil, and the leaves take in carbon dioxide from the air through tiny holes. During this process, plants give out oxygen, which all animals and human beings need to breathe. That is why plants are so important for life on the earth.`, [
    ['What is the process by which plants make food called?', 'Photosynthesis', ['Germination', 'Digestion', 'Evaporation'], '“This process is called photosynthesis.”'],
    ['What gives leaves their green colour?', 'Chlorophyll', ['Water', 'Oxygen', 'Soil'], '“…chlorophyll, which gives them their green colour.”'],
    ['From where do plants take in water?', 'Through the roots from the soil', ['Through the leaves from the air', 'Through the flowers', 'Through the stem from the rain'], '“The roots take in water from the soil…”'],
    ['Which gas do plants give out while making food?', 'Oxygen', ['Carbon dioxide', 'Nitrogen', 'Smoke'], '“…plants give out oxygen…”'],
    ['How does carbon dioxide enter the leaves?', 'Through tiny holes', ['Through the roots', 'Through the flowers', 'Through the fruit'], '“…from the air through tiny holes.”'],
    ['Why are plants important for life on the earth?', 'They give out oxygen that living beings breathe', ['They make the soil hard', 'They take in all the water', 'They make the air hot'], 'The oxygen they give out is needed by all animals and human beings.'],
  ], [['Chlorophyll traps the energy of sunlight.', 1], ['Plants need carbon dioxide to make food.', 1], ['Plants give out carbon dioxide in photosynthesis.', 0], ['Leaves take in water from the soil.', 0]]);
  P('fact', `Mahatma Gandhi was born on 2 October 1869 in Porbandar, Gujarat. He studied law in England and later worked in South Africa, where he fought against unfair laws. When he returned to India, he led the freedom struggle against British rule. He believed in truth and non-violence. In 1930 he walked from Sabarmati Ashram to Dandi to make salt from sea water, protesting against the tax on salt. This was called the Dandi March or Salt March. People lovingly called him “Bapu”. His birthday is celebrated every year as Gandhi Jayanti.`, [
    ['Where was Mahatma Gandhi born?', 'In Porbandar', ['In Sabarmati', 'In Dandi', 'In Ahmedabad'], '“…born on 2 October 1869 in Porbandar, Gujarat.”'],
    ['Where did Gandhiji study law?', 'In England', ['In South Africa', 'In India', 'In America'], '“He studied law in England…”'],
    ['Which two ideas did Gandhiji believe in?', 'Truth and non-violence', ['Wealth and power', 'War and victory', 'Speed and strength'], '“He believed in truth and non-violence.”'],
    ['What was Gandhiji protesting against in the Dandi March?', 'The tax on salt', ['The tax on cloth', 'Unfair school rules', 'High train fares'], '“…protesting against the tax on salt.”'],
    ['In which year did the Dandi March take place?', '1930', ['1869', '1947', '1920'], '“In 1930 he walked from Sabarmati Ashram to Dandi…”'],
    ['What did people lovingly call him?', 'Bapu', ['Chacha', 'Netaji', 'Lokmanya'], '“People lovingly called him ‘Bapu’.”'],
  ], [['Gandhi Jayanti is celebrated on 2 October.', 1], ['Gandhiji walked from Dandi to Sabarmati.', 0], ['Gandhiji worked in South Africa.', 1], ['Gandhiji studied law in South Africa.', 0]]);
  P('fact', `Kabaddi is a popular game in India. It is played between two teams of seven players each on the field. One player, called the raider, enters the other team’s half and tries to touch as many players as possible. While raiding, he must keep saying “kabaddi, kabaddi” in one breath. The players of the other team try to catch him and stop him from going back. If the raider returns safely to his half, his team gets a point for each player he touched. Kabaddi needs strength, speed and quick thinking. Today, kabaddi is also played in many other countries.`, [
    ['How many players of each team are on the field?', 'Seven', ['Eleven', 'Five', 'Nine'], '“…two teams of seven players each on the field.”'],
    ['What is the player who enters the other half called?', 'The raider', ['The captain', 'The keeper', 'The striker'], '“One player, called the raider…”'],
    ['What must the raider keep saying?', 'Kabaddi, kabaddi', ['Catch me', 'Point, point', 'Go, go'], '“…he must keep saying ‘kabaddi, kabaddi’ in one breath.”'],
    ['When does the raider’s team get points?', 'When he returns safely after touching players', ['When he is caught', 'When he runs out of the field', 'When he stops saying kabaddi'], '“If the raider returns safely… a point for each player he touched.”'],
    ['Which of these is NOT mentioned as needed for kabaddi?', 'A bat', ['Strength', 'Speed', 'Quick thinking'], 'Kabaddi needs strength, speed and quick thinking; no bat is used.'],
  ], [['Kabaddi is played in other countries too.', 1], ['Each team has eleven players on the field.', 0], ['The raider says “kabaddi” in one breath.', 1], ['The raider can take many breaths while raiding.', 0]]);
  P('fact', `The water we drink comes from rivers, lakes, wells and the rain. Rain water is collected by many villages in ponds and tanks. In some dry areas, people build small dams called check dams across streams to stop the water from running away. This water soaks into the ground and fills the wells. Such ways of saving rain water are called rain water harvesting. On rooftops, people fix pipes that carry rain water into tanks or into the ground. Saving water is very important because only a very small part of the earth’s water is fresh and fit for drinking.`, [
    ['Which of these is NOT given as a source of drinking water?', 'The sea', ['Rivers', 'Wells', 'Lakes'], 'Rivers, lakes, wells and rain are named; sea water is salty.'],
    ['What are small dams built across streams called?', 'Check dams', ['Big dams', 'Water tanks', 'Canals'], '“…small dams called check dams across streams…”'],
    ['What happens to the water stopped by check dams?', 'It soaks into the ground and fills the wells', ['It turns into ice', 'It flows into the sea', 'It becomes salty'], '“This water soaks into the ground and fills the wells.”'],
    ['What are ways of saving rain water called?', 'Rain water harvesting', ['Water cycle', 'Irrigation', 'Evaporation'], '“…are called rain water harvesting.”'],
    ['Why is saving water important?', 'Only a small part of the earth’s water is fit for drinking', ['Water is very costly to buy', 'Rain never comes again', 'Wells are very deep'], '“…only a very small part of the earth’s water is fresh and fit for drinking.”'],
  ], [['Pipes on rooftops can carry rain water into tanks.', 1], ['Most of the earth’s water is fit for drinking.', 0], ['Check dams are built across streams.', 1], ['Check dams make water salty.', 0]]);
  P('fact', `The tiger is the national animal of India. It is the biggest member of the cat family. Each tiger has its own pattern of black stripes, just as each person has different fingerprints. Tigers live alone and mark their own area in the forest. They hunt mostly at night, and they can see well in the dark. Unlike most cats, tigers love water and are good swimmers. Some years ago, the number of tigers in India had fallen sharply because of hunting and the cutting of forests. So, in 1973, the government started Project Tiger to protect them.`, [
    ['Which is the national animal of India?', 'The tiger', ['The lion', 'The elephant', 'The peacock'], '“The tiger is the national animal of India.”'],
    ['What is said to be like a person’s fingerprints?', 'The pattern of a tiger’s stripes', ['A tiger’s roar', 'A tiger’s paw marks', 'A tiger’s teeth'], 'Each tiger has its own pattern of stripes.'],
    ['When do tigers mostly hunt?', 'At night', ['In the morning', 'At noon', 'Only in winter'], '“They hunt mostly at night…”'],
    ['How are tigers different from most cats?', 'They love water and swim well', ['They live in groups', 'They eat grass', 'They cannot see in the dark'], '“Unlike most cats, tigers love water and are good swimmers.”'],
    ['When was Project Tiger started?', 'In 1973', ['In 1947', 'In 1983', 'In 1950'], '“…in 1973, the government started Project Tiger…”'],
    ['Why had the number of tigers fallen?', 'Hunting and cutting of forests', ['Lack of water', 'Too many lions', 'Cold weather'], '“…because of hunting and the cutting of forests.”'],
  ], [['Tigers live alone.', 1], ['Tigers are afraid of water.', 0], ['The tiger is the biggest member of the cat family.', 1], ['All tigers have the same stripes.', 0]]);
  P('fact', `Kalpana Chawla was born in Karnal, Haryana. As a little girl, she loved to look at the stars and draw aeroplanes. She studied aeronautical engineering in Punjab and later went to the United States for higher studies. In 1997, she flew into space on the space shuttle Columbia and became the first woman of Indian origin to go to space. In 2003, she went to space again. Sadly, the shuttle broke up while returning to the earth, and all seven astronauts died. Kalpana Chawla is still remembered as a brave woman who followed her dreams.`, [
    ['Where was Kalpana Chawla born?', 'In Karnal, Haryana', ['In Punjab', 'In the United States', 'In Delhi'], '“Kalpana Chawla was born in Karnal, Haryana.”'],
    ['What did she love to do as a little girl?', 'Look at the stars and draw aeroplanes', ['Play cricket and swim', 'Sing and dance', 'Read stories and cook'], '“…she loved to look at the stars and draw aeroplanes.”'],
    ['In which year did she first fly into space?', '1997', ['2003', '1984', '1991'], '“In 1997, she flew into space…”'],
    ['What was the name of the space shuttle?', 'Columbia', ['Apollo', 'Chandrayaan', 'Discovery'], '“…on the space shuttle Columbia…”'],
    ['How many astronauts died in 2003?', 'Seven', ['One', 'Three', 'Ten'], '“…all seven astronauts died.”'],
    ['Which word best describes Kalpana Chawla, according to the passage?', 'Brave', ['Lazy', 'Careless', 'Proud'], '“…remembered as a brave woman who followed her dreams.”'],
  ], [['She studied engineering in Punjab.', 1], ['She went to space only once.', 0], ['She was the first woman of Indian origin in space.', 1], ['She was born in the United States.', 0]]);
  P('fact', `The human body has 206 bones in an adult. Together they form the skeleton, which gives our body its shape. The skull protects the brain, and the ribs form a cage that protects the heart and lungs. The place where two bones meet is called a joint. Joints help us bend, turn and move. Bones are joined to muscles, which pull them so that we can walk, run and lift things. To keep our bones strong, we need food rich in calcium, such as milk, curd and green leafy vegetables, and we should play in the sunshine.`, [
    ['How many bones does an adult human body have?', '206', ['106', '260', '300'], '“The human body has 206 bones in an adult.”'],
    ['What protects the brain?', 'The skull', ['The ribs', 'The backbone', 'The muscles'], '“The skull protects the brain…”'],
    ['What do the ribs protect?', 'The heart and lungs', ['The brain', 'The stomach', 'The eyes'], '“…the ribs form a cage that protects the heart and lungs.”'],
    ['What is the place where two bones meet called?', 'A joint', ['A muscle', 'A skull', 'A cage'], '“The place where two bones meet is called a joint.”'],
    ['Which food is given as rich in calcium?', 'Milk', ['Rice', 'Sugar', 'Oil'], '“…calcium, such as milk, curd and green leafy vegetables…”'],
    ['What pulls the bones so that we can move?', 'Muscles', ['Joints', 'Ribs', 'The skull'], '“Bones are joined to muscles, which pull them…”'],
  ], [['The skeleton gives our body its shape.', 1], ['Joints protect the brain.', 0], ['Curd helps keep bones strong.', 1], ['Muscles protect the heart and lungs.', 0]]);
  P('fact', `Mount Everest is the highest mountain in the world. It is about 8,849 metres high and stands in the Himalayas on the border of Nepal and China. The first people to reach its top were Tenzing Norgay and Edmund Hillary, on 29 May 1953. Climbing Everest is very difficult. The air at the top is thin, so climbers carry oxygen cylinders. Strong winds and snowstorms make the climb dangerous. In 1984, Bachendri Pal became the first Indian woman to climb Mount Everest. Today, many climbers try every year, but only the well trained and the lucky succeed.`, [
    ['How high is Mount Everest?', 'About 8,849 metres', ['About 5,000 metres', 'About 1,953 metres', 'About 10,000 metres'], '“It is about 8,849 metres high…”'],
    ['Who were the first people to reach the top?', 'Tenzing Norgay and Edmund Hillary', ['Bachendri Pal and Tenzing Norgay', 'Edmund Hillary and Bachendri Pal', 'Two Nepali farmers'], '“The first people to reach its top were Tenzing Norgay and Edmund Hillary…”'],
    ['Why do climbers carry oxygen cylinders?', 'The air at the top is thin', ['The top is very hot', 'They need to cook food', 'They are heavy and keep them steady'], '“The air at the top is thin, so climbers carry oxygen cylinders.”'],
    ['Who was the first Indian woman to climb Everest?', 'Bachendri Pal', ['Kalpana Chawla', 'Arunima Sinha', 'Mary Kom'], '“…Bachendri Pal became the first Indian woman to climb Mount Everest.”'],
    ['When did Bachendri Pal climb Everest?', 'In 1984', ['In 1953', 'In 1947', 'In 2003'], '“In 1984, Bachendri Pal…”'],
    ['Which of these is NOT given as a danger on Everest?', 'Wild animals', ['Thin air', 'Strong winds', 'Snowstorms'], 'Thin air, strong winds and snowstorms are named; no wild animals.'],
  ], [['Everest is on the border of Nepal and China.', 1], ['The air at the top of Everest is thick.', 0], ['Everest was first climbed in 1953.', 1], ['Bachendri Pal was the first person to climb Everest.', 0]]);
  P('fact', `The Sun is a star. It looks bigger than other stars because it is much closer to us. The Sun gives us light and heat. Without it, there would be no life on the earth. Eight planets move around the Sun in fixed paths called orbits. Mercury is the planet nearest to the Sun, and Neptune is the farthest. The earth is the third planet from the Sun. It takes about 365 days to go once around the Sun, and this gives us a year. The Moon is the earth’s natural satellite; it moves around the earth.`, [
    ['Why does the Sun look bigger than other stars?', 'It is much closer to us', ['It is the only star', 'It is the hottest star', 'It is made of gold'], '“It looks bigger than other stars because it is much closer to us.”'],
    ['How many planets move around the Sun?', 'Eight', ['Nine', 'Seven', 'Ten'], '“Eight planets move around the Sun…”'],
    ['What are the fixed paths of the planets called?', 'Orbits', ['Roads', 'Circles of light', 'Satellites'], '“…in fixed paths called orbits.”'],
    ['Which planet is nearest to the Sun?', 'Mercury', ['Earth', 'Neptune', 'Mars'], '“Mercury is the planet nearest to the Sun…”'],
    ['What position is the earth from the Sun?', 'Third', ['First', 'Second', 'Fourth'], '“The earth is the third planet from the Sun.”'],
    ['What is the Moon?', 'The earth’s natural satellite', ['A planet', 'A star', 'An orbit'], '“The Moon is the earth’s natural satellite…”'],
  ], [['The Sun is a star.', 1], ['Neptune is the planet nearest to the Sun.', 0], ['The earth takes about 365 days to go around the Sun.', 1], ['The Moon is a planet.', 0]]);
  P('fact', `Dr. A. P. J. Abdul Kalam was born in 1931 in Rameswaram, Tamil Nadu. His family was not rich, and as a boy he sold newspapers to help at home. He studied science and became a scientist who worked on India’s rockets and missiles. He is called the “Missile Man of India”. In 2002, he became the eleventh President of India. He loved children and visited many schools to talk to students. He wrote a book called “Wings of Fire”. He always told young people to dream big and work hard.`, [
    ['When was Dr. Kalam born?', 'In 1931', ['In 1947', 'In 2002', 'In 1921'], '“…was born in 1931 in Rameswaram…”'],
    ['What did Kalam do as a boy to help at home?', 'Sold newspapers', ['Sold fruits', 'Worked in a shop', 'Caught fish'], '“…as a boy he sold newspapers to help at home.”'],
    ['What is Dr. Kalam called?', 'The Missile Man of India', ['The Iron Man of India', 'The Father of the Nation', 'The Nightingale of India'], '“He is called the ‘Missile Man of India’.”'],
    ['Which President of India was Dr. Kalam?', 'The eleventh', ['The first', 'The tenth', 'The twelfth'], '“…became the eleventh President of India.”'],
    ['Which book did he write?', 'Wings of Fire', ['Gitanjali', 'Discovery of India', 'My Experiments with Truth'], '“He wrote a book called ‘Wings of Fire’.”'],
    ['What did he advise young people?', 'Dream big and work hard', ['Become a President', 'Sell newspapers', 'Leave school early'], '“…dream big and work hard.”'],
  ], [['Dr. Kalam worked on rockets and missiles.', 1], ['Dr. Kalam was born in a rich family.', 0], ['He became President in 2002.', 1], ['He disliked visiting schools.', 0]]);
  P('fact', `Penguins are birds, but they cannot fly. Their wings have become flippers that help them swim very fast under water. Most penguins live in the cold southern part of the world, especially in Antarctica. A thick layer of fat under their skin and tightly packed feathers keep them warm. Penguins eat fish, squid and small sea animals called krill. On land, they walk with a funny waddle or slide on their bellies over the ice. The emperor penguin is the largest penguin. The father keeps the egg warm on his feet for about two months, while the mother goes to the sea to find food.`, [
    ['What have the penguin’s wings become?', 'Flippers', ['Fins', 'Arms', 'Legs'], '“Their wings have become flippers…”'],
    ['Where do most penguins live?', 'In the cold southern part of the world', ['In hot deserts', 'In thick forests', 'On high mountains in India'], '“Most penguins live in the cold southern part of the world…”'],
    ['What keeps penguins warm?', 'A layer of fat and tightly packed feathers', ['Their long tails', 'Warm water', 'Their nests'], '“A thick layer of fat… and tightly packed feathers keep them warm.”'],
    ['What are krill?', 'Small sea animals', ['Large fish', 'Sea plants', 'Baby penguins'], '“…small sea animals called krill.”'],
    ['Who keeps the emperor penguin’s egg warm?', 'The father', ['The mother', 'Both parents in turns every day', 'Other penguins'], '“The father keeps the egg warm on his feet…”'],
    ['In the passage, ‘waddle’ means ________.', 'walking with short steps, rocking from side to side', ['flying low', 'swimming fast', 'sleeping on ice'], 'A waddle is the rocking walk of a duck or penguin.'],
  ], [['Penguins are birds.', 1], ['Penguins can fly very high.', 0], ['The emperor penguin is the largest penguin.', 1], ['The mother keeps the egg warm on her feet.', 0]]);
  P('fact', `Rabindranath Tagore was a great poet, writer, painter and teacher. He was born in Kolkata in 1861. He wrote poems, stories, plays and thousands of songs. In 1913, he won the Nobel Prize for Literature for his book of poems “Gitanjali”. He was the first Asian to win a Nobel Prize. Tagore wrote India’s national anthem, “Jana Gana Mana”. He also started a school at Shantiniketan, where children studied under the trees, close to nature. People called him “Gurudev”.`, [
    ['Where was Tagore born?', 'In Kolkata', ['In Shantiniketan', 'In Delhi', 'In Mumbai'], '“He was born in Kolkata in 1861.”'],
    ['For which book did Tagore win the Nobel Prize?', 'Gitanjali', ['Jana Gana Mana', 'Wings of Fire', 'Shantiniketan'], '“…for his book of poems ‘Gitanjali’.”'],
    ['In which year did he win the Nobel Prize?', '1913', ['1861', '1947', '1931'], '“In 1913, he won the Nobel Prize…”'],
    ['What did Tagore write for India?', 'The national anthem', ['The Constitution', 'The national song only', 'The national pledge'], '“Tagore wrote India’s national anthem, ‘Jana Gana Mana’.”'],
    ['Where did children study at Shantiniketan?', 'Under the trees', ['In big halls', 'At home', 'In the library only'], '“…where children studied under the trees…”'],
    ['What did people call Tagore?', 'Gurudev', ['Bapu', 'Netaji', 'Chacha'], '“People called him ‘Gurudev’.”'],
  ], [['Tagore was the first Asian to win a Nobel Prize.', 1], ['Tagore was only a painter.', 0], ['He started a school at Shantiniketan.', 1], ['He won the Nobel Prize for Peace.', 0]]);
  P('fact', `The Sundarbans is a large forest in the delta of the Ganga and the Brahmaputra rivers, in West Bengal and Bangladesh. It is the largest mangrove forest in the world. Mangrove trees grow in salty water near the sea. Some of their roots grow upward out of the mud to take in air. The Sundarbans is the home of the Royal Bengal tiger, which can swim across the rivers. Crocodiles, snakes, deer and many kinds of birds also live there. The mangroves protect the land from strong sea waves and storms.`, [
    ['Where is the Sundarbans?', 'In the delta of the Ganga and the Brahmaputra', ['In the Thar Desert', 'On the Himalayas', 'In the Western Ghats'], '“…in the delta of the Ganga and the Brahmaputra rivers…”'],
    ['What kind of forest is the Sundarbans?', 'A mangrove forest', ['A pine forest', 'A desert forest', 'A bamboo forest'], '“It is the largest mangrove forest in the world.”'],
    ['Where do mangrove trees grow?', 'In salty water near the sea', ['On high mountains', 'In dry sand', 'In snow'], '“Mangrove trees grow in salty water near the sea.”'],
    ['Why do some mangrove roots grow upward?', 'To take in air', ['To catch fish', 'To hold birds’ nests', 'To drink rain water'], '“…grow upward out of the mud to take in air.”'],
    ['Which animal of the Sundarbans can swim across rivers?', 'The Royal Bengal tiger', ['The deer', 'The camel', 'The elephant'], '“…the Royal Bengal tiger, which can swim across the rivers.”'],
    ['How do mangroves help the land?', 'They protect it from sea waves and storms', ['They make it salty', 'They dry up the rivers', 'They make the soil sandy'], '“The mangroves protect the land from strong sea waves and storms.”'],
  ], [['The Sundarbans is partly in Bangladesh.', 1], ['Mangroves grow only in fresh water.', 0], ['Crocodiles live in the Sundarbans.', 1], ['The Sundarbans is a small forest.', 0]]);
  P('fact', `Milkha Singh was one of India’s greatest runners. He was called “The Flying Sikh”. As a boy, he lost his family during the Partition of India in 1947 and faced many hardships. Later, he joined the Indian Army, where he started running. He practised for hours every day, even in rain and heat. He won gold medals at the Asian Games and the Commonwealth Games. In the 1960 Rome Olympics, he finished fourth in the 400-metre race, missing a medal by a very small margin. His life story teaches us that hard work can help us rise above any difficulty.`, [
    ['What was Milkha Singh called?', 'The Flying Sikh', ['The Golden Boy', 'The Missile Man', 'The Iron Man'], '“He was called ‘The Flying Sikh’.”'],
    ['Where did Milkha Singh start running?', 'In the Indian Army', ['In his school', 'In a village fair', 'In England'], '“…he joined the Indian Army, where he started running.”'],
    ['In which position did he finish in the 1960 Olympics?', 'Fourth', ['First', 'Second', 'Tenth'], '“…he finished fourth in the 400-metre race…”'],
    ['Where were the 1960 Olympics held?', 'Rome', ['London', 'Delhi', 'Tokyo'], '“In the 1960 Rome Olympics…”'],
    ['In the passage, ‘hardships’ means ________.', 'difficulties', ['races', 'medals', 'friends'], 'Hardships are hard times, difficulties.'],
    ['What does his life story teach us?', 'Hard work can help us rise above difficulties', ['Running is easy', 'Only rich people win', 'We should never join the army'], 'The last line gives the lesson.'],
  ], [['Milkha Singh won gold at the Asian Games.', 1], ['He won a medal at the 1960 Olympics.', 0], ['He practised even in rain and heat.', 1], ['He started running after the 1960 Olympics.', 0]]);
  P('fact', `Have you ever wondered why the sky looks blue? Sunlight looks white, but it is really made of seven colours: violet, indigo, blue, green, yellow, orange and red. When sunlight enters the air around the earth, the tiny bits of air scatter the blue light more than the other colours. This scattered blue light reaches our eyes from every part of the sky, so the sky looks blue. At sunrise and sunset, sunlight travels a longer way through the air. Most of the blue light is scattered away, and the red and orange light reaches us. That is why the sky looks red and orange then.`, [
    ['How many colours is sunlight made of?', 'Seven', ['Three', 'Five', 'One'], '“…it is really made of seven colours…”'],
    ['Which colour is scattered the most by air?', 'Blue', ['Red', 'Orange', 'Yellow'], '“…scatter the blue light more than the other colours.”'],
    ['Why does the sky look red at sunset?', 'Sunlight travels a longer way and blue light is scattered away', ['The Sun becomes red hot', 'Clouds are red in colour', 'The air becomes thin'], 'At sunset light travels a longer way; red and orange reach us.'],
    ['In the passage, ‘scatter’ means ________.', 'spread in different directions', ['collect in one place', 'make hot', 'stop completely'], 'To scatter is to send in many directions.'],
    ['Which of these colours is NOT in sunlight according to the passage?', 'Brown', ['Violet', 'Indigo', 'Green'], 'The seven colours do not include brown.'],
  ], [['Sunlight looks white.', 1], ['Air scatters red light the most.', 0], ['At sunrise the sky can look orange.', 1], ['Sunlight has only one colour.', 0]]);
  P('fact', `India is a land of many festivals. Diwali, the festival of lights, is celebrated with lamps, rangoli and sweets. Eid is celebrated with prayers, new clothes and the sweet dish sheer khurma. Christmas, on 25 December, is celebrated with decorated trees and carols. Pongal in Tamil Nadu and Bihu in Assam are harvest festivals, when farmers give thanks for a good crop. During Onam in Kerala, people make flower carpets called pookalam and hold boat races. Festivals bring people together and fill our lives with joy.`, [
    ['Which festival is called the festival of lights?', 'Diwali', ['Eid', 'Pongal', 'Onam'], '“Diwali, the festival of lights…”'],
    ['When is Christmas celebrated?', 'On 25 December', ['On 1 January', 'On 26 January', 'On 15 August'], '“Christmas, on 25 December…”'],
    ['Which two festivals are named as harvest festivals?', 'Pongal and Bihu', ['Diwali and Eid', 'Christmas and Onam', 'Eid and Pongal'], '“Pongal in Tamil Nadu and Bihu in Assam are harvest festivals…”'],
    ['What is a pookalam?', 'A flower carpet', ['A boat race', 'A sweet dish', 'A kind of lamp'], '“…flower carpets called pookalam…”'],
    ['Onam is celebrated in which state?', 'Kerala', ['Assam', 'Tamil Nadu', 'Punjab'], '“During Onam in Kerala…”'],
    ['Sheer khurma is linked with which festival?', 'Eid', ['Diwali', 'Christmas', 'Bihu'], '“Eid is celebrated with… the sweet dish sheer khurma.”'],
  ], [['Bihu is celebrated in Assam.', 1], ['Pongal is a festival of Kerala.', 0], ['Boat races are held during Onam.', 1], ['Christmas is celebrated with flower carpets.', 0]]);
  P('fact', `The Indian flag is called the Tiranga because it has three colours. The top band is saffron, which stands for courage and strength. The middle band is white, which stands for peace and truth. The bottom band is green, which stands for growth and the fertile land. In the centre of the white band is a navy-blue wheel with 24 spokes. It is called the Ashoka Chakra and comes from the Lion Capital of Ashoka at Sarnath. The ratio of the length to the width of the flag is 3 : 2. The flag was adopted on 22 July 1947.`, [
    ['Why is the Indian flag called the Tiranga?', 'It has three colours', ['It has three wheels', 'It was made by three people', 'It has three stars'], '“…called the Tiranga because it has three colours.”'],
    ['What does the saffron band stand for?', 'Courage and strength', ['Peace and truth', 'Growth', 'Wealth'], '“…saffron, which stands for courage and strength.”'],
    ['How many spokes does the Ashoka Chakra have?', '24', ['12', '20', '36'], '“…a navy-blue wheel with 24 spokes.”'],
    ['Where does the Ashoka Chakra come from?', 'The Lion Capital of Ashoka at Sarnath', ['The Red Fort', 'The Taj Mahal', 'The Qutub Minar'], '“…comes from the Lion Capital of Ashoka at Sarnath.”'],
    ['What is the ratio of the length to the width of the flag?', '3 : 2', ['2 : 3', '1 : 1', '4 : 3'], '“The ratio… is 3 : 2.”'],
    ['When was the flag adopted?', 'On 22 July 1947', ['On 15 August 1947', 'On 26 January 1950', 'On 2 October 1947'], '“The flag was adopted on 22 July 1947.”'],
  ], [['The green band is at the bottom.', 1], ['The Ashoka Chakra is green.', 0], ['The white band stands for peace and truth.', 1], ['The saffron band is in the middle.', 0]]);
  P('fact', `Earthworms are called the farmer’s friends. They live under the ground in damp soil. As they move, they make tunnels in the soil. These tunnels let air and water reach the roots of plants. Earthworms eat dead leaves and other waste, and their droppings make the soil rich. This helps plants grow well. An earthworm has no eyes, but it can feel light through its skin. It breathes through its moist skin too. After heavy rain, earthworms come out of the soil because their tunnels fill with water.`, [
    ['What are earthworms called?', 'The farmer’s friends', ['The farmer’s enemies', 'The gardener’s pets', 'The soil eaters'], '“Earthworms are called the farmer’s friends.”'],
    ['How do the tunnels of earthworms help plants?', 'They let air and water reach the roots', ['They keep insects away', 'They make the soil dry', 'They hold the plants up'], '“These tunnels let air and water reach the roots of plants.”'],
    ['What do earthworms eat?', 'Dead leaves and other waste', ['Fresh fruits', 'Roots of plants', 'Small insects'], '“Earthworms eat dead leaves and other waste…”'],
    ['How does an earthworm breathe?', 'Through its moist skin', ['Through its nose', 'Through gills', 'Through its mouth'], '“It breathes through its moist skin…”'],
    ['Why do earthworms come out after heavy rain?', 'Their tunnels fill with water', ['They want to see the sun', 'They look for food', 'Birds call them'], '“…because their tunnels fill with water.”'],
    ['In the passage, ‘damp’ means ________.', 'slightly wet', ['very hot', 'very dry', 'hard'], 'Damp soil is a little wet.'],
  ], [['Earthworms have no eyes.', 1], ['Earthworms make the soil poor.', 0], ['Earthworms can feel light through their skin.', 1], ['Earthworms live in dry sand.', 0]]);
  P('fact', `Chhatrapati Shivaji Maharaj was born in 1630 at Shivneri Fort near Pune. His mother, Jijabai, told him stories of brave heroes from the Ramayana and the Mahabharata. At a young age, he captured the fort of Torna. He built a strong navy to guard the western coast and built sea forts such as Sindhudurg. He was a wise and kind ruler who respected all people. In 1674, he was crowned at Raigad Fort and took the title “Chhatrapati”. Shivaji Maharaj is remembered for his courage, his clever war plans and his care for his people.`, [
    ['Where was Shivaji Maharaj born?', 'At Shivneri Fort', ['At Raigad Fort', 'At Torna Fort', 'At Sindhudurg'], '“…born in 1630 at Shivneri Fort near Pune.”'],
    ['Who told him stories of brave heroes?', 'His mother, Jijabai', ['His teacher', 'His father', 'His soldiers'], '“His mother, Jijabai, told him stories…”'],
    ['Which fort did he capture at a young age?', 'Torna', ['Shivneri', 'Raigad', 'Sindhudurg'], '“…he captured the fort of Torna.”'],
    ['Why did he build a navy?', 'To guard the western coast', ['To catch fish', 'To trade with China', 'To cross the Himalayas'], '“…a strong navy to guard the western coast…”'],
    ['When was he crowned?', 'In 1674', ['In 1630', 'In 1947', 'In 1700'], '“In 1674, he was crowned at Raigad Fort…”'],
    ['Which of these is a sea fort named in the passage?', 'Sindhudurg', ['Raigad', 'Shivneri', 'Torna'], '“…sea forts such as Sindhudurg.”'],
  ], [['Shivaji Maharaj was crowned at Raigad.', 1], ['He was born at Raigad Fort.', 0], ['He respected all people.', 1], ['He had no navy.', 0]]);
  P('fact', `The dolphin lives in the sea, but it is not a fish. It is a mammal, like a cow or a human being. A dolphin breathes air through a hole on the top of its head, called a blowhole, and must come up to the surface to breathe. Mother dolphins give birth to babies and feed them milk. Dolphins are very intelligent and friendly. They live in groups called pods and talk to one another with clicks and whistles. In India, the Ganges river dolphin is our national aquatic animal. It is almost blind and finds its way by sound.`, [
    ['What kind of animal is a dolphin?', 'A mammal', ['A fish', 'A bird', 'A reptile'], '“It is a mammal, like a cow or a human being.”'],
    ['How does a dolphin breathe?', 'Through a blowhole on top of its head', ['Through gills', 'Through its skin', 'Through its tail'], '“…breathes air through a hole on the top of its head, called a blowhole…”'],
    ['What is a group of dolphins called?', 'A pod', ['A school', 'A herd', 'A colony'], '“They live in groups called pods…”'],
    ['How do dolphins talk to one another?', 'With clicks and whistles', ['With colours', 'By touching fins only', 'They cannot talk'], '“…talk to one another with clicks and whistles.”'],
    ['What is India’s national aquatic animal?', 'The Ganges river dolphin', ['The tiger', 'The crocodile', 'The whale'], '“…the Ganges river dolphin is our national aquatic animal.”'],
    ['How does the Ganges river dolphin find its way?', 'By sound', ['By sight', 'By smell', 'By following boats'], '“It is almost blind and finds its way by sound.”'],
  ], [['Dolphins feed their babies milk.', 1], ['Dolphins breathe through gills.', 0], ['Dolphins are intelligent.', 1], ['The Ganges river dolphin has very sharp eyes.', 0]]);
  P('fact', `Water keeps moving from the earth to the sky and back again. This is called the water cycle. The heat of the Sun turns water from seas, rivers and lakes into water vapour. This is called evaporation. The water vapour rises, cools high up in the sky and forms tiny drops of water. This is called condensation. These drops join together to form clouds. When the drops become too heavy, they fall as rain, snow or hail. This is called precipitation. The water flows back into rivers and seas, and the cycle goes on.`, [
    ['What is the movement of water between the earth and the sky called?', 'The water cycle', ['The food chain', 'The water table', 'Photosynthesis'], '“This is called the water cycle.”'],
    ['What turns water into water vapour?', 'The heat of the Sun', ['The wind only', 'The cold air', 'The Moon'], '“The heat of the Sun turns water… into water vapour.”'],
    ['What is condensation?', 'Water vapour cooling to form tiny drops', ['Water turning into vapour', 'Rain falling on the earth', 'Water flowing into the sea'], '“…cools high up in the sky and forms tiny drops of water. This is called condensation.”'],
    ['What is falling of rain, snow or hail called?', 'Precipitation', ['Evaporation', 'Condensation', 'Collection'], '“This is called precipitation.”'],
    ['Put the steps in order: (1) precipitation (2) evaporation (3) clouds form (4) condensation', '2, 4, 3, 1', ['4, 2, 3, 1', '2, 3, 4, 1', '1, 2, 4, 3'], 'Evaporation → condensation → clouds → precipitation.'],
    ['What forms clouds?', 'Tiny drops of water joining together', ['Smoke from factories', 'Dust from roads', 'Snow from mountains'], '“These drops join together to form clouds.”'],
  ], [['Evaporation needs the heat of the Sun.', 1], ['Clouds are made of smoke.', 0], ['Hail is a form of precipitation.', 1], ['The water cycle stops after the rain.', 0]]);
  P('fact', `Mary Kom is a famous Indian boxer from Manipur. She grew up in a poor farming family and helped her parents in the fields. As a girl, she loved sports and was inspired by another boxer from Manipur. She began boxing in secret because she thought her father would not like it. Later, he supported her fully. Mary Kom became world champion six times. She also won a bronze medal at the 2012 London Olympics. People call her “Magnificent Mary”. She runs a boxing academy to train young girls and boys.`, [
    ['Which state is Mary Kom from?', 'Manipur', ['Assam', 'Haryana', 'Punjab'], '“…a famous Indian boxer from Manipur.”'],
    ['What did she do to help her parents?', 'Worked in the fields', ['Sold vegetables', 'Taught children', 'Cooked for guests'], '“…helped her parents in the fields.”'],
    ['Why did she begin boxing in secret?', 'She thought her father would not like it', ['She was afraid of losing', 'Her school did not allow sports', 'She had no gloves'], '“…because she thought her father would not like it.”'],
    ['How many times was she world champion?', 'Six', ['Two', 'Four', 'Ten'], '“Mary Kom became world champion six times.”'],
    ['Which medal did she win at the 2012 Olympics?', 'Bronze', ['Gold', 'Silver', 'No medal'], '“…a bronze medal at the 2012 London Olympics.”'],
    ['What does she do for young people now?', 'Runs a boxing academy', ['Writes books', 'Works in the fields', 'Sells sports goods'], '“She runs a boxing academy…”'],
  ], [['Her father later supported her.', 1], ['She won gold at the London Olympics.', 0], ['She is called “Magnificent Mary”.', 1], ['She grew up in a rich family.', 0]]);
  P('fact', `The Great Indian Bustard is a large bird that lives in dry grasslands. It can be about one metre tall and is one of the heaviest flying birds in the world. It eats grass seeds, insects and small lizards. Sadly, this bird is now very rare. Its grasslands are being turned into farms and roads, and many birds die by hitting power lines because they cannot see them well. Only a small number of them are left, mostly in Rajasthan. Scientists and forest officers are now working to protect its home and to raise young birds safely.`, [
    ['Where does the Great Indian Bustard live?', 'In dry grasslands', ['In thick forests', 'Near the sea', 'On snowy mountains'], '“…lives in dry grasslands.”'],
    ['How tall can the bird be?', 'About one metre', ['About ten centimetres', 'About three metres', 'About half a metre'], '“It can be about one metre tall…”'],
    ['Which of these does the bird NOT eat, according to the passage?', 'Fish', ['Grass seeds', 'Insects', 'Small lizards'], 'It eats grass seeds, insects and small lizards.'],
    ['Why do many birds die on power lines?', 'They cannot see the lines well', ['The lines are very hot', 'They sit on them to rest', 'They eat the wires'], '“…they cannot see them well.”'],
    ['In which state are most of these birds found now?', 'Rajasthan', ['Kerala', 'Assam', 'Punjab'], '“…mostly in Rajasthan.”'],
    ['In the passage, ‘rare’ means ________.', 'very few in number', ['very common', 'very big', 'very fast'], 'A rare bird is seldom seen; there are few of them.'],
  ], [['The bird is one of the heaviest flying birds.', 1], ['Thousands of these birds live in every state.', 0], ['Its grasslands are being turned into farms.', 1], ['This bird cannot fly at all.', 0]]);
  /* ── passage bank 3: letters, notices, diary, dialogues and short poems (all own writing) ── */
  P('letter', `12, Gandhi Nagar,\nNashik\n5 June\n\nDear Ritu,\nI hope you are well. I am writing to tell you about my summer holidays. We went to Mahabaleshwar for five days. The weather was cool and pleasant. We saw beautiful valleys from Arthur’s Seat and went boating on Venna Lake. I ate fresh strawberries every day! On the last day it rained heavily, and we had to stay in the hotel, so we played carrom. I have brought a small jar of strawberry jam for you. Please come home next Sunday to collect it.\nYour loving friend,\nSnehal`, [
    ['Who wrote the letter?', 'Snehal', ['Ritu', 'Snehal’s mother', 'A teacher'], 'The letter ends with “Your loving friend, Snehal”.'],
    ['Where did Snehal go for her holidays?', 'Mahabaleshwar', ['Nashik', 'Goa', 'Shimla'], '“We went to Mahabaleshwar for five days.”'],
    ['How was the weather there?', 'Cool and pleasant', ['Hot and dry', 'Very cold and snowy', 'Hot and humid'], '“The weather was cool and pleasant.”'],
    ['What did Snehal do on Venna Lake?', 'Went boating', ['Went swimming', 'Went fishing', 'Watched the sunset only'], '“…went boating on Venna Lake.”'],
    ['Why did they play carrom on the last day?', 'It rained heavily', ['Snehal was ill', 'The lake was closed', 'They were tired'], '“…it rained heavily, and we had to stay in the hotel…”'],
    ['What has Snehal brought for Ritu?', 'A jar of strawberry jam', ['Fresh strawberries', 'A carrom board', 'A photograph'], '“I have brought a small jar of strawberry jam for you.”'],
    ['What kind of letter is this?', 'An informal letter to a friend', ['A formal letter to a principal', 'An application for leave', 'A letter of complaint'], 'It is written to a friend about a holiday.'],
  ], [['Snehal stayed in Mahabaleshwar for five days.', 1], ['Snehal lives in Mahabaleshwar.', 0], ['Snehal ate strawberries every day.', 1], ['It was hot in Mahabaleshwar.', 0]]);
  P('letter', `To\nThe Principal,\nNew English School,\nSatara\n\n10 August\n\nSubject: Leave for two days\n\nRespected Sir,\nI am a student of Class 5 B. I have been suffering from high fever since last night. The doctor has advised me to take rest for two days. So I will not be able to attend school on 10 and 11 August. Kindly grant me leave for these two days. I will complete the classwork I miss.\n\nThanking you,\nYours obediently,\nRohan Patil\nClass 5 B, Roll No. 18`, [
    ['To whom is the letter written?', 'The Principal', ['The class teacher', 'Rohan’s father', 'The doctor'], 'It begins “To The Principal”.'],
    ['Why does Rohan need leave?', 'He has high fever', ['He is going on a trip', 'His sister is getting married', 'He hurt his leg'], '“I have been suffering from high fever since last night.”'],
    ['For how many days does he need leave?', 'Two', ['One', 'Three', 'Five'], '“…take rest for two days.”'],
    ['Who advised Rohan to rest?', 'The doctor', ['His mother', 'The principal', 'His teacher'], '“The doctor has advised me to take rest…”'],
    ['What is Rohan’s roll number?', '18', ['5', '10', '11'], '“Roll No. 18”'],
    ['What kind of letter is this?', 'A formal letter (leave application)', ['A friendly letter', 'An invitation', 'A thank-you note to a friend'], 'It is written to the principal to ask for leave.'],
  ], [['Rohan studies in Class 5 B.', 1], ['Rohan will be absent on 12 August.', 0], ['Rohan promises to complete the classwork.', 1], ['The letter is written to a friend.', 0]]);
  P('notice', `NOTICE\nSUNSHINE PUBLIC SCHOOL, PUNE\n2 September\n\nINTER-HOUSE QUIZ COMPETITION\n\nAn inter-house quiz competition will be held in the school hall on Friday, 12 September, from 10 a.m. to 12 noon. Each house will send a team of three students from Classes 5 to 7. The quiz will have questions on science, sports, history and current events. Names must be given to the house captains by 8 September. Prizes will be given to the first two teams.\n\nMs. Shah\nQuiz Club In-charge`, [
    ['What is the notice about?', 'A quiz competition', ['A sports day', 'A drawing contest', 'A school trip'], 'INTER-HOUSE QUIZ COMPETITION'],
    ['Where will the competition be held?', 'In the school hall', ['On the playground', 'In the library', 'In a nearby school'], '“…will be held in the school hall…”'],
    ['How many students will be in each team?', 'Three', ['Two', 'Five', 'Seven'], '“…a team of three students…”'],
    ['By which date must names be given?', '8 September', ['2 September', '12 September', '10 September'], '“Names must be given… by 8 September.”'],
    ['Which subject is NOT mentioned for the quiz?', 'Mathematics', ['Science', 'Sports', 'History'], 'Science, sports, history and current events are named.'],
    ['Who has issued the notice?', 'Ms. Shah, Quiz Club In-charge', ['The Principal', 'The house captains', 'The sports teacher'], 'The notice is signed by Ms. Shah, Quiz Club In-charge.'],
  ], [['Prizes will be given to the first two teams.', 1], ['The quiz will be held on a Monday.', 0], ['Students of Classes 5 to 7 can take part.', 1], ['The quiz will go on for the whole day.', 0]]);
  P('notice', `LOST\nA blue school bag with a red zip was lost in the school bus (Route No. 4) on Tuesday, 15 July. It has a maths textbook, three notebooks, a green water bottle and a pencil box with the name “Ishaan Rao” on it. If anyone finds it, please return it to the school office or call 98XXXXXX45.\nThe finder will get a reward of a box of chocolates.\nIshaan Rao, Class 4 A`, [
    ['What has been lost?', 'A school bag', ['A pencil box only', 'A water bottle', 'A bus pass'], 'A blue school bag with a red zip was lost.'],
    ['What colour is the zip of the bag?', 'Red', ['Blue', 'Green', 'Black'], '“A blue school bag with a red zip…”'],
    ['Where was the bag lost?', 'In the school bus', ['In the classroom', 'In the library', 'At the bus stop'], '“…lost in the school bus (Route No. 4)…”'],
    ['Which of these is NOT in the bag?', 'A lunch box', ['A maths textbook', 'Three notebooks', 'A water bottle'], 'No lunch box is listed.'],
    ['What reward will the finder get?', 'A box of chocolates', ['Some money', 'A new bag', 'A book'], '“…a reward of a box of chocolates.”'],
    ['On which day was the bag lost?', 'Tuesday', ['Monday', 'Friday', 'Sunday'], '“…on Tuesday, 15 July.”'],
  ], [['The bag is blue.', 1], ['The name on the pencil box is “Ishaan Rao”.', 1], ['The bag was lost on Route No. 7.', 0], ['The finder must take the bag to the police.', 0]]);
  P('notice', `GREEN CITY NATURE CLUB\n\nJOIN OUR BIRD WATCHING WALK!\n\nDate: Sunday, 3 November\nTime: 6:30 a.m. to 9:00 a.m.\nPlace: Meeting point at the gate of Lake Garden\nFor: Children of 8 to 14 years with one parent\n\nBring: binoculars (if you have them), a notebook, a water bottle and a cap\nPlease do not bring: mobile music, snacks in plastic bags\nWear: light-coloured clothes and walking shoes\n\nFree entry. Register at the club office before 1 November.`, [
    ['What is the walk for?', 'Watching birds', ['Cleaning the lake', 'Planting trees', 'A running race'], 'JOIN OUR BIRD WATCHING WALK!'],
    ['Where is the meeting point?', 'At the gate of Lake Garden', ['At the club office', 'At the school gate', 'Inside the zoo'], '“Place: Meeting point at the gate of Lake Garden”'],
    ['Who can join the walk?', 'Children of 8 to 14 years with one parent', ['Only adults', 'Children below 5 years', 'Only club members'], '“For: Children of 8 to 14 years with one parent”'],
    ['What should the participants NOT bring?', 'Snacks in plastic bags', ['A notebook', 'A cap', 'A water bottle'], '“Please do not bring: … snacks in plastic bags”'],
    ['How much is the entry fee?', 'Nothing; it is free', ['₹ 50', '₹ 100', '₹ 10 per child'], '“Free entry.”'],
    ['How long will the walk last?', 'Two and a half hours', ['One hour', 'Three hours', 'Half an hour'], '6:30 a.m. to 9:00 a.m. = 2½ hours.'],
  ], [['The walk is on a Sunday.', 1], ['Participants must bring binoculars.', 0], ['Participants should wear walking shoes.', 1], ['Registration is open till 3 November.', 0]]);
  P('diary', `Saturday, 14 January\n\nDear Diary,\nToday was Makar Sankranti. I woke up early and went to the terrace with Dada to fly kites. The sky was full of colourful kites. My kite was yellow with a long tail. At first, it would not rise, but Dada showed me how to hold the string loosely and pull it gently. Soon it was flying high! In the afternoon, Aai made til-gul laddoos and we gave them to our neighbours, saying “Tilgul ghya, god god bola.” In the evening, my kite was cut by another kite, but I was not sad. It had been a wonderful day.\nAnaya`, [
    ['Which festival was it?', 'Makar Sankranti', ['Diwali', 'Holi', 'Ganesh Chaturthi'], '“Today was Makar Sankranti.”'],
    ['With whom did Anaya fly kites?', 'Dada', ['Aai', 'Her neighbours', 'Her friends from school'], '“…went to the terrace with Dada to fly kites.”'],
    ['What colour was Anaya’s kite?', 'Yellow', ['Red', 'Green', 'Blue'], '“My kite was yellow with a long tail.”'],
    ['What did Dada teach Anaya?', 'To hold the string loosely and pull it gently', ['To cut other kites', 'To make a kite', 'To run fast with the kite'], '“…how to hold the string loosely and pull it gently.”'],
    ['What did Aai make?', 'Til-gul laddoos', ['Puran poli', 'Modaks', 'Chaklis'], '“Aai made til-gul laddoos…”'],
    ['How did Anaya feel at the end of the day?', 'Happy, though her kite was cut', ['Very sad about her kite', 'Angry with her neighbours', 'Tired and bored'], '“…but I was not sad. It had been a wonderful day.”'],
  ], [['Anaya flew kites from the terrace.', 1], ['Anaya’s kite rose at once.', 0], ['The laddoos were given to neighbours.', 1], ['Anaya’s kite was green.', 0]]);
  P('dialogue', `Doctor : Good morning, Sameer. What is the matter?\nSameer : Good morning, doctor. I have a stomach ache since yesterday.\nDoctor : What did you eat yesterday?\nSameer : I ate pani puri from a stall near the bus stand.\nDoctor : Was the stall clean?\nSameer : Not really. There were flies on the food.\nDoctor : That is the reason. Flies carry germs. I am giving you some medicine. Drink boiled water and eat light food like khichdi for two days.\nSameer : Thank you, doctor. I will not eat uncovered food again.`, [
    ['What is Sameer’s problem?', 'A stomach ache', ['A headache', 'A cough', 'A toothache'], '“I have a stomach ache since yesterday.”'],
    ['What did Sameer eat yesterday?', 'Pani puri', ['Khichdi', 'Ice cream', 'Samosa'], '“I ate pani puri from a stall…”'],
    ['Why did Sameer fall ill?', 'He ate food with flies on it', ['He drank too much water', 'He did not sleep', 'He played in the rain'], 'The doctor says flies carry germs.'],
    ['What food did the doctor advise?', 'Light food like khichdi', ['Spicy food', 'Fried food', 'Cold drinks'], '“…eat light food like khichdi for two days.”'],
    ['What does Sameer promise?', 'Not to eat uncovered food again', ['Never to go to the bus stand', 'To become a doctor', 'To eat only pani puri'], '“I will not eat uncovered food again.”'],
    ['Where was the stall?', 'Near the bus stand', ['Near the school', 'In the market', 'Near the hospital'], '“…from a stall near the bus stand.”'],
  ], [['The stall was not clean.', 1], ['The doctor told Sameer to drink cold water.', 0], ['Flies carry germs.', 1], ['Sameer had a stomach ache for a week.', 0]]);
  P('dialogue', `Ananya : Rahul, why are you carrying a cloth bag to the market?\nRahul : Because plastic bags are harmful. They do not rot in the soil for hundreds of years.\nAnanya : But plastic bags are so easy to carry.\nRahul : Yes, but animals like cows eat them with food waste and fall ill. Plastic also blocks drains, and then water collects on the roads in the rainy season.\nAnanya : I did not know that! What else can we do?\nRahul : We can carry steel bottles instead of buying plastic ones, and say no to plastic straws.\nAnanya : From today, I will also carry a cloth bag.`, [
    ['What is Rahul carrying to the market?', 'A cloth bag', ['A plastic bag', 'A basket', 'A steel bottle'], '“…why are you carrying a cloth bag to the market?”'],
    ['How long do plastic bags take to rot?', 'Hundreds of years', ['A few days', 'One year', 'Ten years'], '“They do not rot in the soil for hundreds of years.”'],
    ['Which animal is named as eating plastic bags?', 'Cows', ['Dogs', 'Goats', 'Birds'], '“…animals like cows eat them…”'],
    ['What happens when plastic blocks drains?', 'Water collects on the roads', ['Roads become dry', 'Animals get water', 'The soil becomes rich'], '“…water collects on the roads in the rainy season.”'],
    ['Which of these does Rahul NOT suggest?', 'Burning plastic bags', ['Carrying steel bottles', 'Saying no to plastic straws', 'Using cloth bags'], 'Rahul never suggests burning plastic.'],
    ['What does Ananya decide at the end?', 'To carry a cloth bag', ['To buy more plastic bags', 'To stop going to the market', 'To sell cloth bags'], '“From today, I will also carry a cloth bag.”'],
  ], [['Plastic can block drains.', 1], ['Ananya already knew why plastic is harmful.', 0], ['Rahul says no to plastic straws.', 1], ['Rahul says plastic rots quickly.', 0]]);
  P('dialogue', `Teacher : Children, tomorrow we will visit the post office. Who can tell me what we do there?\nAditi : We post letters and buy stamps, ma’am.\nTeacher : Very good. What else?\nYash : My grandfather gets his pension from the post office, and my mother keeps her savings there.\nTeacher : Right! The post office also sends parcels and money orders. Each place has a six-digit code called the PIN code, which helps letters reach the right address.\nAditi : What does PIN stand for, ma’am?\nTeacher : Postal Index Number. Now, please bring your notebooks tomorrow to write down what you see.`, [
    ['Where will the children go tomorrow?', 'To the post office', ['To the bank', 'To a museum', 'To the market'], '“…tomorrow we will visit the post office.”'],
    ['Who gets a pension from the post office?', 'Yash’s grandfather', ['Aditi’s mother', 'The teacher', 'Yash’s mother'], '“My grandfather gets his pension from the post office…”'],
    ['How many digits does a PIN code have?', 'Six', ['Four', 'Five', 'Ten'], '“…a six-digit code called the PIN code…”'],
    ['What does PIN stand for?', 'Postal Index Number', ['Personal Identity Number', 'Post In Nation', 'Postal Information Note'], '“Postal Index Number.”'],
    ['What should the children bring tomorrow?', 'Their notebooks', ['Stamps', 'Letters to post', 'Money'], '“…please bring your notebooks tomorrow…”'],
    ['Which of these is NOT said to be done at the post office?', 'Buying train tickets', ['Posting letters', 'Sending parcels', 'Keeping savings'], 'Letters, stamps, pension, savings, parcels and money orders are named.'],
  ], [['A PIN code helps letters reach the right address.', 1], ['Aditi’s grandfather gets a pension.', 0], ['The post office sends money orders.', 1], ['The visit is today.', 0]]);
  P('notice', `MUNICIPAL CORPORATION, SANGLI\n\nPUBLIC NOTICE\n\nWATER SUPPLY WILL BE STOPPED\n\nDue to repair work on the main water pipeline, there will be no water supply in Ward Nos. 3, 4 and 5 on Wednesday, 20 March, from 8 a.m. to 8 p.m. Citizens are requested to store enough water for the day. Water supply will start again on Thursday morning. We are sorry for the trouble.\n\nWater Works Officer`, [
    ['Why will the water supply be stopped?', 'Repair work on the main pipeline', ['The dam is empty', 'There is a festival', 'The water is dirty'], '“Due to repair work on the main water pipeline…”'],
    ['Which wards will have no water?', 'Ward Nos. 3, 4 and 5', ['Ward Nos. 1, 2 and 3', 'All wards', 'Ward No. 8 only'], '“…in Ward Nos. 3, 4 and 5…”'],
    ['For how many hours will the supply be stopped?', 'Twelve hours', ['Eight hours', 'Twenty-four hours', 'Four hours'], '8 a.m. to 8 p.m. = 12 hours.'],
    ['What are citizens asked to do?', 'Store enough water for the day', ['Repair the pipeline', 'Pay their water bill', 'Leave the city'], '“Citizens are requested to store enough water for the day.”'],
    ['When will the supply start again?', 'On Thursday morning', ['On Wednesday night', 'On Friday evening', 'After a week'], '“Water supply will start again on Thursday morning.”'],
    ['Who has issued the notice?', 'The Water Works Officer', ['The Mayor', 'The Police', 'A school principal'], 'The notice is signed “Water Works Officer”.'],
  ], [['The supply will be stopped on a Wednesday.', 1], ['The water supply will stop for two days.', 0], ['The notice is from the Municipal Corporation.', 1], ['All wards of the city will have no water.', 0]]);
  P('letter', `Pune\n2 March\n\nDear Grandpa,\nThank you for the wonderful birthday gift. The bicycle is just what I wanted! It is red and has a bell and a basket in front. Every evening, I ride it in our society with my friends. Papa has told me to always wear my helmet and to ride only inside the society until I learn properly. Yesterday, I carried vegetables from the shop in the basket and helped Mummy. I am saving my pocket money to buy a light for it. Please come to Pune soon so that I can show you how well I ride.\nWith love,\nKunal`, [
    ['What did Grandpa give Kunal?', 'A bicycle', ['A helmet', 'A basket', 'A light'], '“The bicycle is just what I wanted!”'],
    ['What is the colour of the bicycle?', 'Red', ['Blue', 'Black', 'Yellow'], '“It is red…”'],
    ['What did Papa tell Kunal to always wear?', 'A helmet', ['A cap', 'A raincoat', 'Gloves'], '“…always wear my helmet…”'],
    ['How did Kunal help Mummy?', 'He carried vegetables in the basket', ['He cooked food', 'He cleaned the house', 'He went to the bank'], '“…carried vegetables from the shop in the basket and helped Mummy.”'],
    ['Why is Kunal saving his pocket money?', 'To buy a light for the bicycle', ['To buy a bell', 'To buy a new bicycle', 'To visit Grandpa'], '“I am saving my pocket money to buy a light for it.”'],
    ['On what occasion did Kunal get the gift?', 'His birthday', ['Diwali', 'His result day', 'New Year'], '“Thank you for the wonderful birthday gift.”'],
  ], [['The bicycle has a bell.', 1], ['Kunal rides on the main road every day.', 0], ['Kunal wants Grandpa to come to Pune.', 1], ['The bicycle already has a light.', 0]]);
  P('notice', `SPORTS DAY\nVIDYA NIKETAN SCHOOL, KOLHAPUR\n\nOur Annual Sports Day will be held on Saturday, 18 January, on the school ground.\n\nEvents: 50-metre race, sack race, lemon-and-spoon race, relay race and tug of war\nChief Guest: Shri V. Jadhav, national kabaddi player\nReporting time for students: 7:30 a.m. in white uniform\nParents are welcome to watch from 8:30 a.m.\n\nPrizes will be given at 12 noon.\n\nSports Teacher`, [
    ['When will Sports Day be held?', 'On Saturday, 18 January', ['On Sunday, 18 January', 'On Saturday, 8 January', 'On Friday, 18 January'], '“…on Saturday, 18 January…”'],
    ['Who is the chief guest?', 'Shri V. Jadhav', ['The Principal', 'The Sports Teacher', 'A cricket player'], '“Chief Guest: Shri V. Jadhav, national kabaddi player”'],
    ['What should students wear?', 'White uniform', ['Sports shoes only', 'Colour dress', 'House T-shirts'], '“Reporting time… in white uniform”'],
    ['Which of these events is NOT listed?', 'Long jump', ['Sack race', 'Relay race', 'Tug of war'], 'Long jump is not in the list.'],
    ['From what time can parents watch?', '8:30 a.m.', ['7:30 a.m.', '12 noon', '10 a.m.'], '“Parents are welcome to watch from 8:30 a.m.”'],
    ['At what time will the prizes be given?', 'At 12 noon', ['At 8:30 a.m.', 'At 7:30 a.m.', 'In the evening'], '“Prizes will be given at 12 noon.”'],
  ], [['The chief guest is a kabaddi player.', 1], ['Students must report at 8:30 a.m.', 0], ['Sports Day is held on the school ground.', 1], ['Prizes will be given the next day.', 0]]);
  P('poem', `The Little Seed\n\nA little seed slept under the ground,\nWrapped in the soil without a sound.\nThe rain came softly, drop by drop,\nAnd woke the seed from bottom to top.\nThe warm sun smiled and said, “Come out!”\nThe seed stretched up a tiny sprout.\nDay after day it grew so tall,\nA leafy plant beside the wall.\nNow birds come singing on its tree —\nFrom one small seed, what joy for me!`, [
    ['Where was the seed sleeping?', 'Under the ground', ['On a wall', 'In a bird’s nest', 'On a tree'], '“A little seed slept under the ground”'],
    ['What woke the seed?', 'The rain', ['A bird', 'The wind', 'A gardener'], '“The rain came softly… and woke the seed”'],
    ['Which word rhymes with ‘ground’ in the poem?', 'sound', ['drop', 'sprout', 'tall'], 'ground – sound (lines 1–2).'],
    ['Where did the plant grow?', 'Beside the wall', ['In a pot', 'In a field', 'Near the river'], '“A leafy plant beside the wall.”'],
    ['‘The warm sun smiled’ — the sun is spoken of as if it were ________.', 'a person', ['a bird', 'a seed', 'a wall'], 'Smiling and speaking are things people do.'],
    ['How does the poet feel at the end?', 'Joyful', ['Sad', 'Angry', 'Afraid'], '“…what joy for me!”'],
  ], [['The seed grew into a tall plant.', 1], ['Birds stopped coming after the plant grew.', 0], ['The poem says the sun told the seed to come out.', 1], ['The seed was planted in a pot.', 0]]);
  P('poem', `My Kite\n\nMy kite is red, my kite is blue,\nIt dances high where winds pass through.\nIt climbs above the mango tree,\nIt waves its tail and calls to me.\nI hold the string with gentle hands,\nIt flies across the open lands.\nBut when the evening wind is still,\nIt slowly sails down from the hill.\nI fold it up and say goodnight —\nTomorrow, kite, we’ll fly in light!`, [
    ['What colours is the kite?', 'Red and blue', ['Red and yellow', 'Green and blue', 'Only red'], '“My kite is red, my kite is blue”'],
    ['What does the kite climb above?', 'The mango tree', ['The house', 'The clouds', 'The river'], '“It climbs above the mango tree”'],
    ['How does the child hold the string?', 'With gentle hands', ['Very tightly', 'With a stick', 'With both feet'], '“I hold the string with gentle hands”'],
    ['When does the kite come down?', 'When the evening wind is still', ['When it rains', 'At noon', 'When the string breaks'], '“But when the evening wind is still, It slowly sails down…”'],
    ['Which word rhymes with ‘tree’?', 'me', ['blue', 'hands', 'still'], 'tree – me (lines 3–4).'],
    ['In the poem, ‘still’ means ________.', 'not moving', ['always', 'noisy', 'cold'], 'A still wind is one that is not blowing.'],
  ], [['The child will fly the kite again tomorrow.', 1], ['The kite is green.', 0], ['The kite comes down slowly.', 1], ['The child flies the kite at night.', 0]]);
  P('poem', `The Rainy Day\n\nThe clouds rolled in, so dark and grey,\nThey hid the sun and ended play.\nThen pitter-patter, down it came,\nThe rain on every window pane.\nThe frogs began their happy song,\nThe peacock danced the whole day long.\nThe children sailed their paper boats,\nIn puddles wearing yellow coats.\nAnd when the rain had gone away,\nA rainbow came to end the day.`, [
    ['What colour were the clouds?', 'Dark and grey', ['White and fluffy', 'Pink and orange', 'Blue'], '“The clouds rolled in, so dark and grey”'],
    ['Which word in the poem tells the sound of the rain?', 'pitter-patter', ['rolled', 'danced', 'sailed'], 'Pitter-patter is the sound of falling rain.'],
    ['Who danced the whole day long?', 'The peacock', ['The frogs', 'The children', 'The clouds'], '“The peacock danced the whole day long.”'],
    ['What did the children sail?', 'Paper boats', ['Toy ships', 'Leaves', 'Kites'], '“The children sailed their paper boats”'],
    ['What came at the end of the day?', 'A rainbow', ['The moon', 'More clouds', 'A storm'], '“A rainbow came to end the day.”'],
    ['Which pair of words rhymes in the poem?', 'grey – play', ['song – boats', 'came – frogs', 'rain – rainbow'], 'grey and play are at the ends of lines 1 and 2.'],
  ], [['The frogs sang in the rain.', 1], ['The children wore red coats.', 0], ['The clouds hid the sun.', 1], ['The rain went on all night.', 0]]);
  P('poem', `Grandma’s Garden\n\nIn Grandma’s garden, roses grow,\nIn rows of red and pink and snow.\nShe waters them at break of day,\nAnd pulls the weeds that come their way.\nThe tulsi stands beside the door,\nThe jasmine climbs and climbs some more.\nThe butterflies, the busy bees,\nAll visit her among the trees.\nShe says, “A garden, like a friend,\nNeeds love and care right to the end.”`, [
    ['Which flowers grow in rows in Grandma’s garden?', 'Roses', ['Lotuses', 'Sunflowers', 'Marigolds'], '“In Grandma’s garden, roses grow”'],
    ['When does Grandma water the plants?', 'At break of day', ['At noon', 'At night', 'Once a week'], '“She waters them at break of day” — at dawn.'],
    ['Where does the tulsi stand?', 'Beside the door', ['Behind the house', 'Near the well', 'Under the trees'], '“The tulsi stands beside the door”'],
    ['Which plant climbs?', 'Jasmine', ['Rose', 'Tulsi', 'Mango'], '“The jasmine climbs and climbs some more.”'],
    ['‘Break of day’ means ________.', 'early morning', ['late evening', 'midnight', 'afternoon'], 'Break of day = dawn, when the day begins.'],
    ['What does Grandma compare a garden to?', 'A friend', ['A child', 'A book', 'A river'], '“A garden, like a friend, needs love and care…”'],
  ], [['Grandma pulls out the weeds.', 1], ['Grandma waters the plants at night.', 0], ['Bees visit Grandma’s garden.', 1], ['There is no tulsi in the garden.', 0]]);
  P('poem', `The Moon\n\nThe moon comes out when the sun goes down,\nA silver lamp above the town.\nSometimes round, sometimes thin,\nLike a smile, or a silver pin.\nIt peeps between the coconut trees,\nAnd shines upon the quiet seas.\nThe stars are its friends who twinkle bright,\nThey keep it company all the night.\nAnd when the morning comes to stay,\nThe moon goes softly on its way.`, [
    ['When does the moon come out?', 'When the sun goes down', ['In the morning', 'At noon', 'When it rains'], '“The moon comes out when the sun goes down”'],
    ['What is the moon called in the second line?', 'A silver lamp', ['A golden ball', 'A white cloud', 'A shining star'], '“A silver lamp above the town.”'],
    ['Between which trees does the moon peep?', 'Coconut trees', ['Mango trees', 'Banyan trees', 'Neem trees'], '“It peeps between the coconut trees”'],
    ['Who are the moon’s friends?', 'The stars', ['The clouds', 'The trees', 'The seas'], '“The stars are its friends…”'],
    ['Which word rhymes with ‘trees’?', 'seas', ['thin', 'bright', 'town'], 'trees – seas (lines 5–6).'],
    ['What happens when morning comes?', 'The moon goes softly on its way', ['The moon becomes round', 'The stars become brighter', 'The sea becomes noisy'], 'The last two lines.'],
  ], [['The poem says the moon is sometimes thin.', 1], ['The moon shines on a noisy sea.', 0], ['The stars twinkle bright.', 1], ['The moon comes out in the morning.', 0]]);
  P('poem', `The Busy Ant\n\nA tiny ant goes marching by,\nIt does not stop, it does not cry.\nIt lifts a crumb ten times its size,\nAnd never stops to rest its eyes.\nIt walks in lines with all its friends,\nFrom morning till the daylight ends.\nWhen rain comes down, it knows the way\nTo its dry home where it can stay.\nSo when I think my work is hard,\nI watch the ant in our backyard.`, [
    ['How big is the crumb the ant lifts?', 'Ten times its size', ['Half its size', 'As big as a house', 'The same as its size'], '“It lifts a crumb ten times its size”'],
    ['How do ants walk?', 'In lines with their friends', ['Alone', 'In circles', 'Backwards'], '“It walks in lines with all its friends”'],
    ['Where does the ant go when rain comes?', 'To its dry home', ['To a tree', 'Into a puddle', 'To the backyard wall'], '“…To its dry home where it can stay.”'],
    ['What does the child do when work seems hard?', 'Watches the ant in the backyard', ['Goes to sleep', 'Asks for help', 'Plays a game'], 'The last two lines.'],
    ['Which word best describes the ant?', 'Hard-working', ['Lazy', 'Noisy', 'Fearful'], 'It does not stop and works till the daylight ends.'],
    ['Which word rhymes with ‘size’?', 'eyes', ['friends', 'way', 'hard'], 'size – eyes (lines 3–4).'],
  ], [['The ant works from morning till evening.', 1], ['The ant often stops to rest.', 0], ['The ant knows the way home in the rain.', 1], ['The ant carries only very small crumbs.', 0]]);
  P('poem', `My School Bag\n\nMy school bag is a funny friend,\nIts zips and pockets never end.\nIt carries books and pencils too,\nA tiffin box and a ribbon blue.\nIt rides upon my back each day,\nIt waits for me while I play.\nSometimes it’s heavy, sometimes light,\nIt sleeps beside my bed at night.\nOn Sunday it can take a rest,\nOf all my friends, it works the best!`, [
    ['What does the poet call the school bag?', 'A funny friend', ['A heavy load', 'A lazy box', 'An old toy'], '“My school bag is a funny friend”'],
    ['What colour is the ribbon in the bag?', 'Blue', ['Red', 'Green', 'Yellow'], '“A tiffin box and a ribbon blue.”'],
    ['Where does the bag sleep at night?', 'Beside the bed', ['In the classroom', 'Under the table', 'On the shelf'], '“It sleeps beside my bed at night.”'],
    ['When does the bag take a rest?', 'On Sunday', ['On Monday', 'Every evening', 'During the holidays only'], '“On Sunday it can take a rest”'],
    ['Which word in the poem is the opposite of ‘heavy’?', 'light', ['rest', 'best', 'funny'], '“Sometimes it’s heavy, sometimes light”'],
    ['The bag is spoken of as if it were ________.', 'a living friend', ['a vehicle', 'a teacher', 'a bird'], 'It rides, waits, sleeps and rests like a person.'],
  ], [['The bag carries a tiffin box.', 1], ['The bag is always heavy.', 0], ['The bag waits while the child plays.', 1], ['The bag goes to school on Sunday.', 0]]);

  const PHEAD = { story: 'Read the passage and answer the question.', fact: 'Read the passage and answer the question.', letter: 'Read the letter and answer the question.', notice: 'Read the notice and answer the question.', diary: 'Read the diary entry and answer the question.', dialogue: 'Read the conversation and answer the question.', poem: 'Read the poem and answer the question.' };
  const PTIP = '⚡ Read the question first, then find the line in the passage that answers it; never answer from what you already know';
  const passQ = types => (R) => {
    const p = R.pick(PASS.filter(x => types.includes(x.type))), [q, a, w, why] = R.pick(p.qs);
    return q4(R, `${PHEAD[p.type]}\n\n${p.text}\n\nQuestion: ${q}`, a, w, [`Answer: ${a}`, why, PTIP]);
  };
  K.a6e_pass = ['Passage: fact, reason, word meaning, title', passQ(['story', 'fact']), 6];
  K.a6e_note = ['Letter, notice, diary and conversation', passQ(['letter', 'notice', 'diary', 'dialogue']), 3];
  K.a6e_poem = ['Poem: meaning, rhyme, feeling', passQ(['poem']), 2];
  const ST2 = ['Only Statement I is correct', 'Only Statement II is correct', 'Both Statements I and II are correct', 'Neither Statement I nor Statement II is correct'];
  K.a6e_passStmt = ['Passage: which statements are true', (R) => {
    const p = R.pick(PASS), tf = R.shuffle(p.tf), head = `${PHEAD[p.type]}\n\n${p.text}\n\n`;
    const why = tf.map(([s, t]) => `${s} — ${t ? 'true' : 'not true'} (check the passage)`);
    if (R.r() < 0.5) { const [a, b] = tf, k = a[1] && b[1] ? 2 : a[1] ? 0 : b[1] ? 1 : 3;
      return q4(R, `${head}Read the two statements:\nStatement I: ${a[0]}\nStatement II: ${b[0]}\nWhich option is right according to the passage?`, ST2[k], [], [why[0], why[1], '⚡ check each statement on its own; one false statement rules out "both"'], ST2); }
    const L = ['A', 'B', 'C', 'D'], set = tf.map((x, i) => (x[1] ? i : -1)).filter(i => i >= 0);
    const say = s => (s.length === 4 ? 'All of (A), (B), (C) and (D)' : s.length === 1 ? `Only (${L[s[0]]})` : `Only ${s.map(i => `(${L[i]})`).join(', ').replace(/, ([^,]*)$/, ' and $1')}`);
    const cand = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3], [0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3], [0], [1], [2], [3]].map(say).filter(x => x !== say(set));
    return q4(R, `${head}Which of these statements are true according to the passage?\n${tf.map((x, i) => `(${L[i]}) ${x[0]}`).join('\n')}`, say(set), cand, [...tf.map(([s, t], i) => `(${L[i]}) ${t ? 'true' : 'not true'}`), '⚡ mark each statement T or F in the margin, then pick the option']);
  }, 3];

  /* ═════════════ 2. a6e_words — synonyms, antonyms, one word, prefixes ═════════════
     SENSE: each line = one meaning; every word is in ONE line only (the gate checks). NEAR: meanings close enough that one
     must never be a wrong option for the other. ANT: pairs of opposite meanings. */
  const SENSE = {
    big: 'big large huge enormous gigantic vast immense massive', small: 'small little tiny miniature', happy: 'happy glad joyful cheerful delighted merry',
    sad: 'sad unhappy sorrowful gloomy miserable', angry: 'angry furious annoyed irritated', brave: 'brave courageous bold fearless daring valiant',
    afraid: 'afraid scared frightened fearful terrified', coward: 'cowardly spineless', fast: 'fast quick rapid swift speedy', slow: 'slow sluggish unhurried',
    begin: 'begin start commence', end: 'end finish conclude', clever: 'clever intelligent smart brilliant', foolish: 'foolish stupid silly',
    rich: 'rich wealthy prosperous', poor: 'poor needy penniless', beautiful: 'beautiful pretty lovely attractive gorgeous', ugly: 'ugly unattractive hideous',
    hard: 'difficult hard tough', easy: 'easy simple effortless', tired: 'tired exhausted weary', strong: 'strong powerful mighty sturdy', weak: 'weak feeble frail',
    old: 'ancient old', new: 'new modern recent', honest: 'honest truthful sincere', dishonest: 'dishonest deceitful', kind: 'kind caring compassionate',
    cruel: 'cruel harsh heartless', famous: 'famous well-known renowned celebrated', unknown: 'unknown unfamiliar', quiet: 'quiet silent hushed', noisy: 'noisy loud rowdy',
    help: 'help assist aid support', shout: 'shout yell scream', weep: 'weep sob', ask: 'ask enquire question', answer: 'answer reply respond', buy: 'buy purchase', sell: 'sell',
    gift: 'gift present', house: 'house home dwelling residence', mistake: 'mistake error blunder', correct: 'correct right accurate', wrong: 'wrong incorrect inaccurate',
    near: 'near close nearby', far: 'far distant remote', thin: 'thin slim slender', fat: 'fat plump', thick: 'thick', shy: 'shy timid bashful',
    rude: 'rude impolite discourteous', polite: 'polite courteous respectful', dirty: 'dirty filthy unclean', clean: 'clean spotless', neat: 'neat tidy orderly',
    important: 'important significant momentous', death: 'death demise', alive: 'alive living', dead: 'dead lifeless', hide: 'hide conceal', show: 'show display exhibit',
    choose: 'choose select pick', join: 'join connect unite link', allow: 'allow permit', forbid: 'forbid prohibit ban', stop: 'stop halt cease', leave: 'leave depart', arrive: 'arrive reach',
    repair: 'repair mend fix', build: 'build construct', destroy: 'destroy ruin demolish wreck', gather: 'gather collect assemble', scatter: 'scatter disperse',
    increase: 'increase expand enlarge', decrease: 'decrease reduce lessen diminish', praise: 'praise admire applaud', criticise: 'criticise condemn',
    hurry: 'hurry rush hasten', wander: 'wander roam', shine: 'shine glow gleam sparkle', dark: 'dark dim shadowy', cold: 'cold chilly freezing icy', hot: 'hot scorching',
    wet: 'wet damp moist soaked', dry: 'dry arid parched', empty: 'empty vacant', full: 'full packed', whole: 'whole entire complete total', part: 'part piece portion section fragment',
    friend: 'friend companion comrade pal', enemy: 'enemy foe', journey: 'journey trip voyage tour', rare: 'rare uncommon scarce', usual: 'ordinary common usual normal',
    strange: 'strange odd unusual weird peculiar', sure: 'sure certain definite', unsure: 'unsure uncertain doubtful', idea: 'idea thought notion', story: 'story tale',
    reward: 'reward prize award', aim: 'aim goal target purpose', danger: 'danger peril hazard', safe: 'safe secure protected', risky: 'dangerous unsafe risky',
    calm: 'calm peaceful tranquil serene', fear: 'fear terror dread fright', joy: 'joy happiness delight pleasure', sorrow: 'sorrow grief sadness misery',
    talk: 'talk speak chat converse', eat: 'eat consume', sleep: 'sleep slumber', careful: 'careful cautious watchful', careless: 'careless negligent heedless',
    lazy: 'lazy idle', diligent: 'hardworking diligent industrious', busy: 'busy occupied', cheap: 'cheap inexpensive', costly: 'costly expensive',
    remember: 'remember recall recollect', forget: 'forget', accept: 'accept', reject: 'reject refuse decline', love: 'love adore', hate: 'hate detest loathe',
    victory: 'victory win triumph', defeat: 'defeat loss', success: 'success', failure: 'failure', early: 'early', late: 'late', real: 'real genuine actual', fake: 'fake counterfeit',
    literate: 'literate', illiterate: 'illiterate', raise: 'raise heighten elevate', lower: 'lower', wise: 'wise sensible', free: 'free liberated', captive: 'captive imprisoned',
    generous: 'generous charitable', mean: 'mean stingy miserly', true: 'true', false: 'false untrue', guilty: 'guilty', innocent: 'innocent blameless', inside: 'inside', outside: 'outside',
    above: 'above over', below: 'below beneath under', top: 'top summit peak', bottom: 'bottom base', obey: 'obey follow', disobey: 'disobey defy', humble: 'humble modest', proud: 'proud arrogant boastful',
  };
  // [a, b]: never offer a word of b as a wrong option when the answer is a word of a (and the other way)
  const NEAR = 'happy~joy sad~sorrow afraid~fear afraid~shy afraid~coward shy~coward quiet~calm end~stop whole~full famous~important rare~strange gift~reward aim~idea danger~fear danger~risky talk~shout gather~join destroy~death mistake~wrong thin~weak polite~kind clean~neat hurry~fast careless~lazy lazy~slow cheap~poor costly~rich old~dead death~end weak~tired raise~increase lower~decrease top~above bottom~below proud~brave humble~shy wise~clever foolish~mean hard~strong safe~calm free~empty quiet~shy sad~dark kind~generous cruel~mean rude~cruel strange~unknown stop~forbid free~cheap whole~end real~true fake~false correct~true wrong~false honest~true dishonest~false diligent~busy careful~wise calm~slow proud~happy big~fat thick~fat small~thin fast~early late~slow death~dead'.split(' ').map(x => x.split('~'));
  const ANT = 'big~small happy~sad brave~coward fast~slow begin~end clever~foolish rich~poor beautiful~ugly hard~easy strong~weak old~new honest~dishonest kind~cruel famous~unknown quiet~noisy polite~rude dirty~clean near~far correct~wrong alive~dead hide~show allow~forbid build~destroy gather~scatter increase~decrease praise~criticise cold~hot wet~dry empty~full friend~enemy rare~usual strange~usual safe~risky joy~sorrow careful~careless lazy~diligent cheap~costly remember~forget accept~reject love~hate victory~defeat success~failure early~late real~fake literate~illiterate raise~lower thin~fat thin~thick angry~calm wise~foolish free~captive generous~mean true~false guilty~innocent inside~outside above~below top~bottom obey~disobey humble~proud sure~unsure buy~sell ask~answer leave~arrive'.split(' ').map(x => x.split('~'));
  const SW = {}; for (const [id, s] of Object.entries(SENSE)) SW[id] = s.split(' ');
  const SID = {}; for (const [id, ws] of Object.entries(SW)) for (const w of ws) SID[w] = id;
  const nearOf = id => new Set([id, ...NEAR.filter(p => p.includes(id)).flat()]);
  const antOf = id => ANT.filter(p => p.includes(id)).map(p => (p[0] === id ? p[1] : p[0]));
  const nearAll = ids => new Set(ids.flatMap(i => [...nearOf(i)]));
  K.a6e_syn = ['Synonyms (word nearest in meaning)', (R, L) => {
    const ids = Object.keys(SW).filter(i => SW[i].length >= 2), id = R.pick(ids), [t, a] = R.shuffle(SW[id]), bad = nearAll([id]);
    const pool = Object.keys(SW).filter(i => !bad.has(i)).flatMap(i => SW[i]);
    if (SW[id].length >= 4 && R.r() < 0.3) {   // NOT a synonym: three of the line + one from far away
      const syn = R.shuffle(SW[id].filter(w => w !== t)).slice(0, 3), odd = R.pick(pool);
      return q4(R, `Which word is NOT a synonym of ${qt(t)}?`, odd, syn, [`${syn.join(', ')} all mean ${qt(t)}`, `${odd} has a different meaning`, '⚡ say each option in a short sentence in place of the word; the one that changes the meaning is the answer']);
    }
    const ws = others(R, pool, () => false), form = R.ri(0, 2);
    const q = form === 0 ? `Choose the word that is nearest in meaning to ${qt(t)}.` : form === 1 ? `Which word is a synonym of ${qt(t)}?` : `${cap(qt(t))} means almost the same as ________.`;
    return q4(R, q, a, ws, [`${t} = ${a} (same meaning)`, `${SW[id].join(', ')} have one meaning`, '⚡ put each option in a short sentence in place of the word; only the synonym keeps the meaning']);
  }, 5];
  K.a6e_ant = ['Antonyms (word opposite in meaning)', (R, L) => {
    const pair = R.pick(ANT), [i1, i2] = R.r() < 0.5 ? pair : [pair[1], pair[0]], t = R.pick(SW[i1]), a = R.pick(SW[i2]);
    const bad = nearAll([i1, i2, ...antOf(i1), ...antOf(i2)]), pool = Object.keys(SW).filter(i => !bad.has(i)).flatMap(i => SW[i]);
    if (SW[i2].length >= 3 && R.r() < 0.25) { const ant = R.shuffle(SW[i2]).slice(0, 3), odd = R.pick(SW[i1].filter(w => w !== t)) || R.pick(pool);
      return q4(R, `Which word is NOT an antonym (opposite) of ${qt(t)}?`, odd, ant, [`${ant.join(', ')} are opposites of ${t}`, `${odd} has the same meaning as ${t}, not the opposite`, '⚡ a synonym hidden among opposites is the usual trap']); }
    const form = R.ri(0, 2), q = form === 0 ? `Choose the word that is opposite in meaning to ${qt(t)}.` : form === 1 ? `Which word is the antonym of ${qt(t)}?` : `The opposite of ${qt(t)} is ________.`;
    const ws = R.r() < 0.5 && SW[i1].length > 1 ? [R.pick(SW[i1].filter(w => w !== t)), ...others(R, pool, () => false, 2)] : others(R, pool, () => false);
    return q4(R, q, a, ws, [`${t} ↔ ${a}`, SW[i1].length > 1 ? `Trap: ${SW[i1].filter(w => w !== t).join(', ')} mean the SAME as ${t}` : `${a} is the opposite meaning`, '⚡ first think of the plain opposite, then find the option that means it']);
  }, 5];
  K.a6e_synPair = ['Pair of synonyms / antonyms', (R, L) => {
    const ant = R.r() < 0.5;
    if (ant) { const p = R.pick(ANT), a = `${R.pick(SW[p[0]])} – ${R.pick(SW[p[1]])}`, used = new Set(), ws = [];
      for (let t = 0; t < 40 && ws.length < 3; t++) { const id = R.pick(Object.keys(SW).filter(i => SW[i].length >= 2)); if (used.has(id) || p.includes(id)) continue; used.add(id); const [x, y] = R.shuffle(SW[id]); ws.push(`${x} – ${y}`); }
      return q4(R, `Which pair of words are antonyms (opposites)? (Hint: one pair has ${qt(a.split(' – ')[0])}.)`, a, ws, [`${a}: opposite meanings`, 'The other pairs have the same meaning (synonyms)', '⚡ test each pair: opposite or same?']); }
    const ids = Object.keys(SW).filter(i => SW[i].length >= 2), id = R.pick(ids), [x, y] = R.shuffle(SW[id]), a = `${x} – ${y}`, ws = R.shuffle(ANT).filter(p => !p.includes(id)).slice(0, 3).map(p => `${R.pick(SW[p[0]])} – ${R.pick(SW[p[1]])}`);
    return q4(R, `Which pair of words are synonyms? (Hint: one pair has ${qt(x)}.)`, a, ws, [`${a}: same meaning`, 'The other pairs are opposites', '⚡ test each pair: opposite or same?']);
  }, 2];
  // prefixes that make an opposite. [word, right, real words with other prefixes that must never be offered]
  const PREF = [['possible', 'impossible'], ['polite', 'impolite'], ['patient', 'impatient'], ['perfect', 'imperfect'], ['pure', 'impure'], ['proper', 'improper'], ['mortal', 'immortal'], ['mature', 'immature'], ['moral', 'immoral'], ['measurable', 'immeasurable'],
    ['legal', 'illegal'], ['logical', 'illogical'], ['literate', 'illiterate'], ['legible', 'illegible'], ['regular', 'irregular'], ['responsible', 'irresponsible'], ['relevant', 'irrelevant'], ['replaceable', 'irreplaceable'],
    ['correct', 'incorrect'], ['complete', 'incomplete'], ['visible', 'invisible'], ['active', 'inactive'], ['dependent', 'independent'], ['expensive', 'inexpensive'], ['capable', 'incapable'], ['sensitive', 'insensitive'], ['accurate', 'inaccurate'], ['direct', 'indirect'], ['formal', 'informal'], ['human', 'inhuman'],
    ['happy', 'unhappy'], ['kind', 'unkind'], ['able', 'unable'], ['fair', 'unfair'], ['known', 'unknown'], ['lucky', 'unlucky'], ['healthy', 'unhealthy'], ['safe', 'unsafe'], ['tidy', 'untidy'], ['usual', 'unusual'], ['wise', 'unwise'], ['true', 'untrue'], ['common', 'uncommon'], ['comfortable', 'uncomfortable'], ['natural', 'unnatural'], ['important', 'unimportant'], ['necessary', 'unnecessary'], ['pleasant', 'unpleasant'], ['certain', 'uncertain'],
    ['honest', 'dishonest'], ['agree', 'disagree'], ['appear', 'disappear'], ['obey', 'disobey'], ['respect', 'disrespect'], ['loyal', 'disloyal'], ['connect', 'disconnect'], ['comfort', 'discomfort'], ['order', 'disorder'], ['approve', 'disapprove'], ['continue', 'discontinue'], ['advantage', 'disadvantage'],
    ['fortune', 'misfortune'], ['sense', 'nonsense'], ['violent', 'non-violent']];
  // words with another prefix that ARE English words — never shown as a wrong option
  const PREF_REAL = new Set(['unlike', 'disable', 'inhumane', 'unhuman', 'unmoral', 'amoral', 'immortal', 'unsensitive', 'insensible', 'nonsensical', 'disorderly', 'unorder', 'misorder', 'dissense', 'missense', 'unsafe', 'nonhuman', 'disappear', 'misappear', 'uncapable', 'unformal', 'nonformal', 'informal', 'misinform', 'dislike', 'nonviolent', 'unviolent', 'disrespectful', 'unlead', 'misfortunate', 'unfortunate', 'unconnected', 'misconnect', 'disunderstand', 'ununderstood', 'unhappy', 'unknown', 'misknown', 'unpleasant', 'misbehaved', 'unobeyed', 'misobey', 'unperfect', 'impure', 'unpure', 'impolite', 'unpolite', 'unmature', 'immature', 'unproper', 'disproportion', 'unreliable', 'unrelevant', 'unregular', 'unresponsible', 'unmeasurable', 'unlogical', 'unlegal', 'nonlegal', 'unliterate', 'nonliterate', 'unaccurate', 'nondirect', 'misdirect', 'undirect', 'unactive', 'nonactive', 'undependent', 'nondependent', 'unexpensive', 'unvisible', 'nonvisible', 'uncomplete', 'uncorrect', 'unhealthy', 'nonhealthy', 'disfair', 'unfaithful', 'disable', 'unable', 'inable', 'untrue', 'nontrue', 'uncommon', 'noncommon', 'unnatural', 'nonnatural', 'unimportant', 'nonimportant', 'unnecessary', 'nonnecessary', 'uncertain', 'incertain', 'unagree', 'unapproved', 'disapproved', 'unapprove', 'uncontinued', 'noncontinue', 'unadvantaged', 'nonstop', 'unstop', 'unsense', 'nonsense', 'unfiction', 'nonfiction', 'mislead', 'nonmoral', 'unreplaceable', 'unpossible']);
  const PFX = ['un', 'in', 'im', 'il', 'ir', 'dis', 'mis', 'non-'];
  K.a6e_prefixAnt = ['Opposites with a prefix (un-, in-, im-, il-, ir-, dis-, mis-, non-)', (R, L) => {
    const [w, a] = R.pick(PREF), nh = x => x.replace('-', ''), right = PFX.find(p => nh(a) === nh(p) + w); if (!right) return null;
    const ws = PFX.filter(p => p !== right).map(p => p + w).filter(x => x !== a && !PREF_REAL.has(x.replace('-', '')) && !PREF_REAL.has(x));
    const rule = /^im/.test(a) ? 'im- comes before words starting with p or m' : /^il/.test(a) ? 'il- comes before words starting with l' : /^ir/.test(a) ? 'ir- comes before words starting with r' : `${right.replace('-', '')}- is the prefix this word takes`;
    return q4(R, R.r() < 0.5 ? `Choose the correct opposite of ${qt(w)} formed by adding a prefix.` : `Which prefix-word is the antonym of ${qt(w)}?`, a, ws, [`${w} → ${a}`, rule, '⚡ im- before p / m, il- before l, ir- before r; learn the rest by heart']);
  }, 3];
  // one-word substitution. [word, meaning, group] — the group keeps wrong options of the same kind (persons with persons …)
  const ONE = [
    ['cobbler', 'a person who mends shoes', 'p'], ['florist', 'a person who sells flowers', 'p'], ['grocer', 'a person who sells rice, sugar, oil and other things for the kitchen', 'p'], ['greengrocer', 'a person who sells fresh vegetables and fruit', 'p'],
    ['confectioner', 'a person who makes or sells sweets and cakes', 'p'], ['stationer', 'a person who sells pens, paper and notebooks', 'p'], ['chemist', 'a person who sells medicines', 'p'], ['jeweller', 'a person who makes or sells ornaments of gold and silver', 'p'],
    ['butcher', 'a person who sells meat', 'p'], ['fishmonger', 'a person who sells fish', 'p'], ['milkman', 'a person who brings milk to our homes', 'p'], ['tailor', 'a person who stitches clothes', 'p'],
    ['carpenter', 'a person who makes things of wood', 'p'], ['blacksmith', 'a person who makes things of iron', 'p'], ['weaver', 'a person who makes cloth on a loom', 'p'], ['potter', 'a person who makes pots of clay', 'p'],
    ['plumber', 'a person who fixes water pipes and taps', 'p'], ['electrician', 'a person who repairs electric wiring', 'p'], ['mason', 'a person who builds with bricks and stone', 'p'], ['barber', 'a person who cuts hair', 'p'],
    ['author', 'a person who writes books', 'p'], ['poet', 'a person who writes poems', 'p'], ['editor', 'a person who prepares a newspaper or book for printing', 'p'], ['librarian', 'a person who looks after a library', 'p'],
    ['pilot', 'a person who flies an aeroplane', 'p'], ['sailor', 'a person who works on a ship', 'p'], ['architect', 'a person who plans buildings', 'p'], ['farmer', 'a person who grows crops', 'p'],
    ['dentist', 'a doctor who treats teeth', 'p'], ['veterinarian', 'a doctor who treats animals', 'p'], ['optician', 'a person who makes and sells spectacles', 'p'], ['astronaut', 'a person who travels into space', 'p'],
    ['astronomer', 'a person who studies the stars and planets', 'p'], ['botanist', 'a person who studies plants', 'p'], ['zoologist', 'a person who studies animals', 'p'], ['geologist', 'a person who studies rocks', 'p'],
    ['cashier', 'a person who receives and pays money in a bank or shop', 'p'], ['chef', 'the chief cook in a hotel', 'p'], ['sculptor', 'a person who makes statues', 'p'], ['painter', 'a person who paints pictures', 'p'],
    ['spectator', 'a person who watches a game or show', 'p2'], ['audience', 'a group of people who listen to a speech or concert', 'p2'], ['passenger', 'a person who travels in a bus, train or plane', 'p2'], ['pedestrian', 'a person who walks on the road', 'p2'],
    ['volunteer', 'a person who offers to work without being paid', 'p2'], ['orphan', 'a child whose parents are dead', 'p2'], ['widow', 'a woman whose husband is dead', 'p2'], ['bachelor', 'a man who has never married', 'p2'],
    ['neighbour', 'a person who lives next door', 'p2'], ['stranger', 'a person whom we do not know', 'p2'], ['guest', 'a person who is invited to our home', 'p2'], ['host', 'a person who invites and receives guests', 'p2'],
    ['captain', 'the leader of a team or a ship', 'p2'], ['traveller', 'a person who goes on journeys', 'p2'], ['patient', 'a person who is treated by a doctor', 'p2'], ['witness', 'a person who sees an event happen', 'p2'],
    ['vegetarian', 'a person who does not eat meat, fish or eggs', 'p3'], ['atheist', 'a person who does not believe in God', 'p3'], ['optimist', 'a person who always hopes for the best', 'p3'], ['pessimist', 'a person who always expects the worst', 'p3'],
    ['coward', 'a person who has no courage', 'p3'], ['miser', 'a person who does not like to spend money', 'p3'], ['genius', 'a person who is very, very clever', 'p3'], ['illiterate', 'a person who cannot read or write', 'p3'],
    ['glutton', 'a person who eats too much', 'p3'], ['liar', 'a person who tells lies', 'p3'], ['patriot', 'a person who loves his or her country', 'p3'], ['traitor', 'a person who betrays his or her country', 'p3'],
    ['library', 'a place where books are kept for reading', 'w'], ['hospital', 'a place where sick people are treated', 'w'], ['orphanage', 'a home for children who have no parents', 'w'], ['museum', 'a place where old and rare things are kept for people to see', 'w'],
    ['aquarium', 'a glass tank where fish are kept', 'w'], ['aviary', 'a large cage where birds are kept', 'w'], ['zoo', 'a place where wild animals are kept for people to see', 'w'], ['granary', 'a place where grain is stored', 'w'],
    ['hangar', 'a place where aeroplanes are kept', 'w'], ['garage', 'a place where cars are kept', 'w'], ['stable', 'a place where horses are kept', 'w'], ['kennel', 'a small house for a dog', 'w'],
    ['bakery', 'a place where bread and cakes are made', 'w'], ['laboratory', 'a room where scientific experiments are done', 'w'], ['dormitory', 'a large room where many people sleep', 'w'], ['cemetery', 'a place where dead bodies are buried', 'w'],
    ['mint', 'a place where coins are made', 'w'], ['nursery', 'a place where young plants are grown and sold', 'w'], ['orchard', 'a piece of land where fruit trees are grown', 'w'], ['observatory', 'a building from which scientists watch the stars', 'w'],
    ['annual', 'happening once every year', 'a'], ['weekly', 'happening once every week', 'a'], ['fortnightly', 'happening once in two weeks', 'a'], ['daily', 'happening every day', 'a'],
    ['invisible', 'that cannot be seen', 'a'], ['audible', 'that can be heard', 'a'], ['edible', 'that can be eaten', 'a'], ['legible', 'that can be read easily', 'a'],
    ['fragile', 'that breaks easily', 'a'], ['portable', 'that can be carried easily', 'a'], ['transparent', 'that can be seen through', 'a'], ['inflammable', 'that catches fire easily', 'a'],
    ['exhausted', 'very, very tired', 'a'], ['unanimous', 'agreed by everyone', 'a'], ['contagious', 'spreading from one person to another by touch', 'a'], ['nocturnal', 'active at night', 'a'],
    ['herbivore', 'an animal that eats only plants', 'n'], ['carnivore', 'an animal that eats meat', 'n'], ['omnivore', 'an animal that eats both plants and meat', 'n'], ['biography', 'the life story of a person written by someone else', 'n'],
    ['autobiography', 'the life story of a person written by that person', 'n'], ['catalogue', 'a list of things such as books or goods', 'n'], ['diary', 'a book in which one writes about each day', 'n'], ['dictionary', 'a book that gives the meanings of words', 'n'],
    ['atlas', 'a book of maps', 'n'], ['calendar', 'a chart that shows the days, weeks and months of a year', 'n'], ['century', 'a period of one hundred years', 'n'], ['decade', 'a period of ten years', 'n'],
    ['bilingual', 'able to speak two languages', 'a'], ['centenarian', 'a person who is one hundred years old or more', 'p3'], ['infant', 'a very young child', 'p2'], ['twins', 'two children born to the same mother at the same time', 'p2'],
  ];
  K.a6e_oneWord = ['One-word substitution', (R, L) => {
    const [w, m, g] = R.pick(ONE), same = ONE.filter(x => x[2] === g && x[0] !== w), rev = R.r() < 0.35;
    if (rev) return q4(R, `Choose the correct meaning of the word ${qt(w)}.`, cap(m), others(R, same, () => false).map(x => cap(x[1])), [`${w} = ${m}`, '⚡ break the word: -ist / -er / -or = a person; -ary / -ery / -ium = a place; -ible / -able = that can be']);
    const form = R.ri(0, 1);
    return q4(R, form ? `Which one word can be used for: “${m}”?` : `Choose one word for the given words: ${cap(m)}.`, w, others(R, same, () => false).map(x => x[0]), [`${m} = ${w}`, '⚡ break the word: -ist / -er / -or = a person; -ary / -ery / -ium = a place; -ible / -able = that can be']);
  }, 4];

  /* ═════════════ 3. a6e_verb — verbs, tenses and agreement ═════════════
     Built by rule from a verb table: every wrong option is a broken verb group (wrong helping verb, wrong agreement, wrong
     form after the helper), never a correct group of another tense — so only one option can be right. */
  // base s-form past past-participle -ing | what follows (object / place)
  const VERBS = `write writes wrote written writing|a letter;play plays played played playing|football;sing sings sang sung singing|a song;eat eats ate eaten eating|an apple;drink drinks drank drunk drinking|a glass of milk;draw draws drew drawn drawing|a picture;cook cooks cooked cooked cooking|dinner;wash washes washed washed washing|the clothes;clean cleans cleaned cleaned cleaning|the room;paint paints painted painted painting|the wall;build builds built built building|a sandcastle;catch catches caught caught catching|the ball;climb climbs climbed climbed climbing|the tree;mix mixes mixed mixed mixing|the colours;fly flies flew flown flying|a kite;buy buys bought bought buying|vegetables;sell sells sold sold selling|fruit;water waters watered watered watering|the plants;pick picks picked picked picking|flowers;make makes made made making|tea;take takes took taken taking|a photo;give gives gave given giving|a gift to Mother;speak speaks spoke spoken speaking|to the guests;throw throws threw thrown throwing|the ball;bring brings brought brought bringing|water;carry carries carried carried carrying|the bag;tell tells told told telling|a story;watch watches watched watched watching|a film;visit visits visited visited visiting|the museum;help helps helped helped helping|the old man;plant plants planted planted planting|a tree;swim swims swam swum swimming|in the river;run runs ran run running|in the park;go goes went gone going|to the market;walk walks walked walked walking|to school;dance dances danced danced dancing|at the party;feed feeds fed fed feeding|the cows;ride rides rode ridden riding|a bicycle;send sends sent sent sending|a message;choose chooses chose chosen choosing|a book;draw2 draws drew drawn drawing|water from the well;grow grows grew grown growing|vegetables;wear wears wore worn wearing|a cap;hide hides hid hidden hiding|the key;win wins won won winning|the match;begin begins began begun beginning|the work;sweep sweeps swept swept sweeping|the floor;tear tears tore torn tearing|the paper;blow blows blew blown blowing|the whistle`.split(';').map(l => { const [f, c] = l.split('|'), [b, s, p, pp, ing] = f.split(' '); return { b: b.replace(/\d$/, ''), s, p, pp, ing, c }; });
  const SUBJ = [['Ravi', 'he'], ['Meena', 'he'], ['My brother', 'he'], ['Our teacher', 'he'], ['He', 'he'], ['She', 'he'], ['They', 'pl'], ['We', 'pl'], ['The children', 'pl'], ['My friends', 'pl'], ['You', 'pl'], ['I', 'I']];
  const BE = { he: ['is', 'was'], pl: ['are', 'were'], I: ['am', 'was'] }, HAVE = { he: 'has', pl: 'have', I: 'have' };
  const TNS = {
    SPr: ['Simple present', (v, t) => (t === 'he' ? v.s : v.b), ['every day', 'every Sunday', 'twice a week']],
    PrC: ['Present continuous', (v, t) => `${BE[t][0]} ${v.ing}`, ['now', 'at the moment', 'right now']],
    PrP: ['Present perfect', (v, t) => `${HAVE[t]} ${v.pp}`, ['', 'already', 'today']],
    PrPC: ['Present perfect continuous', (v, t) => `${HAVE[t]} been ${v.ing}`, ['since morning', 'for two hours', 'since 9 o’clock']],
    SPa: ['Simple past', (v, t) => v.p, ['yesterday', 'last Sunday', 'two days ago']],
    PaC: ['Past continuous', (v, t) => `${BE[t][1]} ${v.ing}`, ['when the bell rang', 'at seven o’clock yesterday', 'when the phone rang']],
    PaP: ['Past perfect', (v, t) => `had ${v.pp}`, ['before the guests arrived', 'before sunset', 'before the rain started']],
    PaPC: ['Past perfect continuous', (v, t) => `had been ${v.ing}`, ['for an hour when the guests arrived', 'for two hours before lunch']],
    SF: ['Simple future', (v, t) => `will ${v.b}`, ['tomorrow', 'next week', 'next Sunday']],
    FC: ['Future continuous', (v, t) => `will be ${v.ing}`, ['at this time tomorrow', 'at noon tomorrow']],
    FP: ['Future perfect', (v, t) => `will have ${v.pp}`, ['by next Monday', 'by tomorrow evening']],
  };
  const TKEYS = Object.keys(TNS);
  const edOf = b => (/e$/.test(b) ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : b + 'ed');
  // broken verb groups for tense k (never a correct group of any tense)
  function brokenVP(k, v, t) {
    const o = t === 'he' ? 'pl' : 'he', W = [];
    const irr = v.p !== edOf(v.b), ppDiff = v.pp !== v.p;
    if (k === 'SPr') W.push(t === 'he' ? v.b : v.s, `${BE[t][0]} ${v.b}`, v.ing, ppDiff ? v.pp : `${BE[t][0]} ${v.s}`);
    if (k === 'PrC') W.push(`${BE[o][0]} ${v.ing}`, `${BE[t][0]} ${v.b}`, v.ing, `${BE[t][0]} ${v.s}`);
    if (k === 'PrP') W.push(`${HAVE[o]} ${v.pp}`, ppDiff ? `${HAVE[t]} ${v.p}` : `${HAVE[t]} ${v.b}`, `${HAVE[t]} ${v.ing}`, `${HAVE[t]} ${v.s}`);
    if (k === 'PrPC') W.push(`${HAVE[o]} been ${v.ing}`, `${HAVE[t]} been ${v.b}`, `${BE[t][0]} been ${v.ing}`, `${HAVE[t]} being ${v.ing}`);
    if (k === 'SPa') W.push(irr ? edOf(v.b) : v.b, `did ${v.p}`, ppDiff ? v.pp : `${BE[t][1]} ${v.b}`, `${BE[t][1]} ${v.b}`);
    if (k === 'PaC') W.push(`${BE[t === 'pl' ? 'he' : 'pl'][1]} ${v.ing}`, `${BE[t][1]} ${v.b}`, `${BE[t][1]} ${v.s}`, v.ing);
    if (k === 'PaP') W.push(ppDiff ? `had ${v.p}` : `had ${v.b}`, `had ${v.ing}`, `had ${v.s}`, `${HAVE[o]} been ${v.p}`);
    if (k === 'PaPC') W.push(`had been ${v.b}`, `had being ${v.ing}`, `has been ${v.p}`, `had be ${v.ing}`);
    if (k === 'SF') W.push(`will ${v.p}`, `will ${v.s}`, `will ${v.ing}`, `will to ${v.b}`);
    if (k === 'FC') W.push(`will being ${v.ing}`, `will be ${v.b}`, `will be ${v.p}`, `will been ${v.ing}`);
    if (k === 'FP') W.push(`will had ${v.pp}`, `will have ${v.ing}`, ppDiff ? `will have ${v.p}` : `will has ${v.pp}`, `will having ${v.pp}`);
    const right = TNS[k][1](v, t); return [...new Set(W)].filter(w => w !== right && !(k === 'PaC' && t === 'I' && w === `was ${v.ing}`));
  }
  const sentOf = (k, v, s, m) => `${s[0]} ${TNS[k][1](v, s[1])} ${v.c}${m ? ' ' + m : ''}.`;
  const TIP_T = { SPr: 'habit / every day → simple present (he / she / it + -s)', PrC: 'now / at the moment → is / am / are + -ing', PrP: 'has / have + past participle (V3)', PrPC: 'since / for + an action still going on → has / have been + -ing', SPa: 'yesterday / ago / last … → simple past (V2)', PaC: 'an action going on in the past → was / were + -ing', PaP: 'the earlier of two past actions → had + V3', PaPC: 'had been + -ing for an action going on before another past action', SF: 'tomorrow / next … → will + base verb', FC: 'will be + -ing', FP: 'will have + V3 (done before a future time)' };
  K.a6e_tenseName = ['Name the tense', (R, L) => {
    const ks = L === 1 ? ['SPr', 'PrC', 'SPa', 'SF', 'PrP'] : TKEYS, k = R.pick(ks), v = R.pick(VERBS), s = R.pick(SUBJ), m = R.pick(TNS[k][2]);
    const sent = sentOf(k, v, s, m), near = TKEYS.filter(x => x !== k).sort((a, b) => (a.slice(-1) === k.slice(-1) || a.slice(0, 2) === k.slice(0, 2) ? -1 : 1) - (b.slice(-1) === k.slice(-1) || b.slice(0, 2) === k.slice(0, 2) ? -1 : 1) + (R.r() - 0.5));
    return q4(R, `Identify the tense of the sentence:\n${sent}`, TNS[k][0], near.slice(0, 5).map(x => TNS[x][0]), [`${TNS[k][1](v, s[1])} → ${TNS[k][0].toLowerCase()}`, TIP_T[k], '⚡ look at the helping verb first: is/am/are, was/were, has/have, had, will']);
  }, 4];
  K.a6e_vform = ['Fill in the correct verb form (tense)', (R, L) => {
    const k = R.pick(['SPr', 'SPr', 'PrC', 'PrP', 'PrPC', 'SPa', 'SPa', 'PaC', 'PaP', 'SF']), v = R.pick(VERBS), s = R.pick(SUBJ), m = R.pick(TNS[k][2].filter(Boolean));
    const right = TNS[k][1](v, s[1]);
    return q4(R, `Fill in the blank with the correct form of the verb ${qt(v.b)}:\n${s[0]} ________ ${v.c}${m ? ' ' + m : ''}.`, right, brokenVP(k, v, s[1]), [`${s[0]} ${right} ${v.c}${m ? ' ' + m : ''}.`, TIP_T[k], '⚡ the time word (every day, now, yesterday, since, tomorrow) tells the tense; the subject tells is / are, has / have']);
  }, 4];
  K.a6e_tenseFix = ['Improve the verb in quotes', (R, L) => {
    const k = R.pick(['SPr', 'PrC', 'PrP', 'PrPC', 'SPa', 'PaC', 'PaP', 'SF']), v = R.pick(VERBS), s = R.pick(SUBJ), m = R.pick(TNS[k][2].filter(Boolean)) || '';
    const right = TNS[k][1](v, s[1]), bad = R.shuffle(brokenVP(k, v, s[1])), ok = R.r() < 0.25, shown = ok ? right : bad[0], NI = 'No improvement';
    const q = `Choose the correct form to replace the words in quotes. If they are already correct, choose “${NI}”.\n${s[0]} “${shown}” ${v.c}${m ? ' ' + m : ''}.`;
    return q4(R, q, ok ? NI : right, ok ? bad.slice(0, 3) : [NI, ...bad.slice(1, 3)], [`${s[0]} ${right} ${v.c}${m ? ' ' + m : ''}. (${TNS[k][0].toLowerCase()})`, TIP_T[k], '⚡ check two things: the helping verb agrees with the subject, and the main verb has the right form after it']);
  }, 3];
  K.a6e_v23 = ['Verb forms: past tense and past participle', (R, L) => {
    const v = R.pick(VERBS.filter(x => x.p !== edOf(x.b) || x.pp !== x.p)), pp = R.r() < 0.5 && v.pp !== v.p;
    const ws = [v.b, v.ing, edOf(v.b), v.s, pp ? v.p : v.pp].filter(x => x !== (pp ? v.pp : v.p));
    return q4(R, pp ? `Choose the past participle (third form) of ${qt(v.b)}: “has / have ________”` : `Choose the simple past form of ${qt(v.b)}: “Yesterday he ________ …”`, pp ? v.pp : v.p, ws, [`${v.b} – ${v.p} – ${v.pp}`, pp ? 'the past participle goes with has / have / had' : 'the past form stands alone (no helping verb)', `⚡ say the three forms aloud: ${v.b}, ${v.p}, ${v.pp}`]);
  }, 2];
  // transitive / intransitive / helping verb — the verb in quotes in own sentences
  const VKIND = [
    ['The baby “slept” peacefully.', 'I'], ['The sun “rises” in the east.', 'I'], ['The old man “laughed” loudly.', 'I'], ['The birds “flew” away.', 'I'], ['Rani “cried” for a long time.', 'I'], ['The dog “barked” at night.', 'I'],
    ['The guests “arrived” late.', 'I'], ['The flowers “bloom” in spring.', 'I'], ['We “walked” along the beach.', 'I'], ['The children “jumped” with joy.', 'I'], ['The train “stopped” suddenly.', 'I'], ['The leaves “fell” in autumn.', 'I'],
    ['My grandmother “sleeps” after lunch.', 'I'], ['The stars “twinkle” at night.', 'I'], ['The boy “ran” fast.', 'I'], ['The baby “smiled” at me.', 'I'], ['The river “flows” towards the sea.', 'I'], ['The ice “melted” in the sun.', 'I'],
    ['Meena “wrote” a letter.', 'T'], ['The cat “caught” a mouse.', 'T'], ['Father “bought” a new bicycle.', 'T'], ['We “planted” ten trees.', 'T'], ['The farmer “sold” his cows.', 'T'], ['Sohan “broke” the window.', 'T'],
    ['The teacher “praised” the students.', 'T'], ['I “read” two stories.', 'T'], ['The girls “sang” a sweet song.', 'T'], ['Mother “cooked” delicious food.', 'T'], ['The police “caught” the thief.', 'T'], ['Raju “kicked” the ball.', 'T'],
    ['The children “love” their grandmother.', 'T'], ['Amit “opened” the door.', 'T'], ['The boy “ate” two bananas.', 'T'], ['She “drew” a beautiful picture.', 'T'], ['The wind “shook” the trees.', 'T'], ['We “visited” the zoo.', 'T'],
    ['Ravi “is” reading a book.', 'H'], ['They “were” playing cricket.', 'H'], ['She “has” finished her work.', 'H'], ['We “had” eaten our lunch.', 'H'], ['I “am” writing a poem.', 'H'], ['The birds “are” singing.', 'H'],
    ['He “was” sleeping when I came.', 'H'], ['They “have” gone home.', 'H'], ['“Does” she like mangoes?', 'H'], ['We “did” not see the film.', 'H'],
  ];
  const VK = { T: 'Transitive verb (it has an object)', I: 'Intransitive verb (it has no object)', H: 'Helping (auxiliary) verb', N: 'It is not a verb here' };
  K.a6e_trans = ['Transitive, intransitive and helping verbs', (R, L) => {
    const [s, k] = R.pick(VKIND), keep = ['T', 'I', 'H', 'N'].map(x => VK[x]);
    return q4(R, `What kind of verb is the word in quotes?\n${s}`, VK[k], [], [k === 'T' ? 'Ask “what?” or “whom?” after the verb — it has an answer (an object), so it is transitive' : k === 'I' ? 'Ask “what?” after the verb — there is no object; words like “loudly”, “late”, “in the east” only tell how / when / where' : 'It helps the main verb (is / are / was / were / has / have / had / do / does / did + main verb)', '⚡ verb + what? → object → transitive; no object → intransitive'], keep);
  }, 2];
  // subject–verb agreement: [sentence with ____, answer, three wrong]
  const SVA = [
    ['The quality of these mangoes ____ very good.', 'is', ['are', 'were', 'have']], ['Each of the boys ____ a new bag.', 'has', ['have', 'are having', 'were having']], ['Every student ____ to wear a uniform.', 'has', ['have', 'are', 'were']],
    ['One of my friends ____ in Delhi.', 'lives', ['live', 'are living', 'have lived']], ['The box of pencils ____ on the table.', 'is', ['are', 'were', 'have']], ['The children ____ playing in the garden.', 'are', ['is', 'was', 'has']],
    ['Mathematics ____ my favourite subject.', 'is', ['are', 'were', 'have']], ['The news ____ very good today.', 'is', ['are', 'were', 'have']], ['Bread and butter ____ my breakfast.', 'is', ['are', 'were', 'have']],
    ['Ravi and Sita ____ good friends.', 'are', ['is', 'was', 'has']], ['Neither Raju nor his sister ____ at home.', 'is', ['are', 'were', 'have']], ['Either the boys or their father ____ the car.', 'washes', ['wash', 'are washing', 'were washing']],
    ['The cattle ____ grazing in the field.', 'are', ['is', 'was', 'has']], ['My scissors ____ very sharp.', 'are', ['is', 'was', 'has']], ['Ten kilometres ____ a long distance to walk.', 'is', ['are', 'were', 'have']],
    ['He and I ____ in the same class.', 'are', ['is', 'am', 'was']], ['Neither of the two answers ____ correct.', 'is', ['are', 'were', 'have']],
    ['The furniture in this room ____ new.', 'is', ['are', 'were', 'have']], ['A bunch of keys ____ lost.', 'was', ['were', 'are', 'have']], ['My trousers ____ torn.', 'are', ['is', 'was', 'has']],
    ['There ____ many birds on the tree.', 'are', ['is', 'was', 'has']], ['There ____ some milk in the jug.', 'is', ['are', 'were', 'have']], ['Everybody ____ the answer.', 'knows', ['know', 'are knowing', 'have known']],
    ['The cost of the shoes ____ too high.', 'is', ['are', 'were', 'have']], ['The girls in my class ____ very kind.', 'are', ['is', 'was', 'has']], ['Twenty rupees ____ too much for a pencil.', 'is', ['are', 'were', 'have']],
    ['Not only the students but also the teacher ____ happy.', 'is', ['are', 'were', 'have']], ['The teacher as well as the students ____ present.', 'is', ['are', 'were', 'have']], ['The police ____ looking for the thief.', 'are', ['is', 'was', 'has']],
    ['Somebody ____ knocking at the door.', 'is', ['are', 'were', 'have']], ['My father, with my uncles, ____ gone to the market.', 'has', ['have', 'are', 'were']], ['All the milk ____ gone bad.', 'has', ['have', 'are', 'were']],
    ['All the apples ____ ripe.', 'are', ['is', 'was', 'has']], ['The information you gave me ____ useful.', 'was', ['were', 'are', 'have']],
    ['Measles ____ an infectious disease.', 'is', ['are', 'were', 'have']], ['My spectacles ____ broken.', 'are', ['is', 'was', 'has']], ['The book, with its pictures, ____ lost.', 'was', ['were', 'are', 'have']],
    ['Where ____ my shoes?', 'are', ['is', 'was', 'has']], ['Each boy and each girl ____ a prize.', 'gets', ['get', 'are getting', 'have got']], ['The number of students ____ growing.', 'is', ['are', 'were', 'have']],
    ['A number of students ____ absent today.', 'are', ['is', 'was', 'has']], ['She ____ not like spicy food.', 'does', ['do', 'are', 'were']], ['They ____ not like spicy food.', 'do', ['does', 'is', 'was']],
  ];
  K.a6e_sva = ['Subject–verb agreement', (R, L) => {
    const [s, a, w] = R.pick(SVA);
    return q4(R, `Choose the correct verb to fill in the blank:\n${s}`, a, w, [s.replace('____', a), '⚡ find the real subject (not the noun after “of”, “with”, “as well as”); one thing → is / has / -s, many → are / have', 'Some words look plural but take a singular verb: news, Mathematics, measles; some are always plural: scissors, trousers, cattle, police']);
  }, 3];
  const WERE = [['If I ____ a bird, I would fly over the mountains.', 'were'], ['I wish I ____ taller.', 'were'], ['If I ____ the Prime Minister, I would plant trees everywhere.', 'were'], ['I wish it ____ Sunday today.', 'were'],
    ['If she ____ here, she would help us.', 'were'], ['If I ____ you, I would say sorry.', 'were'], ['I wish my grandfather ____ with us now.', 'were'], ['If he ____ rich, he would build a school.', 'were'],
    ['She talks as if she ____ the queen.', 'were'], ['If I ____ a doctor, I would treat the poor free of cost.', 'were'], ['I wish I ____ a bird.', 'were'], ['If it ____ not raining, we would go out.', 'were']];
  K.a6e_were = ['“If I were …”, “I wish I were …”', (R, L) => {
    const [s, a] = R.pick(WERE), subj = (s.match(/(?:If|wish|if) (\w+)/) || [])[1];
    const ws = subj === 'I' ? ['am', 'is', 'are', 'be'] : subj === 'it' ? ['are', 'am', 'be'] : ['are', 'am', 'be'];
    return q4(R, `Fill in the blank with the correct verb:\n${s}`, a, ws, [s.replace('____', a), 'For a wish or an imagined (not real) situation we use “were” with every subject: If I were …, I wish she were …', '⚡ wish / if + not true now → were']);
  }, 1];

  /* ═════════════ 4. a6e_noun — nouns, pronouns, number and gender ═════════════ */
  const NKIND = { P: 'Proper noun', C: 'Common noun', Co: 'Collective noun', A: 'Abstract noun' };
  const NOUNS = [
    ['We visited “Mumbai” last summer.', 'P'], ['The “Ganga” is a holy river.', 'P'], ['My birthday falls on a “Sunday”.', 'P'], ['“Rahul” is my best friend.', 'P'], ['We read a story about “Akbar”.', 'P'],
    ['The “Himalayas” are very high.', 'P'], ['My uncle lives in “Japan”.', 'P'], ['“Diwali” is a festival of lights.', 'P'], ['School reopens in “June”.', 'P'], ['We went to see the “Taj Mahal”.', 'P'],
    ['The “river” was full after the rain.', 'C'], ['A “boy” was flying a kite.', 'C'], ['I bought a new “pencil”.', 'C'], ['The “city” is very crowded.', 'C'], ['Our “teacher” is very kind.', 'C'],
    ['The “mountain” was covered with snow.', 'C'], ['A “parrot” sat on the branch.', 'C'], ['This “book” has many pictures.', 'C'], ['The “doctor” checked my throat.', 'C'], ['The “festival” lasted for ten days.', 'C'],
    ['A “team” of eleven players came on the field.', 'Co'], ['The “class” went on a picnic.', 'Co'], ['A “herd” of elephants crossed the road.', 'Co'], ['The “crowd” cheered loudly.', 'Co'], ['The “army” marched past the President.', 'Co'],
    ['A “flock” of sheep was grazing.', 'Co'], ['Our “family” goes to the village every May.', 'Co'], ['The “audience” clapped after the song.', 'Co'], ['A “swarm” of bees chased the bear.', 'Co'], ['The ship’s “crew” worked all night.', 'Co'],
    ['“Honesty” is the best policy.', 'A'], ['We must show “kindness” to animals.', 'A'], ['Her “beauty” surprised everyone.', 'A'], ['India won its “freedom” in 1947.', 'A'], ['He spent his “childhood” in a village.', 'A'],
    ['“Anger” is a bad habit.', 'A'], ['Their “friendship” is very old.', 'A'], ['The old man was known for his “wisdom”.', 'A'], ['The soldier was given a medal for his “bravery”.', 'A'], ['“Happiness” lies in helping others.', 'A'],
    ['“Patience” helps us in difficult times.', 'A'], ['We felt great “joy” at the news.', 'A'],
  ];
  K.a6e_nounKind = ['Kinds of nouns in a sentence', (R, L) => {
    const [s, k] = R.pick(NOUNS), keep = ['P', 'C', 'Co', 'A'].map(x => NKIND[x]);
    const why = { P: 'It is the name of one particular person, place, day or thing — it begins with a capital letter', C: 'It is a name shared by every thing of that kind', Co: 'It names a group taken as one whole', A: 'It names a quality, feeling or state that we cannot touch' }[k];
    return q4(R, `What kind of noun is the word in quotes?\n${s}`, NKIND[k], [], [why, '⚡ capital letter and one particular → proper; a group → collective; cannot touch → abstract; else common'], keep);
  }, 3];
  const RELP = [
    ['The boy ____ won the race is my cousin.', 'who'], ['The girl ____ sings well is in my class.', 'who'], ['I know the man ____ repaired our car.', 'who'], ['The doctor ____ treated me was very kind.', 'who'], ['People ____ work hard succeed.', 'who'], ['The farmer ____ grows mangoes lives near the river.', 'who'],
    ['The man ____ we met at the station was my uncle.', 'whom'], ['The girl ____ you praised is my sister.', 'whom'], ['This is the teacher ____ everyone respects.', 'whom'], ['The boy to ____ I gave the book is absent.', 'whom'], ['The lady with ____ I travelled was a doctor.', 'whom'], ['The child ____ we helped thanked us.', 'whom'],
    ['The boy ____ bag was lost is crying.', 'whose'], ['This is the girl ____ father is a pilot.', 'whose'], ['I met a man ____ son plays for India.', 'whose'], ['The student ____ answer was correct got a prize.', 'whose'], ['The house ____ roof is red belongs to my aunt.', 'whose'], ['The woman ____ purse was stolen called the police.', 'whose'],
    ['The pen ____ I bought yesterday is lost.', 'which'], ['The book ____ you gave me is very interesting.', 'which'], ['The bus ____ goes to Pune is late.', 'which'], ['This is the house ____ my grandfather built.', 'which'], ['The cake ____ Mother made was delicious.', 'which'], ['The road ____ leads to the village is narrow.', 'which'],
  ];
  K.a6e_relPron = ['Relative pronouns: who, whom, whose, which', (R, L) => {
    const [s, a] = R.pick(RELP), keep = ['who', 'whom', 'whose', 'which'];
    const why = { who: 'a person who does the action (subject) → who', whom: 'a person to whom the action is done (object, or after a preposition) → whom', whose: 'belonging to (his / her / its) → whose', which: 'a thing or an animal → which' }[a];
    return q4(R, `Fill in the blank with the correct relative pronoun:\n${s}`, a, [], [s.replace('____', a), why, '⚡ person + does → who; person + is done to → whom; owner → whose; thing → which'], keep);
  }, 3];
  const PRON = [
    ['Rita and ____ went to the market.', 'I', ['me', 'my', 'mine']], ['Mother gave Ravi and ____ a gift.', 'me', ['I', 'my', 'mine']], ['This bag is ____; please give it back.', 'mine', ['my', 'me', 'I']],
    ['The girls did the work ____.', 'themselves', ['themself', 'theirselves', 'them']], ['The boy hurt ____ while playing.', 'himself', ['hisself', 'him', 'his']], ['She made the cake ____.', 'herself', ['her', 'hers', 'sheself']],
    ['We should help ____ before asking others.', 'ourselves', ['ourself', 'us', 'our']], ['The cat is licking ____ paw.', 'its', ['it’s', 'it', 'itself']], ['That house is ____; they bought it last year.', 'theirs', ['their', 'them', 'they']],
    ['Between you and ____, the cake was not fresh.', 'me', ['I', 'my', 'mine']], ['____ and I are going to the fair.', 'He', ['Him', 'His', 'Himself']], ['The teacher asked ____ to read the poem.', 'us', ['we', 'our', 'ours']],
    ['This is my pencil and that is ____.', 'yours', ['your', 'you', 'your’s']], ['Is this book ____, Rani?', 'yours', ['your', 'you', 'yourself']], ['The dog wagged ____ tail.', 'its', ['it’s', 'it', 'itself']],
    ['Ravi and Sita did ____ homework together.', 'their', ['there', 'them', 'theirs']], ['They enjoyed ____ at the party.', 'themselves', ['them', 'theirselves', 'their']], ['I cut ____ with a knife.', 'myself', ['me', 'mine', 'meself']],
    ['Our neighbours invited ____ for dinner.', 'us', ['we', 'our', 'ours']], ['The prize was given to Seema and ____.', 'him', ['he', 'his', 'himself']],
  ];
  K.a6e_pron = ['Pronouns: I / me / my / mine, myself …', (R, L) => {
    const [s, a, w] = R.pick(PRON);
    return q4(R, `Choose the correct pronoun:\n${s}`, a, w, [s.replace('____', a), '⚡ cover the other name: “Rita and ___ went” → “I went”; “gave Ravi and ___” → “gave me”', 'its (no apostrophe) = belonging to it; it’s = it is']);
  }, 2];
  // collective nouns: [collective, domain, nouns]. Domain a = animals, p = people, t = things; X = also used for other groups → never a wrong option
  const COLL = [
    ['pride', 'a', 'lions'], ['litter', 'a', 'puppies kittens'], ['brood', 'aX', 'chickens'], ['hive', 'aX', 'bees'], ['gaggle', 'aX', 'geese'], ['school', 'aX', 'fish whales'], ['shoal', 'aX', 'fish'],
    ['herd', 'aX', 'cattle elephants deer goats buffaloes'], ['flock', 'aX', 'sheep birds goats'], ['troop', 'aX', 'monkeys soldiers scouts'], ['pack', 'aX', 'wolves dogs cards'], ['swarm', 'aX', 'bees locusts flies'], ['colony', 'aX', 'ants bees'],
    ['crew', 'p', 'sailors'], ['choir', 'p', 'singers'], ['gang', 'p', 'thieves robbers workers'], ['panel', 'p', 'judges'], ['board', 'p', 'directors'], ['class', 'pX', 'students'], ['staff', 'pX', 'teachers'], ['audience', 'p', 'listeners'],
    ['regiment', 'p', 'soldiers'], ['army', 'pX', 'soldiers ants'], ['team', 'pX', 'players horses oxen'], ['band', 'pX', 'musicians robbers'], ['crowd', 'pX', 'people'], ['troupe', 'p', 'dancers actors'], ['congregation', 'p', 'worshippers'],
    ['bouquet', 't', 'flowers'], ['bunch', 'tX', 'flowers grapes keys bananas'], ['library', 't', 'books'], ['fleet', 't', 'ships cars buses'], ['heap', 't', 'stones sand'], ['stack', 't', 'hay'], ['bundle', 't', 'sticks'], ['range', 't', 'mountains'],
    ['chain', 'tX', 'mountains shops'], ['string', 'tX', 'pearls'], ['pair', 'tX', 'shoes'], ['deck', 't', 'cards'], ['album', 't', 'photographs stamps'], ['bale', 't', 'cotton'], ['galaxy', 'tX', 'stars'], ['cluster', 'tX', 'grapes stars'],
  ].map(([c, d, n]) => ({ c, d: d[0], x: d.length > 1, n: n.split(' ') }));
  const collOf = n => COLL.filter(r => r.n.includes(n)).map(r => r.c);
  const art1 = w => (/^[aeiou]/.test(w) ? 'an' : 'a');
  K.a6e_collect = ['Collective nouns', (R, L) => {
    const r = R.pick(COLL.filter(x => !x.x)), n = R.pick(r.n), ok = new Set(collOf(n)), rev = R.r() < 0.35;
    if (rev) { const nn = COLL.filter(x => x.d !== r.d).flatMap(x => x.n).filter(m => !r.n.includes(m) && !collOf(m).includes(r.c));
      return q4(R, `The collective noun ${qt(r.c)} is used for a group of ________.`, n, others(R, [...new Set(nn)], () => false), [`${art1(r.c)} ${r.c} of ${r.n.join(' / ')}`, '⚡ learn collective nouns in pairs: a pride of lions, a bouquet of flowers, a crew of sailors']); }
    const ws = COLL.filter(x => !x.x && x.d !== r.d && !ok.has(x.c) && !(r.d === 'a' && x.c === 'bundle')).map(x => x.c), frame = R.pick(['We saw ____ of N.', 'There was ____ of N near the house.', 'Fill in: ____ of N']);
    return q4(R, `Fill in the blank with a suitable collective noun:\n${frame.replace('N', n)}`, `${art1(r.c)} ${r.c}`, others(R, ws, () => false).map(c => `${art1(c)} ${c}`), [`${art1(r.c)} ${r.c} of ${n}`, ok.size > 1 ? `(also: ${[...ok].filter(c => c !== r.c).map(c => `${art1(c)} ${c}`).join(', ')} of ${n})` : 'Each group of animals, people or things has its own word', '⚡ learn collective nouns in pairs: a pride of lions, a bouquet of flowers, a crew of sailors']);
  }, 3];
  // plurals: [singular, plural, wrong forms]
  const PLUR = [
    ['child', 'children', 'childs childrens childes'], ['man', 'men', 'mans mens manes'], ['woman', 'women', 'womans womens womanes'], ['tooth', 'teeth', 'tooths teeths toothes'], ['foot', 'feet', 'foots feets footes'],
    ['mouse', 'mice', 'mouses mices mouse'], ['goose', 'geese', 'gooses geeses goose'], ['ox', 'oxen', 'oxes oxs oxens'], ['sheep', 'sheep', 'sheeps sheepes sheepen'], ['deer', 'deer', 'deers deeres deeren'],
    ['leaf', 'leaves', 'leafs leafes leavs'], ['knife', 'knives', 'knifes knifs knivs'], ['wolf', 'wolves', 'wolfs wolfes wolvs'], ['thief', 'thieves', 'thiefs thiefes thievs'], ['wife', 'wives', 'wifes wifs wivs'],
    ['shelf', 'shelves', 'shelfs shelfes shelvs'], ['half', 'halves', 'halfs halfes halvs'], ['life', 'lives', 'lifes lifs livs'], ['loaf', 'loaves', 'loafs loafes loavs'], ['calf', 'calves', 'calfs calfes calvs'],
    ['roof', 'roofs', 'roofes roovs roofies'], ['chief', 'chiefs', 'chieves chiefes chievs'], ['cliff', 'cliffs', 'clives cliffes clivs'], ['proof', 'proofs', 'prooves proofes proovs'],
    ['hero', 'heroes', 'heros heroies heroen'], ['potato', 'potatoes', 'potatos potatoies potatoen'], ['tomato', 'tomatoes', 'tomatos tomatoies tomatoen'], ['mango', 'mangoes', 'mangoies mangoen mangoss'],
    ['photo', 'photos', 'photoes photoies photoen'], ['piano', 'pianos', 'pianoes pianoies pianoen'], ['radio', 'radios', 'radioes radioies radioen'], ['kilo', 'kilos', 'kiloes kiloies kiloen'],
    ['baby', 'babies', 'babys babyes babyies'], ['lady', 'ladies', 'ladys ladyes ladyies'], ['city', 'cities', 'citys cityes cityies'], ['story', 'stories', 'storys storyes storyies'], ['fly', 'flies', 'flys flyes flyies'],
    ['day', 'days', 'daies dayes daes'], ['boy', 'boys', 'boies boyes boyen'], ['key', 'keys', 'kies keyes keies'], ['monkey', 'monkeys', 'monkies monkeyes monkeies'], ['toy', 'toys', 'toies toyes toyen'],
    ['box', 'boxes', 'boxs boxen boxies'], ['bus', 'buses', 'buss busies bussen'], ['church', 'churches', 'churchs churchies churchen'], ['brush', 'brushes', 'brushs brushies brushen'], ['glass', 'glasses', 'glasss glassies glassen'], ['fox', 'foxes', 'foxs foxen foxies'],
    ['formula', 'formulae', 'formulaes formulaies formulums'], ['bacterium', 'bacteria', 'bacteriums bacteriae bacteriaes'], ['crisis', 'crises', 'crisises crisiss crisies'],
    ['cactus', 'cacti', 'cactuss cactues cactae'], ['axis', 'axes', 'axises axiss axies'],
    ['mother-in-law', 'mothers-in-law', 'mother-in-laws mothers-in-laws mother-ins-law'], ['passer-by', 'passers-by', 'passer-bys passers-bys passer-byes'], ['son-in-law', 'sons-in-law', 'son-in-laws sons-in-laws son-ins-law'],
  ].map(([s, p, w]) => ({ s, p, w: w.split(' ') }));
  const PL_SAME = ['sheep', 'deer', 'fish', 'aircraft', 'series'], PL_ONLY = ['scissors', 'trousers', 'spectacles', 'tongs', 'pliers', 'jeans'], PL_NONE = ['furniture', 'information', 'luggage', 'advice', 'news', 'equipment'];
  K.a6e_plural = ['Number: singular and plural', (R, L) => {
    const f = R.ri(0, 9);
    if (f <= 4) { const e = R.pick(PLUR); return q4(R, `Choose the correct plural of ${qt(e.s)}.`, e.p, e.w, [`${e.s} → ${e.p}`, /f$|fe$/.test(e.s) && /ves$/.test(e.p) ? 'many words ending in -f / -fe change to -ves' : /y$/.test(e.s) && /ies$/.test(e.p) ? 'consonant + y → -ies' : /o$/.test(e.s) ? 'some words ending in -o take -es (heroes, potatoes), others only -s (photos, pianos)' : e.s === e.p ? 'this word stays the same in the plural' : 'an irregular plural: learn it by heart', '⚡ learn the odd plurals as pairs: child – children, mouse – mice, formula – formulae']); }
    if (f <= 6) { const e = R.pick(PLUR.filter(x => x.s !== x.p)); return q4(R, `Choose the correct singular of ${qt(e.p)}.`, e.s, [e.p, ...e.w], [`${e.p} → ${e.s}`, '⚡ check: “one ___” must sound right']); }
    if (f <= 8) { const good = R.shuffle(PLUR.filter(x => x.s !== x.p)).slice(0, 3), bad = R.pick(PLUR.filter(x => !good.includes(x))), wp = `${bad.s} – ${R.pick(bad.w)}`, all = R.shuffle([...good.map(x => `${x.s} – ${x.p}`), wp]);
      return q4(R, `Look at these singular – plural pairs: ${all.join('; ')}.\nWhich pair is NOT correct?`, wp, good.map(x => `${x.s} – ${x.p}`), [`${bad.s} – ${bad.p} is correct, so “${wp}” is wrong`, '⚡ say “one … , two …” for each pair']); }
    const t = R.ri(0, 2), list = [PL_SAME, PL_ONLY, PL_NONE][t], a = R.pick(list), ws = R.shuffle(PLUR.filter(x => x.s !== x.p && !list.includes(x.s))).slice(0, 3).map(x => x.s);
    const Q = ['Which of these nouns has the same form in the singular and the plural?', 'Which of these nouns is used only in the plural (it takes “are”)?', 'Which of these nouns has no plural form (we never add -s to it)?'][t];
    return q4(R, `${Q} (one of: ${R.shuffle([a, ...ws]).join(', ')})`, a, ws, [`${a}: ${['one sheep, two sheep — no change', 'a pair of …; “My scissors are sharp.”', 'uncountable: “much furniture”, “a piece of news”'][t]}`, '⚡ sheep, deer, fish stay the same; scissors, trousers, spectacles are always plural; furniture, news, advice have no plural']);
  }, 3];
  // gender: [masculine, feminine]
  const GEN = [['fox', 'vixen'], ['dog', 'bitch'], ['horse', 'mare'], ['bull', 'cow'], ['ox', 'cow'], ['cock', 'hen'], ['drake', 'duck'], ['gander', 'goose'], ['ram', 'ewe'], ['stag', 'hind'], ['lion', 'lioness'], ['tiger', 'tigress'], ['peacock', 'peahen'], ['colt', 'filly'], ['he-goat', 'she-goat'], ['buck', 'doe'], ['boar', 'sow'],
    ['king', 'queen'], ['prince', 'princess'], ['emperor', 'empress'], ['actor', 'actress'], ['host', 'hostess'], ['waiter', 'waitress'], ['steward', 'stewardess'], ['god', 'goddess'], ['hero', 'heroine'], ['monk', 'nun'],
    ['nephew', 'niece'], ['uncle', 'aunt'], ['son', 'daughter'], ['brother', 'sister'], ['father', 'mother'], ['husband', 'wife'], ['bridegroom', 'bride'], ['bachelor', 'spinster'], ['wizard', 'witch'], ['landlord', 'landlady'],
    ['headmaster', 'headmistress'], ['grandfather', 'grandmother'], ['gentleman', 'lady'], ['sir', 'madam'], ['lad', 'lass'], ['milkman', 'milkmaid'], ['washerman', 'washerwoman'], ['fisherman', 'fisherwoman'], ['duke', 'duchess'], ['master', 'mistress'], ['manservant', 'maidservant']].filter(p => p[0] !== 'dog' && p[0] !== 'ox');
  const GM2 = ['king', 'prince', 'father', 'brother', 'son', 'uncle', 'nephew', 'husband', 'bridegroom', 'grandfather', 'gentleman', 'lion', 'peacock', 'cock', 'bull', 'drake', 'monk', 'emperor', 'wizard', 'stag'], GF2 = ['queen', 'princess', 'mother', 'sister', 'daughter', 'aunt', 'niece', 'wife', 'bride', 'grandmother', 'lady', 'lioness', 'peahen', 'hen', 'cow', 'duck', 'nun', 'empress', 'witch', 'vixen', 'mare', 'tigress'];
  const GCOMMON = ['teacher', 'child', 'friend', 'doctor', 'student', 'cousin', 'parent', 'baby', 'pupil', 'neighbour', 'singer', 'player', 'person', 'guest', 'leader', 'servant'], GNEUTER = ['table', 'book', 'chair', 'river', 'pen', 'tree', 'house', 'stone', 'bag', 'school', 'mountain', 'window', 'pencil', 'kite', 'road'];
  K.a6e_gender = ['Gender of nouns', (R, L) => {
    const f = R.ri(0, 5), FEM = GEN.map(p => p[1]), MAS = GEN.map(p => p[0]);
    if (f <= 2) { const [m, w] = R.pick(GEN), back = f === 2;
      const ws = back ? others(R, MAS, x => GEN.some(p => p[0] === x && p[1] === w)) : others(R, FEM, x => GEN.some(p => p[1] === x && p[0] === m));
      return q4(R, back ? `Choose the masculine of ${qt(w)}.` : `Choose the feminine of ${qt(m)}.`, back ? m : w, ws, [`${m} – ${w}`, '⚡ many add -ess (lion – lioness); learn the special pairs: fox – vixen, drake – duck, ram – ewe, gander – goose']); }
    if (f <= 4) { const t = R.ri(0, 3), G = ['Masculine', 'Feminine', 'Common', 'Neuter'], w = t === 0 ? R.pick(GM2) : t === 1 ? R.pick(GF2) : t === 2 ? R.pick(GCOMMON) : R.pick(GNEUTER);
      return q4(R, `What is the gender of the noun ${qt(w)}?`, G[t], [], [`${w}: ${['a male', 'a female', 'can be a male or a female', 'a thing without life — neither male nor female'][t]}`, '⚡ teacher, child, friend, doctor = common gender; table, book, river = neuter'], G); }
    const good = R.shuffle(GEN).slice(0, 3), b = R.pick(GEN.filter(p => !good.includes(p))), other = R.pick(GEN.filter(p => p !== b && p[1] !== b[1] && !good.includes(p))), wp = `${b[0]} – ${other[1]}`, all = R.shuffle([...good.map(p => `${p[0]} – ${p[1]}`), wp]);
    return q4(R, `Look at these masculine – feminine pairs: ${all.join('; ')}.\nWhich pair is NOT correct?`, wp, good.map(p => `${p[0]} – ${p[1]}`), [`${b[0]} – ${b[1]} is the right pair`, '⚡ test each pair: is the second word the female of the first?']);
  }, 2];

  /* ═════════════ 5. a6e_adj — adjectives (degrees, quantity), adverbs, interjections, parts of speech ═════════════ */
  // positive comparative superlative | p = said of a person, t = of a thing (noun used in the sentence) | a wrong form
  const ADJ = `tall taller tallest|p|more taller;short shorter shortest|p|more shorter;strong stronger strongest|p|more stronger;clever cleverer cleverest|p|more cleverer;young younger youngest|p|more younger;kind kinder kindest|p|more kinder;brave braver bravest|p|more braver;
    busy busier busiest|p|more busier;lazy lazier laziest|p|more lazier;happy happier happiest|p|more happier;careful more_careful most_careful|p|carefuller;honest more_honest most_honest|p|honester;intelligent more_intelligent most_intelligent|p|intelligenter;
    beautiful more_beautiful most_beautiful|p|beautifuller;good better best|p|gooder;bad worse worst|p|badder;polite more_polite most_polite|p|more politer;
    heavy heavier heaviest|t:box|more heavier;long longer longest|t:river|more longer;big bigger biggest|t:house|more bigger;small smaller smallest|t:room|more smaller;cheap cheaper cheapest|t:pen|more cheaper;
    expensive more_expensive most_expensive|t:watch|expensiver;sweet sweeter sweetest|t:mango|more sweeter;hot hotter hottest|t:day|more hotter;wide wider widest|t:road|more wider;deep deeper deepest|t:well|more deeper;
    high higher highest|t:mountain|more higher;useful more_useful most_useful|t:book|usefuller;interesting more_interesting most_interesting|t:story|interestinger;bright brighter brightest|t:star|more brighter;
    thin thinner thinnest|t:book|more thinner;large larger largest|t:city|more larger;fast faster fastest|t:car|more faster;old older oldest|t:building|more older;dangerous more_dangerous most_dangerous|t:road|dangerouser`.split(';').map(l => { const [f, k, w] = l.trim().split('|'), [p, c, s] = f.split(' ').map(x => x.replace('_', ' ')); return { p, c, s, k: k[0], n: k.slice(2), w }; });
  const PNAMES = [['Ravi', 'Mohan', 'boy'], ['Sita', 'Gita', 'girl'], ['Aman', 'Kabir', 'boy'], ['Meera', 'Tara', 'girl'], ['Yash', 'Om', 'boy'], ['Riya', 'Isha', 'girl']];
  K.a6e_degree = ['Degrees of comparison: as … as, -er than, the -est', (R, L) => {
    const a = R.pick(ADJ), f = R.ri(0, 3), [x, y, g] = R.pick(PNAMES), thing = a.k === 't';
    const A = thing ? `This ${a.n}` : x, B = thing ? `that one` : y;
    let s, ans;
    if (f === 0) { s = `${A} is ____ than ${B}.`; ans = a.c; }
    else if (f === 1) { s = thing ? `This is the ____ ${a.n} of all.` : `${x} is the ____ ${g} in the class.`; ans = a.s; }
    else if (f === 2) { s = `${A} is as ____ as ${B}.`; ans = a.p; }
    else { s = `${A} is not so ____ as ${B}.`; ans = a.p; }
    const ws = [a.p, a.c, a.s, a.w].filter(w => w !== ans);
    return q4(R, `Fill in the blank with the correct form of the adjective ${qt(a.p)}:\n${s}`, ans, ws, [s.replace('____', ans), ['than → comparative (-er / more)', 'the … of all / in the class → superlative (-est / most)', 'as … as → positive (the plain word)', 'not so … as → positive (the plain word)'][f], `⚡ ${a.p} – ${a.c} – ${a.s}; never “more” with “-er” (${a.w} is wrong)`]);
  }, 4];
  // own sentences; each tagged word appears once. adv:kind (m manner, t time, p place, f frequency)
  const POSS = `The tall boy ran quickly to the gate.|tall|quickly:m|boy|ran|to|-;She always sings a sweet song.|sweet|always:f|song|sings|-|She;The old farmer slowly climbed the hill.|old|slowly:m|farmer|climbed|-|-;
    We will visit the new museum tomorrow.|new|tomorrow:t|museum|visit|-|We;My little sister sleeps here.|little|here:p|sister|sleeps|-|-;The brave soldier fought bravely in the war.|brave|bravely:m|soldier|fought|in|-;
    He often reads funny stories.|funny|often:f|stories|reads|-|He;The black cat sat under the table.|black|-|cat|sat|under|-;They played outside in the cool evening.|cool|outside:p|evening|played|in|They;
    The kind doctor checked me carefully.|kind|carefully:m|doctor|checked|-|me;I never eat spicy food.|spicy|never:f|food|eat|-|I;The heavy rain stopped suddenly.|heavy|suddenly:m|rain|stopped|-|-;
    Our clever teacher explained the lesson clearly.|clever|clearly:m|lesson|explained|-|-;The birds flew away over the green field.|green|away:p|birds|flew|over|-;We met a friendly dog yesterday.|friendly|yesterday:t|dog|met|-|We;
    The hungry children ate the food quickly.|hungry|quickly:m|children|ate|-|-;She will come soon with her mother.|-|soon:t|mother|come|with|She;The wise owl sat silently on the branch.|wise|silently:m|owl|sat|on|-;
    He sometimes walks to the market.|-|sometimes:f|market|walks|to|He;The baby smiled happily at the bright balloon.|bright|happily:m|baby|smiled|at|-;I saw a beautiful peacock there.|beautiful|there:p|peacock|saw|-|I;
    The small girl sang loudly on the stage.|small|loudly:m|girl|sang|on|-;Grandfather usually reads the newspaper early.|-|usually:f|newspaper|reads|-|-;We waited patiently for the late train.|late|patiently:m|train|waited|for|We;
    The naughty monkey jumped from the roof.|naughty|-|monkey|jumped|from|-;My uncle arrived today from Delhi.|-|today:t|uncle|arrived|from|-;The busy bees work hard all day.|busy|-|bees|work|-|-;
    She speaks politely to her grandmother.|-|politely:m|grandmother|speaks|to|She;The cold wind blew strongly through the valley.|cold|strongly:m|wind|blew|through|-;The thirsty crow searched everywhere for water.|thirsty|everywhere:p|crow|searched|for|-;
    The honest boy returned the purse immediately.|honest|immediately:t|purse|returned|-|-;They rarely watch television.|-|rarely:f|television|watch|-|They;The gardener watered the young plants daily.|young|daily:f|gardener|watered|-|-`.split(';').map(l => { const [s, adj, av, n, v, pr, pn] = l.trim().split('|'); const [adv, ak] = av.split(':'); return { s, adj, adv, ak, n, v, pr, pn }; });
  const POSN = { adj: 'Adjective', adv: 'Adverb', n: 'Noun', v: 'Verb', pr: 'Preposition', pn: 'Pronoun' };
  const POS_WHY = { adj: 'it describes a noun (what kind / how many)', adv: 'it tells how, when, where or how often the action happens', n: 'it names a person, place, animal or thing', v: 'it is the action word', pr: 'it shows the position or relation of a noun (to, in, on, under, with …)', pn: 'it is used in place of a noun' };
  K.a6e_posFind = ['Find the adjective / adverb / noun / verb in a sentence', (R, L) => {
    const e = R.pick(POSS), tags = Object.keys(POSN).filter(k => e[k] && e[k] !== '-'), want = R.pick(tags.filter(k => k !== 'pn' && k !== 'pr'));
    if (R.r() < 0.5) { const ws = tags.filter(k => k !== want).map(k => e[k]);
      return q4(R, `Which word in the sentence is ${/^[aeiou]/i.test(POSN[want]) ? 'an' : 'a'} ${POSN[want].toLowerCase()}?\n${e.s}`, e[want], ws, [`${e[want]} → ${POSN[want].toLowerCase()}: ${POS_WHY[want]}`, '⚡ ask: action? → verb; describes a noun? → adjective; tells how / when / where? → adverb']); }
    const k = R.pick(tags), keep = R.shuffle(Object.keys(POSN).filter(x => x !== k)).slice(0, 3).concat(k).sort().map(x => POSN[x]);
    return q4(R, `In the sentence below, the word ${qt(e[k])} is ________.\n${e.s}`, POSN[k], [], [`${e[k]}: ${POS_WHY[k]}`, '⚡ the same word can be a different part of speech in another sentence; look at its job here'], keep);
  }, 4];
  K.a6e_advKind = ['Kinds of adverbs: manner, time, place, frequency', (R, L) => {
    const e = R.pick(POSS.filter(x => x.adv && x.adv !== '-')), AK = { m: 'Adverb of manner (how)', t: 'Adverb of time (when)', p: 'Adverb of place (where)', f: 'Adverb of frequency (how often)' };
    return q4(R, `What kind of adverb is the word ${qt(e.adv)} in this sentence?\n${e.s}`, AK[e.ak], [], [`${e.adv} answers “${{ m: 'how', t: 'when', p: 'where', f: 'how often' }[e.ak]}?”`, '⚡ how → manner (-ly words); when → time; where → place; how often → frequency (always, often, never)'], ['m', 't', 'p', 'f'].map(x => AK[x]));
  }, 2];
  const QUANT = [['How ____ apples did you buy?', 'many', ['much', 'little', 'lot']], ['How ____ sugar do you need?', 'much', ['many', 'few', 'lots']], ['There are too ____ people on the bus.', 'many', ['much', 'little', 'less']],
    ['Don’t eat so ____ chocolate.', 'much', ['many', 'few', 'a few']], ['I have ____ friends in this new city, so I feel lonely.', 'few', ['much', 'little', 'many']], ['There is ____ water in the bottle; let us fill it.', 'little', ['many', 'few', 'a few']],
    ['We have ____ time left; hurry up!', 'little', ['many', 'few', 'a few']], ['Please give me ____ grapes.', 'some', ['much', 'any', 'little']], ['Is there ____ milk in the fridge?', 'any', ['many', 'few', 'a few']],
    ['She has ____ books than her brother.', 'more', ['much', 'most', 'many']], ['He has the ____ marbles of all the boys.', 'most', ['more', 'much', 'many']], ['There is ____ noise in the classroom today than yesterday.', 'less', ['fewer', 'few', 'many']],
    ['There are ____ students in the library than in the hall.', 'fewer', ['less', 'little', 'much']], ['I have read ____ pages of the book; I will finish it soon.', 'many', ['much', 'little', 'less']], ['How ____ money do you have?', 'much', ['many', 'few', 'a few']],
    ['____ boy in the class got a sweet.', 'Every', ['All', 'Many', 'Some']], ['____ the students went on the trip.', 'All', ['Every', 'Each', 'Much']], ['He did not give me ____ help.', 'any', ['many', 'few', 'a few']]];
  K.a6e_quant = ['Adjectives of quantity: much, many, few, little, some, any', (R, L) => {
    const [s, a, w] = R.pick(QUANT);
    return q4(R, `Fill in the blank with the correct word:\n${s}`, a, w, [s.replace('____', a), 'many / few / fewer → things we can count (apples, friends); much / little / less → things we cannot count (sugar, water, time)', '⚡ some → in a statement or request; any → in a question or with “not”']);
  }, 2];
  const IJ = { praise: ['Bravo', 'Well done'], joy: ['Hurrah', 'Hurray'], sorrow: ['Alas'], pain: ['Ouch'], surprise: ['Wow'], silence: ['Hush'], mistake: ['Oops'], disgust: ['Ugh', 'Yuck'], greet: ['Hello'] };
  const IJ_BAD = { praise: ['sorrow', 'pain', 'disgust', 'mistake'], joy: ['sorrow', 'pain', 'disgust', 'mistake'], sorrow: ['joy', 'praise', 'surprise'], pain: ['joy', 'praise', 'silence'], surprise: ['sorrow', 'pain', 'silence'],
    silence: ['praise', 'pain', 'sorrow', 'joy'], mistake: ['joy', 'praise', 'silence'], disgust: ['joy', 'praise', 'silence'], greet: ['sorrow', 'pain', 'disgust', 'silence'] };
  const INTJ = [['____! You have won the first prize.', 'praise'], ['____! You sang beautifully.', 'praise'], ['____! You scored a century.', 'praise'], ['____! We won the match.', 'joy'], ['____! The holidays have begun.', 'joy'], ['____! Our team is the champion.', 'joy'],
    ['____! Our old dog is dead.', 'sorrow'], ['____! The poor bird has broken its wing.', 'sorrow'], ['____! He lost all his money in the flood.', 'sorrow'], ['____! I have cut my finger.', 'pain'], ['____! A bee stung me.', 'pain'], ['____! My tooth hurts.', 'pain'],
    ['____! What a huge elephant!', 'surprise'], ['____! What a beautiful rainbow!', 'surprise'], ['____! The baby is sleeping.', 'silence'], ['____! Don’t make a noise in the library.', 'silence'], ['____! I dropped the glass.', 'mistake'], ['____! I spilt the milk.', 'mistake'],
    ['____! This milk smells bad.', 'disgust'], ['____! There is a cockroach in the soup.', 'disgust'], ['____! How are you, Rani?', 'greet']];
  K.a6e_interj = ['Interjections', (R, L) => {
    const [s, c] = R.pick(INTJ), a = R.pick(IJ[c]), ws = R.shuffle(IJ_BAD[c]).slice(0, 3).map(b => R.pick(IJ[b]));
    const feel = { praise: 'praise', joy: 'joy / victory', sorrow: 'sorrow', pain: 'sudden pain', surprise: 'surprise / wonder', silence: 'asking for silence', mistake: 'a small mistake', disgust: 'dislike / disgust', greet: 'greeting' }[c];
    return q4(R, `Fill in the blank with a suitable interjection:\n${s}`, a, ws, [`${a}! shows ${feel}`, '⚡ Bravo = well done; Hurrah = joy; Alas = sorrow; Ouch = pain; Hush = be quiet; Oops = a small mistake; Wow = surprise']);
  }, 2];

  /* ═════════════ 6. a6e_art — articles, prepositions, conjunctions (J1: only ~22 different questions; now several hundred) ═════════════ */
  // a / an by the first SOUND (not letter)
  const AN = { an: 'honest man;hour;umbrella;MLA;X-ray;heir;egg;orange;apple;elephant;owl;ant;eagle;ugly duckling;honour;NCC cadet;SMS;L-shaped room;easy question;old woman;idea;inkpot;engineer;umpire;hourly bus;honest answer;FIR;MBA student;unusual animal;eye;ear;honest shopkeeper;eighty-year-old man;interesting story;empty box;island;oven;artist',
    a: 'university;European;one-rupee coin;unicorn;useful book;uniform;union;hero;horse;house;U-turn;one-eyed man;unique idea;European country;year;B.A. student;useful tool;university student;yellow kite;uniform shop;water bottle;ewe;unit;one-way street;holiday;history book;hospital;young girl;cup' };
  const ANW = Object.entries(AN).flatMap(([a, s]) => s.split(';').map(w => [w, a]));
  const AN_WHY = w => (/^(hon|hour|hei)/i.test(w) ? 'the h is silent, so it begins with a vowel sound' : /^(U-|u(ni|se|su?r)|eu|one|ewe|yea|you)/i.test(w) && !/^unus/.test(w) ? 'it begins with a “yoo” or “wa” sound (a consonant sound)' : /^[A-Z]{2,}|^[A-Z]-/.test(w) ? 'the letter is read as a word beginning with a vowel sound (em, en, ef, ex, el, es)' : /^[aeiou]/i.test(w) ? 'it begins with a vowel sound' : 'it begins with a consonant sound');
  // 'the' cannot be left out; 'no article' sentences; first and second mention (a/an … the)
  const ART_THE = ['____ Ganga is a holy river.', '____ sun rises in the east.', 'Mount Everest is ____ highest peak in the world.', '____ Himalayas are in the north of India.', 'He is ____ best player in our team.', '____ Taj Mahal is in Agra.', 'She plays ____ violin very well.',
    '____ moon goes round the earth.', 'Who was ____ first Prime Minister of India?', '____ Indian Ocean is to the south of India.', 'We read ____ Ramayana in school.', '____ earth is round.', 'Please close ____ door behind you.', '____ Pacific is the largest ocean.',
    'This is ____ cheapest pen in the shop.', 'The Nile is ____ longest river in the world.', '____ sky is blue today.', 'January is ____ first month of the year.', 'We should help ____ poor.', 'My brother is in ____ Indian Army.',
    '____ Red Fort is in Delhi.', '____ Thar Desert is in Rajasthan.', 'Who is ____ tallest boy in your class?', 'Our school is on ____ left side of the road.', 'He comes to school by ____ same bus every day.'];
  const ART_NONE = ['She speaks ____ English fluently.', 'We play ____ cricket every evening.', '____ honesty is the best policy.', '____ Mumbai is a very big city.', 'They went to Pune by ____ train.', '____ gold is a costly metal.', 'He is good at ____ mathematics.',
    '____ Mount Abu is a hill station in Rajasthan.', 'We have ____ breakfast at seven o’clock.', '____ Rahul is my best friend.', '____ Monday is the first working day of the week.', '____ patience is a great quality.', 'She was born in ____ May.'];
  // m = first mention a / an, second mention the; s = two different things, only a / an by sound
  const ART_TWO = [['I saw ____ owl on a branch. ____ owl was looking at me.', 'an, The', 'm'], ['Father bought ____ umbrella yesterday. ____ umbrella is red.', 'an, The', 'm'], ['There was ____ old man in the bus. ____ old man was singing.', 'an, The', 'm'],
    ['Riya found ____ purse on the road. She gave ____ purse to the police.', 'a, the', 'm'], ['We saw ____ elephant at the zoo. ____ elephant was very big.', 'an, The', 'm'], ['I read ____ story last night. ____ story was about a brave girl.', 'a, The', 'm'],
    ['Mother made ____ cake. ____ cake was delicious.', 'a, The', 'm'], ['A boy threw ____ stone. ____ stone hit the window.', 'a, The', 'm'], ['A girl was carrying ____ basket. ____ basket was full of mangoes.', 'a, The', 'm'],
    ['I found ____ old coin in the garden. ____ coin was very shiny.', 'an, The', 'm'], ['We met ____ artist at the fair. ____ artist drew my picture.', 'an, The', 'm'],
    ['I bought ____ egg and ____ banana.', 'an, a', 's'], ['She is ____ honest girl and ____ good student.', 'an, a', 's'], ['My uncle is ____ engineer and my aunt is ____ doctor.', 'an, a', 's'],
    ['He is ____ honest man and ____ hard worker.', 'an, a', 's'], ['I need ____ umbrella and ____ raincoat.', 'an, a', 's'], ['He bought ____ one-rupee stamp and ____ envelope.', 'a, an', 's'], ['She has ____ uncle in Pune and ____ aunt in Delhi.', 'an, an', 's']];
  K.a6e_anA = ['Articles a / an (by the first sound)', (R, L) => {
    { const [x, y] = R.shuffle(ANW).slice(0, 2), ans = `${x[1]}, ${y[1]}`, s = `____ ${x[0]} and ____ ${y[0]}`;
      return q4(R, `Fill in the blanks with ‘a’ or ‘an’:\n${s}`, cap(ans), [`${x[1] === 'a' ? 'an' : 'a'}, ${y[1]}`, `${x[1]}, ${y[1] === 'a' ? 'an' : 'a'}`, `${x[1] === 'a' ? 'an' : 'a'}, ${y[1] === 'a' ? 'an' : 'a'}`].map(cap), [`${x[1]} ${x[0]}: ${AN_WHY(x[0])}`, `${y[1]} ${y[0]}: ${AN_WHY(y[0])}`, '⚡ go by the first SOUND, not the first letter: an hour, a university, an MLA, a one-rupee coin']); }
  }, 3];
  K.a6e_art = ['Articles: a, an, the, no article', (R, L) => {
    const f = R.ri(4, 9), K4 = ['a', 'an', 'the', 'No article'];
    if (f <= 5) { const s = R.pick(ART_THE), a = /^____/.test(s) ? 'The' : 'the';
      return q4(R, `Fill in the blank with the correct article:\n${s}`, a, [], [s.replace('____', a), '“the” goes before a thing that is only one (the sun), rivers, oceans, mountain ranges, holy books, famous buildings, musical instruments, and before -est / first / same', '⚡ only one of its kind or already known → the'], a === 'The' ? ['A', 'An', 'The', 'No article'] : K4); }
    if (f <= 6) { const s = R.pick(ART_NONE), keep = /^____/.test(s) ? ['A', 'An', 'The', 'No article'] : K4;
      return q4(R, `Fill in the blank with the correct article (choose “No article” if none is needed):\n${s}`, 'No article', [], [s.replace('____ ', ''), 'No article before names of people, cities, languages, games, single mountains, months and days, metals and qualities (honesty, patience), or before “by train / by bus”', '⚡ a name or an uncountable idea → no article'], keep); }
    const [s, a, t] = R.pick(ART_TWO), [p, q] = a.split(', '), flip = x => ({ a: 'an', an: 'a', A: 'An', An: 'A' }[x]), ind = q === 'The' ? cap(p) : p;
    const ws = t === 's' ? [`${flip(p)}, ${q}`, `${p}, ${flip(q)}`, `${flip(p)}, ${flip(q)}`] : [`${flip(p)}, ${q}`, `${p}, ${ind}`, `${flip(p)}, ${ind}`];
    return q4(R, `Fill in the blanks with the correct articles:\n${s}`, a, ws, [s.replace('____', p).replace('____', q), 'a / an the first time we speak of a thing; the when we speak of it again (it is now known)', '⚡ first mention → a / an; second mention → the']);
  }, 3];
  // prepositions: [sentence, answer, three wrong] — the wrong ones never fit the sentence
  const PREP = [
    ['She is afraid ____ snakes.', 'of', ['from', 'with', 'by']], ['Ravi is good ____ mathematics.', 'at', ['of', 'on', 'for']], ['The teacher was angry ____ the noisy boys.', 'with', ['on', 'of', 'to']], ['He is fond ____ sweets.', 'of', ['for', 'with', 'to']],
    ['My grandfather retired ____ service last year.', 'from', ['of', 'by', 'with']], ['The plane flew ____ the mountains.', 'over', ['of', 'with', 'since']], ['We are proud ____ our soldiers.', 'of', ['for', 'with', 'on']], ['This box is full ____ toys.', 'of', ['with', 'by', 'from']],
    ['The table is made ____ wood.', 'of', ['by', 'with', 'at']], ['She is interested ____ music.', 'in', ['on', 'at', 'for']], ['The child depends ____ his parents.', 'on', ['of', 'from', 'with']], ['I agree ____ you.', 'with', ['to', 'on', 'at']],
    ['Congratulate her ____ her success.', 'on', ['at', 'with', 'by']], ['Rani is jealous ____ her cousin.', 'of', ['on', 'with', 'from']], ['India is famous ____ its festivals.', 'for', ['of', 'with', 'by']], ['He was sorry ____ his mistake.', 'for', ['of', 'with', 'on']],
    ['My birthday is ____ Monday.', 'on', ['in', 'at', 'by']], ['School reopens ____ June.', 'in', ['on', 'at', 'of']], ['The train leaves ____ 6 o’clock.', 'at', ['on', 'in', 'of']], ['Gandhiji was born ____ 1869.', 'in', ['on', 'at', 'of']],
    ['We have lived here ____ 2015.', 'since', ['for', 'at', 'by']], ['I have waited ____ two hours.', 'for', ['since', 'from', 'by']], ['He was born ____ 2 October.', 'on', ['in', 'at', 'of']], ['We go for a walk ____ the evening.', 'in', ['on', 'at', 'by']],
    ['The cat jumped ____ the well.', 'into', ['at', 'of', 'since']], ['The book is ____ the table.', 'on', ['into', 'of', 'since']], ['The ball rolled ____ the bed.', 'under', ['of', 'since', 'at']], ['Sita sat ____ Rita and Meena.', 'between', ['among', 'along', 'over']],
    ['The mangoes were divided ____ the five children.', 'among', ['along', 'beside', 'over']], ['We walked ____ the river bank.', 'along', ['among', 'between', 'into']], ['The thief ran away ____ the police.', 'from', ['of', 'since', 'on']], ['The moon goes ____ the earth.', 'round', ['into', 'of', 'at']],
    ['She went ____ school on foot.', 'to', ['at', 'in', 'of']], ['I am going ____ bus.', 'by', ['with', 'in', 'from']], ['He cut the bread ____ a knife.', 'with', ['by', 'from', 'of']], ['This letter was written ____ my uncle.', 'by', ['with', 'from', 'of']],
    ['The bridge is ____ the river.', 'across', ['into', 'among', 'of']], ['The dog ran ____ the cat to catch it.', 'after', ['of', 'since', 'till']], ['Please wait ____ me.', 'for', ['to', 'at', 'of']], ['Listen ____ your teacher.', 'to', ['for', 'at', 'with']],
    ['He is senior ____ me.', 'to', ['than', 'from', 'of']], ['Mohan prefers tea ____ coffee.', 'to', ['than', 'from', 'with']], ['This bag is similar ____ mine.', 'to', ['with', 'from', 'of']], ['Ravi is married ____ my cousin.', 'to', ['with', 'by', 'from']],
    ['She is suffering ____ fever.', 'from', ['of', 'at', 'by']], ['The house was full ____ guests.', 'of', ['with', 'by', 'from']], ['Divide the cake ____ four pieces.', 'into', ['among', 'between', 'of']], ['He is the captain ____ our team.', 'of', ['at', 'by', 'since']],
    ['The ship sank ____ the sea.', 'into', ['on', 'over', 'of']], ['She arrived ____ Mumbai yesterday.', 'in', ['to', 'on', 'of']], ['The children are playing ____ the garden.', 'in', ['into', 'of', 'since']],
    ['He jumped ____ the wall and ran away.', 'over', ['of', 'at', 'into']], ['The cow is grazing ____ the field.', 'in', ['into', 'of', 'since']], ['Keep the milk ____ the fridge.', 'in', ['into', 'of', 'since']], ['There is a picture ____ the wall.', 'on', ['in', 'of', 'into']],
    ['He works ____ a bank.', 'in', ['on', 'of', 'into']], ['She is kind ____ animals.', 'to', ['for', 'on', 'at']], ['The baby is fast asleep ____ the cradle.', 'in', ['into', 'of', 'since']], ['I will finish the work ____ Friday.', 'by', ['since', 'of', 'at']],
    ['He has been ill ____ last Monday.', 'since', ['for', 'at', 'by']], ['The shop is open ____ 9 a.m. to 6 p.m.', 'from', ['since', 'for', 'at']], ['The children ran ____ the room.', 'out of', ['out from', 'of', 'off of']], ['She is good ____ heart.', 'at', ['on', 'in', 'from']],
    ['Students must be polite ____ their elders.', 'to', ['by', 'of', 'at']], ['He is blind ____ one eye.', 'in', ['of', 'with', 'from']], ['The road was blocked ____ a fallen tree.', 'by', ['at', 'from', 'of']], ['We travelled ____ Nashik to Pune.', 'from', ['since', 'by', 'of']],
    ['The bird flew ____ its nest.', 'to', ['at', 'of', 'on']], ['There is a temple ____ the top of the hill.', 'at', ['in', 'of', 'into']], ['He took the book ____ the shelf.', 'from', ['of', 'by', 'at']], ['The cat is hiding ____ the sofa.', 'behind', ['of', 'between', 'among']],
    ['He fell ____ his bicycle.', 'off', ['of', 'at', 'since']], ['We sat ____ the fire to keep warm.', 'around', ['into', 'of', 'between']], ['My house is ____ the post office.', 'opposite', ['opposite of', 'between', 'among']], ['Thank you ____ the lovely gift.', 'for', ['of', 'on', 'with']],
  ];
  K.a6e_prep = ['Prepositions', (R, L) => {
    const [s, a, w] = R.pick(PREP);
    return q4(R, `Fill in the blank with the correct preposition:\n${s}`, a, w, [s.replace('____', a), /^(on|in|at|since|for|by)$/.test(a) && /\d|day|June|May|evening|o’clock|Monday|Friday|hours|last/.test(s) ? 'time: at + clock time, on + day / date, in + month / year / part of the day; since + point of time, for + length of time' : 'Some words always take the same preposition: afraid of, good at, fond of, proud of, interested in, depend on, prefer … to, senior to, married to, suffer from', '⚡ read the sentence with each option aloud; learn the fixed pairs as one word (afraid-of, good-at)']);
  }, 5];
  // conjunctions: [sentence, answer, three wrong]
  const CONJ = [
    ['You will fail ____ you work hard.', 'unless', ['if', 'because', 'and']], ['I don’t know ____ he will come or not.', 'whether', ['weather', 'unless', 'because']], ['____ it was raining, we went out to play.', 'Although', ['Because', 'Unless', 'So']],
    ['He was tired, ____ he kept working.', 'yet', ['so', 'because', 'or']], ['She stayed at home ____ she was ill.', 'because', ['but', 'unless', 'or']], ['It was very hot, ____ we switched on the fan.', 'so', ['but', 'because', 'unless']],
    ['Hurry up, ____ you will miss the bus.', 'or', ['and', 'so', 'because']], ['Ravi ____ Mohan are brothers.', 'and', ['or', 'but', 'so']], ['He is poor ____ honest.', 'but', ['so', 'because', 'or']],
    ['Wait here ____ I come back.', 'until', ['because', 'unless', 'so']], ['I have known him ____ he was a child.', 'since', ['for', 'because', 'unless']], ['____ you study, you will pass.', 'If', ['Unless', 'Although', 'Because of']],
    ['The children were happy ____ it was a holiday.', 'because', ['but', 'although', 'or']], ['Work hard ____ you may succeed.', 'so that', ['because', 'although', 'unless']], ['He ran fast ____ he could catch the bus.', 'so that', ['although', 'unless', 'or']],
    ['____ the bell rang, the children ran out.', 'As soon as', ['Although', 'Unless', 'Or']], ['She sang ____ she was cooking.', 'while', ['unless', 'or', 'so']], ['Take an umbrella ____ it rains.', 'in case', ['unless', 'although', 'so']],
    ['____ Ravi ____ his sister came to the party.', 'Both … and', ['Either … nor', 'Neither … or', 'Both … or']], ['You can have ____ tea ____ coffee.', 'either … or', ['neither … or', 'both … or', 'either … nor']], ['____ Sita ____ Gita was present; both were absent.', 'Neither … nor', ['Either … nor', 'Both … and', 'Neither … or']],
    ['He is ____ clever ____ hard-working.', 'not only … but also', ['either … nor', 'neither … or', 'both … or']], ['She was ____ tired ____ she could not walk.', 'so … that', ['such … as', 'too … to', 'as … that']], ['It was ____ a hot day ____ we stayed indoors.', 'such … that', ['so … that', 'too … to', 'as … as']],
    ['Do you want milk ____ juice?', 'or', ['but', 'so', 'because']], ['He looked for his pen, ____ he could not find it.', 'but', ['so', 'or', 'because']], ['I will not go ____ you come with me.', 'unless', ['or', 'because', 'although']],
    ['____ he is rich, he is not happy.', 'Though', ['Because', 'Unless', 'If']], ['Ask him ____ he likes mangoes.', 'whether', ['weather', 'unless', 'although']], ['Eat your food ____ it gets cold.', 'before', ['unless', 'although', 'because']],
    ['We came home ____ the match was over.', 'after', ['unless', 'or', 'although']], ['Let us wait ____ the rain stops.', 'till', ['unless', 'although', 'because']], ['He did not come ____ he was busy.', 'as', ['but', 'or', 'unless']],
    ['She is weak in English ____ good at maths.', 'but', ['so', 'because', 'or']], ['Switch off the fan ____ you leave the room.', 'when', ['unless', 'although', 'or']], ['I will help you ____ you ask me.', 'if', ['unless', 'although', 'or']],
    ['He worked hard; ____, he failed.', 'however', ['therefore', 'because', 'unless']], ['It rained heavily; ____, the match was stopped.', 'therefore', ['however', 'although', 'unless']], ['The road was wet ____ it had rained.', 'because', ['although', 'unless', 'or']],
    ['Run fast, ____ you will win.', 'and', ['or', 'but', 'unless']], ['Be quiet, ____ the baby will wake up.', 'or', ['and', 'so', 'because']], ['____ you are tired, you should rest.', 'Since', ['Although', 'Unless', 'Or']],
  ];
  const conjQ = list => (R, L) => {
    const [s, a, w] = R.pick(list), pair = a.includes('…');
    const fill = pair ? a.split(' … ').reduce((x, p) => x.replace('____', p), s) : s.replace('____', a);
    return q4(R, `Fill in the ${pair ? 'blanks' : 'blank'} with the correct ${pair ? 'pair of conjunctions' : 'conjunction'}:\n${s}`, a, w, [fill, 'unless = if … not; although / though / yet = something unexpected; because / as / since = reason; so = result; whether … or = choice', '⚡ pairs that go together: either … or, neither … nor, both … and, not only … but also, so … that']);
  };
  K.a6e_conj = ['Conjunctions (and, but, or, so, because, unless, whether, although, yet …)', conjQ(CONJ.filter(x => !x[1].includes('…'))), 4];
  K.a6e_conjPair = ['Pairs of conjunctions (either … or, neither … nor, both … and, so … that)', conjQ(CONJ.filter(x => x[1].includes('…'))), 1];

  /* ═════════════ 7. a6e_sent — question tags, kinds of sentences, jumbled phrases, punctuation ═════════════ */
  // statement → tag by rule: helping verb + pronoun, positive ↔ negative
  const TSUB = [['Ravi', 'he', 'he'], ['Meena', 'she', 'he'], ['My brother', 'he', 'he'], ['My sister', 'she', 'he'], ['The children', 'they', 'pl'], ['Your friends', 'they', 'pl'], ['You', 'you', 'pl'], ['We', 'we', 'pl'], ['They', 'they', 'pl']];
  const NEG = { is: 'isn’t', are: 'aren’t', was: 'wasn’t', were: 'weren’t', has: 'hasn’t', have: 'haven’t', had: 'hadn’t', can: 'can’t', will: 'won’t', should: 'shouldn’t', could: 'couldn’t', does: 'doesn’t', do: 'don’t', did: 'didn’t', must: 'mustn’t' };
  const TPRED = { be0: ['happy today', 'at school now', 'very kind', 'ready for the test', 'good at drawing'], be1: ['at home yesterday', 'tired after the match', 'late for school', 'in Pune last week'], have: ['finished the work', 'seen the Taj Mahal', 'eaten lunch', 'gone to the market'],
    modal: ['swim very well', 'speak English', 'ride a bicycle', 'help us'], will: ['come tomorrow', 'help us', 'visit Goa next week', 'win the match'] };
  const PRONS = ['he', 'she', 'it', 'they', 'you', 'we'];
  K.a6e_tag = ['Question tags', (R, L) => {
    if (R.r() < 0.35) { const [s, a, w] = R.pick(TAGX); return q4(R, `Choose the correct question tag:\n${s} ________?`, a, w, [`${s} ${a}?`, TAGX_WHY[a] || 'a positive statement takes a negative tag, a negative statement a positive tag', '⚡ special tags: I am → aren’t I; Let’s → shall we; an order → will you; never / hardly / nobody → a positive tag']); }
    const [sub, pr, t] = R.pick(TSUB), kind = R.pick(['be0', 'be1', 'have', 'modal', 'will', 'do', 'did']), neg = R.r() < 0.4;
    let aux, rest;
    if (kind === 'be0') { aux = t === 'he' ? 'is' : 'are'; rest = R.pick(TPRED.be0); }
    else if (kind === 'be1') { aux = t === 'he' ? 'was' : 'were'; rest = R.pick(TPRED.be1); }
    else if (kind === 'have') { aux = t === 'he' ? 'has' : 'have'; rest = R.pick(TPRED.have); }
    else if (kind === 'modal') { aux = R.pick(['can', 'should', 'could']); rest = R.pick(TPRED.modal); }
    else if (kind === 'will') { aux = 'will'; rest = R.pick(TPRED.will); }
    else { const v = R.pick(VERBS); aux = kind === 'did' ? 'did' : t === 'he' ? 'does' : 'do'; rest = neg ? `${v.b} ${v.c}` : `${kind === 'did' ? v.p : t === 'he' ? v.s : v.b} ${v.c}`; }
    const shownAux = kind === 'do' || kind === 'did' ? (neg ? NEG[aux] + ' ' : '') : (neg ? NEG[aux] : aux) + ' ';
    const s = `${sub} ${shownAux}${rest}`.replace(/\s+/g, ' '), tagAux = neg ? aux : NEG[aux], a = `${tagAux} ${pr}`;
    const op = neg ? NEG[aux] : aux, otherPr = R.pick(PRONS.filter(p => p !== pr && !(pr === 'you' && p === 'we'))), wrongAux = kind === 'do' ? (neg ? 'did' : 'didn’t') : kind === 'did' ? (neg ? 'does' : 'doesn’t') : kind === 'be0' ? (neg ? 'was' : 'wasn’t') : kind === 'be1' ? (neg ? 'is' : 'isn’t') : neg ? 'do' : 'don’t';
    return q4(R, `Choose the correct question tag:\n${s}, ________?`, a, [`${op} ${pr}`, `${tagAux} ${otherPr}`, `${wrongAux} ${pr}`, `${op} ${otherPr}`], [`${s}, ${a}?`, neg ? 'a negative statement → a positive tag' : 'a positive statement → a negative tag', `the tag uses the same helping verb (${aux}) and the pronoun for “${sub}” (${pr})`, '⚡ no helping verb in the statement? use do / does / did']);
  }, 4];
  const TAGX = [['I am your friend,', 'aren’t I', ['amn’t I', 'am I', 'isn’t it']], ['I am late,', 'aren’t I', ['amn’t I', 'am not I', 'don’t I']], ['I’m not late,', 'am I', ['aren’t I', 'are I', 'do I']],
    ['Let’s go to the park,', 'shall we', ['will you', 'don’t we', 'let we']], ['Let us play cricket,', 'shall we', ['will you', 'don’t we', 'shan’t you']], ['Open the window,', 'will you', ['shall we', 'do you', 'isn’t it']], ['Please pass the salt,', 'will you', ['shall we', 'don’t you', 'isn’t it']],
    ['Don’t make a noise,', 'will you', ['won’t you', 'do you', 'shall we']], ['Nobody came to the party,', 'did they', ['didn’t they', 'did he', 'didn’t he']], ['Everyone is here,', 'aren’t they', ['isn’t it', 'is he', 'are they']],
    ['There is a cat on the roof,', 'isn’t there', ['isn’t it', 'is there', 'doesn’t it']], ['There were many people at the fair,', 'weren’t there', ['wasn’t it', 'were there', 'weren’t they']], ['This is your pen,', 'isn’t it', ['isn’t this', 'is it', 'doesn’t it']],
    ['That was a great match,', 'wasn’t it', ['wasn’t that', 'was it', 'isn’t it']], ['These are your books,', 'aren’t they', ['aren’t these', 'are they', 'isn’t it']], ['You needn’t go,', 'need you', ['needn’t you', 'do you', 'don’t you']],
    ['He never tells lies,', 'does he', ['doesn’t he', 'is he', 'did he']], ['She hardly eats anything,', 'does she', ['doesn’t she', 'is she', 'did she']], ['Nothing is impossible,', 'is it', ['isn’t it', 'is they', 'isn’t nothing']],
    ['Somebody called me,', 'didn’t they', ['did they', 'didn’t he', 'did he']], ['He used to live here,', 'didn’t he', ['wasn’t he', 'did he', 'doesn’t he']], ['You must come early,', 'mustn’t you', ['must you', 'don’t you', 'won’t you']],
    ['No one was at home,', 'were they', ['weren’t they', 'wasn’t he', 'wasn’t it']], ['Few students passed,', 'did they', ['didn’t they', 'did he', 'do they']]];
  const TAGX_WHY = { 'aren’t I': '“I am …” takes “aren’t I” (never “amn’t I”)', 'am I': '“I’m not …” takes “am I”', 'shall we': '“Let’s / Let us …” takes “shall we”', 'will you': 'an order or a request takes “will you”', 'did they': 'nobody / no one / few are negative words → positive tag; the pronoun is “they”',
    'aren’t they': 'everyone / everybody takes “they” in the tag; these / those → they', 'isn’t there': '“There is …” takes “isn’t there”', 'weren’t there': '“There were …” takes “weren’t there”', 'isn’t it': 'this / that → “it” in the tag', 'wasn’t it': 'this / that → “it” in the tag',
    'need you': '“needn’t” is negative → positive tag “need you”', 'does he': 'never / hardly make the statement negative → positive tag', 'does she': 'never / hardly make the statement negative → positive tag', 'is it': 'nothing is negative → positive tag; nothing → it', 'didn’t they': 'somebody → they; positive statement → negative tag',
    'didn’t he': '“used to” takes “didn’t” in the tag', 'mustn’t you': 'must → mustn’t', 'were they': 'no one → they; negative word → positive tag' };
  // kinds of sentences
  const STYPE = { A: 'Assertive (a statement)', I: 'Interrogative (a question)', M: 'Imperative (an order or a request)', E: 'Exclamatory (a strong feeling)' };
  const STYP = [['The sun sets in the west.', 'A'], ['My brother does not like milk.', 'A'], ['We are going to the zoo tomorrow.', 'A'], ['Rani has a pet parrot.', 'A'], ['The shop opens at nine.', 'A'], ['Honey bees live in hives.', 'A'], ['I could not finish my homework.', 'A'], ['A spider is not an insect.', 'A'],
    ['Where do you live?', 'I'], ['Have you finished your lunch?', 'I'], ['Why are you late today?', 'I'], ['Can you swim?', 'I'], ['Who broke this window?', 'I'], ['How many brothers do you have?', 'I'], ['Did Ravi win the race?', 'I'], ['Is it raining outside?', 'I'],
    ['Please shut the door.', 'M'], ['Bring me a glass of water.', 'M'], ['Do not touch the wires.', 'M'], ['Stand in a straight line.', 'M'], ['Kindly help the old man.', 'M'], ['Switch off the fan before you leave.', 'M'], ['Wash your hands before meals.', 'M'], ['Never tell a lie.', 'M'],
    ['What a beautiful garden this is!', 'E'], ['How tall the giraffe is!', 'E'], ['What a lovely song!', 'E'], ['How fast the cheetah runs!', 'E'], ['Hurrah, we have won the cup!', 'E'], ['What a clever boy you are!', 'E'], ['Alas, the old tree has fallen!', 'E'], ['How cold it is today!', 'E']];
  K.a6e_stype = ['Kinds of sentences', (R, L) => {
    const [s, k] = R.pick(STYP), keep = ['A', 'I', 'M', 'E'].map(x => STYPE[x]);
    return q4(R, `What kind of sentence is this?\n${s}`, STYPE[k], [], [{ A: 'it tells or states something (it can be negative too) and ends with a full stop', I: 'it asks a question and ends with a question mark', M: 'it gives an order, advice or a request; the subject “you” is hidden', E: 'it shows a strong feeling (joy, surprise, sorrow) and ends with “!”' }[k], '⚡ starts with What a / How + adjective and ends with ! → exclamatory; starts with a verb (Please …, Do not …) → imperative'], keep);
  }, 2];
  // jumbled phrases: '*' = the subject part, '^' = the verb part. Wrong orders always put the verb before the subject (never a real sentence).
  const JUMB = ['*My grandfather/^goes for a walk/in the park/every morning', '*The children/^were playing/happily/in the garden', '*The old woman/^thanked/the boy/for his help', '*Our teacher/^told us/an interesting story/about a brave king',
    '*The farmer/^was ploughing/his field/with two bullocks', '*A little girl/^was selling/flowers/near the temple', '*My mother/^cooked/a delicious dinner/for the guests', '*The police/^caught/the thief/near the bus stand',
    '*The brave soldiers/^fought/for the country/with great courage', '*Rohan/^gave/his old books/to the poor children', '*The baby/^slept/peacefully/in the cradle', '*We/^visited/the Red Fort/during our trip to Delhi',
    '*The hungry fox/^saw/some grapes/hanging from a vine', '*Many birds/^build/their nests/on tall trees', '*The students/^cleaned/the classroom/before the function', '*Sita/^wrote/a long letter/to her grandmother',
    '*The cat/^drank/all the milk/from the bowl', '*My uncle/^bought/a new car/last month', '*The peacock/^danced/with joy/when it started raining', '*The fishermen/^went/out to sea/in their small boats',
    '*The principal/^gave away/the prizes/on Sports Day', '*A kind doctor/^treated/the poor patients/free of cost', '*The monkey/^jumped/from one branch/to another', '*Our cricket team/^won/the match/by five runs',
    '*The gardener/^waters/the plants/every evening', '*Raju’s father/^works/in a factory/near the river', '*The tired traveller/^rested/under a tree/for an hour', '*The little ant/^carried/a grain of rice/to its home',
    '*My sister/^is learning/to play the violin/at a music school', '*The villagers/^celebrated/the festival/with great joy', '*The teacher/^praised/Meena/for her neat handwriting', '*The crow/^dropped/pebbles/into the pot',
    '*Grandmother/^tells us/a story/every night', '*The train/^left/the station/at ten o’clock', '*The boys/^flew/colourful kites/on the terrace', '*A strong wind/^blew away/the dry leaves/in the garden'];
  K.a6e_jumble = ['Jumbled phrases (P, Q, R, S)', (R, L) => {
    const parts = R.pick(JUMB).split('/'), si = parts.findIndex(p => p[0] === '*'), vi = parts.findIndex(p => p[0] === '^'), clean = parts.map(p => p.replace(/^[*^]/, ''));
    const lab = ['P', 'Q', 'R', 'S'], shown = R.shuffle([0, 1, 2, 3]);   // shown[j] = part index under label j
    const labOf = i => lab[shown.indexOf(i)], ans = [0, 1, 2, 3].map(labOf).join('');
    const perms = []; for (const a of [0, 1, 2, 3]) for (const b of [0, 1, 2, 3]) for (const c of [0, 1, 2, 3]) for (const d of [0, 1, 2, 3]) { const p = [a, b, c, d]; if (new Set(p).size === 4 && p.indexOf(vi) < p.indexOf(si)) perms.push(p.map(labOf).join('')); }
    let sent = clean.join(' '); sent = cap(sent) + '.';
    return q4(R, `Arrange the parts to make a meaningful sentence:\n${shown.map((i, j) => `${lab[j]}: ${clean[i]}`).join('\n')}`, ans, others(R, perms, x => x === ans), [`${ans} → ${sent}`, '⚡ find the subject (who?) and the verb (does what?) first; they come at the start, then the object, then where / when']);
  }, 3];
  // punctuation and capital letters: the right sentence and three that each break one rule
  const PUNC = ['Where is my red pencil?', 'What a beautiful sunset it is!', 'Ravi and I went to Pune on Monday.', 'We bought apples, bananas, grapes and oranges.', 'My sister’s bag is blue.', 'Don’t run on the wet floor.', 'Is Meena coming to the party on Sunday?',
    'The Ganga flows through Varanasi.', 'Yes, I have finished my homework.', 'How tall that tree is!', 'Diwali falls in October or November.', 'Mr. Shah teaches us English.', 'I can’t find my shoes.', 'Hurrah, we won the match!', 'The children’s park is near our school.',
    'Mount Everest is in Nepal.', 'Have you ever been to Goa?', 'Please give me pens, pencils and an eraser.', 'Our teacher, Mrs. Rao, is very kind.', 'It’s a lovely day for a picnic.', 'Sachin’s bat is very old.', 'Who wrote the poem “The Rainy Day”?'];
  K.a6e_punct = ['Punctuation and capital letters', (R, L) => {
    const s = R.pick(PUNC), end = s.slice(-1), W = [];
    W.push(s.slice(0, -1) + (end === '?' ? '.' : end === '!' ? '?' : '?'));
    const prop = s.slice(1).match(/\b[A-Z][a-z]+/); W.push(prop ? s.slice(0, 1) + s.slice(1).replace(prop[0], prop[0].toLowerCase()) : s.replace(/\bI\b/, 'i'));
    W.push(/’/.test(s) ? s.replace('’', '') : /,/.test(s) ? s.replace(',', '') : s.replace(/^(\w+) /, '$1, '));
    W.push(s.charAt(0).toLowerCase() + s.slice(1));
    const raw = s.replace(/[’?.!,“”]/g, '').toLowerCase();
    return q4(R, `Choose the correctly punctuated sentence:\n“${raw}”`, s, W.filter(w => w !== s), [s, 'capital letter at the start and for names of people, places, days, months and festivals; ? after a question, ! after a strong feeling; ’ in short forms (don’t) and for “belonging to” (Sachin’s)', '⚡ check four things: first letter, names, end mark, apostrophe / comma']);
  }, 2];

  /* ═════════════ 8. a6e_spell — spelling, confusing words, silent letters, rhyming words ═════════════ */
  // word | short meaning | three common misspellings (never another real word, never a British/American variant)
  const SPELL = `receive|to get something given to you|recieve receeve receve;believe|to think that something is true|beleive belive beleave;separate|apart, not together|seperate separete saparate;necessary|needed|neccessary necessery nessesary;beautiful|very pretty|beautifull beutiful beautyful;
    friend|a person you like and trust|freind frend friand;February|the second month|Febuary Febraury Februery;Wednesday|the day after Tuesday|Wensday Wednesaday Wedensday;library|a place full of books to read|libary liberary librery;government|the group that runs a country|goverment govrnment governmant;
    environment|the air, water and land around us|enviroment envirnment enviornment;knowledge|what we know|knowlege knowladge knowledg;address|where a person lives|adress addres adddress;tomorrow|the day after today|tommorow tomorow tommorrow;achieve|to reach a goal|acheive achive acheeve;
    accommodation|a place to stay|accomodation acommodation accommodasion;occasion|a special event|ocassion occassion ocasion;committee|a group chosen for a job|commitee comittee committe;disappear|to go out of sight|dissappear disapear dissapear;embarrass|to make someone feel shy and silly|embarass embarras embaras;
    surprise|something you did not expect|suprise surprice suprize;guard|a person who keeps watch|gaurd guarde gard;restaurant|a place where you buy and eat meals|restaurent resturant restarant;calendar|a chart of days and months|calandar callendar calander;
    grammar|the rules of a language|grammer gramar grammor;definitely|surely, without doubt|definately definitly defenitely;mischievous|naughty|mischievious mischevous mischivous;pronunciation|the way a word is spoken|pronounciation pronunsiation pronuntiation;
    rhythm|a regular beat in music|rythm rhythem rythem;weird|very strange|wierd weired wiered;neighbour|a person living next door|nieghbour neighbor’ naibour;foreign|of another country|foriegn forein foreighn;height|how tall something is|hight heighth heigth;
    vegetable|a plant we eat, like a carrot|vegitable vegetible vejetable;temperature|how hot or cold something is|temprature temperture tempreture;thorough|complete and careful|thurough thorogh thourough;bicycle|a two-wheeled cycle|bycicle bicycel bicicle;
    across|from one side to the other|accross acros acrross;until|up to the time when|untill untile until’;beginning|the start|begining beggining beginnig;writing|putting words on paper|writting wrighting writeing;
    successful|having done well|succesful successfull sucessful;tongue|the part of the mouth used for tasting|tounge tung tonge;technology|machines and science in use|tecnology technolgy technollogy;exercise|work done to keep fit|excercise exersize exercize;
    interesting|keeping your attention|intresting interisting intersting;question|something you ask|quesion questoin qeustion;village|a small place in the country|vilage villege villiage;doctor|a person who treats the sick|docter doctar dokter;
    holiday|a day without school or work|holliday holidey holidae;minute|sixty seconds|minite minuet’ minnute;scissors|a tool to cut paper|sissors scisors scissers;sincerely|truly, honestly|sincerly sincerelly sincearly;
    immediately|at once|immediatly imediately immidiately;opportunity|a good chance|oppurtunity oportunity opportunaty;especially|more than others|especialy expecially espacially;remember|to keep in the mind|remeber rember rememmber;
    different|not the same|diffrent diferent differant;favourite|liked the most|favourate favorite’ favrite;comfortable|giving ease|comfertable comftable confortable;dangerous|full of danger|dangerus dangerouse dangeros;
    important|of great value|importent imporant impotant;answer|a reply|anser answar ansewer;island|land with water all around|iland illand islend;Christmas|the festival on 25 December|Chrismas Christmass Cristmas;
    chocolate|a sweet made from cocoa|choclate chocolat chocolete;cupboard|a cabinet for cups and clothes|cubboard cupbord cubbord;character|a person in a story|charactor caracter charecter;cousin|the child of an uncle or aunt|cousen cuzin cosin;
    though|even if|thogh thouhg tho’;through|from one end to the other|throught throgh thru’;enough|as much as needed|enouf enugh enogh;laugh|to make the sound of being happy|laf laugth lagh;daughter|a female child|dauter doughter daugter;
    picnic|a meal eaten outdoors|picknick picnik piknic;science|the study of nature and things|sience scince sciense;muscle|the part of the body that helps us move|mussle muscel musle;quarrel|an angry argument|quarel quarrell qarrel;
    patience|calmness while waiting|patiance pasience patients’;experience|what you learn by doing|experiance expirience experence;excellent|very, very good|excelent exellent excellant;occurred|happened|occured ocurred occurrd;
    business|work of buying and selling|buisness bussiness busness;medicine|something taken to cure an illness|medecine medicin medisine;equipment|tools needed for a job|equiptment equippment equipmant;stomach|the part of the body where food goes|stomache stomuch stumach;
    kilometre|one thousand metres|kilometer’ kilomitre kilometere;centre|the middle|senter centr centar;colleague|a person you work with|collegue colleage colleaque;queue|a line of people waiting|que queu queeu;
    jewellery|ornaments like rings and necklaces|jewelery’ jwellery jewllery;fourth|number four in order|forth’ fourht foruth;ninety|the number 90|ninty ninetey nienty;forty|the number 40|fourty fortey fourtey;eighth|number eight in order|eigth eightth eighht`.split(';').map(l => { const [w, m, ms] = l.trim().split('|'); return { w, m, ms: ms.split(' ').filter(x => !x.endsWith('’')) }; }).filter(e => e.ms.length >= 2);
  K.a6e_spell = ['Correct and incorrect spellings', (R, L) => {
    if (R.r() < 0.6) { const e = R.pick(SPELL), ws = e.ms.length >= 3 ? e.ms : [...e.ms, e.w.slice(0, -1) + e.w.slice(-1).repeat(2)];
      return q4(R, `Choose the correctly spelt word that means “${e.m}”.`, e.w, ws, [`${e.w}`, '⚡ say the word slowly in parts; check double letters and ie / ei']); }
    const good = R.shuffle(SPELL).slice(0, 3), bad = R.pick(SPELL.filter(x => !good.includes(x))), wrong = R.pick(bad.ms), all = R.shuffle([...good.map(x => x.w), wrong]);
    return q4(R, `Which word in this group is spelt wrongly? ${all.join(', ')}`, wrong, good.map(x => x.w), [`${wrong} ✗ → ${bad.w}`, '⚡ check each word letter by letter; the usual traps are double letters, ie / ei and silent letters']);
  }, 4];
  // confusing words and homophones: [sentence, answer, three wrong]
  const CONF = [['Please put the books over ____.', 'there', ['their', 'they’re', 'theirs']], ['The children took ____ bags home.', 'their', ['there', 'they’re', 'theirs']], ['____ going to the zoo tomorrow.', 'They’re', ['Their', 'There', 'Theirs']],
    ['I do not know ____ he will come.', 'whether', ['weather', 'wether', 'whither']], ['The ____ is very hot today.', 'weather', ['whether', 'wether', 'whither']], ['Everyone came ____ Ravi.', 'except', ['accept', 'expect', 'excess']],
    ['Please ____ this small gift.', 'accept', ['except', 'expect', 'access']], ['He is a ____ and honest man.', 'decent', ['descent', 'dissent', 'docent']], ['The plane began its ____ towards the airport.', 'descent', ['decent', 'dissent', 'descend']],
    ['His handwriting is so bad that it is ____.', 'illegible', ['eligible', 'ineligible', 'legible']], ['Children above ten are ____ for the race.', 'eligible', ['illegible', 'legible', 'elegible']], ['Don’t ____ your ticket.', 'lose', ['loose', 'loss', 'lost']],
    ['This shirt is too ____ for me.', 'loose', ['lose', 'loss', 'lousy']], ['Please keep ____ in the library.', 'quiet', ['quite', 'quit', 'quaint']], ['The film was ____ good.', 'quite', ['quiet', 'quit', 'quilt']],
    ['My father gave me good ____.', 'advice', ['advise', 'advize', 'advices']], ['The doctor will ____ you to rest.', 'advise', ['advice', 'advize', 'advices']], ['We buy pens and paper at the ____ shop.', 'stationery', ['stationary', 'station', 'stationy']],
    ['The bus was ____ at the signal.', 'stationary', ['stationery', 'station', 'stationy']], ['The ____ of our school is very strict.', 'principal', ['principle', 'principel', 'principall']], ['Honesty is a good ____ to follow.', 'principle', ['principal', 'principel', 'principul']],
    ['Camels live in the ____.', 'desert', ['dessert', 'desart', 'dessart']], ['We had ice cream for ____.', 'dessert', ['desert', 'desart', 'dessart']], ['Take a deep ____.', 'breath', ['breathe', 'breadth', 'brethe']],
    ['Fish cannot ____ out of water.', 'breathe', ['breath', 'breadth', 'brethe']], ['The dog wagged ____ tail.', 'its', ['it’s', 'its’', 'it is']], ['____ raining outside.', 'It’s', ['Its', 'Its’', 'It']],
    ['Is this ____ book?', 'your', ['you’re', 'yore', 'you']], ['____ my best friend.', 'You’re', ['Your', 'Yore', 'Yours']], ['I have ____ brothers.', 'two', ['to', 'too', 'tow']],
    ['This tea is ____ hot to drink.', 'too', ['to', 'two', 'tow']], ['Ravi is taller ____ Mohan.', 'than', ['then', 'thane', 'that']], ['First we ate, and ____ we played.', 'then', ['than', 'thane', 'thin']],
    ['May I have a ____ of cake?', 'piece', ['peace', 'peice', 'pease']], ['We want ____ in the world.', 'peace', ['piece', 'peice', 'pease']], ['Come ____ and sit with me.', 'here', ['hear', 'hare', 'heer']],
    ['Can you ____ the birds singing?', 'hear', ['here', 'hare', 'heer']], ['Please ____ your name on the paper.', 'write', ['right', 'rite', 'wright']], ['Turn ____ at the next corner.', 'right', ['write', 'rite', 'wright']],
    ['There is a ____ in my sock.', 'hole', ['whole', 'hold', 'hall']], ['He ate the ____ pizza.', 'whole', ['hole', 'hold', 'wholly']], ['I ____ the answer.', 'knew', ['new', 'knee', 'gnu']],
    ['She has a ____ bicycle.', 'new', ['knew', 'knee', 'gnu']], ['We went to the ____ to swim.', 'sea', ['see', 'sae', 'cee']], ['I can ____ a rainbow.', 'see', ['sea', 'sae', 'cee']],
    ['There are seven days in a ____.', 'week', ['weak', 'wick', 'wake']], ['He felt ____ after his illness.', 'weak', ['week', 'wick', 'wake']], ['The ____ rises in the east.', 'sun', ['son', 'soon', 'sun’s']],
    ['Mother made chapatis from ____.', 'flour', ['flower', 'floor', 'flor']], ['A rose is a ____.', 'flower', ['flour', 'floor', 'flor']], ['The hare told a ____ about the race.', 'tale', ['tail', 'tall', 'tell']],
    ['The monkey has a long ____.', 'tail', ['tale', 'tall', 'tell']], ['The ____ landed at the airport.', 'plane', ['plain', 'plan', 'plean']], ['The land was flat and ____.', 'plain', ['plane', 'plan', 'plean']],
    ['A ____ of shoes costs a lot.', 'pair', ['pear', 'pare', 'peer']], ['I ate a juicy ____.', 'pear', ['pair', 'pare', 'peer']], ['The shop has a ____ on shoes this week.', 'sale', ['sail', 'sell', 'seal']],
    ['The boat has a white ____.', 'sail', ['sale', 'sell', 'seal']], ['Never ____ anything.', 'steal', ['steel', 'stale', 'still']], ['The spoon is made of ____.', 'steel', ['steal', 'stale', 'still']],
    ['The bus ____ is ten rupees.', 'fare', ['fair', 'fire', 'far']], ['We went to the village ____.', 'fair', ['fare', 'fire', 'far']], ['A ____ ran across the forest.', 'deer', ['dear', 'deer’s', 'dare']],
    ['Let us ____ at the gate.', 'meet', ['meat', 'mate', 'meed']], ['He ____ his bicycle to school.', 'rode', ['road', 'rowed', 'rod']], ['The ____ was full of potholes.', 'road', ['rode', 'rowed', 'rod']],
    ['The children were not ____ to go out.', 'allowed', ['aloud', 'alowed', 'allowd']], ['Read the poem ____.', 'aloud', ['allowed', 'alowed', 'aloude']], ['The river changed its ____ after the flood.', 'course', ['coarse', 'curse', 'corse']],
    ['This cloth is rough and ____.', 'coarse', ['course', 'curse', 'corse']], ['Don’t ____ about in the dark forest.', 'wander', ['wonder', 'wonda', 'wandor']], ['The Taj Mahal is a ____ of the world.', 'wonder', ['wander', 'wonda', 'wandor']],
    ['Press the ____ to stop the car.', 'brakes', ['breaks', 'brake’s', 'braks']], ['We play games in the lunch ____.', 'break', ['brake', 'brak', 'braek']], ['He has a ____ in the train for the night journey.', 'berth', ['birth', 'bearth', 'burth']],
    ['Her date of ____ is 5 May.', 'birth', ['berth', 'bearth', 'burth']], ['She wore a belt around her ____.', 'waist', ['waste', 'wast', 'waiste']], ['Do not ____ food.', 'waste', ['waist', 'wast', 'waiste']],
    ['Please ____ for me at the gate.', 'wait', ['weight', 'wate', 'whait']], ['What is your ____ in kilograms?', 'weight', ['wait', 'wate', 'weigt']], ['The wound will ____ soon.', 'heal', ['heel', 'hell', 'hale']],
    ['There is a hole in the ____ of my sock.', 'heel', ['heal', 'hell', 'hale']], ['A ____ is a young cow.', 'calf', ['half', 'cuff', 'calve']], ['Tie the knot ____.', 'tightly', ['tidely', 'titely', 'tightily']]].filter(x => x[0] !== 'A ____ is a young cow.' && x[0] !== 'Tie the knot ____.' && x[0] !== 'A tight belt round the ____.');
  K.a6e_confuse = ['Confusing words and homophones (their / there, whether / weather …)', (R, L) => {
    const [s, a, w] = R.pick(CONF);
    return q4(R, `Fill in the blank with the correct word:\n${s}`, a, w, [s.replace('____', a), '⚡ homophones sound the same but have different meanings and spellings; read the whole sentence to know which meaning is needed', 'their = belonging to them, there = that place, they’re = they are; its = of it, it’s = it is']);
  }, 4];
  // silent letters: word | silent letter | three letters that are spoken
  const SILENT = 'knife|k|n f i;write|w|r i t;honest|h|n s t;island|s|l n d;lamb|b|l m a;climb|b|c l m;comb|b|c m o;thumb|b|t m u;wrong|w|r n g;wrap|w|r a p;answer|w|n s r;listen|t|l s n;castle|t|c s l;half|l|h f a;calm|l|c m a;walk|l|w a k;talk|l|t a k;palm|l|p m a;autumn|n|a t m;column|n|c l m;debt|b|d e t;doubt|b|d t o;sign|g|s n i;gnat|g|n a t;receipt|p|r c t;cupboard|p|c b d;muscle|c|m s l;Wednesday|d|w n s;handsome|d|h n s;knot|k|n o t;wrist|w|r s t;ghost|h|g s t;scissors|c|s r o;yolk|l|y o k'.split(';').map(x => { const [w, s, o] = x.split('|'); return { w, s, o: o.split(' ') }; });
  K.a6e_silent = ['Silent letters', (R, L) => {
    const e = R.pick(SILENT);
    return q4(R, `Which letter is silent (not spoken) in the word ${qt(e.w)}?`, e.s, e.o, [`${e.w}: the “${e.s}” is written but not spoken`, '⚡ kn → k silent (knife), wr → w silent (write), mb → b silent (lamb), -alk / -alm → l silent (walk, calm)']);
  }, 1];
  // rhyming words: groups by SOUND (spelling can differ: light / kite)
  const RHY = ['cat hat mat bat rat sat', 'light night kite bite white right', 'cake lake make take snake bake', 'ball tall wall call fall small', 'rain train pain chain brain plane', 'bee tree sea free knee three', 'sing ring king wing swing thing',
    'boat coat goat note float vote', 'day play way say grey May', 'cold gold old hold bold told', 'fun sun run bun one done', 'star car far jar bar', 'moon spoon soon June noon', 'house mouse', 'book cook look hook took', 'fish dish wish', 'bear chair hair pair care fair',
    'mice nice rice price ice dice', 'clock rock sock lock block knock', 'bed red head bread said', 'pen ten hen men when then', 'bell well tell shell sell smell', 'cow how now wow', 'blue shoe true new two glue'];
  const RG = RHY.map(g => g.split(' ')), rgOf = w => RG.findIndex(g => g.includes(w));
  K.a6e_rhyme = ['Rhyming words', (R, L) => {
    const g = R.pick(RG), [t, a] = R.shuffle(g), ws = R.shuffle(RG.filter(x => x !== g)).slice(0, 3).map(x => R.pick(x));
    if (g.length >= 3 && R.r() < 0.4) { const [x, y, z] = R.shuffle(g), odd = ws[0];
      return q4(R, `Which word does NOT rhyme with the others? (${R.shuffle([x, y, z, odd]).join(', ')})`, odd, [x, y, z], [`${x}, ${y}, ${z} end with the same sound`, '⚡ rhyme = same END SOUND (light, kite), not the same spelling']); }
    return q4(R, `Which word rhymes with ${qt(t)}?`, a, ws, [`${t} – ${a}: the same end sound`, '⚡ say the words aloud; listen to the last sound, not the spelling']);
  }, 2];

  /* ═════════════ 9. a6e_idiom — idioms and phrases, proverbs, similes, figures of speech ═════════════ */
  // idiom | meaning (every meaning different from all others) | a sentence that uses it, the idiom in { } as it is used there
  const IDIOM = `beat around the bush|to avoid saying something directly|Stop {beating around the bush} and tell me what happened.;beat the air|to make efforts that are of no use|Arguing with him is like trying to {beat the air}.;raining cats and dogs|raining very heavily|Take an umbrella; it is {raining cats and dogs} outside.;
    once in a blue moon|very rarely|My uncle visits us only {once in a blue moon}.;a piece of cake|very easy|The maths test was {a piece of cake} for Meena.;break the ice|to start a conversation in a new group|The teacher told a joke to {break the ice} on the first day.;
    let the cat out of the bag|to tell a secret by mistake|Ravi {let the cat out of the bag} about the surprise party.;bite off more than one can chew|to take on more work than one can do|Don’t {bite off more than you can chew}; finish one project first.;
    under the weather|feeling a little ill|Sita is {under the weather} today, so she is resting.;cry over spilt milk|to be sad about something that cannot be changed|The match is over; there is no use {crying over spilt milk}.;
    in hot water|in trouble|He was {in hot water} for breaking the window.;the apple of one’s eye|a person who is loved very much|Little Riya is {the apple of her grandfather’s eye}.;by heart|from memory|She learnt the poem {by heart}.;
    a white elephant|a costly thing that is of little use|The huge old car became {a white elephant} for the family.;at the eleventh hour|at the very last moment|He finished his project {at the eleventh hour}.;turn over a new leaf|to change one’s behaviour for the better|After the warning, the lazy boy decided to {turn over a new leaf}.;
    hit the nail on the head|to say exactly the right thing|You {hit the nail on the head} when you said the plan was too costly.;call it a day|to stop working for the day|We were tired, so we decided to {call it a day}.;keep one’s fingers crossed|to hope for good luck|I am {keeping my fingers crossed} for my result.;
    see eye to eye|to agree fully|The two friends do not always {see eye to eye}.;face the music|to accept the punishment for what one has done|He broke the rule and had to {face the music}.;burn the midnight oil|to study or work late into the night|Before the exam, Kabir {burnt the midnight oil}.;
    be all ears|to listen very carefully|Tell me the story; I am {all ears}.;pull someone’s leg|to joke with someone in a friendly way|Don’t worry, I was only {pulling your leg}.;be over the moon|to be extremely happy|She was {over the moon} when she won the prize.;
    get cold feet|to become nervous and not want to do something|He {got cold feet} just before going on the stage.;be in the same boat|to be in the same difficult situation|We are all {in the same boat}; nobody has finished the work.;a blessing in disguise|something good that first looked bad|Missing the bus was {a blessing in disguise}; I met an old friend.;
    lend a hand|to help|Please {lend a hand} with these heavy boxes.;keep an eye on|to watch carefully|Please {keep an eye on} my bag while I buy the tickets.;take to one’s heels|to run away|Seeing the dog, the thief {took to his heels}.;
    leave no stone unturned|to try every possible way|The police {left no stone unturned} to find the missing child.;be a fish out of water|to feel uncomfortable in a new place|On his first day in the city, the village boy was {a fish out of water}.;make both ends meet|to manage with the money one has|The poor family works hard to {make both ends meet}.;
    bury the hatchet|to stop quarrelling and become friends again|After many years the two brothers {buried the hatchet}.;add fuel to the fire|to make an angry situation worse|His rude words only {added fuel to the fire}.;the black sheep|a person who brings shame to a family or group|He was {the black sheep} of the family.;
    blow one’s own trumpet|to praise oneself|Good players do not {blow their own trumpet}.;cost an arm and a leg|to be very expensive|That watch must have {cost an arm and a leg}.;have a sweet tooth|to like sweet food very much|My brother {has a sweet tooth}; he loves laddoos.;
    be green with envy|to be very jealous|She was {green with envy} when she saw her friend’s new bicycle.;wash one’s hands of|to refuse to be responsible any more|The coach {washed his hands of} the lazy team.;go back on one’s word|to break a promise|A good person never {goes back on his word}.;
    put one’s foot down|to say firmly that something must not happen|Mother {put her foot down} about watching TV late at night.;throw cold water on|to discourage a plan|Father {threw cold water on} our plan to camp in the rain.;smell a rat|to feel that something is wrong|When the shop gave everything free, I {smelt a rat}.;
    be up to the mark|to be as good as needed|Your handwriting is not {up to the mark}.;give someone the cold shoulder|to ignore someone on purpose|After the quarrel, Rani {gave her cousin the cold shoulder}.;kill two birds with one stone|to do two things with one action|By cycling to school, I {kill two birds with one stone}: I save money and get exercise.;
    be in black and white|to be in writing|Please give me the rules {in black and white}.;make a mountain of a molehill|to make a small problem look very big|A small scratch is nothing; don’t {make a mountain of a molehill}.;keep one’s chin up|to stay brave in a hard time|{Keep your chin up}; you will do better next time.;
    see the light|to understand something at last|After a long explanation, he finally {saw the light}.;be like two peas in a pod|to be very alike|The twins are {like two peas in a pod}.;bell the cat|to do a dangerous job for others|Everyone agreed, but who will {bell the cat}?;
    fight tooth and nail|to fight very hard|The team {fought tooth and nail} to win the final.;be hand in glove with|to be closely joined with someone in something wrong|The guard was {hand in glove with} the thieves.;break the news|to tell bad or surprising news|The doctor {broke the news} gently to the family.;
    keep the ball rolling|to keep something going|Let us {keep the ball rolling} and finish the work today.;read between the lines|to find the hidden meaning|You must {read between the lines} to understand this letter.;take something with a pinch of salt|to not fully believe something|{Take his stories with a pinch of salt}.;
    call a spade a spade|to speak plainly and truthfully|My grandfather always {calls a spade a spade}.;cut corners|to do something in the cheapest or easiest way, not the right way|The builder {cut corners}, and the wall cracked.;have a narrow escape|to just escape a danger|We {had a narrow escape} when the tree fell.;
    show the white flag|to give up and accept defeat|The enemy soon {showed the white flag}.;sit on the fence|to not take any side|In the debate, Mohan {sat on the fence}.;be the talk of the town|to be what everyone is talking about|Her painting was {the talk of the town}.;hold one’s tongue|to keep quiet|{Hold your tongue} and listen to your elders.`.split(/;(?! )/).map(l => { const [i, m, s] = l.trim().split('|'); return { i: i.trim(), m: m.trim(), s: (s || '').trim() }; });
  // fill-in (the PYQ form): the idiom fits the blank word for word; the three wrong ones do not make sense there
  const IFILL = [['Take an umbrella; it is ____ outside.', 'raining cats and dogs', ['a piece of cake', 'by heart', 'a white elephant']], ['My uncle lives abroad and visits us only ____.', 'once in a blue moon', ['by heart', 'a piece of cake', 'in hot water']],
    ['The test was so easy; it was ____.', 'a piece of cake', ['raining cats and dogs', 'once in a blue moon', 'by heart']], ['She learnt the whole poem ____.', 'by heart', ['a white elephant', 'raining cats and dogs', 'in the same boat']],
    ['He broke the window and is now ____.', 'in hot water', ['a piece of cake', 'by heart', 'once in a blue moon']], ['The costly machine nobody uses is ____.', 'a white elephant', ['by heart', 'raining cats and dogs', 'once in a blue moon']],
    ['The twins look exactly alike; they are ____.', 'like two peas in a pod', ['in hot water', 'by heart', 'raining cats and dogs']], ['Nobody had finished the homework; we were all ____.', 'in the same boat', ['a piece of cake', 'by heart', 'a white elephant']],
    ['I am not feeling well; I am a bit ____ today.', 'under the weather', ['a piece of cake', 'by heart', 'a white elephant']], ['He submitted the form ____, just before the office closed.', 'at the eleventh hour', ['by heart', 'a piece of cake', 'like two peas in a pod']]];
  const bare = i => i.replace(/^(be|have) /, '');
  K.a6e_idiom = ['Idioms and phrases: meaning and use', (R, L) => {
    const f = R.ri(0, 9);
    if (f >= 8) { const [s, a, w] = R.pick(IFILL); return q4(R, `Fill in the blank with the right idiom:\n${s}`, a, w, [s.replace('____', a), '⚡ try each option in the blank; only one gives a sensible meaning']); }
    const e = R.pick(IDIOM), mean = others(R, IDIOM, x => x === e).map(x => cap(x.m));
    if (f <= 3) return q4(R, `Choose the correct meaning of the idiom ${qt(bare(e.i))}.`, cap(e.m), mean, [`${bare(e.i)} = ${e.m}`, '⚡ an idiom never means its words one by one; think of the picture it makes, then pick the meaning']);
    if (f <= 5) return q4(R, `Which idiom means “${e.m}”?`, bare(e.i), others(R, IDIOM, x => x === e).map(x => bare(x.i)), [`${e.m} → ${bare(e.i)}`, '⚡ learn idioms with an example sentence']);
    const used = e.s.match(/\{(.+?)\}/)[1], sent = e.s.replace(/\{(.+?)\}/, '“$1”');
    return q4(R, `What does the phrase in quotes mean?\n${sent}`, cap(e.m), mean, [`${used} = ${e.m}`, '⚡ read the whole sentence; the situation tells you the meaning']);
  }, 4];
  // proverbs: [beginning, ending]
  const PROV = [['A stitch in time', 'saves nine'], ['Practice makes', 'perfect'], ['Honesty is', 'the best policy'], ['All that glitters', 'is not gold'], ['A friend in need', 'is a friend indeed'], ['Where there is a will,', 'there is a way'],
    ['Slow and steady', 'wins the race'], ['Too many cooks', 'spoil the broth'], ['Rome was not', 'built in a day'], ['Actions speak', 'louder than words'], ['Health is', 'wealth'], ['Time and tide', 'wait for none'], ['An empty vessel', 'makes much noise'],
    ['Little drops of water', 'make the mighty ocean'], ['Barking dogs', 'seldom bite'], ['Every cloud', 'has a silver lining'], ['Better late', 'than never'], ['Prevention is', 'better than cure'], ['Look before', 'you leap'], ['Make hay', 'while the sun shines'],
    ['Birds of a feather', 'flock together'], ['Two heads are', 'better than one'], ['Don’t count your chickens', 'before they are hatched'], ['Early to bed and early to rise', 'makes a man healthy, wealthy and wise'], ['Knowledge is', 'power'],
    ['An apple a day', 'keeps the doctor away'], ['Strike while', 'the iron is hot'], ['Necessity is', 'the mother of invention'], ['A bad workman', 'blames his tools'], ['Unity is', 'strength'], ['One good turn', 'deserves another'], ['Do not judge a book', 'by its cover'],
    ['As you sow,', 'so shall you reap'], ['Cut your coat', 'according to your cloth'], ['Half a loaf', 'is better than no bread'], ['Many hands', 'make light work']];
  K.a6e_proverb = ['Proverbs: complete the saying', (R, L) => {
    const [a, b] = R.pick(PROV), ws = others(R, PROV, x => x[1] === b).map(x => x[1]);
    return q4(R, `Complete the proverb:\n${a} ________.`, b, ws, [`${a} ${b}.`, '⚡ a proverb is a short wise saying; learn it as one sentence']);
  }, 2];
  // similes: adjective | things it is compared with | meaning group (one group never gives a wrong option for another of the same group)
  const SIM = `busy|bee|work;brave|lion|brave;cunning|fox|clever;sly|fox|clever;slow|tortoise snail|slow;fast|cheetah lightning|fast;swift|deer|fast;proud|peacock|proud;gentle|lamb|quiet;meek|lamb|quiet;strong|ox horse|brave;
    tall|giraffe palm_tree|tall;light|feather|light;heavy|lead|heavy;hard|stone iron|hard;sweet|honey sugar|sweet;cold|ice|cold;cool|cucumber|calm;hot|fire|hot;wise|owl|wise;quiet|mouse|quiet;timid|mouse rabbit|quiet;
    blind|bat|blind;hungry|wolf|hungry;free|bird|free;fresh|daisy|fresh;old|hills|old;clear|crystal|clear;green|grass|green;red|rose blood|red;white|snow milk|white;black|coal crow|black;stubborn|mule|stubborn;playful|kitten|playful;
    happy|lark|happy;fit|fiddle|fit;good|gold|good;bright|sun|bright;deep|ocean|deep;dry|bone desert|dry;flat|pancake|flat;round|ball|round;sharp|razor knife|sharp;soft|silk butter|soft;smooth|silk glass|soft;loud|thunder|loud;straight|arrow|straight;steady|rock|steady;busy2|ant|work`.split(';').map(l => { const [a, o, g] = l.trim().split('|'); return { a: a.replace(/\d$/, ''), o: o.split(' ').map(x => x.replace(/_/g, ' ')), g }; });
  // meaning groups that are close: a thing of one is never a wrong option for the other
  const SIM_NEAR = 'cold~white hot~bright light~soft cool~cold calm~cold fast~free happy~free bright~clear dry~hot stubborn~brave tall~old heavy~brave hard~steady hard~brave hungry~brave playful~quiet cold~soft clear~soft fresh~red sweet~red fast~straight red~hot'.split(' ').map(x => x.split('~'));
  const simNear = (g, h) => g === h || SIM_NEAR.some(([x, y]) => (x === g && y === h) || (x === h && y === g));
  const aOf = w => (/^[aeiou]/.test(w) ? 'an' : 'a');
  const simPh = w => (['fire', 'ice', 'honey', 'sugar', 'gold', 'lead', 'iron', 'grass', 'snow', 'milk', 'coal', 'blood', 'silk', 'butter', 'glass', 'thunder', 'lightning', 'crystal', 'stone'].includes(w) ? w : ['sun', 'hills', 'ocean', 'desert'].includes(w) ? `the ${w}` : `${aOf(w)} ${w}`);
  K.a6e_simile = ['Similes: as … as a …', (R, L) => {
    const e = R.pick(SIM), o = R.pick(e.o), rev = R.r() < 0.4;
    if (rev) { const ws = others(R, SIM, x => simNear(x.g, e.g) || x.o.includes(o)).map(x => x.a);
      return q4(R, `Complete the simile: as ________ as ${simPh(o)}`, e.a, [...new Set(ws)], [`as ${e.a} as ${simPh(o)}`, '⚡ think of what that thing is famous for: a bee is busy, a fox is cunning, a feather is light']); }
    const ws = SIM.filter(x => !simNear(x.g, e.g)).flatMap(x => x.o).filter(x => !e.o.includes(x));
    return q4(R, `Complete the simile: as ${e.a} as ________`, simPh(o), [...new Set(others(R, [...new Set(ws)], () => false).map(simPh))], [`as ${e.a} as ${simPh(o)}`, '⚡ a simile compares two things using “as … as” or “like”']);
  }, 2];
  // figures of speech at Class 5 level: simile (like / as … as), metaphor (is a …), personification (a thing acts like a person)
  const FIGS = [['Her face is as bright as the moon.', 'S'], ['He runs like the wind.', 'S'], ['The baby’s cheeks are soft like cotton.', 'S'], ['My father is as strong as an ox.', 'S'], ['The water was as cold as ice.', 'S'], ['She sings like a nightingale.', 'S'], ['The boy swims like a fish.', 'S'], ['His hands were as cold as ice.', 'S'],
    ['My grandmother is a walking dictionary.', 'M'], ['The classroom was a zoo after the bell.', 'M'], ['Time is money.', 'M'], ['A good book is a friend.', 'M'], ['The world is a stage.', 'M'], ['Her heart is gold.', 'M'], ['The street was a river after the storm.', 'M'], ['Ravi is a lion on the football field.', 'M'],
    ['The flowers danced in the breeze.', 'P'], ['The stars winked at us.', 'P'], ['The old door groaned when I pushed it.', 'P'], ['The breeze whispered through the trees.', 'P'], ['The bright moon smiled at the children.', 'P'], ['The angry clouds shouted with thunder.', 'P'], ['My alarm clock screamed at six.', 'P'], ['The leaves waved goodbye to summer.', 'P']];
  K.a6e_figure = ['Figures of speech: simile, metaphor, personification', (R, L) => {
    const [s, k] = R.pick(FIGS), NM = { S: 'Simile', M: 'Metaphor', P: 'Personification' }, keep = ['Simile', 'Metaphor', 'Personification', 'Alliteration'];
    return q4(R, `Which figure of speech is used in this sentence?\n${s}`, NM[k], [], [{ S: 'two different things are compared using “like” or “as … as”', M: 'one thing is said to BE another thing (no “like” or “as”)', P: 'a thing that is not alive acts or feels like a person' }[k], '⚡ like / as … as → simile; “is a” → metaphor; a thing doing what people do → personification'], keep);
  }, 1];

  // register: every a6e_* kind speaks English only (the English subject forces lang 'en'); weights by the PYQ form share
  for (const [k, [name, gen, w]] of Object.entries(K)) { S.T[k] = { name, gen: (R, L) => gen(R, L || 2) }; S.EN_TYPES && S.EN_TYPES.add(k); S.WEIGHT[k] = w; }
  // the banks, for aissee-gate (one-right-option checks) and the notes
  S.AIS_EN = { PASS, SENSE: SW, SID, NEAR, ANT, PREF, ONE, VERBS, TNS, SVA, COLL, PLUR, GEN, ADJ, POSS, PREP, CONJ, ART_THE, ART_NONE, ART_TWO, ANW, TAGX, STYP, JUMB, PUNC, SPELL, CONF, SILENT, RHY: RG, IDIOM, IFILL, PROV, SIM, FIGS, KINDS: Object.keys(K) };
})(this);
