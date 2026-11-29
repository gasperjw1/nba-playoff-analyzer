// ============================================================
// BALL KNOWER — the intuition track's record (BALL_JOURNAL.md is the source)
// ============================================================
// One entry per column night. The journal is written first, by hand, before tip; this file is the
// same calls in a shape the Ball knower tab can show. Rules carried over from the journal:
//   - calls are never edited after they are written. A change of mind is a dated note.
//   - confidence words only: lean, like, love. Graded hit or miss, nothing fancier.
//   - `kind: 'live'` nights were written before the games. `kind: 'retro'` nights were written
//     blind from pre-game data after the fact: training only, never counted in the live record.
//   - a call that depended on a player who then sat is `void`, not a miss.
//   - `parlay` is the two or three props I said I would actually put money on, in the order I
//     ranked them, with the reason. A night with no ranked props says so.
// Outcomes: 'hit' | 'miss' | 'void' | 'pending'. Passes are listed apart; they are not graded.
// ============================================================
const BALL_KNOWER_COLUMNS = [
  {
    date: '2026-11-27', kind: 'live', title: 'Pilot column: two games', written: 'Thu 11-26, 22:15 ET',
    pricesAt: 'DraftKings, 22:12 ET Thursday',
    read: [
      'Knicks: six straight but beatable doing it. Mike Brown sits Brunson the first six minutes of every fourth quarter and the bench (Alvarado, Dadiet, Kolek) has been the run. Brunson shooting a lot and badly (8-20, 11-23, 8-18, 6-22), sick Wednesday, free throws down. No Anunoby means no one for a big wing; Drummond took a head knock. The Knicks foul: Indiana shot 33 free throws at MSG.',
      'Heat: seven straight then taken apart at Philly. Giannis 27-14-9 and 32-14 with 13 and 16 free-throw attempts. Davion Mitchell is the point guard and the best point-of-attack defender Brunson has seen in two weeks. Spoelstra plays Giannis, Bam and Portis together: a lot of size for Towns plus whoever is healthy.',
      'Pistons: three games without Cade, three wins by 12, 13 and 18, faster, 15-17 threes a night, Isaiah Joe starting and taking 9-11 threes. Ausar Thompson the best defender on the floor. Centers are Reed and Collins with Duren and Robinson out.',
      'Bucks: 2-17, but Herro 50, 32, 28 in the last three and the games were within 3, a win, and a 7-point loss. Everyone else is the problem.',
    ],
    games: [
      { matchup: 'Heat at Knicks', tip: '7:00 ET', line: 'NY -3.5, total 222.5, MIA +140', close: 'NY -2.5, MIA +136', score: 'MIA 108-105',
        calls: [
          { id: 'g1', type: 'player', call: 'Giannis 30+ points', conf: 'like',
            why: 'No Anunoby means no one on him, Towns is the rim protection, Drummond may not play, the Knicks foul, and a close line means 36 minutes. 27 and 32 in his last two with 13 and 16 free-throw attempts.',
            result: '22 pts, 23 reb (career high), 2-6 FT, 32 min, three fouls by half', outcome: 'miss' },
          { id: 'g2', type: 'player', call: 'Brunson 20+ points, and not 30', conf: 'lean',
            why: 'The floor call: 20 shots a night and Brown leaves him on the floor cold. Davion Mitchell on him all night and an illness cap the ceiling. Gut number 21 on 8-of-20.',
            result: '27 pts, 8-19 FG, 2-9 3P, 9-10 FT, 40 min in a close game', outcome: 'hit' },
          { id: 'g3', type: 'game', call: 'Heat +3.5', conf: 'lean',
            why: 'The Knicks have been winning on bench runs and buzzer-beaters, not on being better. Miami\'s size against a Knicks frontcourt without Anunoby and maybe Drummond. The line had already moved toward Miami, so no one is agreeing with me.',
            result: 'MIA 108-105, led by 23, held on; Giannis and Bam 47 and 30', outcome: 'hit' },
        ],
        passes: [{ call: 'Herro 30+', why: 'Tempting after 50-32-28, but Thompson is the one defender here who bothers him; chasing the number.', result: '20 pts on 15 shots' }] },
      { matchup: 'Bucks at Pistons', tip: '7:30 ET', line: 'DET -9.5, total 219.5, MIL +322', close: 'DET -9.5', score: 'DET 113-98',
        calls: [
          { id: 'g4', type: 'game', call: 'Bucks +9.5', conf: 'lean',
            why: 'A nine-man team of role players laying 9.5 to a side with Herro cooking. Milwaukee scores in the paint and Detroit\'s centers tonight are Reed and Collins. Counter: Thompson on Herro and a defense that is 6-0 holding teams under 100.',
            result: 'MIL led 19-3; DET bench 60 pts, 42-point third quarter', outcome: 'miss' },
          { id: 'g5', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like',
            why: 'Starting in Cade\'s spot, 9 and 11 threes up the last two games (5 and 3 made), and Milwaukee gives up more threes than anyone they have played. Void if Cade is a surprise active.',
            result: '5-12 3P, 22 pts', outcome: 'hit' },
        ], passes: [] },
    ],
    notes: [
      { at: 'Fri 14:11 ET', text: 'Towns day-to-day (abdomen), Drummond out, McBride out, Giannis still day-to-day. DK moved to NY -2.5. Cade confirmed out. No calls change. If Towns sits the Giannis call gets stronger and the "not 30" half of the Brunson call is the one I trust least.' },
    ],
    parlay: {
      named: true, legs: ['Giannis points over, at 30.5 or lower', 'Isaiah Joe 3+ made threes', 'Brunson points over at 20.5-22.5'],
      why: 'Ranked as the props I would actually put money on. Giannis first because the Knicks had no one to guard him and had been fouling; Joe because a role change plus volume plus an opponent that gives up threes is the cleanest kind of call; Brunson because 20 shots a night with Brown leaving him in is a floor, not a hope. Giannis rebounds over was the extra if Towns sat.',
      outcome: 'miss', result: 'Lost on the first leg. Giannis 22 on six free-throw attempts with foul trouble; Joe and Brunson both cashed. Rebounds over, the "extra", would have hit by ten.' },
    userBets: [{ bet: 'Brunson under 28.5 points (FanDuel)', taken: 'off the "not 30" half of the Brunson call', result: 'Won by 1.5; he had 25 before a three-shot trip to the line with 9.8 left. A ceiling opinion, not the prop I named, and a thinner edge than the write-up made it sound.' }],
    review: [
      'Giannis: the read was right and the number was wrong. He controlled the game but three fouls before halftime cut him to 32 minutes and the Knicks\' fouling never reached him. "The Knicks foul" and "Giannis gets to the line" are different claims; the foul rate of the man guarding him (Towns did not foul) matters more than the team\'s.',
      'Brunson: gut line was 21 on 8-of-20, he went 8-of-19 and got ten free throws in a close game. Both halves held. Brown kept him out there 40 minutes because the game was close: the script point showing up in real life.',
      'Heat: right for the reason given. Giannis and Bam inside built a 23-point lead; the Knicks\' comeback came from the bench again. The line had already moved to -2.5, so no credit for beating the market.',
      'Bucks: wrong for a reason I should have caught. My own reading said Detroit without Cade is deeper and faster and wins by double digits, and I faded it because 9.5 felt like a lot. That is the price talking, not the basketball. When the reading and the number disagree, go with the reading or stay out.',
      'Joe: said he would get ten threes up and make three; took 12, made five. A role change, a volume read, an opponent that gives it up. The kind of call this track should be producing.',
    ],
  },
  {
    date: '2026-11-28', kind: 'retro', title: 'Blind backfill: five games', written: 'Sun 11-29, 02:40 ET, before looking at any result',
    pricesAt: 'DraftKings open and close from the ESPN odds feed; ESPN\'s injury list, "out" tags only',
    read: [
      'Orlando lost three of four and looked lost: 96 at Washington, 86 at home to a Cade-less Detroit. Washington is real now: Davis 36-22-33 in his last three, Dybantsa filling the box score, threes at home.',
      'Brooklyn has Randle playing like a star (27, 29, 28) and nothing else reliable. Charlotte has lost seven straight shooting 40%, Knueppel and Schroder out, Miller carrying everything.',
      'Indiana without Haliburton is Siakam and Zubac inside and threes; blown out at home Friday so the starters are fresh. Chicago gives up 130 routinely; Giddey day-to-day and the line moved three points toward Indiana, which reads like Giddey sitting.',
      'Oklahoma City is 10-9 with Williams, Topic and Sorber out; SGA taking 26-30 shots. Milwaukee on the second night after Detroit.',
      'Philadelphia on a road back-to-back with LeBron, Embiid and Brown all tagged; the line moved from -486 to -620, which is the market saying stars sit. Houston 14-5 and big at home.',
    ],
    games: [
      { matchup: 'Magic at Wizards', line: 'ORL -6.5, ORL -163', close: 'ORL -222', score: 'ORL 116-91',
        calls: [
          { id: 'r1', type: 'game', call: 'Wizards +6.5', conf: 'lean', why: 'Orlando is in a real funk and just lost here by 20; Davis against Carter and Bitadze is the best player on the floor.', result: 'ORL by 25; Davis sat (illness)', outcome: 'miss' },
          { id: 'r2', type: 'player', call: 'Davis 25+ points', conf: 'like', why: '36, 22, 33 in his last three; the 22 came on 13 shots.', result: 'Did not play', outcome: 'void' },
        ], passes: [{ call: 'Franz Wagner', why: 'Banchero\'s status decides his shots.', result: '' }] },
      { matchup: 'Nets at Hornets', line: 'CHA -6.5, CHA -224', close: 'CHA -257', score: 'BKN 118-116',
        calls: [
          { id: 'r3', type: 'game', call: 'Nets +6.5', conf: 'lean', why: 'Charlotte cannot score and a seven-game skid of 40% shooting is a team problem, not a cold week, back-to-back or not.', result: 'BKN won outright, led by 27', outcome: 'hit' },
          { id: 'r4', type: 'player', call: 'Randle 25+ points', conf: 'like', why: '27, 29, 28, and Diabate and Reid are not stopping him.', result: '28 on 17 shots', outcome: 'hit' },
          { id: 'r5', type: 'player', call: 'Miller 25+ points', conf: 'lean', why: '35 last out, no Knueppel or Schroder to take shots.', result: '4 points, 1-of-14; White had 37', outcome: 'miss' },
        ], passes: [] },
      { matchup: 'Pacers at Bulls', line: 'CHI -1.5', close: 'IND -141', score: 'CHI 108-107',
        calls: [
          { id: 'r6', type: 'game', call: 'Pacers moneyline', conf: 'lean', why: 'The Giddey read: he is Chicago\'s whole offense and the move says he sits. A pass if he plays.', result: 'Giddey scratched as read; CHI won by one on a finger-roll with 55 seconds left', outcome: 'miss' },
          { id: 'r7', type: 'player', call: 'Siakam 25+ points', conf: 'lean', why: '25, 21, 20 and Chicago\'s frontcourt does not defend.', result: '14 on 14 shots; Nesmith was back', outcome: 'miss' },
          { id: 'r8', type: 'player', call: 'Hield 3+ made threes', conf: 'like', why: '7, 4, 3 made; Indiana\'s last three opponents made 19, 15 and 13 threes against them, and Chicago gives it up.', result: '5-of-11', outcome: 'hit' },
        ], passes: [] },
      { matchup: 'Thunder at Bucks', line: 'OKC -13.5, OKC -521', close: 'OKC -670', score: 'MIL 119-111',
        calls: [
          { id: 'r9', type: 'game', call: 'Bucks +13.5', conf: 'lean', why: 'A 10-9 team that just lost to Indiana and Minnesota is not 15 points better than anyone, back-to-back or not.', result: 'MIL won outright; Herro, Kuzma, Jaquez sat; Ware 30, Rollins 28', outcome: 'hit' },
          { id: 'r10', type: 'player', call: 'SGA 30+ points', conf: 'lean', why: 'He takes 28 shots. Blowout caveat: if it is 20 at the half he sits the fourth.', result: '31 on 27 shots', outcome: 'hit' },
        ], passes: [{ call: 'Herro', why: 'Second night, Thompson had just held him to 20.', result: 'Sat' }] },
      { matchup: '76ers at Rockets', line: 'HOU -13.5, HOU -486', close: 'HOU -620', score: 'HOU by 38',
        calls: [
          { id: 'r11', type: 'player', call: 'Maxey 30+ points (if Embiid and LeBron sit)', conf: 'like', why: 'When Embiid sat last week Maxey took 21 shots for 30. Live, since both sat.', result: '17 in 26 minutes; game over by the third', outcome: 'miss' },
          { id: 'r12', type: 'player', call: 'Sengun 10+ assists', conf: 'lean', why: '11, 7, 10, and Philadelphia\'s frontcourt without Embiid is Bona and Barlow.', result: '4 in 31 minutes', outcome: 'miss' },
        ], passes: [{ call: 'Side', why: '13.5 against a team that gave up 50 to Herro and still covered the next night is not a number I trust.', result: 'HOU covered by 24' }] },
    ],
    notes: [],
    parlay: { named: false, legs: [], why: 'The backfill column graded calls one at a time and did not rank props, so there is no parlay to score for this night.', outcome: null, result: '' },
    userBets: [],
    review: [
      'The two blowout games killed every player call in them. Houston won by 38, Maxey sat after 26 minutes and Sengun never needed to pass. New rule: no player calls, either side, when the spread is 10 or more. The script eats the number before the player gets to it.',
      'Availability was the biggest gap, in both directions. Davis was tagged day-to-day with an illness and I treated it as noise; he sat. Nesmith was not on the injury list and I never registered "Nesmith is back", so Siakam\'s shot share was gone. A fan reads the final 5:30 report and knows who is back as well as who is out.',
      'Role-and-volume player calls are 2-for-2 across both nights (Joe, Hield) and star-volume calls 2-for-2 (Randle, SGA). Dog-star efficiency calls are 0-for-2 (Miller 1-of-14, Siakam 14). Joe and Hield only needed attempts; Miller needed the shots to fall.',
      'The game leans were a coin flip. The Indiana lean had the Giddey read exactly right and lost by one; grade the read, not the point. Dog leans across both tracks are 2-5.',
      'What I did not know and a fan would: who Charlotte goes to when Miller is off (White, for 37); what Milwaukee looks like without Herro (Ware as a first option); whether Washington\'s offense works without Davis (it does not).',
    ],
  },
  {
    date: '2026-11-29', kind: 'live', title: 'Sunday column: four games', written: 'Sun 11-29, 02:50 ET',
    pricesAt: 'DraftKings, 02:43 ET Sunday; final injury report around 1:30 PM decides what is void',
    read: [
      'Hawks: fifth straight at Boston, 87-86, 26 forced turnovers, 11-of-45 from three and still won. Daniels, Dort, Johnson and Okongwu on defense. Knicks lost to Miami and list Hart day-to-day on top of Anunoby, McBride, Clarkson and Drummond out; Hart runs the offense when Brunson sits.',
      'Cavaliers 9-10, three losses in four, without Mobley again; the defense without him gave up 122 to Chicago\'s bench. Heat have won eight of nine; at the Garden Giannis and Bam won it inside while they shot 11-of-45 from three. Allen fouls less than Towns does.',
      'Pistons 4-0 without Cade, every one by double digits, including 104-86 over this same Orlando team Tuesday with Joe making five threes. Magic won by 25 at Washington Saturday with starters under 31 minutes, so the back-to-back is softer than usual. Total 208.5, lowest on the board.',
      'Nuggets lost by 19 to Dallas (68-38 in the paint against them) then won at Utah; third city in five days. Raptors finally won at home with Barnes 34 (29, 31, 34 in his last three). Quickley, Murray-Boyles and Walter day-to-day; Kawhi and Barrett out. Poeltl can guard Jokic straight up.',
    ],
    games: [
      { matchup: 'Heat at Cavaliers', tip: '3:30 ET', line: 'MIA -1.5, total 239.5, MIA -115', close: '', score: '',
        calls: [
          { id: 's1', type: 'game', call: 'Heat -1.5', conf: 'lean', why: 'Cleveland without Mobley has no answer for Giannis and Bam inside, and the Heat have won eight of nine.', result: '', outcome: 'pending' },
          { id: 's2', type: 'player', call: 'Giannis 28+ points', conf: 'like', why: 'Allen alone at the rim, no Mobley: the best setup he has had.', result: '', outcome: 'pending' },
          { id: 's3', type: 'player', call: 'Giannis 12+ rebounds', conf: 'like', why: 'The call that would have cashed Friday (23). Rebounds do not have the foul-trouble failure mode that points do.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Hawks at Knicks', tip: '6:00 ET', line: 'NY -5.5, total 217.5, ATL +196', close: '', score: '',
        calls: [
          { id: 's4', type: 'game', call: 'Hawks +5.5', conf: 'lean', why: 'Like if Hart is out. Atlanta\'s defense against a Knicks team missing four rotation players, maybe five, whose last three wins came from bench runs.', result: '', outcome: 'pending' },
          { id: 's5', type: 'player', call: 'Jalen Johnson 20+ points and 10+ rebounds', conf: 'like', why: '24-12, 26-6, 12-11. Knicks have no Anunoby and no Drummond, and Hart\'s absence would take their best rebounder off him.', result: '', outcome: 'pending' },
          { id: 's6', type: 'player', call: 'Brunson 22+ points', conf: 'lean', why: 'The floor call: 20 shots and the free throws came back Friday. Daniels on him caps the ceiling; I would not go near 30.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Magic at Pistons', tip: '6:00 ET', line: 'DET -4.5, total 208.5, DET -197', close: '', score: '',
        calls: [
          { id: 's7', type: 'game', call: 'Pistons -4.5', conf: 'like', why: 'My reading likes this team without Cade and I said I would stop fading what I like. Rested, at home, beat this opponent by 18 on Tuesday, Orlando on the second night.', result: '', outcome: 'pending' },
          { id: 's8', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: '5, 5, 3 made as a starter on 11 attempts a night; Orlando gave up 12 and 18 threes its last two games. Void if Cade is a surprise active.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Nuggets at Raptors', tip: '6:00 ET', line: 'DEN -3.5, total 223.5, DEN -169', close: '', score: '',
        calls: [
          { id: 's9', type: 'player', call: 'Barnes 25+ points', conf: 'like', why: '29, 31, 34 on 20-25 shots; if Quickley sits the usage goes up, not down. A volume call, not an efficiency call.', result: '', outcome: 'pending' },
          { id: 's10', type: 'player', call: 'Jokic 10+ assists', conf: 'lean', why: '11, 5, 15; Toronto\'s rotation is in flux and Denver\'s shooters have been making them.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Side', why: 'It turns on Quickley\'s foot and I will not know by tip.', result: '' }, { call: 'Murray', why: 'After 45 and 36, that is chasing.', result: '' }] },
    ],
    notes: [
      { at: 'Sun 13:37 ET', text: 'DK flipped Heat-Cavs to CLE -1.5 / 241.5 with no Heat absence listed: three points against my lean, which stays a lean. Cade and Banchero out, Black active, so Joe is live. Hart and Quickley still day-to-day. DEN down to -2.5; Barrett out puts more shots on Barnes.' },
      { at: 'Sun 15:02 ET', text: 'Hart and Quickley game-time decisions. Beat reports now carry Anunoby as questionable where ESPN says out; if he plays the Hawks lean and the Johnson 20/10 get harder. No call changes.' },
    ],
    parlay: {
      named: true, legs: ['Giannis 12+ rebounds', 'Isaiah Joe 3+ made threes', 'Barnes 25+ points'],
      why: 'All three are volume calls that need only minutes and attempts, which is the pattern that has held so far (Joe, Hield, Randle, SGA). Giannis rebounds over points because Friday showed the foul-trouble failure mode of a points call and Allen alone at the rim is a worse rebounding matchup than Towns was. Joe because Cade is out and Orlando just gave up 12 and 18 threes. Barnes because he is taking 20-25 shots and Barrett\'s absence adds to that.',
      outcome: 'pending', result: '' },
    userBets: [],
    review: [],
  },
];
