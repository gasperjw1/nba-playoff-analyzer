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
//   - `parlay` (11-27 to 11-30 only) was the two or three props I said I would put money on as one
//     ticket. Retired 12-01 at 0-3: a three-leg ticket of likes is a 35-40% bet.
//   - `bets` (from 12-01) is the list of call ids I would actually put money on, as straight bets,
//     in order. Each is graded by its call's outcome; the tab counts them won-lost as straights.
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
      { matchup: 'Heat at Cavaliers', tip: '3:30 ET', line: 'MIA -1.5, total 239.5, MIA -115', close: 'CLE -1.5', score: 'MIA 124-119',
        calls: [
          { id: 's1', type: 'game', call: 'Heat -1.5', conf: 'lean', why: 'Cleveland without Mobley has no answer for Giannis and Bam inside, and the Heat have won eight of nine.', result: 'MIA 124-119; the line had flipped to CLE -1.5 by tip', outcome: 'hit' },
          { id: 's2', type: 'player', call: 'Giannis 28+ points', conf: 'like', why: 'Allen alone at the rim, no Mobley: the best setup he has had.', result: '36 on 13-23, 10-11 FT, 32 min off the bench (Achilles soreness), fouled out', outcome: 'hit' },
          { id: 's3', type: 'player', call: 'Giannis 12+ rebounds', conf: 'like', why: 'The call that would have cashed Friday (23). Rebounds do not have the foul-trouble failure mode that points do.', result: '9 rebounds; six fouls and a bench role cut the minutes', outcome: 'miss' },
        ], passes: [] },
      { matchup: 'Hawks at Knicks', tip: '6:00 ET', line: 'NY -5.5, total 217.5, ATL +196', close: 'NY -5.5, ATL +170', score: 'ATL 132-108',
        calls: [
          { id: 's4', type: 'game', call: 'Hawks +5.5', conf: 'like', why: 'Written as a lean, a like if Hart is out; Hart was inactive, so graded as a like. Atlanta\'s defense against a Knicks team missing four rotation players, maybe five, whose last three wins came from bench runs.', result: 'ATL by 24, never trailed; Hart out, Anunoby played', outcome: 'hit' },
          { id: 's5', type: 'player', call: 'Jalen Johnson 20+ points and 10+ rebounds', conf: 'like', why: '24-12, 26-6, 12-11. Knicks have no Anunoby and no Drummond, and Hart\'s absence would take their best rebounder off him.', result: '26 and 12 in 29 minutes', outcome: 'hit' },
          { id: 's6', type: 'player', call: 'Brunson 22+ points', conf: 'lean', why: 'The floor call: 20 shots and the free throws came back Friday. Daniels on him caps the ceiling; I would not go near 30.', result: '20 on 8-17 in 31 min; sat the fourth down 24', outcome: 'miss' },
        ], passes: [] },
      { matchup: 'Magic at Pistons', tip: '6:00 ET', line: 'DET -4.5, total 208.5, DET -197', close: 'DET -3.5', score: 'ORL 108-101',
        calls: [
          { id: 's7', type: 'game', call: 'Pistons -4.5', conf: 'like', why: 'My reading likes this team without Cade and I said I would stop fading what I like. Rested, at home, beat this opponent by 18 on Tuesday, Orlando on the second night.', result: 'ORL won outright; 51-31 on the glass, 20 offensive rebounds against Reed and Collins', outcome: 'miss' },
          { id: 's8', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: '5, 5, 3 made as a starter on 11 attempts a night; Orlando gave up 12 and 18 threes its last two games. Void if Cade is a surprise active.', result: '4-7 from three, 23 pts; Cade out', outcome: 'hit' },
        ], passes: [] },
      { matchup: 'Nuggets at Raptors', tip: '6:00 ET', line: 'DEN -3.5, total 223.5, DEN -169', close: 'DEN -2.5', score: 'TOR 118-105',
        calls: [
          { id: 's9', type: 'player', call: 'Barnes 25+ points', conf: 'like', why: '29, 31, 34 on 20-25 shots; if Quickley sits the usage goes up, not down. A volume call, not an efficiency call.', result: '41 on 16-29 (career-high tie), 10 reb; Barrett out, Quickley played', outcome: 'hit' },
          { id: 's10', type: 'player', call: 'Jokic 10+ assists', conf: 'lean', why: '11, 5, 15; Toronto\'s rotation is in flux and Denver\'s shooters have been making them.', result: '4 assists; Murray 0-5 from three, Quickley ran the game with 14', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'It turns on Quickley\'s foot and I will not know by tip.', result: 'TOR by 13; Quickley played' }, { call: 'Murray', why: 'After 45 and 36, that is chasing.', result: '18 on 7-19, 0-5 from three' }] },
    ],
    notes: [
      { at: 'Sun 13:37 ET', text: 'DK flipped Heat-Cavs to CLE -1.5 / 241.5 with no Heat absence listed: three points against my lean, which stays a lean. Cade and Banchero out, Black active, so Joe is live. Hart and Quickley still day-to-day. DEN down to -2.5; Barrett out puts more shots on Barnes.' },
      { at: 'Sun 15:02 ET', text: 'Hart and Quickley game-time decisions. Beat reports now carry Anunoby as questionable where ESPN says out; if he plays the Hawks lean and the Johnson 20/10 get harder. No call changes.' },
    ],
    parlay: {
      named: true, legs: ['Giannis 12+ rebounds', 'Isaiah Joe 3+ made threes', 'Barnes 25+ points'],
      why: 'All three are volume calls that need only minutes and attempts, which is the pattern that has held so far (Joe, Hield, Randle, SGA). Giannis rebounds over points because Friday showed the foul-trouble failure mode of a points call and Allen alone at the rim is a worse rebounding matchup than Towns was. Joe because Cade is out and Orlando just gave up 12 and 18 threes. Barnes because he is taking 20-25 shots and Barrett\'s absence adds to that.',
      outcome: 'miss', result: 'Lost on the first leg again. Giannis 9 rebounds in 32 bench minutes with six fouls; Joe (4 threes) and Barnes (41) both cashed.' },
    userBets: [],
    review: [
      'Giannis, twice over: Friday the points call died to foul trouble, so I moved to rebounds, and he scored 36 with 9 rebounds. Both times the matchup read (no second rim body) was right and the stat was wrong. His points and rebounds trade off with how the game uses him; a single Giannis stat is a coin flip even when the read is right, and both parlays died on him.',
      'Hawks and Johnson: right for the reason given. Five Knicks rotation players out, Atlanta\'s defense, Johnson with no Anunoby-sized body on him for long. Anunoby played and it did not matter. First dog like of the track, won by 24.',
      'Brunson: missed by two and the miss is the script. Down 24, he sat the fourth after 31 minutes. The spread was 5.5, so the ten-point rule did not fire; the floor call has no protection against a blowout either way. Keep writing it, keep it out of parlays.',
      'Pistons: the read on Detroit without Cade was fine; what I missed was findable. Orlando had 20 offensive rebounds against Reed and Collins with Duren out, and Franz took 14 free throws. I took Tuesday\'s 18-point win as the matchup when it was one game, and my own Nov 17 Orlando entry said their size punishes small-centre teams.',
      'Joe and Barnes: role-and-volume calls are 4-for-4 live. Barnes went for 41 with Barrett out and Quickley back, the "usage goes up, not down" line coming true. The parlay should be built from these; the problem has been the third leg.',
      'Jokic: four assists. Quickley played and ran the game, Murray went 0-5 from three. An assist call depends on teammates making shots, which makes it an efficiency call in disguise. That family (Miller, Siakam, Jokic) is 0-for-3.',
    ],
  },
  {
    date: '2026-11-30', kind: 'live', title: 'Monday column: five games', written: 'Mon 11-30, 11:10 ET',
    pricesAt: 'DraftKings, 10:54 ET Monday; the 5:30 PM report decides the conditionals',
    read: [
      'Nuggets: second night after losing in Toronto, fourth city in six days. Beaten in the paint (68-38 by Dallas) and from three (7-of-30 in Toronto); bench is DeRozan, Strawther, Jones. Jokic 24-8-4, 17-9-15, 18-11-5. Pistons also on the second night, 5-1 without Cade, Duren and Robinson; the loss was Orlando\'s 20 offensive rebounds against Reed and Collins. Joe 21, 22, 23 with 5, 5, 4 threes; bench outscored the starters twice running.',
      'Lakers 16-4, second night after winning in Memphis, third road game in four. Doncic 28, 31, 38 on 24-31 shots; Reaves back; Kessler 12, 13, 16 rebounds. Rockets 15-5, three straight home wins by 12, 12 and 38, starters rested. Durant, Sengun and Amen Thompson all around 20. Adams out, so Sengun is the only big with size.',
      'Celtics lost two straight (86 points with 26 turnovers vs Atlanta, by 21 at San Antonio), second night, Queta the only centre. Rule: never Boston as a favourite. Mavericks won three straight, rested since Saturday; Flagg 28, 24-and-12, 34. Gafford and Martin day-to-day.',
      'Thunder lost four straight, the last at Milwaukee as a 13.5-point favourite, with Williams, Topic, Sorber and Mara out. SGA 38, 32, 31 on 26-30 shots; Mitchell 25, 24. Nets beat Charlotte by two after leading by 27, beat Milwaukee, lost by 24 in Toronto. Randle 28, 21, 28 on 16-18 shots.',
      'Wizards scored 91 without Davis (illness) and 116 with him (33 and 13 vs Boston); he is not on today\'s list. Hornets have lost seven straight; White 37 and Reid 27 Saturday, Miller 1-of-14. Line moved from CHA -2.5 to -3.5.',
    ],
    games: [
      { matchup: 'Nuggets at Pistons', tip: '7:00 ET', line: 'DET -1.5, total 218.5, DEN +105', close: 'DET -4.5', score: 'DET 112-99',
        calls: [
          { id: 'm1', type: 'game', call: 'Pistons -1.5', conf: 'lean', why: 'Denver\'s fourth city in six days against a team that runs (22 fast-break points a night) and whose bench has outscored its starters twice. The counter is Jokic against Reed and Collins with no Duren, so a lean, not a like.', result: 'DET by 13; Collins 33 against a tired frontcourt, Reed did not play', outcome: 'hit' },
          { id: 'm2', type: 'player', call: 'Jokic 10+ rebounds', conf: 'like', why: '8, 9, 11 his last three against real centres; Detroit just gave up 20 offensive rebounds to Carter and Bitadze. Void if he sits the back-to-back.', result: '18 rebounds and 28 points with Murray resting', outcome: 'hit' },
          { id: 'm3', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: '4, 5, 5 made on 7-12 attempts in 27-33 minutes with Cade out. Void if Cade is a surprise active.', result: '4-10 from three, 18 pts and 10 ast; Cade out', outcome: 'hit' },
        ], passes: [] },
      { matchup: 'Lakers at Rockets', tip: '7:30 ET', line: 'HOU -7.5, total 221.5, LAL +201', close: 'HOU -5.5', score: 'HOU 110-105',
        calls: [
          { id: 'm4', type: 'player', call: 'Doncic 30+ points', conf: 'like', why: '28, 31, 38 on 24-31 shots; he takes the shots whatever the matchup, and Amen Thompson on him lowers the percentage, not the attempts. Void if he sits the back-to-back.', result: '26 on 9-26, 2-11 from three, 37 min; the attempts were there, the makes were not', outcome: 'miss' },
          { id: 'm5', type: 'player', call: 'Kessler 12+ rebounds', conf: 'like', why: '12, 13, 16 his last three, and Adams is out, so Houston\'s second big is Jabari Smith. A volume-rebounding call against a team that lives in the paint.', result: '12 exactly, in 32 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Lakers on the second night, third road game in four, against rested Houston size at home is a Houston read, but 7.5 against a 16-4 team is the price of that read and I have no edge on it.', result: 'HOU by 5, closed -5.5, did not cover' }] },
      { matchup: 'Celtics at Mavericks', tip: '8:00 ET', line: 'BOS -2.5 (opened -4.5), total 217.5, DAL +120', close: 'BOS -2.5', score: 'BOS 125-101',
        calls: [
          { id: 'm6', type: 'game', call: 'Mavericks +2.5', conf: 'like', why: 'Boston as a favourite on the second night after 86 and 105 points, against a rested team that has won three straight and whose best player is going for 28-34. Downgrade to lean if Gafford is out.', result: 'BOS by 24, led by 32; Scheierman 19 and Walsh 17 off the bench; Gafford played', outcome: 'miss' },
          { id: 'm7', type: 'player', call: 'Flagg 25+ points', conf: 'like', why: '28, 24, 34 on 17-27 shots, 42 minutes Saturday, and Boston has no wing defender to put on him with Hauser and Gonzalez starting. Volume call.', result: '17 on 5-13 in 31 minutes, -31; the script ate it in a game priced at 2.5', outcome: 'miss' },
        ],
        passes: [{ call: 'Tatum', why: '41 then 20 then 23 on the second night; chasing either way.', result: '22 and 10' }] },
      { matchup: 'Thunder at Nets', tip: '7:30 ET', line: 'OKC -8.5, total 225.5, BKN +270', close: 'OKC -9.5', score: 'OKC 109-101',
        calls: [
          { id: 'm8', type: 'game', call: 'Nets +8.5', conf: 'lean', why: 'A 10-10 Thunder team on a four-game skid is not 8.5 better than a Nets team at home, where they compete. Lean because Brooklyn also blows 27-point leads.', result: 'OKC by 8, half a point inside my number; closed -9.5', outcome: 'hit' },
          { id: 'm9', type: 'player', call: 'SGA 30+ points', conf: 'like', why: '38, 32, 31 on 26-30 shots, and Brooklyn\'s defence gave Toronto 124 and Charlotte 116. Blowout caveat applies, but Oklahoma City has not blown anyone out in a week.', result: '31 on 13-27, 15 in the third', outcome: 'hit' },
          { id: 'm10', type: 'player', call: 'Randle 22+ points', conf: 'lean', why: '28, 21, 28 on 16-18 shots; Oklahoma City\'s wings without Williams are Peavy and Kenrich Williams.', result: '20 on 6-15', outcome: 'miss' },
        ], passes: [] },
      { matchup: 'Wizards at Hornets', tip: '7:00 ET', line: 'CHA -3.5, total 213.5, WSH +131', close: 'CHA -3.5', score: 'CHA 115-103',
        calls: [
          { id: 'm11', type: 'player', call: 'Davis 25+ points', conf: 'like', why: '33 and 13 against Boston, 36-22-33 before that, and Charlotte\'s centres are Kalkbrenner and Diabate. Void if he is out.', result: '20 on 7-16, 10 reb; first game under an interim coach, which I had not seen', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'It is a Davis question and the line already moved on it.', result: 'CHA by 12; White 7 threes' }] },
    ],
    notes: [
      { at: 'Mon 11:10 ET', text: 'Passed games: Spurs -13.5 at Milwaukee is over the ten-point rule, no calls; Pelicans at Kings are two teams I have not read, no calls.' },
      { at: 'Mon 18:55 ET', text: 'Davis, Gafford, Jokic and Doncic all off the list, so every conditional is live. Murray OUT (rest) for Denver, more offence on Jokic. DK: DET -4.5, OKC -9.5 (still under the ten-point rule), HOU -5.5, BOS -2.5. Martin out for Dallas, Gafford in. No calls change.' },
    ],
    parlay: {
      named: true, legs: ['Isaiah Joe 3+ made threes', 'Flagg 25+ points', 'SGA 30+ points'],
      why: 'All three are volume legs, which is the family that has held (4-for-4 live). Joe needs attempts and gets 7-12 with Cade out. Flagg takes 17-27 shots in a game priced as a coin flip, so no blowout risk. SGA takes 26-30 shots and his team has not been far enough ahead to sit him in a week. Doncic 30+ is the fourth leg if you want one; the back-to-back and Thompson make it the one I trust least. No Giannis on this slate.',
      outcome: 'miss', result: 'Lost on Flagg (17 in a 24-point blowout); Joe (4 threes) and SGA (31) cashed. Third parlay, third loss, each on exactly one leg.' },
    userBets: [],
    review: [
      'Three parlays, three losses, each on exactly one leg (Giannis, Giannis, Flagg). Six of nine legs cashed, about what three 70% legs should do, and the ticket needs all three. A three-leg parlay of likes is a 35-40% proposition; I had been treating the legs as near-locks because the family record looked clean. The family record is fine; the ticket is the problem.',
      'Rebounds are the purest volume stat: Jokic 18, Kessler 12, Johnson 12; the only miss is Giannis in a bench role with six fouls. Made threes for a starter who takes ten (Joe three times, Hield) are 4-for-4. Points calls are where the misses live: Doncic 9-26, Davis 7-16, Randle 6-15. Volume gets the attempts; a 30-point call still needs the average night. Next column the parlay is rebounds and threes only; points calls are singles.',
      'Flagg is the script again, in a game priced at 2.5. Boston led by 32, Flagg played 31 minutes and took 13 shots. The ten-point rule cannot catch a coin-flip game that becomes a blowout, and I am not inventing a rule from one night.',
      'Boston, whichever side I take, is 0-3. Twice as a favourite they lost; tonight I faded them and they won by 24 with Scheierman and Walsh scoring 36 off the bench. The "never Boston as a favourite" rule was built on two games and tonight says variance on both ends. No Boston side either way until I understand them.',
      'The Detroit read was right for the right reason: fourth city in six days, Detroit runs, the bench scores, Collins 33 against a tired frontcourt. Jokic 18 and 28 with Murray out was the 6:55 note coming true. Nets +8.5 won by half a point and closed at 9.5: grade the read, do not pretend it was comfortable.',
      'What I did not know: Washington fired its coach Saturday and Monday was the interim\'s first game. I read Davis off the injury list and never saw it. Add coaching changes to the pre-column checklist.',
    ],
  },
  {
    date: '2026-12-01', kind: 'retro', title: 'Tuesday backfill: eight games, written blind after the fact', written: 'Tue 12-01, 23:45 ET (after the games; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; the injury list is the final report, not the morning one',
    read: [
      'Disclosure: the scoreboard pull printed post-game records, and two gave a result away (Houston 17-5 means the Rockets won; New York 12-9 means the Knicks lost at Chicago). No scores or box scores were seen. Those two games get no calls; the other six are blind.',
      'Cavaliers lost three straight; Harden OUT (illness), Mobley OUT. Mitchell 20, 28, 30, 27 on 17-24 shots. Pacers without Haliburton (rest); Zubac 14, 15, 16, 16 rebounds, 5-of-37 from three in the Philly blowout.',
      '76ers: Brown out, LeBron and Embiid back after resting the 38-point loss in Houston. Grizzlies without Edey, Grant, Jackson, Pippen; Lovering starts at centre; 12-of-47 from three Sunday; Jerome 7, 1, 2, 1 made threes.',
      'Heat healthy, Giannis off the bench (36 vs Cleveland), Bam 24-15-12. Hawks five straight incl. Boston and by 24 at New York, Johnson 26-12-7; McCollum out.',
      'Knicks without Hart (calf), Clarkson, Drummond; lost to Miami and Atlanta at home; Towns 13, 10, 10, 11 rebounds. Bulls three straight at home, Hield 4-11, 3-6, 7-13, 5-11 from three.',
      'Rockets: VanVleet OUT (rest), Adams out; Sengun 20, 23, 21. Raptors: Barnes day-to-day after 29, 31, 34, 41; Kawhi and Barrett out.',
      'Suns lost three straight, Booker 25, 31, 23. Clippers lost four, the last two by 1 and 2; second night; Beal out.',
      'Warriors without Curry, Butler, Porzingis, Moody; second night; Podziemski 5-10, 3-7, 3-6, 4-10 from three. Jazz without Markkanen, Green, Mykhailiuk; George 32 with 7-12 threes.',
      'Blazers four straight, Morant back (24 and 10), Lillard OUT; Clingan 18, 8, 12, 13 rebounds. Wolves on the second night without Edwards (knee) and Ball (ankle); Gobert 5, 7, 6, 11 rebounds.',
    ],
    games: [
      { matchup: 'Pacers at Cavaliers', tip: '7:00 ET', line: 'CLE -5.5 open, total 234.5', close: 'CLE -1.5', score: 'IND 124-107',
        calls: [
          { id: 't2', type: 'player', call: 'Zubac 12+ rebounds', conf: 'like', why: '14, 15, 16, 16 his last four and Mobley is out, so Cleveland\'s bigs are Allen and Bryant. Pure volume.', result: '11 rebounds in 30 minutes, 1-3 from the floor; Indiana won by 17 and he sat the last stretch', outcome: 'miss' },
          { id: 't3', type: 'player', call: 'Mitchell 28+ points', conf: 'like', why: 'Harden out is the lone-engine read: 28, 30, 27 on 17-24 shots with Harden playing, and now the shots are his. Points call, so a call, not a bet.', result: '27 on 11-25, 1-6 from three; the shots came (25), the makes did not; -23 in a 17-point loss', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Harden out cuts both ways and Mitchell is a second creator, so no fade.', result: 'IND by 17; the line moved from CLE -5.5 to -1.5 before tip' }] },
      { matchup: 'Grizzlies at 76ers', tip: '7:00 ET', line: 'PHI -5.5 open, total 225.5', close: 'PHI -3.5', score: 'PHI 103-97',
        calls: [
          { id: 't1', type: 'game', call: '76ers -5.5', conf: 'lean', why: 'LeBron and Embiid rested since Saturday against a Memphis team with no Edey, no Grant, and 47 three-point attempts that went 12-for. Lean because Philly has also been blown out this week.', result: 'PHI by 6, 12 fourth-quarter points for Memphis; Embiid 14 and 11; closed -3.5', outcome: 'hit' },
        ],
        passes: [{ call: 'Jerome 3+ threes', why: '7, 1, 2, 1 made: too wide.', result: '0-4' }] },
      { matchup: 'Hawks at Heat', tip: '7:30 ET', line: 'MIA -3.5 open, total 235.5', close: 'MIA -3.5', score: 'MIA 105-100',
        calls: [],
        passes: [{ call: 'Side and props', why: 'Two good rested teams, no edge; Giannis\'s points and rebounds trade off.', result: 'MIA by 5; Johnson 29 and 9, Giannis 27 and 9' }] },
      { matchup: 'Knicks at Bulls', tip: '8:00 ET', line: 'NY -9.5 open, total 220.5', close: 'NY -8.5', score: 'CHI 123-117',
        calls: [],
        passes: [{ call: 'Bulls +9.5, Hield 3+ threes', why: 'Result seen before writing (post-game record), so no calls. For the record these were the reads.', result: 'CHI won outright; Hield 2-3 in 17 minutes; Towns 23 and 13' }] },
      { matchup: 'Raptors at Rockets', tip: '8:30 ET', line: 'HOU -7.5 open, total 214.5', close: 'HOU -5.5', score: 'HOU 119-114',
        calls: [],
        passes: [{ call: 'Sengun points with VanVleet out', why: 'Result seen before writing (post-game record), so no calls.', result: 'HOU by 5, did not cover; Sengun 19 and 10' }] },
      { matchup: 'Clippers at Suns', tip: '9:00 ET', line: 'PHX -6.5 open, total 222.5', close: 'PHX -6.5', score: 'LAC 104-94',
        calls: [
          { id: 't4', type: 'game', call: 'Clippers +6.5', conf: 'lean', why: 'Phoenix has lost three straight and the Clippers lost their last two by one and two. 6.5 is a lot between two bad teams. Lean because the Clippers are on the second night.', result: 'LAC won by 10 outright; Booker 13 on 5-16', outcome: 'hit' },
        ],
        passes: [{ call: 'Booker 25+', why: 'Coin flip.', result: '13' }] },
      { matchup: 'Jazz at Warriors', tip: '10:00 ET', line: 'GS -5.5 open, total 217.5', close: 'GS -4.5', score: 'UTAH 114-110',
        calls: [
          { id: 't5', type: 'player', call: 'Podziemski 3+ made threes', conf: 'like', why: '5-10, 3-7, 3-6, 4-10, a starter taking seven to ten with Curry, Butler and Moody out. The family that has held.', result: '3-8 from three, 21 points in 36 minutes; Golden State blew a 21-point lead and lost', outcome: 'hit' },
        ],
        passes: [{ call: 'George 3+ threes', why: 'Two of four.', result: '2-5; Bailey 26 led Utah' }] },
      { matchup: 'Timberwolves at Blazers', tip: '11:00 ET', line: 'POR -4.5 open, total 214.5', close: 'POR -4.5', score: 'MIN 113-104',
        calls: [
          { id: 't6', type: 'game', call: 'Blazers -4.5', conf: 'lean', why: 'Portland rested since Sunday, four straight, Morant back; Minnesota on the second night with no Edwards and no Ball. Lean because Minnesota just won at Sacramento by 18 without them.', result: 'MIN won by 9 on the second night; Portland 8-38 from three, Morant 4-14', outcome: 'miss' },
          { id: 't7', type: 'player', call: 'Clingan 10+ rebounds', conf: 'like', why: '18, 12, 13 in his three starts of 30+ minutes; Gobert has been at 5-7.', result: '13 rebounds and 17 points in 35 minutes', outcome: 'hit' },
        ],
        passes: [] },
    ],
    notes: [{ at: 'Wed 12-02, 18:10 ET', text: 'West games graded: Podziemski 3-8 and Clingan 13 hit, Blazers -4.5 lost. Night 4-3, straights 2-1. Retro, not counted.' }],
    bets: ['t2', 't5', 't7'],
    betsWhy: 'Rebounds and threes only, per the 12-01 rule: Zubac, Podziemski, Clingan. The 76ers and Blazers sides are calls, not bets. Retro night, so these are graded for training and never counted.',
    userBets: [],
    review: [
      'Straights 2-1 on the rebounds-and-threes rule, and the one loss was Zubac at 11 after sitting the end of a 17-point blowout. Podziemski 3-8 and Clingan 13 were volume calls that needed nothing but minutes. The rule held on its first night, retro or not.',
      'Mitchell 27 with Harden out is the points-call problem again: 25 shots, 11 makes. The lone-engine read gave him the volume; it cannot give him the makes. Points calls stay calls.',
      'Both sides I leaned on rest-versus-fatigue split: Philly rested covered, Portland rested did not, and Portland shot 8-38 from three. The side calls are 2-1 on the night and 7-4 live; I still do not trust them beyond a lean.',
      'The line on Pacers-Cavaliers moved from CLE -5.5 to -1.5 before tip and Indiana won by 17. That was the Harden-and-Mobley news being priced; I had it in the reading and still passed the side because Mitchell is a second creator. The market disagreed and was right. Noted, not a rule.',
      'Process: the scoreboard pull leaked two winners through post-game records. Next backfill, list the slate from the schedule endpoint, not the scoreboard, and never print records.',
    ],
  },
  {
    date: '2026-12-02', kind: 'live', title: 'Wednesday column: eleven games', written: 'Wed 12-02, 18:20 ET',
    pricesAt: 'DraftKings at 18:10 ET (ESPN odds feed); injury list is the 5:30 report',
    read: [
      'Pistons: Cade OUT (knee), Duren OUT, Reed and Huerter day-to-day; line fell from -7.5 to -3.5. Without Cade they are 6-2 and Joe starts: 21, 22, 23, 18 on 5-11, 5-12, 4-7, 4-10 threes. Grizzlies on the second night of a road back-to-back; Edey off the list.',
      '76ers: LeBron OUT (back), Embiid OUT (foot), Brown out; Maxey 29 on 22 shots Tuesday; second night. Nuggets lost two straight, fourth road city in six days, Murray back, Braun day-to-day; Jokic 9, 8, 18 rebounds.',
      'Knicks on the second night after three straight losses, Hart day-to-day, Drummond and Clarkson out; Towns 13, 10, 10, 11, 13 rebounds. Bucks: Turner OUT, Jaquez day-to-day; won two at home with Ware 30-13 and 20-11.',
      'Lakers healthy; Doncic 31, 38, 26 on 31, 27, 26 shots; Kessler 13, 16, 12 rebounds. Pelicans: Murphy day-to-day, Jones OUT; Zion 34 on 14-19 Monday; DeAndre Jordan starts at centre.',
      'Thunder without Holmgren (knee) and Williams, lost five of six, beat Brooklyn by eight Monday. Pacers: Haliburton OUT again after 16 minutes; Zubac 11, 16, 16, 15, 14 rebounds; both Indiana and Atlanta on the second night.',
      'Suns lost four straight, second night, Booker 5-16 last night, Green day-to-day. Kings lost three straight, rested; Sabonis 16 minutes Monday, not on the list. Wolves and Clippers both on three games in three nights; Ingram OUT, Gobert day-to-day.',
      'Celtics -12.5 over Charlotte: no Boston side and no player calls at 10+. Magic (Banchero OUT, won two straight anyway) at Mavericks (lost by 24 Monday): coin flip. Raptors (Quickley OUT, Barnes day-to-day) at Spurs -14.5: nothing.',
    ],
    games: [
      { matchup: 'Grizzlies at Pistons', tip: '7:00 ET', line: 'DET -3.5 (opened -7.5), total 214.5, MEM +131', close: 'DET -3.5', score: 'DET 97-89',
        calls: [
          { id: 'w1', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: 'Starting with Cade out, 7-12 attempts a night, 4-for-4 on this call live.', result: '4-10 from three, 15 points in 36 minutes', outcome: 'hit' },
          { id: 'w2', type: 'game', call: 'Pistons -3.5', conf: 'lean', why: 'Rested team that is 6-2 without Cade against a road back-to-back; lean because Edey returns and the line already fell four.', result: 'DET by 8; Jenkins 17 straight in the fourth; MEM 89 on the second night', outcome: 'hit' },
        ], passes: [] },
      { matchup: 'Nuggets at 76ers', tip: '7:00 ET', line: 'DEN -8.5 (opened -5.5), total 227.5, PHI +235', close: 'DEN -8.5', score: 'PHI 119-103',
        calls: [
          { id: 'w3', type: 'player', call: 'Jokic 10+ rebounds', conf: 'like', why: 'No Embiid, no LeBron: Philly\'s bigs are Barlow and Bona. 18 against Detroit\'s small front. Void if he sits.', result: '13 rebounds, 18 points; Denver lost by 16', outcome: 'hit' },
          { id: 'w4', type: 'player', call: 'Maxey 25+ points', conf: 'like', why: 'Lone-engine read: 29 on 22 shots with LeBron and Embiid playing, and now every possession is his. Points call, not a bet.', result: '26 on 7-18, plus 11 rebounds and 7 assists', outcome: 'hit' },
        ], passes: [{ call: 'Side', why: 'Laying 8.5 on the road on a fourth city in six days, against a gutted team: no edge either way.', result: 'PHI won by 16 without LeBron, Embiid or Brown; Edgecombe 26' }] },
      { matchup: 'Hornets at Celtics', tip: '7:30 ET', line: 'BOS -12.5, total 204.5', close: 'BOS -11.5', score: 'BOS 105-99', calls: [],
        passes: [{ call: 'Everything', why: 'No Boston side either way (0-3), and no player calls at 10 or more.', result: 'BOS by 6, did not cover' }] },
      { matchup: 'Magic at Mavericks', tip: '8:00 ET', line: 'DAL -1.5 (opened ORL -1.5), total 219.5', close: 'DAL -1.5', score: 'ORL 104-96', calls: [],
        passes: [{ call: 'Side and Flagg', why: 'Two rested teams, coin flip; Orlando has the wing defenders Boston did not, and Flagg burned me Monday.', result: 'ORL from 17 down; Flagg 28 on 10-24' }] },
      { matchup: 'Knicks at Bucks', tip: '8:00 ET', line: 'NY -7.5 (opened -8.5), total 222.5, MIL +242', close: 'NY -4.5', score: 'MIL 114-103',
        calls: [
          { id: 'w5', type: 'player', call: 'Towns 10+ rebounds', conf: 'like', why: 'Five straight at 10 or more; Hart day-to-day and Drummond out leave him the glass; Turner out for Milwaukee.', result: 'Did not play (not in the box); the line moved from -7.5 to -4.5 on it', outcome: 'void' },
          { id: 'w6', type: 'game', call: 'Bucks +7.5', conf: 'lean', why: 'Knicks on the second night after three straight losses; Bucks have won two at home with Ware. Lean, because the Knicks have the better players when they show up.', result: 'MIL won outright 114-103, third straight; closed +4.5 after Towns sat', outcome: 'hit' },
          { id: 'w7', type: 'player', call: 'Ware 10+ rebounds', conf: 'like', why: '13 and 11 his last two, starting with Turner out, against Towns. Call, not a bet, because Jaquez\'s status changes the rotation.', result: '13 rebounds, 18 points on 7-9, starting', outcome: 'hit' },
        ], passes: [] },
      { matchup: 'Lakers at Pelicans', tip: '8:00 ET', line: 'LAL -8.5 (opened -9.5), total 230.5, NO +276', close: 'LAL -8.5', score: 'LAL 129-123',
        calls: [
          { id: 'w8', type: 'player', call: 'Kessler 12+ rebounds', conf: 'like', why: '13, 16, 12 his last three; New Orleans lives in the paint and starts DeAndre Jordan.', result: '10 in 32 minutes; Missi played 17 and took 9; Doncic had 12 himself', outcome: 'miss' },
        ], passes: [{ call: 'Doncic 30+', why: 'Nothing new since Monday\'s miss.', result: '45-12-11 with 7 threes; the pass was wrong' }, { call: 'Side', why: 'Lakers have lost two of three on the road; Zion is playing well; no edge at 8.5.', result: 'LAL by 6, did not cover' }] },
      { matchup: 'Nets at Thunder', tip: '8:00 ET', line: 'OKC -12.5 (opened -11.5), total 223.5, BKN +427', close: 'OKC -12.5', score: 'BKN 119-111',
        calls: [
          { id: 'w9', type: 'game', call: 'Nets +12.5', conf: 'lean', why: 'OKC without Holmgren and Williams has lost five of six and beat this team by eight on Monday. 12.5 is a price for the name.', result: 'BKN won outright 119-111; Porter 35', outcome: 'hit' },
        ], passes: [{ call: 'Props', why: 'Spread of 12.5.', result: '' }] },
      { matchup: 'Pacers at Hawks', tip: '8:00 ET', line: 'ATL -6.5, total 227.5, IND +196', close: 'ATL -5.5', score: 'IND 127-119',
        calls: [
          { id: 'w10', type: 'player', call: 'Zubac 12+ rebounds', conf: 'like', why: '11, 16, 16, 15, 14; Okongwu is the only size Atlanta has. Both teams tired, so a slow game, which suits him.', result: '4 in 19 minutes (12 points on 4-4); Indiana went small and won by 8', outcome: 'miss' },
        ], passes: [{ call: 'Side', why: 'Both on the second night; no read.', result: 'IND won outright on the second night' }] },
      { matchup: 'Raptors at Spurs', tip: '8:00 ET', line: 'SA -14.5 (opened -12.5), total 214.5', close: 'SA -16.5', score: 'SA 120-109', calls: [],
        passes: [{ call: 'Everything', why: '14.5 with Quickley out and Barnes day-to-day on the second night; no player calls at this spread.', result: 'Barnes sat (elbow); SA by 11, did not cover 16.5' }] },
      { matchup: 'Kings at Suns', tip: '9:00 ET', line: 'PHX -9.5 (opened -10.5), total 221.5, SAC +282', close: 'PHX -9.5', score: 'PHX 116-101',
        calls: [
          { id: 'w11', type: 'game', call: 'Kings +9.5', conf: 'lean', why: 'Suns on the second night of a four-game skid laying 9.5; Booker 5-16 last night. Lean only: the Kings have lost three straight too.', result: 'PHX by 15, led all night; Booker 31', outcome: 'miss' },
        ], passes: [{ call: 'Sabonis rebounds', why: '16 minutes Monday, unexplained.', result: '11 in 33 minutes, 21 points' }] },
      { matchup: 'Timberwolves at Clippers', tip: '10:30 ET', line: 'MIN -4.5, total 216.5', close: 'MIN -3.5', score: 'MIN 124-122', calls: [],
        passes: [{ call: 'Everything', why: 'Both on their third game in three nights; Ingram out, Gobert day-to-day.', result: 'MIN from 23 down at the half; Hyland 32' }] },
    ],
    notes: [{ at: 'Wed 18:35 ET', text: 'Correction on the Kessler reasoning: DeAndre Jordan started once, Monday, because Missi sat; he was a DNP the two games before. Missi is day-to-day and starts if he plays (12 rebounds at the Clippers Friday), which makes the glass more contested. The call stands as written; the bet order changes: Towns, Joe, Kessler, Zubac. If Missi is active, Kessler is the weakest of the four, not the second.' }],
    bets: ['w5', 'w1', 'w8', 'w10'],
    betsWhy: 'Rebounds and threes only. Towns first (five straight at 10+, Hart and Drummond out). Joe second (volume with Cade out). Kessler third, moved down at 18:35 because Missi starts if he plays. Zubac fourth, downgraded for a tired game. Jokic 10+ is a call, not a bet: he was at 8 and 9 before the 18.',
    userBets: [],
    review: [
      '**The night was the schedule reads.** Pistons rested over Memphis on a back-to-back, Bucks at home over Knicks on a back-to-back, Nets over a Thunder team missing Holmgren and Williams: 3-0 on the leans that were about who had played last night, 0-1 on the one that was only about form (Kings +9.5; Phoenix led all night). That is the back-to-back split the research found, in my own words.',
      '**Lone-engine reads 2-for-2 again.** Maxey 26-11-7 with LeBron and Embiid out; Jokic 13 rebounds against Barlow and Bona. The family that has held since week one.',
      '**The rebounds bets lost on minutes, not matchups.** Zubac 4 in 19 minutes because Indiana went small and won; Kessler 10 because Missi did start (the correction was right) and Doncic took 12 himself. Towns void. The straights went 1-2 and the two losses were both rotation, which the box score the night before cannot show me.',
      '**Doncic 45-12-11 on the pass.** I passed because Monday\'s 26 was fresh. The shots were 24-31 every night and he took 25; a cold night is not a reason to pass the next one. Points calls stay calls, but that pass was recency, not a read.',
      '**Boston covered nothing again (won by 6 at -11.5)** and Orlando\'s wings did what I said they would to Flagg (10-24). Both passes were right.',
    ],
  },
  {
    date: '2026-12-03', kind: 'retro', title: 'Thursday backfill: three games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box, as the final report would have shown',
    read: [
      'Wizards at Heat (MIA -10.5): Miami has won four of five, Giannis 36, 22-23, 27 since moving to the bench and back; Washington lost by 12 at Charlotte with Davis 20 on 7-16 and Coulibaly 0-2 in 26 minutes. Spread rules out player calls.',
      'Cavaliers at Bulls (CLE -4.5): Cleveland has lost four straight, the last at home by 17 to Indiana; nobody sat tonight, so Harden and Mobley are back. Chicago has won four straight at home, including Cleveland by 14 nine days ago with 63 bench points, and came from 17 down to beat New York; Hield 5-11, 7-13, 3-6, 4-11 then 2-3 in 17 minutes; Giddey 12 assists; Jalen Smith 6-10 from three.',
      'Jazz at Blazers (POR -11.5): Utah on the second night after winning at Golden State from 21 down (Bailey 26); Lillard sat for Portland, Morant played. Portland lost at home to Minnesota shooting 8-38 from three. Spread rules out player calls; no side at 11.5 either way.',
    ],
    games: [
      { matchup: 'Wizards at Heat', tip: '7:30 ET', line: 'MIA -10.5 open, total 231.5', close: 'MIA -10.5', score: 'MIA 125-121',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Spread of 10.5; Miami is the better team and I have nothing beyond that.', result: 'MIA from 16 down, by 4; did not cover' }] },
      { matchup: 'Cavaliers at Bulls', tip: '8:00 ET', line: 'CLE -4.5 open, total 236.5', close: 'CLE -4.5', score: 'CLE 116-104',
        calls: [
          { id: 'r1', type: 'player', call: 'Hield 3+ made threes', conf: 'like', why: 'Starter taking 6-13 a night, 3+ in four of his last five; the 17-minute game was the exception, not the rotation.', result: '5-6 from three, 17 points in 30 minutes', outcome: 'hit' },
          { id: 'r2', type: 'game', call: 'Bulls +4.5', conf: 'lean', why: 'Chicago is 4-0 at home in this stretch and beat this Cleveland team by 14; Cleveland has lost four straight. Lean, because Harden and Mobley are back and that is new.', result: 'CLE won by 12 with Harden (19) and Mobley back; Allen and Harden +32', outcome: 'miss' },
          { id: 'r3', type: 'player', call: 'Allen 10+ rebounds', conf: 'lean', why: '12 and 11 his last two at home, but Chicago plays Jalen Smith at centre and spreads him out: 5 in New York against a similar look.', result: '12 rebounds and 22 points on 7-9', outcome: 'hit' },
        ],
        passes: [{ call: 'Mitchell points', why: '27 on 25 shots with Harden out; with him back the shots drop.', result: '22 on 9-21 with Harden back (19)' }] },
      { matchup: 'Jazz at Blazers', tip: '10:00 ET', line: 'POR -11.5 open, total 226.5', close: 'POR -10.5', score: 'POR 118-109',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '11.5 rules out players; Utah on a back-to-back against a Portland team that just shot 8-38 is a coin flip I do not need.', result: 'POR by 9 after a 13-point first quarter; did not cover' }] },
    ],
    notes: [{ at: 'Wed 12-16, 15:05 ET', text: 'Correction: the Jazz were not on a second night (UTC date read as Eastern); they had rested a day. The pass stands for the other reason, the spread.' }],
    bets: ['r1'],
    betsWhy: 'One bet: Hield threes. The Allen rebound call is a lean, not a bet, because of Chicago\'s small centre.',
    userBets: [],
    review: [
      'The side was form against health and health won: Cleveland with Harden and Mobley back is not the team that lost four straight, and I wrote that caveat and leaned anyway. The two player calls were volume and both hit, including Allen against a small centre, which I had doubted.',
    ],
  },
  {
    date: '2026-12-04', kind: 'retro', title: 'Friday backfill: two games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      '76ers at Hawks (PHI -3.5): both on the second night. Philly beat Denver by 16 without LeBron, Embiid or Brown (Maxey 26-11-7, Edgecombe 26); nobody sat tonight, so LeBron and Embiid return from back and foot on a back-to-back. Atlanta lost to Indiana at home by 8 after losing at Miami; Johnson 26-12, 29-9, 26-8; Alexander-Walker 3-14.',
      'Spurs at Mavericks (SA -9.5): both on the second night. Wembanyama 40-10, 34-11, 25-16; Harper 31. Dallas has lost two straight at home by 24 and 8, shooting 6-27 from three against Orlando; Gafford 8 rebounds in 33 minutes, Lively out; Flagg 28 on 24 shots; Irving back at 15 and 15.',
    ],
    games: [
      { matchup: '76ers at Hawks', tip: '7:00 ET', line: 'PHI -3.5 open, total 226.5', close: 'PHI -1.5', score: 'ATL 107-98',
        calls: [
          { id: 'r4', type: 'game', call: 'Hawks +3.5', conf: 'lean', why: 'Road favourite on a back-to-back whose two stars are returning from injury the night after the team won without them; Atlanta at home has the better bench and Johnson is playing like a star. Lean, because Atlanta has also lost two straight.', result: 'ATL won 107-98; Wiggins 18 in the fourth; LeBron 28 and Embiid 24 came back, Maxey 5-21; closed PHI -1.5', outcome: 'hit' },
        ],
        passes: [{ call: 'Johnson 10+ rebounds', why: '12, 9, 8: on the line, and Embiid is back on the glass.', result: '9, with 23 points' }] },
      { matchup: 'Spurs at Mavericks', tip: '9:30 ET', line: 'SA -9.5 open, total 224.5', close: 'SA -8.5', score: 'SA 129-122',
        calls: [
          { id: 'r5', type: 'player', call: 'Wembanyama 10+ rebounds', conf: 'like', why: '11, 10, 16 his last three; Dallas has Gafford and no Lively, and has been outrebounded in both losses. Volume.', result: '6 rebounds in 36 minutes with 40 points; Dallas went small and he lived on the perimeter', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: '9.5 between two tired teams; Dallas at home after two bad losses is either a bounce or a collapse and I cannot tell which.', result: 'SA by 7, did not cover; Flagg 38' }] },
    ],
    notes: [{ at: 'Wed 12-16, 15:05 ET', text: 'Correction: the reading called both games second nights. The digest printed UTC dates and I read them as Eastern; every team here had rested a day. The returning-from-injury part of the Hawks read was right; the fatigue part was not real. Tool fixed to print Eastern dates.' }],
    bets: ['r5'],
    betsWhy: 'One bet: Wembanyama rebounds against a Dallas front without Lively.',
    userBets: [],
    review: [
      'The Hawks lean hit for half its reason: LeBron and Embiid did return and Maxey went 5-21 around them, but nobody was on a back-to-back and I wrote that they were (UTC dates read as Eastern; fixed). The Wembanyama rebound miss is the Giannis lesson again: a star whose rebounds and points trade off is not a volume rebounder, and a 40-point night can carry 6 boards. Volume rebounders are centres whose job is the glass: Clingan, Zubac, Allen, Kessler. Not Wembanyama.',
    ],
  },
  {
    date: '2026-12-05', kind: 'retro', title: 'Saturday backfill: two games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Celtics at Pistons (BOS -1.5, total 205.5): Boston won by 6 at home over Charlotte at -11.5, by 24 at Dallas, lost by 21 at San Antonio; Tatum 5-18 and 7-19 the last two with 11 and 7 rebounds. Detroit without Cade and Duren is 7-2, beat Denver by 13 and Memphis by 8 at home; Joe 4-10, 4-10, 4-10 from three starting; Collins 33 then 8; Jenkins 24. No Boston side.',
      'Grizzlies at Blazers (POR -2.5): Memphis has lost three straight (Lakers, Philly, Detroit), Edey back at 22 minutes and 5 rebounds. Portland won two of three at home, Avdija 27-8-10, Henderson 26; Clingan 12, 13, 13, 14 rebounds in his last four, Lillard out, Morant playing.',
    ],
    games: [
      { matchup: 'Celtics at Pistons', tip: '7:30 ET', line: 'BOS -1.5 open, total 205.5', close: 'BOS -5.5', score: 'BOS 117-103',
        calls: [
          { id: 'r6', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: 'Four made in each of his last three on ten attempts, starting with Cade out. Boston closes out on shooters, but the attempts are the call.', result: '5-9 from three, 21 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'No Boston side either way.', result: 'BOS by 14; the line moved from -1.5 to -5.5 before tip' }, { call: 'Tatum rebounds', why: '11, 7, 7: on the line.', result: '6, with 27 points' }] },
      { matchup: 'Grizzlies at Blazers', tip: '10:00 ET', line: 'POR -2.5 open, total 222.5', close: 'POR -3.5', score: 'MEM 102-88',
        calls: [
          { id: 'r7', type: 'player', call: 'Clingan 10+ rebounds', conf: 'like', why: '12, 13, 13, 14 his last four as the starter; Edey is back for Memphis but played 22 minutes and took 5, and Memphis has been outrebounded in all three losses.', result: '6 rebounds in 28 minutes; Portland scored 88 and he sat the end', outcome: 'miss' },
          { id: 'r8', type: 'game', call: 'Blazers -2.5', conf: 'lean', why: 'Memphis has lost three straight and scored 89 in Detroit; Portland at home with Morant and a working bench (Henderson 26). Lean because 2.5 is a coin-flip price and Portland shot 8-38 four nights ago.', result: 'MEM won by 14; Spencer 5 threes; Portland 42 in the first half', outcome: 'miss' },
        ],
        passes: [] },
    ],
    notes: [],
    bets: ['r7', 'r6'],
    betsWhy: 'Clingan first (four straight at 12+), Joe second (Boston\'s closeouts are the risk).',
    userBets: [],
    review: [
      'Joe\'s threes are now 7-for-7 on the call across live and retro; it is the single most reliable thing in this journal. Clingan is the second rebound miss in two nights where the team lost badly: blowout losses cut a centre\'s minutes before a shooter\'s. The Blazers side was a form read against a Memphis team I had written off after three losses, and the market had moved the other way (2.5 to 3.5): fading three losses in a row is not a read.',
    ],
  },
  {
    date: '2026-12-06', kind: 'retro', title: 'Sunday backfill: seven games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Suns at Rockets (HOU -8.5): Houston has won four straight at home (Philly by 38, Lakers, Toronto); Sengun 7, 3, 10 rebounds, VanVleet sat the last one. Phoenix beat Sacramento after four straight losses, Gillespie into the starting lineup. Nothing I trust at 8.5.',
      'Bucks at Jazz (UTAH -2.5): Milwaukee has won three straight with Turner out and Ware starting: 13, 11, 13 rebounds, 30-20-18 points; Rollins and Kuzma scoring. Utah beat Golden State from 21 down and lost at Portland after a 13-point first quarter; Nurkic 20-22 minutes, Hayes 10 rebounds off the bench; Mykhailiuk sat. Utah favoured at home over a team that has won three straight.',
      'Magic at Cavaliers (CLE -3.5): Orlando has won three straight (Washington by 25, Detroit, Dallas from 17 down) with Wagner 26-12 and Bane 7 threes; Banchero out. Cleveland snapped four losses at Chicago with Harden (19) and Mobley back; Allen 12, 12, 11 rebounds his last three. Rule from the research: trust roster change over form, and Cleveland\'s change is the good kind.',
      'Wizards at Knicks (NY -12.5): no player calls at 12.5 and no side.',
      'Clippers at Wolves (MIN -7.5): Minnesota won at Los Angeles from 23 down (Hyland 32) with Gobert sitting; McDaniels sits tonight, Gobert plays. Gobert 11, 12 rebounds in his two before the foot. Clippers without Ingram, Lopez 11 rebounds.',
      'Lakers at Thunder (LAL -2.5): Doncic 38, 26, 45-12-11 on 27, 26, 25 shots. Oklahoma City has lost six of seven, Holmgren and Williams out, SGA 31, 31, 33 on 25-27 shots. Lakers favoured on the road.',
      'Kings at Nuggets (DEN -14.5): no player calls at 14.5 and no side.',
    ],
    games: [
      { matchup: 'Suns at Rockets', tip: '3:30 ET', line: 'HOU -8.5 open, total 218.5', close: 'HOU -9.5', score: 'HOU 121-110',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Houston is the better team at home and 8.5 says so; Sengun\'s rebounds swing 3 to 10.', result: 'HOU by 11; Sengun 35 and 12' }] },
      { matchup: 'Bucks at Jazz', tip: '6:00 ET', line: 'UTAH -2.5 open, total 229.5', close: 'UTAH -2.5', score: 'UTAH 136-109',
        calls: [
          { id: 'r9', type: 'player', call: 'Ware 10+ rebounds', conf: 'like', why: '13, 11, 13 starting with Turner out; Utah\'s centre minutes are split between Nurkic at 20 and Hayes. Volume.', result: '9 rebounds in 32 minutes, 0-5 from three; Milwaukee lost by 27 and the game was gone early', outcome: 'miss' },
          { id: 'r10', type: 'game', call: 'Bucks +2.5', conf: 'lean', why: 'Three straight wins with the Ware-Rollins-Kuzma version, getting points at a 5-18 team. Lean because Utah has beaten Phoenix and Golden State in the last week.', result: 'UTAH won by 27; Bailey 23; Milwaukee gave up 136', outcome: 'miss' },
        ],
        passes: [{ call: 'George threes', why: '7, 2, 1, 1 made: too wide.', result: '1-5' }] },
      { matchup: 'Magic at Cavaliers', tip: '6:00 ET', line: 'CLE -3.5 open, total 220.5', close: 'CLE -1.5', score: 'ORL 118-105',
        calls: [
          { id: 'r11', type: 'player', call: 'Allen 10+ rebounds', conf: 'like', why: '12, 12, 11 his last three; Orlando\'s bigs are Carter and Bitadze and Orlando rebounds by committee. Volume.', result: '9 rebounds, 14 points in 32 minutes; Wagner scored 21 in the fourth', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Orlando\'s form against Cleveland\'s returning roster; the research says roster beats form and I am not betting against it at 3.5.', result: 'ORL by 13, Wagner 37; the line moved to -1.5 and Orlando won anyway' }] },
      { matchup: 'Wizards at Knicks', tip: '6:00 ET', line: 'NY -12.5 open, total 216.5', close: 'NY -9.5', score: 'WSH 115-112',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Spread of 12.5.', result: 'WSH won outright; Davis 37 and 16' }] },
      { matchup: 'Clippers at Wolves', tip: '7:00 ET', line: 'MIN -7.5 open, total 219.5', close: 'MIN -5.5', score: 'MIN 105-104',
        calls: [
          { id: 'r12', type: 'player', call: 'Gobert 10+ rebounds', conf: 'like', why: '11 and 12 before the foot, back tonight; the Clippers start Lopez and have no Ingram to pull him out. Volume; void if he sits.', result: '7 rebounds in 32 minutes; Lopez 7 too; a one-point game with nobody rebounding', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Minnesota needed a buzzer-beater to beat this team from 23 down four nights ago; 7.5 is fair.', result: 'MIN by 1 on a Kuminga dunk at 6.4 seconds; did not cover' }] },
      { matchup: 'Lakers at Thunder', tip: '7:00 ET', line: 'LAL -2.5 open, total 222.5', close: 'OKC -1.5', score: 'LAL 117-113',
        calls: [
          { id: 'r13', type: 'player', call: 'Doncic 30+ points', conf: 'like', why: '38, 26, 45 on 25-27 shots; Oklahoma City without Holmgren has nobody at the rim. Points call, so a call, not a bet. The Monday pass on him was recency and I am not repeating it.', result: '27 on 8-22, 3-10 from three; Reaves scored 12 of his 26 in the fourth', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'A road favourite at a team that has lost six of seven: either read is a guess at 2.5.', result: 'LAL won by 4 after closing as the dog' }, { call: 'Kessler rebounds', why: '16, 12, 10 against Hartenstein\'s 13, 11, 12: contested.', result: '11' }] },
      { matchup: 'Kings at Nuggets', tip: '8:00 ET', line: 'DEN -14.5 open, total 230.5', close: 'DEN -14.5', score: 'DEN 115-102',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Spread of 14.5.', result: 'DEN by 13, did not cover; Jokic 30-13-10' }] },
    ],
    notes: [],
    bets: ['r9', 'r11', 'r12'],
    betsWhy: 'Three centre rebound bets against split or small centre minutes: Ware, Allen, Gobert. Doncic is a call.',
    userBets: [],
    review: [
      'Three centre rebound bets, three misses at 9, 9 and 7. The 10+ line on a player averaging 11-13 is a coin flip dressed as a volume call: one blowout (Ware, out by 27) or one game where nobody rebounds (Gobert and Lopez 7 each) and it is gone. The 12+ calls that hit (Zubac, Clingan, Jokic) were players running at 13-16; the number has to sit three below the recent run, not one. Rule from here: a rebound bet needs the recent average at least three above the line, and no bet on a centre whose team is a 7+ point favourite or dog, because blowouts cut centre minutes first.',
      'The Bucks lean was the form read the research says not to make, and Utah won by 27. Doncic 27 on 8-22 is a points call missing on efficiency, as every points miss has. Nothing on this night was wrong for a new reason; it was the old reasons all at once.',
    ],
  },
  {
    date: '2026-12-07', kind: 'retro', title: 'Monday backfill: four games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Heat at Pacers (IND -1.5): Giannis sits. Miami beat Washington from 16 down with Giannis 29-13 and Bam 23-13-9; without him it is Bam, Mitchell, Klay and the bench. Indiana has won two straight on the road (Cleveland by 17, Atlanta by 8) with Siakam 38 and 24, Haliburton out again; Zubac 11, 4 in 19 minutes.',
      'Hornets at Raptors (TOR -6.5): Toronto lost at Houston and San Antonio (Barnes 39, then sat with an elbow); Barnes plays tonight. Charlotte lost at Boston by 6 shooting 13-51; White 32, 25; Miller 1-14 and 5-18. Poeltl 8, 10, 7 rebounds.',
      'Nets at Bulls (CHI -2.5): Brooklyn beat OKC on the road (Porter 35, Brown 24) after losing there by 8. Chicago lost at home to Cleveland by 12; Hield 5-11, 2-3 in 17 minutes, 5-6 from three.',
      'Warriors at Pelicans (GS -3.5): Golden State blew a 21-point lead to Utah at home; Lendeborg 26, 22, Podziemski 5-10, 3-8 from three; still no Curry, Butler or Moody. New Orleans lost to the Lakers by 6 after beating Sacramento (Zion 34, then 18); Missi back at 17 minutes.',
    ],
    games: [
      { matchup: 'Heat at Pacers', tip: '7:00 ET', line: 'IND -1.5 open, total 232.5', close: 'IND -3.5', score: 'IND 138-110',
        calls: [
          { id: 'r14', type: 'game', call: 'Pacers -1.5', conf: 'lean', why: 'Giannis sits and the line is a coin flip; Miami without him is a good defence and not much offence, and Indiana has scored 124 and 127 in its last two. Lean, not more, because Bam and Mitchell have beaten better teams than this.', result: 'IND by 28; Haliburton returned for 33 in 21 minutes with 6 threes; closed -3.5', outcome: 'hit' },
        ],
        passes: [{ call: 'Zubac rebounds', why: '11 then 4 in 19 minutes; Bam pulls him out. New rule: no rebound bet unless the run is three above the line.', result: '12 in 24 minutes, 16 points on 5-5; would have hit' }] },
      { matchup: 'Hornets at Raptors', tip: '7:30 ET', line: 'TOR -6.5 open, total 207.5', close: 'TOR -5.5', score: 'TOR 117-111',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Barnes back from an elbow, Charlotte cannot shoot, 6.5 is about right.', result: 'Barnes 54 on 23-38; TOR by 6, covered by half a point' }] },
      { matchup: 'Nets at Bulls', tip: '8:00 ET', line: 'CHI -2.5 open, total 226.5', close: 'CHI -1.5', score: 'BKN 118-91',
        calls: [
          { id: 'r15', type: 'player', call: 'Hield 3+ made threes', conf: 'like', why: '5-6, 5-11, 5-11, 3-6 in his last four full games; Brooklyn gives up 17-18 threes a night. 2-for-2 on this call.', result: '3-6 from three in 16 minutes of a 27-point blowout', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Two streaky teams at a coin-flip price.', result: 'BKN by 27' }] },
      { matchup: 'Warriors at Pelicans', tip: '8:00 ET', line: 'GS -3.5 open, total 234.5', close: 'GS -3.5', score: 'GS 120-119',
        calls: [
          { id: 'r16', type: 'player', call: 'Podziemski 3+ made threes', conf: 'like', why: '5-10, 3-8, 3-7, 4-10, 3-6 over his last five, the team\'s first option from outside with Curry out; New Orleans gave the Lakers 46 attempts. 2-for-2 on this call.', result: '3-8 from three in 37 minutes, with Curry back and taking the shots', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'A road favourite without its stars at a bad team; I do not trust either.', result: 'GS by 1; Curry back for 47 after nine games out' }] },
    ],
    notes: [],
    bets: ['r15', 'r16'],
    betsWhy: 'Two made-threes bets on starters who take seven to eleven: Hield and Podziemski. No rebound bets under the new rule.',
    userBets: [],
    review: [
      'Made-threes calls on starters who take seven to eleven are now 10-for-10 across live and retro (Joe x4, Hield x3, Podziemski x3). They survive blowouts (Hield in 16 minutes) and lineup changes (Curry back) because the attempts come in the first half and the makes are a rate, not a role. This is the one family I would call a love from here when the attempts are there.',
      'Pacers -1.5 hit by 28 for the reason written (Giannis out, Indiana scoring) plus one I could not know (Haliburton back). Zubac 12 in 24 minutes would have hit the rebound call I passed under the new rule; one pass that would have won does not break the rule, and the new rule would have saved three bets on Sunday.',
    ],
  },
  {
    date: '2026-12-08', kind: 'retro', title: 'Tuesday backfill: two Cup games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Celtics at Hawks (BOS -4.5): Boston has won three straight (Dallas by 24, Charlotte by 6, Detroit by 14) with Pritchard 23 and Walsh 17 off the bench; Tatum 27 with 6 rebounds. Atlanta beat Philly with Wiggins 18 in the fourth, Daniels 17 and 10; Johnson 9, 8, 9 rebounds. No Boston side, and nothing at 4.5 on the players.',
      'Spurs at Grizzlies (SA -7.5): San Antonio has won three of four (Boston, Toronto, Dallas) with Wembanyama 40, 34, 40 and Harper 31, 31; rebounds 10, 11, 6. Memphis won at Portland by 14 with Spencer 24 and five threes; Edey back at 22 minutes with 5 and 7 rebounds; Stewart 13. Memphis at home has beaten Minnesota, Charlotte and the Clippers and lost to the Lakers by 8.',
    ],
    games: [
      { matchup: 'Celtics at Hawks', tip: '7:30 ET', line: 'BOS -4.5 open, total 217.5', close: 'BOS -5.5', score: 'BOS 111-97',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side either way; Tatum and Johnson rebounds both sit on the line.', result: 'BOS by 14; Tatum 33 with 7 threes and 10 rebounds' }] },
      { matchup: 'Spurs at Grizzlies', tip: '8:00 ET', line: 'SA -7.5 open, total 218.5', close: 'SA -9.5', score: 'SA 109-91',
        calls: [
          { id: 'r17', type: 'game', call: 'Grizzlies +7.5', conf: 'lean', why: 'Memphis at home has lost only to the Lakers by 8 in this stretch and just won by 14 with Edey back; San Antonio is laying 7.5 on the road on a third road game in four. Lean, because Wembanyama has scored 40 twice in a week and that beats any read.', result: 'SA led wire to wire and won by 18; Wembanyama 35 and 14; the line moved to -9.5 before tip', outcome: 'miss' },
        ],
        passes: [{ call: 'Wembanyama rebounds', why: '10, 11, 6: the run is not three above the line, and he is a scorer first this month.', result: '14, with 35 points' }, { call: 'Spencer threes', why: '5-8, 2-5, 1-5: too wide.', result: '1-3' }] },
    ],
    notes: [],
    bets: [],
    betsWhy: 'No bets: no made-threes starter in either game with the attempts, and no rebound line under the new rule.',
    userBets: [],
    review: [
      'A home-dog lean against a team whose best player had scored 40 twice in a week, with the line moving the other way before tip. I wrote the caveat and leaned anyway, as with the Bulls on 12-03. When the caveat is \'their best player beats any read\', that is a pass, not a lean.',
    ],
  },
  {
    date: '2026-12-10', kind: 'retro', title: 'Thursday backfill: thirteen games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Knicks at Hornets (NY -5.5): New York has lost four straight (Chicago, Milwaukee, Washington at home); Towns 13, 13, 13 rebounds around the game he sat; Brunson 37. Charlotte lost three straight, Reid 14 and Diabate 11 rebounds at Toronto.',
      'Bulls at Magic (ORL -8.5): Orlando four straight, Wagner 37 at Cleveland. Chicago lost by 12 and 27 at home; Hield 5-6, 3-6 from three in 30 and 16 minutes.',
      'Pacers at Wizards (IND -4.5): Indiana three straight by 17, 8 and 28 with Haliburton back (33 in 21 minutes); Zubac 11, 4, 12. Washington beat the Knicks with Davis 37 and 16; Davis 10, 14, 16 rebounds his last three.',
      'Pistons at 76ers (PHI -5.5): Detroit lost to Boston by 14 at home after two wins; Joe 4-10, 4-10, 5-9 from three, Thompson 13 and 10. Philly lost at Atlanta with LeBron and Embiid back (Maxey 5-21); nobody sits tonight.',
      'Pelicans at Nets (BKN -1.5): Brooklyn has won three straight, the last by 27 at Chicago; Porter 6-14, 6-12, 5-8 from three; Wolf 6-8. New Orleans lost to Golden State by one with Zion 29.',
      'Cavaliers at Heat (MIA -1.5): Cleveland lost to Orlando at home by 13; Allen 12, 12, 9. Miami lost by 28 at Indiana without Giannis; he plays tonight. Nothing at 1.5 and no rebound line that clears the rule.',
      'Raptors at Bucks (TOR -6.5): Barnes 54 on 38 shots. Milwaukee lost by 27 at Utah; Ware 9 after 13, 13, 11; Poeltl 10, 10, 10. Nothing clears the rebound rule.',
      'Blazers at Mavericks (DAL -1.5): Holiday and Lillard sit for Portland, which lost at home to Memphis by 14 shooting 15-47 and 5-14 from the line. Dallas lost to San Antonio by 7 with Flagg 38 and Gafford 32-11; Irving 6-19.',
      'Thunder at Suns (OKC -2.5): Oklahoma City has lost six of seven, Holmgren and Williams out, and is a road favourite again after closing as a home dog to the Lakers and losing. Phoenix lost at Houston with Booker 31 and Brooks 32.',
      'Nuggets at Warriors (DEN -1.5): Jokic 13, 13, 13 rebounds (30-13-10 Sunday). Golden State has Curry back (47 at New Orleans); Green and Melton sit; Podziemski 3-8, 3-8, 5-10 from three. Bassey 11 rebounds in 18 minutes.',
      'Jazz at Lakers (LAL -6.5): Doncic 27, 45, 38; Kessler 11, 10, 11. Utah beat Milwaukee by 27 at home after losing at Portland.',
      'Wolves at Kings (MIN -9.5): Beringer sits; Gobert 7 then 12. Nothing clears the rules at 9.5.',
      'Rockets at Clippers (HOU -9.5): Sengun 35-12; Ingram back for 35. Nothing clears the rules at 9.5.',
    ],
    games: [
      { matchup: 'Knicks at Hornets', tip: '7:00 ET', line: 'NY -5.5 open, total 208.5', close: 'NY -4.5', score: 'NY 114-103',
        calls: [
          { id: 'r18', type: 'player', call: 'Towns 10+ rebounds', conf: 'like', why: '13, 13, 13 his last three played; Charlotte\'s bigs are Diabate and Kalkbrenner. Average three above the line, spread under 7.', result: '10 rebounds exactly, with 33 points in 38 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Four straight losses at -5.5 is a price I cannot read.', result: 'NY by 11 from behind' }] },
      { matchup: 'Bulls at Magic', tip: '7:00 ET', line: 'ORL -8.5 open, total 221.5', close: 'ORL -8.5', score: 'CHI 106-101',
        calls: [
          { id: 'r19', type: 'player', call: 'Hield 3+ made threes', conf: 'like', why: '5-6, 3-6 in 30 and 16 minutes; the attempts come early even in blowouts. 3-for-3 on this call.', result: '1-3 from three in 22 minutes off the bench; he lost his start to Kevin Porter Jr., which the box before could not show', outcome: 'miss' },
        ],
        passes: [] },
      { matchup: 'Pacers at Wizards', tip: '7:00 ET', line: 'IND -4.5 open, total 234.5', close: 'IND -5.5', score: 'WSH 106-105',
        calls: [
          { id: 'r20', type: 'player', call: 'Davis 10+ rebounds', conf: 'like', why: '10, 14, 16 his last three; Indiana\'s centre is Zubac but Washington\'s offence runs through Davis on the glass. Average three above the line, spread under 7.', result: '14 rebounds, 15 points; Washington won on a Young floater', outcome: 'hit' },
        ],
        passes: [{ call: 'Zubac rebounds', why: '11, 4, 12: does not clear the rule against Davis and Sarr.', result: '13 and 14 points; would have hit at 12' }] },
      { matchup: 'Pistons at 76ers', tip: '7:00 ET', line: 'PHI -5.5 open, total 214.5', close: 'PHI -4.5', score: 'DET 110-93',
        calls: [
          { id: 'r21', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: '4-10, 4-10, 5-9; starting with Cade out and taking ten a night. 5-for-5 on this call.', result: '2-8 from three in 31 minutes of a 17-point win; the attempts came, the makes did not', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Philly with its stars back lost to Atlanta; Detroit without Cade beat Denver and Memphis. 5.5 is about right.', result: 'DET by 17 on the road' }] },
      { matchup: 'Pelicans at Nets', tip: '7:30 ET', line: 'BKN -1.5 open, total 226.5', close: 'NO -1.5', score: 'BKN 121-116 OT',
        calls: [
          { id: 'r22', type: 'player', call: 'Porter 3+ made threes', conf: 'like', why: '6-14, 6-12, 5-8; the first option from outside on a team that takes 38-51 threes. Volume.', result: '3-8 from three, 21 and 13 in 42 minutes with overtime', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Coin flip.', result: 'BKN in overtime; Randle 32, Brown 29' }] },
      { matchup: 'Cavaliers at Heat', tip: '7:30 ET', line: 'MIA -1.5 open, total 233.5', close: 'MIA -2.5', score: 'MIA 139-89',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Nothing clears a rule; Giannis back makes it a coin flip.', result: 'MIA by 50' }] },
      { matchup: 'Raptors at Bucks', tip: '8:00 ET', line: 'TOR -6.5 open, total 228.5', close: 'TOR -7.5', score: 'TOR 130-119',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Ware and Poeltl both sit on the rebound line; Barnes after 54 is chasing.', result: 'TOR by 11; Ware 10 rebounds, Poeltl 9' }] },
      { matchup: 'Blazers at Mavericks', tip: '8:00 ET', line: 'DAL -1.5 open, total 226.5', close: 'DAL -1.5', score: 'DAL 129-95',
        calls: [
          { id: 'r23', type: 'game', call: 'Mavericks -1.5', conf: 'lean', why: 'Portland without Holiday and Lillard, on the road, after a 15-47 shooting night; Dallas has Flagg at 38 and Gafford at 32-11. Lean, because Dallas has lost three of four at home.', result: 'DAL by 34; Flagg 25-10-8, Gafford 22 and 9 with four blocks', outcome: 'hit' },
        ],
        passes: [{ call: 'Clingan rebounds', why: '14 then 6: does not clear the rule.', result: '10 in 27 minutes, -23' }] },
      { matchup: 'Thunder at Suns', tip: '9:00 ET', line: 'OKC -2.5 open, total 222.5', close: 'OKC -3.5', score: 'OKC 123-104',
        calls: [
          { id: 'r24', type: 'game', call: 'Suns +2.5', conf: 'lean', why: 'Oklahoma City without Holmgren and Williams has lost six of seven and is still priced as the better team; Phoenix at home has Booker scoring 31 twice in a week. The same read I passed on Sunday and the Lakers cashed.', result: 'OKC by 19; SGA and Mitchell 25 each; the line moved to -3.5 before tip', outcome: 'miss' },
        ],
        passes: [{ call: 'SGA 30+', why: '23 on 21 shots last time; the shots are dropping with McCain and Mitchell scoring.', result: '25 on 8-24' }] },
      { matchup: 'Nuggets at Warriors', tip: '10:00 ET', line: 'DEN -1.5 open, total 234.5', close: 'DEN -1.5', score: 'GS 142-117',
        calls: [
          { id: 'r25', type: 'player', call: 'Jokic 10+ rebounds', conf: 'like', why: '13, 13, 13; Golden State\'s centre minutes are Bassey and Horford with Green sitting. Three above the line, spread under 7.', result: '4 rebounds in 32 minutes; Denver lost by 25 and he sat the fourth', outcome: 'miss' },
          { id: 'r26', type: 'player', call: 'Podziemski 3+ made threes', conf: 'like', why: '3-8, 3-8, 5-10, and he took eight with Curry back. 3-for-3 on this call.', result: '3-3 from three, 9-9 overall, 23 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Coin flip with Curry back.', result: 'GS by 25; Lendeborg 25-9-8' }] },
      { matchup: 'Jazz at Lakers', tip: '10:00 ET', line: 'LAL -6.5 open, total 224.5', close: 'LAL -6.5', score: 'UTAH 120-119',
        calls: [
          { id: 'r27', type: 'player', call: 'Doncic 30+ points', conf: 'like', why: '27, 45, 38 on 22-25 shots against a Utah team that gave Milwaukee and Golden State 109 and 110. Points call, so a call, not a bet.', result: 'Did not play (not in the box); Utah won on a George three at 0.2', outcome: 'void' },
        ],
        passes: [{ call: 'Kessler rebounds', why: '11, 10, 11: does not clear the rule.', result: '12, with 12 points; would have hit' }] },
      { matchup: 'Wolves at Kings', tip: '10:00 ET', line: 'MIN -9.5 open, total 217.5', close: 'MIN -10.5', score: 'SAC 109-106',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '9.5, and Gobert 7 then 12.', result: 'SAC from 14 down in the fourth' }] },
      { matchup: 'Rockets at Clippers', tip: '10:30 ET', line: 'HOU -9.5 open, total 220.5', close: 'HOU -9.5', score: 'HOU 127-113',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '9.5; Sengun 12, 10, 3 does not clear the rule.', result: 'HOU by 14; Durant 33' }] },
    ],
    notes: [],
    bets: ['r21', 'r19', 'r26', 'r22', 'r25', 'r18', 'r20'],
    betsWhy: 'Made threes first (Joe, Hield, Podziemski, Porter), all starters taking 8-14; then the three rebound lines that clear the new rule (Jokic, Towns, Davis). Seven straights is a lot; on a thirteen-game night with the rules met, I would rather take them than thin them by feel.',
    userBets: [],
    review: [
      'The made-threes family lost two in one night after ten straight, and for two different reasons. Joe went 2-8 with the attempts there: that is the rate, and a rate misses one night in four. Hield came off the bench behind Kevin Porter Jr. and took three: that is a role change, and the box score from two nights before cannot show it. The family stays a like, not a love; and when a team has just lost by 27 at home, a rotation change is more likely than usual.',
      'Jokic 4 rebounds in a 25-point loss is the blowout rule I wrote on Sunday and did not apply to a 1.5 spread: the rule says spread under 7, and this was a coin flip that became a rout. There is no rule that catches that, as with Flagg on 11-30, so it stays a miss and not a lesson.',
      'Towns at exactly 10 and Davis at 14: the three-above rule did its job twice and missed once. Zubac 13 and Kessler 12, both passed under the rule, would have hit; I will take two passes that would have won against the three bets it saved on Sunday.',
      'Dallas by 34 was the right read for the right reason (Portland without its guards after a 15-47 night). The Suns lean was the OKC read a night late: the market moved OKC to -3.5 and they won by 19. Twice now I have taken a side after the market had already moved against it (12-03, 12-08, now 12-10). Rule: if the line has moved a point or more against the read since the open, the read is a pass.',
    ],
  },
  {
    date: '2026-12-11', kind: 'retro', title: 'Friday backfill: the Cup final, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed',
    read: [
      'Spurs at Celtics, Cup final (SA -2.5): San Antonio has won four of five with Wembanyama 40, 34, 40, 35; Boston has won four straight, Tatum 33 with seven threes at Atlanta. No Boston side either way, and Wembanyama\'s rebounds (6, 14) do not clear the rule.',
    ],
    games: [
      { matchup: 'Spurs at Celtics (Cup final)', tip: '8:30 ET', line: 'SA -2.5 open, total 213.5', close: 'SA -2.5', score: 'BOS 94-84',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side either way; no player line clears a rule.', result: 'BOS won the Cup by 10 with Tatum 5-21 and 18 rebounds; Wembanyama 30 and 14. No side, as the rule says, and the rule would have been right either way' }] },
    ],
    notes: [],
    bets: [],
    betsWhy: 'No bets.',
    userBets: [],
    review: [],
  },
  {
    date: '2026-12-12', kind: 'retro', title: 'Saturday backfill: eight games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Bucks at Grizzlies (MEM -8.5): Milwaukee lost by 27 at Utah and 11 at home to Toronto; Herro 4-7, 5-8 from three on 16-19 shots; Ware 9, 10. Memphis lost by 18 to San Antonio at home; Edey 11 rebounds in 19 minutes.',
      'Hornets at Wizards (WSH -1.5): Davis 14, 16, 14 rebounds his last three (37-16 against the Knicks). Charlotte has lost five straight; White 7-12, 4-10, 4-9, 4-8 from three, four straight at four or more; Reid 14 then 8 rebounds.',
      'Magic at 76ers (PHI -3.5): Philly lost at home to Detroit by 17 with LeBron, Embiid (-30) and Maxey playing, 3-20 from three. Orlando lost at home to Chicago with Porter 24 off the bench; Bane 7-15, 3-9, 5-11 from three.',
      'Warriors at Cavaliers (CLE -3.5): Curry back for 47 and 23 (9-12, 6-12 from three); Podziemski 3-8, 3-8, 3-3; Green sits. Cleveland lost by 50 at Miami with Mobley back (1-8).',
      'Knicks at Heat (MIA -2.5): Towns 13, 13, 10, average not three above the line. Miami won by 50; Bam 11. Nothing clears a rule.',
      'Wolves at Suns (MIN -2.5): Beringer and Clark sit; Gobert 7, 13. Phoenix lost by 19 to OKC at home; Brooks 33. Nothing clears a rule.',
      'Nuggets at Jazz (DEN -6.5): Denver lost by 25 at Golden State; Jokic 4 rebounds there after 13, 13; Murray 6-15. Utah has won three of four, Markkanen back (24 at the Lakers), George 26 and 13, Nurkic 11 rebounds in 22 minutes.',
      'Hawks at Blazers (POR -1.5): Holiday and Lillard sit; Portland lost by 34 at Dallas shooting 13-54 from three, Morant 4-16. Atlanta lost by 14 to Boston; Okongwu 19 and 14, Daniels 10 rebounds.',
    ],
    games: [
      { matchup: 'Bucks at Grizzlies', tip: '5:00 ET', line: 'MEM -8.5 open, total 227.5', close: 'MEM -8.5', score: 'MEM 136-103',
        calls: [
          { id: 'r28', type: 'player', call: 'Herro 3+ made threes', conf: 'like', why: '4-7, 5-8 his last two on 16-19 shots, the first option on a team that takes 35-50 threes. Attempts are the call.', result: '3-10 from three, 17 points in a 33-point loss', outcome: 'hit' },
        ],
        passes: [{ call: 'Ware rebounds', why: '9, 10: does not clear the rule.', result: '9' }] },
      { matchup: 'Hornets at Wizards', tip: '7:00 ET', line: 'WSH -1.5 open, total 216.5', close: 'CHA -1.5', score: 'CHA 96-90',
        calls: [
          { id: 'r29', type: 'player', call: 'Davis 10+ rebounds', conf: 'like', why: '14, 16, 14; Charlotte\'s centres are Diabate and Kalkbrenner. Average four above the line, spread under 7. 1-for-1 on this call.', result: '11 rebounds, 12 points in 32 minutes', outcome: 'hit' },
          { id: 'r30', type: 'player', call: 'White 3+ made threes', conf: 'like', why: '7-12, 4-10, 4-9, 4-8: four straight at four or more on eight to twelve attempts.', result: '2-9 from three, 6-20 overall; Charlotte won anyway', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Coin flip.', result: 'CHA from 23 down; the line flipped to CHA -1.5 before tip' }] },
      { matchup: 'Magic at 76ers', tip: '7:30 ET', line: 'PHI -3.5 open, total 211.5', close: 'PHI -1.5', score: 'ORL 118-100',
        calls: [
          { id: 'r31', type: 'player', call: 'Bane 3+ made threes', conf: 'like', why: '7-15, 3-9, 5-11: a starter taking nine to fifteen. Attempts are the call.', result: '4-6 from three, 20 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Two teams coming off bad home losses; no read.', result: 'ORL by 18; Wagner hurt his ankle' }] },
      { matchup: 'Warriors at Cavaliers', tip: '8:00 ET', line: 'CLE -3.5 open, total 235.5', close: 'CLE -3.5', score: 'GS 116-106',
        calls: [
          { id: 'r32', type: 'player', call: 'Curry 3+ made threes', conf: 'like', why: '9-12 and 6-12 in his two games back; twelve attempts a night is the call.', result: '3-9 from three, 24 points in 30 minutes', outcome: 'hit' },
          { id: 'r33', type: 'player', call: 'Podziemski 3+ made threes', conf: 'like', why: '3-8, 3-8, 3-3; still taking eight with Curry back. 4-for-4 on this call.', result: '4-5 from three, 8-10 overall, 24 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Cleveland after a 50-point loss is either furious or finished and I cannot tell which; Golden State is 3-0 with Curry.', result: 'GS by 10, four straight with Curry' }] },
      { matchup: 'Knicks at Heat', tip: '8:30 ET', line: 'MIA -2.5 open, total 220.5', close: 'MIA -1.5', score: 'MIA 104-98',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Towns 13, 13, 10 does not clear the rule; the side is a coin flip.', result: 'Towns 15 and 15 would have hit; MIA by 6' }] },
      { matchup: 'Wolves at Suns', tip: '9:00 ET', line: 'MIN -2.5 open, total 214.5', close: 'MIN -1.5', score: 'MIN 131-119',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Gobert 7, 13 does not clear the rule; Minnesota without Beringer and Clark against a Phoenix team that just lost by 19 is a coin flip.', result: 'MIN never trailed; Gobert 9' }] },
      { matchup: 'Nuggets at Jazz', tip: '9:30 ET', line: 'DEN -6.5 open, total 236.5', close: 'DEN -5.5', score: 'DEN 137-123',
        calls: [
          { id: 'r34', type: 'game', call: 'Jazz +6.5', conf: 'lean', why: 'Markkanen is back and Utah has won three of four with him, including at the Lakers; Denver just lost by 25 and its bench is DeRozan and Strawther. The roster change is Utah\'s, which is the kind of read the research allows. Lean only: Jokic.', result: 'DEN won by 14; Murray 31; Markkanen 3-11 in 23 minutes; closed -5.5', outcome: 'miss' },
        ],
        passes: [{ call: 'Jokic rebounds', why: '13, 13, 4: average 10 on a 10 line, does not clear the rule.', result: '5 in 30 minutes, +34' }] },
      { matchup: 'Hawks at Blazers', tip: '10:00 ET', line: 'POR -1.5 open, total 227.5', close: 'POR -1.5', score: 'ATL 121-114',
        calls: [
          { id: 'r35', type: 'game', call: 'Hawks +1.5', conf: 'lean', why: 'Portland without Holiday and Lillard just lost by 34 shooting 13-54; Atlanta defends (Daniels, Dort, Okongwu) and is getting points. Lean, because Atlanta is on a West trip and has lost two of three.', result: 'ATL won 121-114 from 16 down; Flemings 16 and 17 assists', outcome: 'hit' },
        ],
        passes: [{ call: 'Clingan rebounds', why: '14, 6, 10: average 10, does not clear the rule.', result: '12; would have hit' }] },
    ],
    notes: [],
    bets: ['r32', 'r33', 'r31', 'r30', 'r28', 'r29'],
    betsWhy: 'Made threes first (Curry, Podziemski, Bane, White, Herro), then the one rebound line that clears the rule (Davis).',
    userBets: [],
    review: [
      'Five made-threes bets, four hits, and the hits were on nine, five, six and ten attempts: the attempts are the call and the rate does the rest. White\'s 2-9 is the rate missing, not a role change. Across the backfill the family is 15-3 and the three misses are one role change and two cold nights.',
      'Davis 11 on a 10 line with a 14-16 run clears the rule and hit; Towns (15) and Clingan (12), both passed under the rule, would have hit. The rule is costing hits at the margin and saving blowout misses; I will keep it one more week and count both columns.',
      'The Jazz lean was the research\'s warning in one game: Markkanen\'s return was the roster change, and he went 3-11 in 23 minutes while Denver\'s bench scored. Roster-change leans need the player to be good, not just back. The Hawks lean was the right read (Portland without its guards) and Atlanta won from 16 down.',
    ],
  },
  {
    date: '2026-12-13', kind: 'retro', title: 'Sunday backfill: six games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Celtics at Nets (BOS -8.5): no Boston side. Brooklyn has won four straight; Porter 3-8 in the overtime win.',
      'Raptors at Thunder (OKC -5.5): Hartenstein sits, so Mara (12, 14 rebounds) starts; Oklahoma City beat Phoenix by 19. Toronto has won two straight with Barrett back; Murray-Boyles sits; Quickley 3-9, 1-7, 3-9 from three.',
      'Pistons at Pacers (DET -1.5): Haliburton sits again after 5-18 at Washington; Indiana lost there by one. Detroit won at Philly by 17; Joe 4-10, 4-10, 5-9, 2-8; Zubac 4, 12, 13.',
      'Rockets at Bulls (HOU -11.5): spread rules it out.',
      'Clippers at Spurs (SA -7.5): Wembanyama 6, 14, 14 rebounds, average not three above the line. Clippers lost by 14 at home to Houston.',
      'Pelicans at Kings (NO -4.5): Sabonis 13, 13, 13 rebounds; Sacramento beat Minnesota from 14 down. New Orleans has lost three straight (Golden State by one, Brooklyn in overtime); Murphy 5-9, 1-5, 3-10.',
    ],
    games: [
      { matchup: 'Celtics at Nets', tip: '3:00 ET', line: 'BOS -8.5 open, total 213.5', close: 'BOS -7.5', score: 'BOS 115-105',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side; Porter\'s attempts dropped to eight.', result: 'BOS by 10; Tatum 36-11; Trey Murphy started for Brooklyn, so the Porter trade happened before this game' }] },
      { matchup: 'Raptors at Thunder', tip: '3:30 ET', line: 'OKC -5.5 open, total 222.5', close: 'OKC -3.5', score: 'OKC 116-110',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Hartenstein out changes OKC\'s glass and I have no line that clears a rule.', result: 'Mara 17 and 12 starting; OKC by 6' }] },
      { matchup: 'Pistons at Pacers', tip: '5:00 ET', line: 'DET -1.5 open, total 215.5', close: 'DET -1.5', score: 'IND 122-108',
        calls: [
          { id: 'r36', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: 'Eight to ten attempts a night starting with Cade out; one miss in six on this call, and the miss had the attempts.', result: '1-6 from three in 32 minutes; the attempts have dropped to 8 and 6 in his last two', outcome: 'miss' },
          { id: 'r37', type: 'game', call: 'Pistons -1.5', conf: 'lean', why: 'Haliburton sits and Indiana lost at Washington with him; Detroit without Cade is 9-3 and just won by 17 on the road. Lean, because Siakam is a second creator and the Giannis-out read on 12-07 was the same shape.', result: 'IND by 14 without Haliburton; Zubac 28-16, Nesmith 32; the line closed at DET -1.5', outcome: 'miss' },
        ],
        passes: [{ call: 'Zubac rebounds', why: '4, 12, 13: average under 10, does not clear the rule.', result: '16, with 28 points; would have hit at any line' }] },
      { matchup: 'Rockets at Bulls', tip: '6:00 ET', line: 'HOU -11.5 open, total 227.5', close: 'HOU -10.5', score: 'CHI 115-107',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Spread of 11.5.', result: 'CHI won outright; Houston 5-29 from three' }] },
      { matchup: 'Clippers at Spurs', tip: '7:00 ET', line: 'SA -7.5 open, total 217.5', close: 'SA -9.5', score: 'SA 111-106 OT',
        calls: [
        ],
        passes: [{ call: 'Wembanyama rebounds', why: '6, 14, 14: not three above the line, and he is a scorer first.', result: '15, with 46 points, from 24 down' }] },
      { matchup: 'Pelicans at Kings', tip: '9:00 ET', line: 'NO -4.5 open, total 231.5', close: 'NO -5.5', score: 'NO 122-110',
        calls: [
          { id: 'r38', type: 'player', call: 'Sabonis 10+ rebounds', conf: 'like', why: '13, 13, 13; New Orleans starts Missi at 17-20 minutes and plays Queen and Watford behind him. Three above the line, spread under 7.', result: '7 rebounds in 19 minutes; he played the fewest minutes of his last five and the box before could not say why', outcome: 'miss' },
        ],
        passes: [{ call: 'Murphy threes', why: '5-9, 1-5, 3-10: too wide.', result: 'Traded to Brooklyn; Porter 28 in his New Orleans debut' }, { call: 'Side', why: 'A 4.5-point road favourite that has lost three straight: no read.', result: 'NO by 12' }] },
    ],
    notes: [],
    bets: ['r36', 'r38'],
    betsWhy: 'Joe (threes) and Sabonis (rebounds, clears the rule).',
    userBets: [],
    review: [
      'Joe has gone 2-8 and 1-6: the attempts are falling (10, 10, 9, 8, 6) as Robinson and Jenkins take more, and a made-threes call needs the attempts first. Rule: the call needs eight or more attempts in each of the last three, not just the makes.',
      'Sabonis 19 minutes is the kind of thing a box score two nights old cannot show, and the Porter trade landed between the reading and the game. Two of three misses on this night were roster or minutes news the reading could not have had; the live column with a 5:30 report sees some of that, the backfill sees none. That is a reason to weight the live record over the retro one, not a reason to change the rule.',
      'Pistons -1.5 with Haliburton out was the lone-engine shape and it failed because Indiana has Siakam, Nesmith and Zubac, which is three engines. The read works when the remaining roster has no second creator; Indiana without Haliburton still scored 122. Same lesson as week one, now with the counter-example written down.',
    ],
  },
  {
    date: '2026-12-14', kind: 'retro', title: 'Monday backfill: eleven games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Raptors at Hornets (TOR -1.5): Toronto on the second night after losing at Oklahoma City (Barnes 9-22, Poeltl 13 rebounds). Charlotte won at Washington from 23 down; Miller 4-10, 3-7, 2-7 from three, 25 points; Reid 14 and 8 rebounds.',
      'Nets at Pistons (DET -8.5): both on the second night. Brooklyn traded Porter for Trey Murphy and lost to Boston by 10. Detroit lost at Indiana by 14; Joe 2-8, 1-6, attempts falling, so no call on him.',
      '76ers at Magic (PHI -2.5): Philly has lost two straight at home by 17 and 18 with LeBron, Embiid and Maxey all playing; Simons 3-10. Orlando won at Philly by 18 two nights ago; Wagner sprained an ankle but nobody sits tonight; Bane 4-6, 5-11, 3-9 from three on nine to fifteen attempts.',
      'Wizards at Celtics (BOS -11.5): no Boston side and no player calls at 11.5.',
      'Heat at Bulls (MIA -8.5): Miami has won three straight (by 50, by 6); Giannis 13, 4, 17 rebounds, not three above the line. Chicago beat Houston on the second night of Houston\'s road trip; Hield 1-3 off the bench, then 4-7 starting again: the role is unstable, so no call.',
      'Bucks at Mavericks (DAL -6.5): Milwaukee has lost three straight by 27, 11 and 33; Herro 4-7, 5-8, 3-10 from three on 16-19 shots. Dallas beat Portland by 34 with Flagg 25-10-8 and Gafford 22; rested since Thursday.',
      'Warriors at Grizzlies (GS -1.5): Golden State has won four straight with Curry (3-9, 6-12, 3-9 from three); Podziemski 3-8, 3-3, 4-5. Memphis beat Milwaukee by 33 at home; Coward 6-11 from three, Edey 19 and 8.',
      'Knicks at Rockets (HOU -3.5): Sengun sits; Houston on the second night after losing at Chicago 5-29 from three. New York lost at Miami; Towns 13, 10, 15 rebounds, Anunoby 7-13 from three.',
      'Hawks at Suns (PHX -2.5): Atlanta won at Portland from 16 down (Flemings 17 assists), third road game in six days. Phoenix has lost two straight at home by 19 and 12; Booker 19, 22.',
      'Wolves at Jazz (MIN -6.5): Minnesota won at Phoenix by 12; Hyland started and went 7-14 from three after 6-12 and 3-7; Gobert 13, 9, 9. Utah lost to Denver by 14, Markkanen 3-11 in 23 minutes.',
      'Pelicans at Lakers (LAL -6.5): New Orleans on the second night after winning at Sacramento with Porter 28 in his debut. The Lakers lost at home to Utah on a buzzer three; Reaves 34; Doncic\'s status unknown from the box; Kessler 12, 11, 12.',
    ],
    games: [
      { matchup: 'Raptors at Hornets', tip: '7:00 ET', line: 'TOR -1.5 open, total 211.5', close: 'CHA -1.5', score: 'CHA 110-99',
        calls: [
          { id: 'r39', type: 'game', call: 'Hornets +1.5', conf: 'lean', why: 'Toronto on the second night after a loss, Charlotte rested and coming off a comeback win at Washington. The back-to-back is the only schedule read that has held.', result: 'CHA won 110-99 at home against a Toronto team on the second night; the line flipped to CHA -1.5', outcome: 'hit' },
          { id: 'r40', type: 'player', call: 'Miller 3+ made threes', conf: 'like', why: '4-10, 3-7, 2-7, seven or more attempts each night; Toronto on tired legs. Attempts clear the new rule.', result: '2-10 from three, 23 points; the attempts came, the makes did not', outcome: 'miss' },
        ],
        passes: [{ call: 'Poeltl rebounds', why: '9, 13: not three above the line.', result: 'not checked' }] },
      { matchup: 'Nets at Pistons', tip: '7:00 ET', line: 'DET -8.5 open, total 211.5', close: 'DET -8.5', score: 'BKN 108-106',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Both on the second night; Joe\'s attempts are falling; nothing clears a rule.', result: 'BKN won on a Randle jumper at the buzzer' }] },
      { matchup: '76ers at Magic', tip: '7:00 ET', line: 'PHI -2.5 open, total 211.5', close: 'PHI -2.5', score: 'ORL 133-101',
        calls: [
          { id: 'r41', type: 'player', call: 'Bane 3+ made threes', conf: 'like', why: '4-6, 5-11, 3-9 on six to fifteen attempts; the first option from outside. 1-for-1 on this call.', result: '4-8 from three in 28 minutes of a 32-point win', outcome: 'hit' },
          { id: 'r42', type: 'game', call: 'Magic +2.5', conf: 'lean', why: 'Philly has lost by 17 and 18 at home with its stars playing; Orlando beat them by 18 two nights ago and is at home. Lean, because Wagner\'s ankle is a question.', result: 'ORL won 133-101; Suggs 26-10-7; Philly\'s third straight loss by 17 or more', outcome: 'hit' },
        ],
        passes: [] },
      { matchup: 'Wizards at Celtics', tip: '7:30 ET', line: 'BOS -11.5 open, total 211.5', close: 'BOS -7.5', score: 'BOS 134-103',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side; 11.5.', result: 'BOS by 31' }] },
      { matchup: 'Heat at Bulls', tip: '8:00 ET', line: 'MIA -8.5 open, total 234.5', close: 'MIA -8.5', score: 'MIA 125-120',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Hield\'s role is unstable; Giannis\'s rebounds swing 4 to 17; Chicago on the second night against a hot Miami at 8.5 is a coin flip on the number.', result: 'MIA by 5, did not cover; Giannis 28-13 triple-double; Hield 13 minutes off the bench' }] },
      { matchup: 'Bucks at Mavericks', tip: '8:00 ET', line: 'DAL -6.5 open, total 232.5', close: 'DAL -7.5', score: 'DAL 119-104',
        calls: [
          { id: 'r43', type: 'player', call: 'Herro 3+ made threes', conf: 'like', why: '4-7, 5-8, 3-10 on 16-19 shots; the only Buck taking them. 1-for-1 on this call.', result: '2-5 from three in 27 minutes; five attempts, down from 7-10', outcome: 'miss' },
          { id: 'r44', type: 'game', call: 'Mavericks -6.5', conf: 'lean', why: 'Milwaukee has lost three straight by 27, 11 and 33 and gave up 136 on Saturday; Dallas rested with Flagg and Gafford at home. Lean, because laying 6.5 on form is the read the research warns about.', result: 'DAL won by 15; Flagg 35-11-7; closed -7.5', outcome: 'hit' },
        ],
        passes: [{ call: 'Ware rebounds', why: '9, 10, 9: no.', result: 'not checked' }] },
      { matchup: 'Warriors at Grizzlies', tip: '8:00 ET', line: 'GS -1.5 open, total 223.5', close: 'MEM -1.5', score: 'MEM 135-129',
        calls: [
          { id: 'r45', type: 'player', call: 'Podziemski 3+ made threes', conf: 'like', why: '3-8, 3-3, 4-5; 5-for-5 on this call. Attempts dipped to five, so this is the one that needs watching.', result: '1-4 from three, 4 points in 30 minutes; four attempts, the dip I flagged', outcome: 'miss' },
          { id: 'r46', type: 'player', call: 'Curry 3+ made threes', conf: 'like', why: '3-9, 6-12, 3-9: nine or more every night since he came back. 1-for-1.', result: '8-14 from three, 40 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Coin flip between a hot road team and a home team that just won by 33.', result: 'MEM by 6; Coward 44' }] },
      { matchup: 'Knicks at Rockets', tip: '8:30 ET', line: 'HOU -3.5 open, total 214.5', close: 'HOU -1.5', score: 'NY 113-107',
        calls: [
          { id: 'r47', type: 'game', call: 'Knicks +3.5', conf: 'lean', why: 'Sengun sits and Houston is on the second night after losing at Chicago; New York rested since Saturday. Absence plus back-to-back, the two reads that have held.', result: 'NY won 113-107 with Sengun out (illness); Bridges 30; closed HOU -1.5', outcome: 'hit' },
          { id: 'r48', type: 'player', call: 'Towns 10+ rebounds', conf: 'like', why: '13, 10, 15, and Houston\'s bigs without Sengun are Adams and Smith. Average 2.7 above the line, so a call, not a bet.', result: '13 rebounds in 28 minutes, 17 points on 6-8', outcome: 'hit' },
        ],
        passes: [] },
      { matchup: 'Hawks at Suns', tip: '9:00 ET', line: 'PHX -2.5 open, total 222.5', close: 'PHX -1.5', score: 'PHX 124-106',
        calls: [
          { id: 'r49', type: 'game', call: 'Hawks +2.5', conf: 'lean', why: 'Phoenix has lost two straight at home by 19 and 12; Atlanta has won two straight on the road with Flemings running it. Lean, because it is Atlanta\'s third road game in six days.', result: 'PHX won by 18; Booker 33, Gillespie 25; the line flipped to PHX -1.5', outcome: 'miss' },
        ],
        passes: [] },
      { matchup: 'Wolves at Jazz', tip: '9:00 ET', line: 'MIN -6.5 open, total 228.5', close: 'MIN -5.5', score: 'MIN 119-115',
        calls: [
          { id: 'r50', type: 'player', call: 'Hyland 3+ made threes', conf: 'like', why: '3-7, 6-12, 7-14 and now starting; Utah gave Denver 16 threes. Attempts clear the rule.', result: '4-10 from three, 20 points off the bench with Ball back; the attempts held', outcome: 'hit' },
        ],
        passes: [{ call: 'Gobert rebounds', why: '13, 9, 9: no.', result: 'not checked' }, { call: 'Side', why: 'Utah after a 14-point loss at home against a Minnesota team on a run: no read at 6.5.', result: 'MIN by 4, did not cover; Ball back for 29' }] },
      { matchup: 'Pelicans at Lakers', tip: '10:30 ET', line: 'LAL -6.5 open, total 225.5', close: 'LAL -7.5', score: 'LAL 111-103',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Doncic\'s status is unknown and Kessler\'s average is not three above the line; New Orleans on the second night after a trade.', result: 'Doncic out again; Reaves 31-10; LAL by 8' }] },
    ],
    notes: [],
    bets: ['r46', 'r45', 'r41', 'r43', 'r50', 'r40'],
    betsWhy: 'Six made-threes bets, all on starters with the attempts: Curry, Podziemski, Bane, Herro, Hyland, Miller. No rebound line clears the rule tonight.',
    userBets: [],
    review: [
      'The side leans went 4-1 and every hit was a schedule or absence read: Toronto and Houston on the second night, Sengun out, Philly\'s collapse at Orlando, Milwaukee\'s collapse at Dallas. The miss was Atlanta on a third road game in six days, which was the fatigue being on my side of the bet. Across the backfill, sides built on who played last night or who is out are 8-3; sides built on form alone are 2-6.',
      'Made threes 3-3, and the three misses had four, five and ten attempts: Podziemski and Herro lost attempts (the dip I flagged on Podziemski in the column), Miller had the attempts and missed. The attempts rule needs to look at the trend, not the floor: three straight nights of falling attempts is a pass even if each clears eight.',
      'Towns 13 with Sengun out would have been a bet at 10 under a 2.5-above rule; I held to three and it cost a win. I will keep three for one more week and count the margin cases either way; so far the rule has saved three misses and cost three hits, which is a wash, and a wash with less variance is fine for straights.',
    ],
  },
  {
    date: '2026-12-15', kind: 'retro', title: 'Tuesday backfill: two games, written blind 12-16', written: 'Wed 12-16 (backfill; retro, never counted)',
    pricesAt: 'DraftKings opening line from the ESPN odds feed; who sat is taken from the box',
    read: [
      'Spurs at Cavaliers (SA -4.5): Wembanyama 14, 15, 15 rebounds in his last three (30, 46 points in the last two); San Antonio came from 24 down to beat the Clippers in overtime. Cleveland lost by 50 at Miami and by 10 to Golden State at home; Mitchell 38, Mobley 25 and 10, Allen 24 minutes.',
      'Nuggets at Blazers (DEN -1.5): Portland without Holiday and Lillard has lost three straight (Memphis by 14, Dallas by 34, Atlanta from 16 up); Clingan 10, 12. Denver won at Utah by 14 with Murray 31 and rested since Saturday; Jokic 4, 5 rebounds in the last two, so no rebound call.',
    ],
    games: [
      { matchup: 'Spurs at Cavaliers', tip: '7:00 ET', line: 'SA -4.5 open, total 223.5', close: 'SA -3.5', score: 'SA 117-113',
        calls: [
          { id: 'r51', type: 'player', call: 'Wembanyama 10+ rebounds', conf: 'like', why: '14, 15, 15; the 12-04 note said he is a scorer first, and this run says the glass came back. Average four above the line, spread under 7, so the rule allows it.', result: '12 rebounds and 39 points in 31 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Cleveland after two bad home losses against a road favourite coming off overtime: no read.', result: 'SA by 4 on 19 fourth-quarter points from Wembanyama; covered -3.5 by half a point' }] },
      { matchup: 'Nuggets at Blazers', tip: '10:00 ET', line: 'DEN -1.5 open, total 234.5', close: 'DEN -1.5', score: 'DEN 120-111',
        calls: [
          { id: 'r52', type: 'game', call: 'Nuggets -1.5', conf: 'lean', why: 'Portland without both guards has lost three straight and Denver is rested with Murray scoring; the absence read, not the form read. Lean, because Portland at home beat Golden State by 22 in this stretch.', result: 'DEN won by 9 even with Jokic ejected in the fourth; Portland without its guards lost a fourth straight', outcome: 'hit' },
        ],
        passes: [{ call: 'Jokic rebounds', why: '4, 5: no.', result: '5, with 30 points before an ejection' }] },
    ],
    notes: [],
    bets: ['r51'],
    betsWhy: 'One bet: Wembanyama\'s rebounds, which clear the rule for the first time.',
    userBets: [],
    review: [
      'Wembanyama\'s rebounds cleared the rule for the first time and hit; the 12-04 miss was a 6 against a small Dallas front in a 40-point scoring night, and the rule would have passed it then (10, 11, 6 is not three above). The rule is doing the sorting the 12-04 note tried to do by feel. The Nuggets lean was the absence read on Portland (no Holiday, no Lillard) and it is now 3-0 against this version of Portland.',
    ],
  },
  {
    date: '2026-12-16', kind: 'live', title: 'Wednesday column: thirteen games', written: 'Wed 12-16, 14:55 ET',
    pricesAt: 'DraftKings at 14:50 ET (ESPN odds feed); injury list is the midday report, the 5:30 report decides the day-to-days',
    read: [
      'San Antonio and Cleveland are on the second night (both played Tuesday, San Antonio winning at Cleveland on 19 fourth-quarter points from Wembanyama). Wembanyama and Harper are day-to-day and the Toronto line has moved from SA -1.5 to TOR -3.5, so that game is a pass. Cleveland at Orlando moved from ORL -3.5 to -2.5, against the back-to-back read, so that side is a pass too; Wagner and Banchero are out for Orlando.',
      'Warriors at Pacers moved from IND -1.5 to -4.5 with Curry and Green day-to-day; Haliburton is day-to-day for Indiana after sitting Sunday. Zubac 12, 13, 16 rebounds in his last three (28 and 16 against Detroit) and Golden State\'s centre is Bassey.',
      'Heat at Grizzlies: Miami has won four straight; Giannis 13, 17, 13 rebounds with a triple-double at Chicago. Memphis has won three straight at home (Milwaukee by 33, Golden State by 6 with Coward 44); Coward 3-10, 6-11, 4-10 from three; Jerome out, Lovering day-to-day.',
      'Knicks at Pelicans: New York won at Houston; Anunoby 3-8, 7-13, 4-10 from three; Towns 10, 15, 13 rebounds (2.7 above the line, so a call). New Orleans lost at the Lakers; Porter 5-15 in his second game; Missi 10 rebounds in 19 minutes.',
      'Mavericks at Nets (DAL -4.5, moved from -3.5): Flagg 35-11-7 and 25-10-8; Dallas has won two straight by 15 and 34. Brooklyn beat Detroit at the buzzer, Randle 25 and 11. Points call on Flagg only.',
      'Lakers at Wolves (MIN -3.5, moved from -2.5): LeBron out, Doncic day-to-day after missing Monday; Reaves 34, 31; Kessler 12, 12, 10. Minnesota has Ball back (29 with 7 threes); Hyland day-to-day. No read until Doncic is decided.',
      'Suns at Pistons: Gillespie (25 on Monday) and Kennard out for Phoenix; Joe day-to-day for Detroit, which has lost two straight. Nothing clears a rule.',
      'Clippers at Hornets, Jazz at Bulls: no starter clears the attempts rule (Miller 7, 10, 10 attempts), no rebound line is three above, and the sides are form reads. Wizards at Celtics, Kings at Thunder, Bucks at Rockets: spreads of 11.5, 13.5 and 15.5.',
    ],
    games: [
      { matchup: 'Wizards at Celtics', tip: '7:30 ET', line: 'BOS -11.5, total 217.5', close: 'BOS -9.5', score: 'BOS 119-114',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side; 11.5.', result: 'Boston won by 5 on a late Tatum three and missed the number; no Boston side held again' }] },
      { matchup: 'Clippers at Hornets', tip: '7:00 ET', line: 'CHA -3.5 (opened -2.5), total 211.5', close: 'CHA -4.5', score: 'CHA 109-86',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Miller\'s attempts (7, 10, 10) miss the rule by one game; Diabate 11, 10, 16 is 2.3 above; the side is form.', result: 'Hornets by 23; Miller 1-9 from three (the attempts rule would have passed him anyway), Diabate exactly 10 rebounds' }] },
      { matchup: 'Suns at Pistons', tip: '7:00 ET', line: 'DET -5.5, total 215.5', close: 'DET -4.5', score: 'PHX 120-108',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Gillespie and Kennard out for Phoenix, Joe day-to-day for Detroit; nothing clears a rule.', result: 'Booker 40, Suns won outright as a 4.5-point dog' }] },
      { matchup: 'Warriors at Pacers', tip: '7:00 ET', line: 'IND -4.5 (opened -1.5), total 228.5, GS +149', close: 'IND -7.5', score: 'IND 129-106',
        calls: [
          { id: 'x1', type: 'player', call: 'Zubac 10+ rebounds', conf: 'like', why: '12, 13, 16 his last three against Bassey and Horford; Haliburton\'s status does not change his glass. Average 3.7 above the line, spread under 7. Void if he sits.', result: '8 rebounds in 24 minutes; Indiana won by 23 and he sat the fourth', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Curry and Green day-to-day; the line has already moved three points on it.', result: 'Curry sat, line went from -1.5 to -7.5 and Indiana won by 23; the move was the whole read' }, { call: 'Curry and Podziemski threes', why: 'Curry day-to-day; Podziemski\'s attempts have fallen to 5, 4.', result: 'Curry DNP (void had it been a call); Podziemski 2-5 on five attempts, the falling trend held' }] },
      { matchup: 'Cavaliers at Magic', tip: '7:00 ET', line: 'ORL -2.5 (opened -3.5), total 219.5', close: 'ORL -2.5', score: 'CLE 130-112',
        calls: [
          { id: 'x2', type: 'player', call: 'Bane 3+ made threes', conf: 'like', why: '4-8, 4-8, 4-6 with Wagner out and Banchero out: the attempts are his. Six attempts on Monday misses the eight rule, so a call, not a bet.', result: '7-11 from three, 22 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Magic side', why: 'Cleveland on the second night is the read, and the line moved a point against it. Pass by rule.', result: 'Cleveland won by 18 on the second night; the back-to-back read lost outright, so the moved-line pass saved a loss' }] },
      { matchup: 'Mavericks at Nets', tip: '7:30 ET', line: 'DAL -4.5 (opened -3.5), total 224.5', close: 'DAL -4.5', score: 'DAL 124-118',
        calls: [
          { id: 'x3', type: 'player', call: 'Flagg 25+ points', conf: 'like', why: '35 and 25 on 23 and 15 shots with Irving out of the lineup on Monday; Brooklyn gave Randle\'s Pistons 106 and Boston 115. Points call, so a call, not a bet.', result: '35 points and 13 rebounds in 41 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Moved a point toward Dallas already; no edge at 4.5.', result: 'Dallas by 6, covered by 1.5' }] },
      { matchup: 'Spurs at Raptors', tip: '7:30 ET', line: 'TOR -3.5 (opened SA -1.5), total 217.5', close: 'SA -2.5', score: 'SA 106-93',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Wembanyama and Harper day-to-day on a back-to-back and the line moved five points: nothing to read until 5:30.', result: 'Wembanyama played (26, 16, 8 blocks) and the line swung back five points to SA -2.5; Spurs by 13 on the back-to-back' }] },
      { matchup: 'Jazz at Bulls', tip: '8:00 ET', line: 'UTAH -1.5 (opened CHI -1.5), total 236.5', close: 'CHI -1.5', score: 'CHI 131-96',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Coin flip that flipped; no starter clears the attempts rule.', result: 'Bulls by 35 with 62 bench points; the coin flip flipped back to Chicago and landed' }] },
      { matchup: 'Heat at Grizzlies', tip: '8:00 ET', line: 'MIA -1.5, total 227.5', close: 'MIA -1.5', score: 'MEM 113-106',
        calls: [
          { id: 'x4', type: 'player', call: 'Giannis 10+ rebounds', conf: 'like', why: '13, 17, 13 his last three, starting again; Memphis plays Edey 19-26 minutes. Average 4.3 above the line, spread under 7. The 11-29 note said his stats trade off; the rule says the run is there, and the rule has been right on Wembanyama.', result: '20 rebounds and 12 points in 34 minutes', outcome: 'hit' },
          { id: 'x5', type: 'player', call: 'Coward 3+ made threes', conf: 'like', why: '3-10, 6-11, 4-10 from three, ten or more attempts each night, 44 points on Monday. Attempts clear the rule.', result: '2-9 from three; 27 points and 10 rebounds on 22 shots', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Two hot teams at a coin-flip price.', result: 'Memphis won outright as a 1.5-point dog; Coward 17 of his 27 in the fourth' }] },
      { matchup: 'Knicks at Pelicans', tip: '8:00 ET', line: 'NY -6.5, total 224.5', close: 'NY -6.5', score: 'NY 114-113',
        calls: [
          { id: 'x6', type: 'player', call: 'Anunoby 3+ made threes', conf: 'like', why: '3-8, 7-13, 4-10 from three, eight or more each night, and New Orleans gave the Lakers 38 attempts. Attempts clear the rule.', result: '2-7 from three; 20 points, 10 rebounds', outcome: 'miss' },
          { id: 'x7', type: 'player', call: 'Towns 10+ rebounds', conf: 'like', why: '10, 15, 13 against a Pelicans front of Missi and Queen; average 2.7 above the line, so a call, not a bet.', result: '11 rebounds in 36 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: '6.5 on the road against a team that just beat Sacramento by 12: no read.', result: 'Knicks by 1 on Brunson\'s late five; no cover' }] },
      { matchup: 'Kings at Thunder', tip: '8:00 ET', line: 'OKC -13.5 (opened -14.5), total 225.5', close: 'OKC -15.5', score: 'OKC 113-102',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '13.5.', result: 'Thunder by 11, no cover at 15.5' }] },
      { matchup: 'Bucks at Rockets', tip: '8:00 ET', line: 'HOU -15.5, total 229.5', close: 'HOU -16.5', score: 'HOU 122-111',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '15.5; Sengun day-to-day.', result: 'Rockets by 11 with Sengun and VanVleet back; no cover at 16.5' }] },
      { matchup: 'Lakers at Wolves', tip: '8:00 ET', line: 'MIN -3.5 (opened -2.5), total 223.5', close: 'LAL -1.5', score: 'LAL 121-118',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Doncic day-to-day and LeBron out; Kessler 12, 12, 10 is not three above; no read until 5:30.', result: 'Doncic played and scored 31 in the first quarter, 42 in all; the line flipped from MIN -3.5 to LAL -1.5; Kessler 12 rebounds' }] },
    ],
    notes: [{ at: 'Wed 12-16, 16:30 ET', text: 'Afternoon report check: Coward, Anunoby, Zubac and Giannis are all off the injury list, so the four straights stand. Myles Turner is out for Milwaukee, which leaves Giannis more of the glass. Doncic is off the Dallas list; Wembanyama, Harper, Haliburton, Curry, Green and Sengun are still day-to-day, so every pass stays a pass.' }],
    bets: ['x5', 'x6', 'x1', 'x4'],
    betsWhy: 'Coward and Anunoby (threes, both clear the attempts rule), then Zubac and Giannis (rebounds, both clear the three-above rule under a 7-point spread). Bane, Flagg and Towns are calls.',
    userBets: [],
    review: [
      'The three calls I kept off the ticket all hit and three of the four bets missed. That is noise at seven calls, but the pattern inside it is not: both threes bets missed on attempts (9 and 7) that cleared the rule, and the two rebound bets split on minutes. Zubac\'s 8 came in 24 minutes of a 23-point win; the rule has no blowout check, and the IND -7.5 close after Curry sat was the warning. Rule change to pre-register for the next column: a rebound bet needs the closing spread under 7 at the time of the bet, not just the morning spread.',
      'Giannis 20 rebounds is the rule working: the 11-29 note about his stats trading off was feel, the three-above rule said bet, and it has now hit on Wembanyama twice and Giannis once.',
      'The threes rule is 13-9 after tonight. Coward and Anunoby both got their attempts and both shot under 30%. A made-threes bet at 3+ is a 40-50% event even for a volume shooter; the rule finds volume, not accuracy, so the sample has to be read over fifty bets, not five. No rule change.',
      'Passes: the moved-line pass saved the Cleveland back-to-back read from an 18-point outright loss and the Spurs read from nothing (Wembanyama played, Spurs by 13). The Warriors line going -1.5 to -7.5 before Curry was ruled out is the clearest case yet of the market moving on information I did not have at 2:55; the market knew. No sides is the right default on a day-to-day heavy slate.',
      'Correction (12-17): the 16:30 note said Myles Turner\'s absence left Giannis more of the glass. Giannis plays for Miami, not Milwaukee; the Memphis front (Edey, Jackson) was the matchup and the note\'s reasoning was wrong, though the bet it supported hit. The call text is as written at 14:55 and stands.',
    ],
  },
  {
    date: '2026-12-17', kind: 'live', title: 'Thursday column: three games', written: 'Thu 12-17, 11:50 ET',
    pricesAt: 'DraftKings at 11:40 ET (ESPN odds feed); injury list is the morning report, the 5:30 report decides the day-to-days',
    read: [
      'Blazers at Pacers (POR -2.5, opened -1.5; 228.5). Indiana played last night (beat Golden State by 23; Zubac 8 rebounds in 24 minutes, Haliburton 19 minutes and day-to-day again). Portland last played Tuesday and has lost four straight without Lillard and Holiday; Sharpe is now out too, so the guards are Morant, Henderson, Cissoko and Kent. Camara 4-10, 4-11, 3-10 from three as a starter: the attempts are his with three guards out. Avdija\'s attempts have fallen 10, 7, 4. Clingan 10, 12, 8 rebounds.',
      'Mavericks at 76ers (PHI -8.5, opened -5.5; 225.5). Dallas is on the second night after winning at Brooklyn (Flagg 35 in 41 minutes, Irving 20 minutes and day-to-day, Washington out with a finger). Philadelphia has lost four straight by 17, 18, 32 (Orlando twice) and Brown is out; rested since Monday. The line moved three points toward Philadelphia before I read it: the back-to-back and the Dallas absences are already in it. Flagg 25, 35, 35 his last three. Gafford 11, 11, 7 rebounds; Embiid 8, 11, 9.',
      'Hawks at Nuggets (DEN -4.5, opened -7.5; 233.5). Denver traded Aaron Gordon to the Clippers yesterday; Hachimura, Jones and Dunn are listed day-to-day as not injury related, which reads as the incoming pieces. Jokic was fined, not suspended, for Tuesday\'s scuffle with Morant and plays. Atlanta is without Jalen Johnson (ankle) and McCollum. Jokic 4, 5, 5 rebounds in his last three; Alexander-Walker 7, 8, 9 attempts; Okongwu 12, 6, 8. Nothing clears a rule and the roster has not played a game yet.',
    ],
    games: [
      { matchup: 'Blazers at Pacers', tip: '7:00 ET', line: 'POR -2.5 (opened -1.5), total 228.5', close: 'POR -1.5', score: 'POR 108-100',
        calls: [
          { id: 'y1', type: 'player', call: 'Camara 3+ made threes', conf: 'like', why: '4-10, 4-11, 3-10 from three, ten or more attempts in each of his last three as a starter, and Portland\'s attempts concentrate further with Lillard, Holiday and Sharpe all out. Clears the attempts rule; the makes trend 4, 4, 3, which is flat, not falling. Not on the report; void if he sits.', result: '6-10 from three, 18 points in 37 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Indiana on the second night says Portland; Portland without three guards says Indiana. The two reads cancel and the line has already moved a point toward the Portland read. Pass.', result: 'Portland by 8 outright with Haliburton out; the cancelling reads resolved toward the back-to-back, and the market had moved there (open -1.5, close -1.5 after a -2.5 midday)' }, { call: 'Zubac rebounds', why: '13, 16, 8 his last three (the 8 in 24 minutes of a blowout): average 12.3, under three above the line.', result: '10 in 28 minutes: under the 11.5 line, so the pass was right on the real line' }, { call: 'Clingan rebounds', why: '10, 12, 8: not three above.', result: '9' }, { call: 'Avdija threes', why: 'Attempts 10, 7, 4: falling.', result: '1-8' }] },
      { matchup: 'Mavericks at 76ers', tip: '7:00 ET', line: 'PHI -8.5 (opened -5.5), total 225.5', close: 'PHI -7.5', score: 'PHI 111-108',
        calls: [
          { id: 'y2', type: 'player', call: 'Flagg 25+ points', conf: 'like', why: '25, 35, 35 his last three and 38 before that; with Washington out and Irving day-to-day the shots are his, 23 and 16 the last two nights. Second night in 41 minutes is the risk. Points call, so a call, not a bet.', result: '19 points on 7-20 in his first triple-double (19-13-10)', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Dallas on the second night without Washington and maybe Irving is a back-to-back-plus-absence read for Philadelphia, and the market moved three points on it before I read the slate. Philadelphia\'s four straight losses are form, which is not a reason either way. Pass as priced.', result: 'Philadelphia by 3, no cover at 7.5; the three-point move was too much, not too little' }, { call: 'Gafford rebounds', why: '11, 11, 7: not three above.', result: '8' }, { call: 'Embiid rebounds', why: '8, 11, 9: not three above.', result: '3, with 30 points' }, { call: 'Maxey threes', why: 'Attempts 4, 5, 5.', result: '5-8' }] },
      { matchup: 'Hawks at Nuggets', tip: '9:00 ET', line: 'DEN -4.5 (opened -7.5), total 233.5', close: 'DEN -3.5', score: 'ATL 122-115',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Gordon traded yesterday and the line moved three points toward Atlanta on it; Jalen Johnson out for Atlanta pulls the other way. A Denver rotation I have not seen play against a Hawks team without its best player is no read. Jokic 4, 5, 5 rebounds fails the rule; no Hawk clears the attempts rule.', result: 'Atlanta from 19 down outright; Denver 24 hours after the Gordon trade with a thin rotation; Jokic 29 and 11' }] },
    ],
    notes: [{ at: 'Thu 12-17, 14:25 ET', text: 'Prices pulled (The Odds API): Camara over 2.5 threes FanDuel -140, DraftKings -147 (alt 3.5 at +196 / +163); Flagg over 27.5 points FanDuel -108, DraftKings -112; Zubac rebounds line is 11.5 at +110, so the pass stands on the real line too. At -140 the book gives Camara 58%, which is where the threes family sits (13-9), so the bet is fair, not an edge. No parlay: the two legs together pay about +170 for roughly a 35% chance.' }],
    bets: ['y1'],
    betsWhy: 'One bet: Camara 3+ made threes. It is the only call that clears a rule. Flagg is a points call and never a bet; both sides had already moved on the reads I would have used.',
    userBets: [{ bet: 'Three-leg parlay at +121 (FanDuel, reported 14:35 ET): Camara 2+ threes, Flagg 25+ points, Zubac 8+ rebounds', taken: 'lower lines than the column: Camara one make under the bet line, Flagg at the call line, Zubac on a passed call at 8 instead of the 11.5 the book posts. FanDuel singles at the time: Camara over 1.5 -440, Flagg over 24.5 -200, Zubac over 7.5 -520, which multiply to about +119 fair; +121 paid is the fair price.', result: '' }],
    review: [
      'Camara\'s six threes is the attempts rule doing what it is for: with three guards out the volume was his (10 attempts again) and the shooting came with it. The threes family is 14-9.',
      'Flagg at 19 is why points calls are never bets: a 7-20 night on the second night in 39 minutes, and he still filled the box (13 rebounds, 10 assists). The user\'s parlay died on this leg alone; the two legs built on rules (Camara, Zubac at 8) both hit. Points are the leg to leave off a ticket.',
      'Zubac 10 rebounds: the pass at 11.5 was right and the user\'s 8+ was right. The line matters more than the player; the column should carry the real line, which I now pull before writing.',
      'All three sides passed and all three results were against the morning number in some way: Portland won outright as the side both reads nearly cancelled on, Philadelphia failed to cover the moved line, Denver lost outright. Nothing to learn beyond the rule that a line that has already moved on my read is not mine to bet.',
    ],
  },
  {
    date: '2026-12-19', kind: 'live', title: 'Saturday column: three games (Blazers at Hornets tipped before writing)', written: 'Sat 12-19, 18:30 ET',
    pricesAt: 'DraftKings sides at 18:25 ET (ESPN odds feed); player prices FanDuel and DraftKings at 18:30 ET (The Odds API); evening injury report',
    read: [
      'Magic at Hawks (ATL -3.5, opened -4.5; 217.5). Orlando is on the second night after winning at Brooklyn (Suggs 45; Bane 2-8 from three after 7-11 and 4-8; da Silva 3-9, 1-9, 3-8). Banchero and Wagner remain out. Atlanta last played Thursday, beat Denver from 19 down; Jalen Johnson, McCollum and now Wiggins out, so Alexander-Walker (32 on 23 shots, 5-12 from three) and Flemings carry it. Daniels 15, 15, 11 rebounds; the book has him at 8.5. Okongwu 5-12, 4-8, 3-8 from three, the makes falling. The line moved a point toward Orlando against the back-to-back read.',
      'Bulls at Mavericks (DAL -5.5, opened -6.5; 227.5). Chicago on the second night after winning at San Antonio, with Powell, Williams, Smith, Jones and Essengue all day-to-day on the evening report. Dallas rested since Thursday; Irving and Washington out. The line moved a point toward Chicago against the back-to-back read. Flagg 35, 35, 19 and the book has him at 29.5; Giddey 8, 10, 10 rebounds against a 7.5 line is 1.8 above; Powell\'s attempts 11, 5, 8.',
      'Lakers at Nuggets (DEN -7.5, opened -2.5; 231.5). Doncic and LeBron are both out and the line moved five points on it. Reaves 31, 35, 35 points with 1-9, 5-10, 6-11 from three; tonight he is the only creator. Denver two days after the Gordon trade: Brazile out, Hachimura and Jones in; Jokic 5, 5, 11 rebounds against an 11.5 line; Murray\'s attempts 8, 5, 12. Kessler 10, 12, 8 against 11.5.',
    ],
    games: [
      { matchup: 'Blazers at Hornets', tip: '6:00 ET', line: 'POR -3.5 (opened -4.5), total 213.5', close: 'POR -3.5', score: 'POR 119-108 (OT)',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Tipped before the column was written. No calls, no grade.', result: 'Tipped before the column; Portland in overtime, Camara 23' }] },
      { matchup: 'Magic at Hawks', tip: '7:00 ET', line: 'ATL -3.5 (opened -4.5), total 217.5', close: 'ATL -3.5', score: 'ATL 99-91',
        calls: [
          { id: 'z1', type: 'player', call: 'Daniels 9+ rebounds (book line 8.5; FanDuel -102, DraftKings +101)', conf: 'like', why: '15, 15, 11 his last three, average 5 above the line, spread 3.5. With Johnson and Wiggins out the forward minutes are his. Clears the rebound rule with room.', result: '9 rebounds in 33 minutes; over 8.5 by half', outcome: 'hit' },
          { id: 'z2', type: 'player', call: 'da Silva 3+ made threes (book line 2.5; FanDuel -154, DraftKings -143)', conf: 'like', why: '3-8, 1-9, 3-9: eight or more attempts each night as a starter with Wagner and Banchero out, makes 3, 1, 3 which is noisy, not falling. Clears the attempts rule; the 1-9 is the risk the price already carries. Second night for Orlando.', result: '3-9 from three', outcome: 'hit' },
          { id: 'z3', type: 'player', call: 'Alexander-Walker 4+ made threes (book line 3.5; FanDuel +114, DraftKings +115)', conf: 'lean', why: '3-8, 3-9, 5-12: attempts rising with three starters out, makes 3, 3, 5 rising. At 3.5 the book wants four, and he has done it once in three; the plus price is why this is a lean and the last bet, not the first.', result: '3-10 from three, 24 points on 7-21', outcome: 'miss' },
          { id: 'z4', type: 'player', call: 'Bane 4+ made threes (book line 3.5; FanDuel -113)', conf: 'lean', why: '4-8, 7-11, 2-8: attempts clear the rule, but the line is 3.5 and he is on the second night after a 2-8. A call, not a bet; the 2.5 alt at -290 is too short for the family\'s 61 percent.', result: '5-11 from three', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Orlando on the second night says Atlanta; the line moved a point toward Orlando against that read. Pass by rule.', result: 'Atlanta by 8 covered; the back-to-back read was right and the moved-line rule passed it' }, { call: 'Okongwu threes', why: '5-12, 4-8, 3-8: attempts clear, makes falling. The rule says pass even at +162.', result: '1-5; the falling-trend pass was right' }, { call: 'Bitadze rebounds', why: '7, 9, 12 against 8.5: not three above.', result: 'not in the pull' }] },
      { matchup: 'Bulls at Mavericks', tip: '8:00 ET', line: 'DAL -5.5 (opened -6.5), total 227.5', close: 'DAL -5.5', score: 'DAL 128-107',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Chicago on the second night with five day-to-days says Dallas; the line moved a point toward Chicago against it. Pass by rule.', result: 'Dallas by 21; the back-to-back read was right again and the moved-line rule passed it again' }, { call: 'Flagg points', why: '35, 35, 19 and the book has him at 29.5. Points are never bets, and 19 on Thursday makes this no call either.', result: '48 on 18-24; a points call would have hit by 19' }, { call: 'Giddey rebounds', why: '8, 10, 10 against 7.5: 1.8 above, not three.', result: '4 in 24 minutes' }, { call: 'Powell threes', why: 'Attempts 11, 5, 8 and day-to-day.', result: 'day-to-day; not pulled' }] },
      { matchup: 'Lakers at Nuggets', tip: '9:00 ET', line: 'DEN -7.5 (opened -2.5), total 231.5', close: 'DEN -6.5', score: 'LAL 114-106',
        calls: [
          { id: 'z5', type: 'player', call: 'Reaves 3+ made threes (book line 2.5; FanDuel -156, DraftKings -158)', conf: 'like', why: '1-9, 5-10, 6-11: nine or more attempts each night and tonight Doncic and LeBron are both out, so the attempts only go up. Makes rising. Clears the attempts rule. Not on the report.', result: '4-10 from three', outcome: 'hit' },
          { id: 'z6', type: 'player', call: 'Reaves over 28.5 points (FanDuel +100, DraftKings -114)', conf: 'like', why: '31, 35, 35 with Doncic playing; without Doncic and LeBron the usage is his alone. Points call, so a call, not a bet.', result: '27 points on 8-21; under 28.5 by 1.5', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'Lakers without Doncic and LeBron is the absence read of the night and the line moved five points on it before I read it. Reaves is still a creator, so the lone-engine fade does not apply cleanly either. Pass as priced.', result: 'Lakers won outright without Doncic and LeBron; the five-point move was an overreaction and the pass was right' }, { call: 'Jokic rebounds', why: '5, 5, 11 against 11.5.', result: '4' }, { call: 'Kessler rebounds', why: '10, 12, 8 against 11.5.', result: '13 against 11.5; the rule passed a winner' }, { call: 'Murray threes', why: 'Attempts 8, 5, 12.', result: 'not pulled' }] },
    ],
    notes: [],
    bets: ['z1', 'z5', 'z2', 'z3'],
    betsWhy: 'Daniels 9+ rebounds (DraftKings +101) first: five above the line in a 3.5-point game. Reaves 3+ threes (FanDuel -156) and da Silva 3+ threes (DraftKings -143) clear the attempts rule at the book\'s 2.5 line. Alexander-Walker 4+ (FanDuel +114) is the fourth and a lean: the rule finds his volume, the 3.5 line is the book\'s, and the plus price is the only reason it is on the ticket. Bane 4+ and Reaves points are calls.',
    userBets: [],
    review: [
      'Three of the four straights hit and the miss was the lean I listed last: Alexander-Walker needed four at a 3.5 line and made three on ten attempts. The attempts rule found his volume exactly (10 attempts); the line, not the rule, beat it. Writing calls against the book\'s real line is the right change and this is what it costs: at 2.5 he was a winner at -230, at 3.5 a loser at +114. The family is 17-10 at the 2.5 line and 0-1 at 3.5.',
      'Daniels 9 on an 8.5 line was the rule\'s thinnest hit; Reaves 4-10 and da Silva 3-9 were what the attempts rule promises. Threes bets at the 2.5 line are now 17-10.',
      'The two back-to-back sides I passed by the moved-line rule both covered (Atlanta by 8, Dallas by 21), and the Lakers pass on a five-point move was right (Lakers won outright). That is 2-1 for the reads and 1-0 for the rule\'s pass on a big move. The moved-line pass has now cost two covers on one-point moves against the read; one-point moves are noise and the rule should distinguish a point from three. Pre-register for review at 20 passes, not change now.',
      'Flagg 48 after I wrote \'no call either\': points are never bets, and a 19 followed by a 48 is exactly why.',
    ],
  },
  {
    date: '2026-12-18', kind: 'retro', title: 'Friday backfill: nine of twelve games (three results had leaked)', written: 'Tue 12-22, 08:40 ET (blind, from boxes through 12-16 and the DraftKings open)',
    pricesAt: 'DraftKings opening line (ESPN odds feed); absences from the box-score DNP list, standing in for the report; no prop lines exist for a past night, so player calls use the 2.5 threes line',
    read: [
      'Knicks at Wizards (NY -7.5; 222.5). New York has won two straight on the road (Houston, New Orleans by 1); Bridges 4-9, 6-10, 1-9 from three, Anunoby 13, 10, 7 attempts, Towns 15, 13, 11 rebounds. Washington lost twice at Boston, Davis 13 and 19 rebounds; the Wizards allow threes.',
      'Cavaliers at Pistons (DET -1.5; 222.5). Detroit is without Cunningham and Duren sat Wednesday; the Pistons lost to Indiana and Phoenix around a win over Brooklyn. Cleveland lost four straight (Golden State, San Antonio in the last minute) then won at Orlando by 18 with Harden 26; Harden 3-8, 3-8, 4-8 from three.',
      'Clippers at Heat (MIA -11.5; 232.5). Wiggins and Mitchell sat for Miami; Giannis 17, 13, 20 rebounds. Spread too wide for any player call.',
      'Thunder at Hornets (OKC -3.5; 210.5). Hartenstein out for Oklahoma City and Caruso sat; Coby White sat for Charlotte, which has won three straight (Miller 13 rebounds against the Clippers, 1-9 from three). Two absences pulling opposite ways.',
      'Warriors at Raptors (TOR -1.5; 227.5). Golden State lost by 23 at Indiana without Curry; Green and Melton sat. Toronto lost by 13 to San Antonio, Battle sat. Curry\'s status decides the game and I do not have it.',
      'Jazz at Celtics (BOS -13.5), Suns at Bucks (PHX -6.5), Rockets at Grizzlies (HOU -3.5), Kings at Pelicans (NO -8.5): Klay Thompson 3-10, 4-9, 3-9 from three for Miami is the only starter outside New York and Cleveland who clears the attempts rule without a falling trend; Coward\'s makes fall 6, 4, 2 and Miller\'s 4, 2, 1.',
    ],
    games: [
      { matchup: 'Knicks at Wizards', tip: '7:00 ET', line: 'NY -7.5, total 222.5', close: 'NY -9.5', score: 'WSH 108-105',
        calls: [
          { id: 'f1', type: 'player', call: 'Bridges 3+ made threes', conf: 'like', why: '4-9, 6-10, 1-9: nine or more attempts each night as a starter. Makes 4, 6, 1 are noisy, not a trend. Washington gave Boston 23 threes on Monday.', result: '4-10 from three, 18 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Knicks have won two straight but that is form; nothing is out on either side that the line does not know. 7.5 is a pass.', result: 'Washington outright as a 9.5-point dog; the pass on form was right for the wrong reason, the line moved two points toward New York and lost' }, { call: 'Towns rebounds', why: '15, 13, 11 is exactly three above a 10 line, but the spread is 7.5 and the rule says under 7.', result: '15; the spread rule passed a winner again' }, { call: 'Anunoby threes', why: 'Attempts 13, 10, 7: the 7 fails the rule.', result: '1-3' }, { call: 'Davis rebounds', why: '11, 13, 19 clears the average but not the spread.', result: 'not in the pull' }] },
      { matchup: 'Cavaliers at Pistons', tip: '7:30 ET', line: 'DET -1.5, total 222.5', close: 'CLE -1.5', score: 'DET 118-109',
        calls: [
          { id: 'f2', type: 'player', call: 'Harden 3+ made threes', conf: 'like', why: '3-8, 3-8, 4-8: eight attempts each night, makes rising. Clears the attempts rule.', result: '3-5 from three, 13 points', outcome: 'hit' },
          { id: 'f3', type: 'game', call: 'Cavaliers +1.5', conf: 'lean', why: 'Absence read: Detroit without Cunningham and with Duren sitting is a Pistons team that lost to Indiana and Phoenix by 14 and 12 in its last three. Cleveland\'s four straight losses are form, which is not the reason; the Detroit absences are.', result: 'Detroit won by 9 without Cunningham and Duren; the line had moved three points to Cleveland by the close', outcome: 'miss' },
        ],
        passes: [{ call: 'Mobley rebounds', why: '10, 8, 12: not three above.', result: '6' }, { call: 'Mitchell threes', why: 'Attempts 10, 7, 7.', result: '2-7' }] },
      { matchup: 'Clippers at Heat', tip: '8:00 ET', line: 'MIA -11.5, total 232.5', close: 'MIA -9.5', score: 'MIA 117-106',
        calls: [
          { id: 'f4', type: 'player', call: 'Thompson 3+ made threes', conf: 'like', why: '3-10, 4-9, 3-9: nine or more attempts each night as a starter, makes flat. Clears the attempts rule. The spread is 11.5, which bars player calls by rule, so this is a call, not a bet.', result: '4-8 from three in 27 minutes', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: '11.5.', result: 'Miami by 11, no cover at 11.5, cover at the 9.5 close' }, { call: 'Giannis rebounds', why: '17, 13, 20 is the best rebound line on the slate and the spread bars it.', result: '14 with 30 points; the spread bar cost a winner' }] },
      { matchup: 'Thunder at Hornets', tip: '7:00 ET', line: 'OKC -3.5, total 210.5', close: 'OKC -3.5', score: 'CHA 121-109',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Hartenstein out and Caruso sitting for Oklahoma City against a Charlotte team without Coby White: the absences cancel. Miller\'s makes are falling (4, 2, 1); Mara 12, 12, 8 is not three above.', result: 'Charlotte outright by 12 for a fourth straight win; Miller left after 17 minutes; the cancelling-absences pass was right' }] },
      { matchup: 'Warriors at Raptors', tip: '7:00 ET', line: 'TOR -1.5, total 227.5', close: 'GS -2.5', score: 'TOR 115-112',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Curry\'s status is the game and the DNP list cannot tell me it in advance. Podziemski\'s attempts 5, 4, 5; Barnes 14, 6, 4 rebounds.', result: 'Curry played (19) and the line moved four points to Golden State; Toronto won outright anyway' }] },
      { matchup: 'Jazz at Celtics', tip: '7:30 ET', line: 'BOS -13.5, total 225.5', close: 'BOS -12.5', score: 'BOS 144-129',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side; 13.5 bars player calls.', result: 'Boston by 15 covered' }] },
      { matchup: 'Rockets at Grizzlies', tip: '8:00 ET', line: 'HOU -3.5, total 222.5', close: 'HOU -5.5', score: 'HOU 131-104',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Memphis has won four of five and Houston has Sengun and VanVleet back; that is form against form. Coward\'s makes fall 6, 4, 2; Spencer\'s attempts 7, 7, 10; Adams sat but Sengun covers the glass.', result: 'Houston by 27; Coward 1-5 and 11 points, the falling-makes pass was right' }] },
      { matchup: 'Suns at Bucks', tip: '8:00 ET', line: 'PHX -6.5, total 223.5', close: 'PHX -7.5', score: 'PHX 119-113',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Milwaukee without Turner and with Herro sitting has lost four straight by double digits; that is already a 6.5-point line. Booker\'s attempts 5, 10, 7; Ware 9, 8, 9 rebounds.', result: 'Phoenix by 6, no cover at 6.5 or 7.5' }] },
      { matchup: 'Kings at Pelicans', tip: '8:00 ET', line: 'NO -8.5, total 232.5', close: 'NO -8.5', score: 'SAC 123-112',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '8.5 with Sacramento at three wins; Acuff\'s attempts 10, 10, 7; Porter 6, 10, 7.', result: 'Sacramento outright as an 8.5-point dog; nothing in the read pointed at it' }] },
      { matchup: 'Magic at Nets, Bulls at Spurs, Lakers at Wolves', tip: '7:30 and 8:00 ET', line: 'ORL -2.5; SA -13.5; MIN -1.5', close: 'ORL -2.5; SA -12.5; LAL +1.5', score: 'ORL 101-97; CHI 111-107; LAL 131-116',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Results leaked through Saturday\'s digests before this was written. No calls.', result: 'Leaked before writing; not called' }] },
    ],
    notes: [],
    bets: ['f1', 'f2'],
    betsWhy: 'Bridges and Harden clear the attempts rule at a 2.5 line and sit in games under a 7-point spread. Thompson clears the rule but the 11.5 spread bars him; the Cavaliers lean is a game call. Retro, not counted.',
    userBets: [],
    review: [
      'All three attempts-rule threes hit (Bridges 4-10, Harden 3-5, Thompson 4-8) and the only miss was the only side. The threes family at the 2.5 line is 20-10 across live and retro; the attempts rule is the one thing on this track that has held up every week.',
      'The Cavaliers lean was an absence read that the market agreed with (open DET -1.5, close CLE -1.5) and Detroit won by 9 anyway. Absence sides are now 8-5 in the backfill; the rule stays, but a lean the market has already moved to is not a lean I am being paid for. Same lesson as the live moved-line passes, from the other direction.',
      'Two spread-rule passes cost winners: Towns 15 at a 7.5 spread and Giannis 14 at 11.5. Two live passes did the same on 12-19 (Kessler 13). The spread rule exists because blowouts cut centre minutes; at 7.5 that risk is small. Pre-register: move the rebound spread bar from 7 to 9 at the next review, judged on the retro and live rows together.',
      'Four outright dogs on this slate (Washington, Charlotte, Toronto, Sacramento) and the read saw none of them. That is the column working as designed: it is not built to call upsets, and it should not pretend to.',
    ],
  },
  {
    date: '2026-12-20', kind: 'retro', title: 'Sunday backfill: ten games', written: 'Tue 12-22, 09:05 ET (blind, from boxes through 12-19 and the DraftKings open)',
    pricesAt: 'DraftKings opening line (ESPN odds feed); absences from the box-score DNP list; player calls at the 2.5 threes line and the 12-19 book line for Daniels (8.5)',
    read: [
      'Thunder at Hawks (OKC -1.5; 228.5). Atlanta on the second night after Orlando, still without Johnson, McCollum and Wiggins; Alexander-Walker 3-9, 5-12, 3-10 from three in his last three and Daniels 15, 11, 9 rebounds on an 8.5 line Saturday. Oklahoma City rested since Friday\'s loss at Charlotte (Gilgeous-Alexander 5-21), Caruso out, Hartenstein back.',
      'Jazz at Cavaliers (CLE -8.5; 236.5). Markkanen 4-9, 3-9, 3-11 from three as a starter; Utah has lost three straight by 4, 35 and 15. Cleveland lost at Detroit after beating Orlando; Harden\'s attempts fell to 5 on Friday.',
      'Kings at Heat (MIA -14.5; 233.5). Sacramento won outright at New Orleans (Sabonis 22 and 19); Miami beat the Clippers with Giannis 30 and 14 and Thompson 4-8 from three (4-9, 3-9, 4-8 his last three). The spread bars every player call.',
      'Rockets at Raptors (HOU -7.5), Suns at Grizzlies (MEM -4.5), Wizards at Nets (BKN -3.5), Spurs at Pelicans (SA -10.5), Pistons at Celtics (BOS -6.5), Warriors at Bucks (GS -5.5), Pacers at Clippers (IND -3.5): no back-to-backs, the absences (Barnes, Brooks, Herro, Haliburton) were already absent last game and so already in the line, and no starter clears the attempts rule without a falling trend (Coward 4-10, 2-9, 1-5; Booker 4-10, 2-7, 6-9; Curry sat Wednesday; Quickley 0-5, 1-3, 4-12). Boston is a pass by rule.',
    ],
    games: [
      { matchup: 'Thunder at Hawks', tip: '6:00 ET', line: 'OKC -1.5, total 228.5', close: 'ATL -1.5', score: 'OKC 120-110',
        calls: [
          { id: 'g1', type: 'game', call: 'Thunder -1.5', conf: 'lean', why: 'Back-to-back read: Atlanta played Saturday night, Oklahoma City has been off since Friday. Atlanta is also without three starters. The only side on the slate that rests on who played last night.', result: 'Thunder by 10 on the Hawks\' second night; the line had moved to ATL -1.5 by the close, so the read beat a three-point move against it', outcome: 'hit' },
          { id: 'g2', type: 'player', call: 'Alexander-Walker 3+ made threes', conf: 'like', why: '3-9, 5-12, 3-10: nine or more attempts each night with Johnson, McCollum and Wiggins out, makes flat at three or more. Clears the attempts rule at the 2.5 line (Saturday\'s 3.5 line was the book\'s, and he made exactly three).', result: '3-8 from three, 22 points', outcome: 'hit' },
          { id: 'g3', type: 'player', call: 'Daniels 9+ rebounds', conf: 'like', why: '15, 11, 9 his last three, average 3.2 above the 8.5 line the book used Saturday, spread 1.5. Clears the rebound rule.', result: '6 rebounds in 34 minutes', outcome: 'miss' },
        ],
        passes: [{ call: 'Okongwu threes', why: '4-8, 3-8, 1-5: makes falling.', result: '6-12 and 28 points; the falling-trend pass cost a winner for the first time' }] },
      { matchup: 'Jazz at Cavaliers', tip: '6:00 ET', line: 'CLE -8.5, total 236.5', close: 'CLE -8.5', score: 'CLE 119-115',
        calls: [
          { id: 'g4', type: 'player', call: 'Markkanen 3+ made threes', conf: 'like', why: '4-9, 3-9, 3-11: nine or more attempts each night as a starter, makes 4, 3, 3 which is flat, not falling. Clears the attempts rule; the 8.5 spread is under the 10-point bar but is the risk.', result: '3-11 from three, 20 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: '8.5 on form; Utah\'s three straight losses are not a reason.', result: 'Cleveland by 4, no cover' }, { call: 'Harden threes', why: 'Attempts 8, 8, 5.', result: 'not pulled' }, { call: 'Mitchell threes', why: 'Attempts 7, 7, 7.', result: 'not pulled' }] },
      { matchup: 'Kings at Heat', tip: '6:00 ET', line: 'MIA -14.5, total 233.5', close: 'MIA -14.5', score: 'MIA 119-107',
        calls: [
          { id: 'g5', type: 'player', call: 'Thompson 3+ made threes', conf: 'like', why: '4-9, 3-9, 4-8: clears the attempts rule for a third straight night. The 14.5 spread bars it, so a call, not a bet.', result: '3-6 from three', outcome: 'hit' },
        ],
        passes: [{ call: 'Everything else', why: '14.5. Giannis 13, 20, 14 and Sabonis 7, 10, 19 rebounds are both barred by the spread.', result: 'Miami by 12, no cover; Giannis 10 rebounds, Sabonis 15' }] },
      { matchup: 'Rockets at Raptors', tip: '3:30 ET', line: 'HOU -7.5, total 223.5', close: 'HOU -8.5', score: 'TOR 108-106',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Barnes was already out Friday when Toronto beat Golden State; the absence is in the line. Quickley\'s attempts 5, 3, 12; Sengun 5, 6, 8 rebounds.', result: 'Toronto outright without Barnes as an 8.5-point dog' }] },
      { matchup: 'Suns at Grizzlies', tip: '6:00 ET', line: 'MEM -4.5, total 220.5', close: 'MEM -5.5', score: 'PHX 105-96',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Memphis lost by 27 and Phoenix won twice without Brooks and Gillespie: form on both sides. Coward\'s makes fall 4, 2, 1; Booker\'s attempts 10, 7, 9; Maluach 7, 7, 12 rebounds.', result: 'Phoenix outright without Brooks and Gillespie; Memphis held to 96' }] },
      { matchup: 'Wizards at Nets', tip: '6:00 ET', line: 'BKN -3.5, total 223.5', close: 'BKN -1.5', score: 'BKN 105-102',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Washington beat New York and Brooklyn lost to Orlando: form. Brown\'s attempts 7, 8, 10; Sharpe 8, 11, 13 rebounds is not three above.', result: 'Brooklyn by 3; no cover at the 3.5 open, cover at the 1.5 close' }] },
      { matchup: 'Spurs at Pelicans', tip: '7:00 ET', line: 'SA -10.5, total 225.5', close: 'SA -10.5', score: 'SA 109-96',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '10.5 bars player calls; Wembanyama 12, 16, 13 rebounds is 2.2 above anyway.', result: 'Spurs by 13 covered; Wembanyama 27 and 12' }] },
      { matchup: 'Pistons at Celtics', tip: '6:00 ET', line: 'BOS -6.5, total 213.5', close: 'BOS -8.5', score: 'BOS 118-115',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side. Detroit without Cunningham and Duren beat Cleveland by 9; Thompson 9, 11, 13 rebounds is not three above a 10 line.', result: 'Boston by 3, no cover at 6.5 or 8.5; the no-Boston-side rule would have had the right side of a Detroit lean and did not take it' }] },
      { matchup: 'Warriors at Bucks', tip: '8:00 ET', line: 'GS -5.5, total 234.5', close: 'GS -8.5', score: 'GS 116-101',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Green and Melton sat Friday and Curry sat Wednesday; Milwaukee without Herro and Turner has lost five straight. Form against absences I cannot time. Curry\'s attempts 14, sat, 7.', result: 'Golden State by 15 covered both numbers' }] },
      { matchup: 'Pacers at Clippers', tip: '9:00 ET', line: 'IND -3.5, total 226.5', close: 'IND -5.5', score: 'IND 132-124',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Haliburton sat Thursday and the line already carries it; Zubac 16, 8, 10 rebounds is under the 11.5 line\'s bar; Nesmith\'s attempts 5, 4, 4.', result: 'Indiana by 8 covered; Zubac 13 rebounds in 29 minutes, over the 11.5 line the rule passed' }] },
    ],
    notes: [],
    bets: ['g3', 'g2', 'g4'],
    betsWhy: 'Daniels 9+ rebounds first (3.2 above the line in a 1.5-point game), then Alexander-Walker 3+ threes and Markkanen 3+ threes on the attempts rule. The Thunder lean is a game call; Thompson is spread-barred. Retro, not counted.',
    userBets: [],
    review: [
      'The back-to-back lean won against a three-point move the other way. That is the first time this track has had a side beat the close by that much, and it is the read the rules were built on: who played last night. Absence-or-b2b sides are 9-5 in the backfill.',
      'Three more attempts-rule threes hit (Alexander-Walker 3-8, Markkanen 3-11, Thompson 3-6); the family at the 2.5 line is 23-10. Markkanen at 3-11 is the rule\'s whole argument: volume carries a 27 percent night over the line.',
      'Daniels 6 rebounds was the rebound rule\'s miss: 15, 11, 9 was a falling run and the rule has no trend check for rebounds the way the threes rule does. Pre-register with the spread change: a rebound bet needs the last game at or above the line, not just the average.',
      'Okongwu 6-12 is the first time the falling-makes pass has cost a winner (it had passed Coward 1-5, Miller 1-6 and Okongwu 1-5 correctly). 3-1 for the pass; it stays.',
      'Two outright dogs at 7.5 and 4.5 (Toronto, Phoenix) and the column saw neither; same as Friday.',
    ],
  },
  {
    date: '2026-12-21', kind: 'retro', title: 'Monday backfill: ten games, seven of them back-to-back spots', written: 'Tue 12-22, 09:35 ET (blind, from boxes through 12-20 and the DraftKings open)',
    pricesAt: 'DraftKings opening line (ESPN odds feed); the feed\'s injury lists for a past game are today\'s and are not used; player calls at the 2.5 threes line and a 10 rebound line for Towns',
    read: [
      'Rested against the second night: Knicks (off since Friday) at Cleveland (beat Utah Sunday); Portland (Saturday) at Brooklyn (Sunday); Chicago (Saturday) at Miami (Sunday); Orlando (Saturday) against Sacramento (Sunday at Miami); Minnesota (Friday) against Phoenix (Sunday at Memphis); Lakers (Saturday) against Indiana (Sunday at the Clippers); Denver (Saturday) at the Clippers (Sunday). Seven leans, all on the schedule, none on form.',
      'Knicks at Cavaliers (CLE -2.5; 220.5). Towns 13, 11, 15 rebounds, three above a 10 line in a 2.5-point game; Bridges 6-10, 1-9, 4-10 from three. Cleveland\'s Mitchell 5-10 Sunday but 7, 7, 10 attempts; Harden\'s attempts 8, 5, 4.',
      'Blazers at Nets (POR -5.5; 221.5). Camara 3-10, 6-10, 7-14 from three, attempts rising, with Holiday back Saturday and Morant 31 in the overtime win at Charlotte. Murphy 4-11, 3-9, 5-8 for Brooklyn, eight or more each night; Brown\'s attempts 8, 10, 7.',
      'Kings at Magic (ORL -10.5), Pacers at Lakers (LAL -10.5), Bucks at Spurs (SA -15.5): spreads bar player calls, so Bane (5-11, 2-8, 7-11), da Silva (1-9, 3-9, 3-9) and Reaves (4-10, 4-10, 6-11) are calls, not bets. Ball 7-12, 5-15, 2-9 is falling; Klay\'s attempts dropped to 6; Giannis 20, 14, 10 rebounds clears the average but not the 9.5 spread.',
    ],
    games: [
      { matchup: 'Knicks at Cavaliers', tip: '7:00 ET', line: 'CLE -2.5, total 220.5', close: 'CLE -2.5', score: 'CLE 107-100',
        calls: [
          { id: 'h1', type: 'game', call: 'Knicks +2.5', conf: 'lean', why: 'Cleveland on the second night after Utah; New York off since Friday. Schedule read.', result: 'Cleveland by 7 on the second night', outcome: 'miss' },
          { id: 'h2', type: 'player', call: 'Towns 10+ rebounds', conf: 'like', why: '13, 11, 15 his last three, average 13, three above the line, spread 2.5, last game above the line. Clears the rebound rule.', result: '19 rebounds and 22 points', outcome: 'hit' },
          { id: 'h3', type: 'player', call: 'Bridges 3+ made threes', conf: 'like', why: '6-10, 1-9, 4-10: nine or more attempts each night, makes noisy, not falling. Clears the attempts rule.', result: '2-8 from three', outcome: 'miss' },
        ],
        passes: [{ call: 'Mitchell threes', why: 'Attempts 7, 7, 10.', result: 'not pulled' }, { call: 'Mobley rebounds', why: '6, 9, 12: not three above.', result: 'not pulled' }] },
      { matchup: 'Blazers at Nets', tip: '7:30 ET', line: 'POR -5.5, total 221.5', close: 'POR -9.5', score: 'BKN 112-95',
        calls: [
          { id: 'h4', type: 'game', call: 'Blazers -5.5', conf: 'lean', why: 'Brooklyn on the second night after Washington; Portland off since Saturday. Schedule read.', result: 'Brooklyn by 17 on the second night; the line had moved four points further to Portland by the close and lost by 26 against it', outcome: 'miss' },
          { id: 'h5', type: 'player', call: 'Camara 3+ made threes', conf: 'like', why: '3-10, 6-10, 7-14: attempts 10, 10, 14 as a starter, makes rising. Clears the attempts rule for a third column.', result: '3-7 from three', outcome: 'hit' },
          { id: 'h6', type: 'player', call: 'Murphy 3+ made threes', conf: 'like', why: '4-11, 3-9, 5-8: eight or more each night as a starter, makes flat. Clears the attempts rule.', result: 'Did not play; not in the box', outcome: 'void' },
        ],
        passes: [{ call: 'Clingan rebounds', why: '8, 9, 10: not three above.', result: 'not pulled' }, { call: 'Brown threes', why: 'Attempts 8, 10, 7.', result: 'not pulled' }] },
      { matchup: 'Bulls at Heat', tip: '7:30 ET', line: 'MIA -9.5, total 234.5', close: 'MIA -7.5', score: 'MIA 128-122',
        calls: [
          { id: 'h7', type: 'game', call: 'Bulls +9.5', conf: 'lean', why: 'Miami on the second night after Sacramento; Chicago off since Saturday. Schedule read at a big number.', result: 'Miami by 6; Chicago covered 9.5', outcome: 'hit' },
        ],
        passes: [{ call: 'Giannis rebounds', why: '20, 14, 10 clears the average; the 9.5 spread bars it.', result: '9; the spread bar passed a loser this time' }, { call: 'Thompson threes', why: 'Attempts fell to 6 on Sunday.', result: 'not pulled' }] },
      { matchup: 'Kings at Magic', tip: '7:00 ET', line: 'ORL -10.5, total 219.5', close: 'ORL -11.5', score: 'ORL 136-103',
        calls: [
          { id: 'h8', type: 'game', call: 'Magic -10.5', conf: 'lean', why: 'Sacramento on the second night after Miami, a road back-to-back; Orlando off since Saturday. Schedule read at a number I would not otherwise touch.', result: 'Orlando by 33', outcome: 'hit' },
          { id: 'h9', type: 'player', call: 'Bane 3+ made threes', conf: 'lean', why: '5-11, 2-8, 7-11: attempts clear, makes noisy. Spread-barred, so a call.', result: '7-9 from three, 30 points', outcome: 'hit' },
          { id: 'h10', type: 'player', call: 'da Silva 3+ made threes', conf: 'lean', why: '1-9, 3-9, 3-9: attempts clear, makes rising. Spread-barred, so a call.', result: '3-8 from three', outcome: 'hit' },
        ],
        passes: [{ call: 'Sabonis rebounds', why: '19, 15, 10: falling, and the spread.', result: '9 in 22 minutes of a 33-point loss' }] },
      { matchup: 'Suns at Wolves', tip: '8:00 ET', line: 'MIN -8.5, total 219.5', close: 'MIN -8.5', score: 'PHX 119-113',
        calls: [
          { id: 'h11', type: 'game', call: 'Wolves -8.5', conf: 'lean', why: 'Phoenix on the second night after Memphis without Brooks and Gillespie; Minnesota off since Friday. Schedule read.', result: 'Phoenix outright by 6 on the second night without Brooks and Gillespie', outcome: 'miss' },
        ],
        passes: [{ call: 'Ball threes', why: '7-12, 5-15, 2-9: falling.', result: 'not pulled' }, { call: 'Booker threes', why: 'Attempts 7, 9, 4.', result: 'not pulled' }] },
      { matchup: 'Pacers at Lakers', tip: '10:30 ET', line: 'LAL -10.5, total 232.5', close: 'LAL -10.5', score: 'LAL 109-108',
        calls: [
          { id: 'h12', type: 'game', call: 'Lakers -10.5', conf: 'lean', why: 'Indiana on the second night after the Clippers without Haliburton; Lakers off since Saturday. Schedule read.', result: 'Lakers by 1; no cover', outcome: 'miss' },
          { id: 'h13', type: 'player', call: 'Reaves 3+ made threes', conf: 'lean', why: '4-10, 4-10, 6-11: attempts clear, makes rising. Spread-barred, so a call.', result: '0-5 from three, 16 points', outcome: 'miss' },
        ],
        passes: [{ call: 'Kessler rebounds', why: '12, 8, 13 against 11.5.', result: '20 against 11.5; the rule passed him at 12, 8, 13' }, { call: 'Zubac rebounds', why: '8, 10, 13 against 11.5.', result: '9' }] },
      { matchup: 'Nuggets at Clippers', tip: '10:30 ET', line: 'DEN -8.5, total 229.5', close: 'DEN -10.5', score: 'DEN 126-88',
        calls: [
          { id: 'h14', type: 'game', call: 'Nuggets -8.5', conf: 'lean', why: 'Clippers on the second night after Indiana; Denver off since Saturday. Schedule read.', result: 'Denver by 38', outcome: 'hit' },
        ],
        passes: [{ call: 'Jokic rebounds', why: '11, 4, 4.', result: 'not pulled' }, { call: 'Murray threes', why: 'Attempts 12, 7, 5.', result: 'not pulled' }] },
      { matchup: '76ers at Hornets', tip: '7:00 ET', line: 'PHI -1.5, total 212.5', close: 'PHI -1.5', score: 'CHA 107-96',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Neither team played Sunday; no starter clears the attempts rule (Allen 0-7 Saturday, Maxey\'s attempts 5, 8, 5).', result: 'Charlotte outright, a fifth straight win' }] },
      { matchup: 'Grizzlies at Pelicans', tip: '8:00 ET', line: 'MEM -3.5, total 230.5', close: 'MEM -3.5', score: 'MEM 102-90',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Both on the second night; Coward\'s attempts 9, 5, 14; Porter\'s 7, 14, 4.', result: 'Memphis by 12 covered' }] },
      { matchup: 'Bucks at Spurs', tip: '8:00 ET', line: 'SA -15.5, total 223.5', close: 'SA -12.5', score: 'SA 118-103',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Both on the second night and 15.5.', result: 'Spurs by 15, no cover at 15.5' }] },
    ],
    notes: [],
    bets: ['h2', 'h5', 'h6', 'h3'],
    betsWhy: 'Towns 10+ rebounds first (three above in a 2.5-point game, last game 15), then Camara, Murphy and Bridges on the attempts rule. The seven schedule leans are game calls, graded against the open. Retro, not counted.',
    userBets: [],
    review: [
      'Seven schedule leans went 4-3 at the open. The three that won big (Orlando by 33, Denver by 38, Chicago covering) were also the three the market moved toward before tip; the three that lost (Knicks, Wolves, Lakers) had not moved. Portland lost by 17 while the line moved four points toward it, which is the Morant-type news a blind retro cannot see. Over the backfill the rested-against-second-night read is now 10-6 as a lean; it is a lean, not an edge, until it beats the close and not the open.',
      'Towns 19 rebounds is the rebound rule with the new last-game check doing its job; Camara 3-7 is the attempts rule for a third straight column (he is 3-0 on it). Bridges 2-8 is the rule\'s loss, and Murphy\'s void is the retro problem the memory note warns about: the DNP list cannot tell me in advance who sits. Threes at the 2.5 line: 26-11 live and retro.',
      'The two spread-barred calls on Orlando both hit (Bane 7-9, da Silva 3-8) while the spread bar was right on the Reaves side (0-5 in a one-point game). The bar is about blowouts cutting minutes; Bane had 27 minutes in a 33-point win and still made seven. The threes bar at 10 points is less necessary than the rebound bar; pre-register for the review: drop the spread bar for threes, keep it for rebounds.',
      'Kessler 20 rebounds against an 11.5 line, passed because 12, 8, 13 is not three above: the second time this week the rule passed a Kessler winner. No change; the rule is about averages, and his average is not there.',
    ],
  },
  {
    date: '2026-12-22', kind: 'live', title: 'Tuesday column: three games', written: 'Tue 12-22, 08:55 ET',
    pricesAt: 'DraftKings sides at 08:45 ET (ESPN odds feed); player lines FanDuel and DraftKings at 08:50 ET (The Odds API); morning injury report, the 5:30 report decides the day-to-days',
    read: [
      'Raptors at Wizards (WSH -1.5, opened TOR -1.5; 221.5). Toronto without Barnes for a third game and Poeltl day-to-day; the line moved three points to Washington since the open. Quickley 1-3, 4-12, 4-8 from three; Young 0-4, 2-8, 5-12; Davis 19 and 9 rebounds around a night off. Nothing clears a rule.',
      'Pistons at Thunder (OKC -1.5, opened DET -2.5; 219.5). Four-point move to Oklahoma City. Hartenstein back with 16 rebounds Sunday (12, 5, 16 in his last three played, against an 11.5 line); Caruso out, Jalen Williams day-to-day. Detroit without Cunningham and Duren has gone 2-1 (beat Cleveland, lost at Boston by 3); Collins 5, 13, 10 rebounds against a 5.5 line at FanDuel and 6.5 at DraftKings; Robinson 3-8, 3-5, 5-8 from three; McCain 4-10, 5-8 but five attempts on Wednesday.',
      'Mavericks at Warriors (GS -3.5; 227.5). Irving out and Marshall day-to-day for Dallas, rested since Flagg\'s 48 on Saturday; Flagg 35, 19, 48 against a 27.5 line. Golden State beat Milwaukee by 15 with Curry 6-11 (his line is 4.5 threes tonight), Green, Horford and Payton day-to-day, Melton out. Curry\'s attempts 14, sat, 7, 11 do not clear the rule and the 4.5 line is a different bet anyway.',
    ],
    games: [
      { matchup: 'Raptors at Wizards', tip: '7:00 ET', line: 'WSH -1.5 (opened TOR -1.5), total 221.5', close: 'WSH +1.5', score: 'WSH 109-102',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'No back-to-back, Barnes already priced, and a three-point move since the open. Pass.', result: 'Washington by 7; the line moved back to Toronto by the close and lost' }, { call: 'Quickley threes', why: 'Attempts 3, 12, 8.', result: '4-11 and a career-high-tying 40; the attempts rule (3, 12, 8) passed a winner' }, { call: 'Davis rebounds', why: '19, rest, 9 against 10.5: two games is not a run.', result: '16 against 10.5; two-game run was not enough for the rule and it hit anyway' }, { call: 'Young threes', why: 'Attempts 4, 8, 12 and 0-4 in the first of them.', result: '1-5' }] },
      { matchup: 'Pistons at Thunder', tip: '8:00 ET', line: 'OKC -1.5 (opened DET -2.5), total 219.5', close: 'DET -1.5', score: 'DET 127-117',
        calls: [
          { id: 'i1', type: 'player', call: 'Collins 6+ rebounds (FanDuel line 5.5, -162; DraftKings 6.5, +110)', conf: 'like', why: '5, 13, 10 his last three starting at the four with Duren out: average 9.3, 3.8 above the FanDuel line, last game above it, spread 1.5. Clears the rebound rule at FanDuel\'s line and misses DraftKings\' 6.5 by 0.2. The -162 is a steep price for a family that is 9-9; the rule says bet, the price says small.', result: '5 rebounds in 31 minutes with 17 points; under the 5.5 line by half', outcome: 'miss' },
        ],
        passes: [{ call: 'Side', why: 'No back-to-back; both teams missing starters; four points of movement since the open. Pass.', result: 'Detroit outright by 10 after the line swung back to Detroit -1.5' }, { call: 'Hartenstein rebounds', why: '12, 5, 16 in his last three played against 11.5: average 11, not three above.', result: '12 against 11.5; a rebound short of the rule and over the line' }, { call: 'McCain threes', why: 'Attempts 5, 10, 8: the 5 fails.', result: '2-8' }, { call: 'Robinson threes', why: 'Attempts 8, 5, 8.', result: '5-8; attempts 8, 5, 8 failed the rule and he hit' }, { call: 'Thompson rebounds', why: '11, 13, 8 against 8.5: 2.2 above.', result: '5' }] },
      { matchup: 'Mavericks at Warriors', tip: '10:00 ET', line: 'GS -3.5, total 227.5', close: 'DAL -3.5', score: 'DAL 128-118',
        calls: [
          { id: 'i2', type: 'player', call: 'Flagg over 27.5 points (FanDuel -125; DraftKings 28.5 -111)', conf: 'like', why: '35, 19, 48 with Irving out; the shots are his (23, 20, 24). Points call, so a call, not a bet, and the 19 is why.', result: '29 points on 9-17, over 27.5 by 1.5', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Neither team on a back-to-back; Dallas\'s absences are a week old and in the line; Golden State\'s day-to-days decide it at 5:30. Pass.', result: 'Curry sat and the line flipped seven points from GS -3.5 to DAL -3.5; Dallas by 10 covered the close' }, { call: 'Curry threes', why: 'The line is 4.5, and his attempts 14, sat, 7, 11 do not clear the rule.', result: 'Did not play' }, { call: 'Flagg rebounds', why: '7, 13, 7 against 7.5: 1.5 above.', result: '8 against 7.5' }, { call: 'Podziemski threes', why: 'Attempts 5, 7, 9.', result: 'not pulled' }, { call: 'Gafford rebounds', why: '7, 8, 5 against 6.5.', result: 'not pulled' }] },
    ],
    notes: [],
    bets: ['i1'],
    betsWhy: 'One bet: Collins 6+ rebounds at FanDuel\'s 5.5 line. It is the only call that clears a rule against a real line tonight. Flagg is a points call. All three sides pass: no back-to-backs, and two of the three lines have already moved three or four points.',
    userBets: [{ bet: 'Collins 6+ rebounds, straight at -160 (FanDuel)', taken: 'the column\'s one straight, at the price it named (-162 at 08:50; -160 taken)', result: '' }],
    review: [
      'Collins 5 at a 5.5 line is the rebound rule losing at a bad price: the rule qualified him at FanDuel\'s number and the market had it at -162 for a reason. The family is 9-10. The pre-registered price cap gets a number now: no rebound bet shorter than -140, judged at the review with the spread change.',
      'Three passes hit that the rules would not take: Quickley 4-11 (an attempt count of 3 in one game failed him), Davis 16 (two games is not a run), Robinson 5-8 (five attempts one night). The attempts rule is strict on purpose and it is 26-11 at the 2.5 line because of it; one night of near-misses does not loosen it.',
      'Dallas at Golden State flipped seven points when Curry was ruled out, from GS -3.5 to DAL -3.5, and Dallas covered the new number by 6.5. Same shape as the Pacers-Warriors game on 12-16: the market moves on the 5:30 report faster than a morning column can, and the morning side was a pass, which is the only right answer to that.',
      'Flagg 29 is a points call hitting by 1.5. Still never a bet.',
    ],
  },
  {
    date: '2026-12-23', kind: 'live', title: 'Wednesday column: fifteen games', written: 'Wed 12-23, 15:45 ET',
    pricesAt: 'DraftKings sides at 15:40 ET (ESPN odds feed); player lines FanDuel and DraftKings at 15:45 ET (The Odds API); afternoon injury report, the 5:30 report decides the day-to-days',
    read: [
      'Schedule. Pistons at Hawks (ATL -2.5, opened -1.5), Cavaliers at Wizards (CLE -8.5, opened -7.5), Raptors at Grizzlies (MEM -6.5), Warriors at Clippers (LAC +4.5): rested team against the second night, line unmoved or moved a point with the read. Leans. Thunder at Pelicans moved four points to Oklahoma City (NO -1.5 to OKC -2.5) and Mavericks at Kings two to Dallas (-5.5 to -7.5): the market has gone the other way on both, so they pass by rule. Toronto is also without Barnes and has Poeltl day-to-day; Golden State has Green out and Curry and Horford day-to-day, which is why the Clippers lean is last.',
      'Threes, at the 2.5 line. Da Silva 3-9, 3-9, 3-8 (Orlando, spread 3.5); Quickley 4-12, 4-8, 4-11 (Toronto, 6.5, on the second night after a 40-point game); Markkanen 3-9, 3-11, 3-11 (Utah, 6.5). All three starters, eight or more attempts each night, makes flat. Bane 2-8, 5-11, 7-9 clears the attempts rule but his line is 3.5, so the bet is four or more at even money. Alexander-Walker 5-12, 3-10, 3-8 at a 3.5 line is a call. McCain 4-10, 5-8, 2-8 clears the rule and has no line posted.',
      'Rebounds. Nothing clears the rule at a real line under a 7-point spread. Davis 19, 9, 16 is 4.2 above 10.5 but the spread is 8.5 and he is day-to-day; Morez Johnson 13, 9, 13 is 3.8 above 6.5 but Dallas moved to -7.5; Bassey 4, 13, 13 has no line posted; Towns\'s line jumped to 13.5 (19, 15, 11 is 1.5 above); Kessler 20, 13, 8 is 2.2 above 11.5; Jokic 8, 4, 4 against 10.5.',
      'Spread-barred: Blazers at Celtics (10.5, and no Boston side), Spurs at Nets (11.5), Wolves at Bucks (11.5; Ball 5-15, 2-9, 6-10 at a 3.5 line would be a call anyway). Camara\'s attempts fell to 7 on Monday.',
    ],
    games: [
      { matchup: 'Pistons at Hawks', tip: '7:00 ET', line: 'ATL -2.5 (opened -1.5), total 219.5', close: 'ATL -2.5', score: 'ATL 129-102',
        calls: [
          { id: 'j1', type: 'game', call: 'Hawks -2.5', conf: 'lean', why: 'Detroit on the second night after winning at Oklahoma City; Atlanta off since Sunday. Line moved one point with the read.', result: 'Atlanta by 27', outcome: 'hit' },
          { id: 'j2', type: 'player', call: 'Alexander-Walker 4+ made threes (book line 3.5; FanDuel +126, DraftKings +124)', conf: 'lean', why: '5-12, 3-10, 3-8: attempts clear the rule, makes 5, 3, 3. At 3.5 the book wants four, which he has done once in three. Call, not a bet; the 12-19 lesson.', result: '1-6 from three', outcome: 'miss' },
        ],
        passes: [{ call: 'Robinson threes', why: '3-5, 5-8, 5-8: five attempts on Friday fail the rule, as they did Tuesday when he hit.', result: 'not pulled' }, { call: 'Daniels rebounds', why: '9, 6, 6 against 8.5.', result: 'not pulled' }, { call: 'Okongwu rebounds', why: '8, 10, 10 against 7.5: 1.8 above.', result: 'not pulled' }] },
      { matchup: 'Cavaliers at Wizards', tip: '7:00 ET', line: 'CLE -8.5 (opened -7.5), total 224.5', close: 'CLE -10.5', score: 'CLE 125-112',
        calls: [
          { id: 'j3', type: 'game', call: 'Cavaliers -8.5', conf: 'lean', why: 'Washington on the second night after beating Toronto; Cleveland off since Monday. Line moved one point with the read. Big number for a schedule lean, which is the risk.', result: 'Cleveland by 13; covered 8.5 and the 10.5 close', outcome: 'hit' },
        ],
        passes: [{ call: 'Davis rebounds', why: '19, 9, 16 clears the average by 4.2, but the spread is 8.5 and he is day-to-day. The spread rule is under review; it is still the rule.', result: 'not pulled; Davis was day-to-day' }, { call: 'Mitchell threes', why: 'Attempts 7, 10, 9: the 7 fails.', result: 'not pulled' }, { call: 'Merrill threes', why: '8-13 on Monday after 2-4 and 2-2: attempts fail.', result: 'not pulled' }] },
      { matchup: 'Raptors at Grizzlies', tip: '8:00 ET', line: 'MEM -6.5, total 218.5', close: 'MEM -5.5', score: 'MEM 141-104',
        calls: [
          { id: 'j4', type: 'game', call: 'Grizzlies -6.5', conf: 'lean', why: 'Toronto on the second night after Washington, without Barnes and with Poeltl day-to-day; Memphis off since Monday. Line unmoved.', result: 'Memphis by 37', outcome: 'hit' },
          { id: 'j5', type: 'player', call: 'Quickley 3+ made threes (book line 2.5; FanDuel -120, DraftKings -123)', conf: 'like', why: '4-12, 4-8, 4-11: eight or more attempts each night with Barnes out, makes flat at four. Clears the attempts rule. Second night after 40 points is the risk.', result: '2-5 from three in 21 minutes of a 37-point loss', outcome: 'miss' },
        ],
        passes: [{ call: 'Coward threes', why: 'Attempts 5, 14, 7 and day-to-day.', result: 'not pulled' }, { call: 'Murray-Boyles rebounds', why: '7, 11, 8 against 6.5: 2.2 above.', result: 'not pulled' }] },
      { matchup: 'Warriors at Clippers', tip: '10:40 ET', line: 'LAC +4.5, total 229.5', close: 'GS -5.5', score: 'LAC 114-109',
        calls: [
          { id: 'j6', type: 'game', call: 'Clippers +4.5', conf: 'lean', why: 'Golden State on the second night after losing to Dallas, Green out, Curry and Horford day-to-day; Clippers off since Monday\'s 38-point loss. Line unmoved. The weakest of the four schedule leans because Curry\'s status will move it at 5:30.', result: 'Clippers outright by 5', outcome: 'hit' },
        ],
        passes: [{ call: 'Bassey rebounds', why: '4, 13, 13 and no line posted.', result: '5 in 16 minutes; no line was posted' }, { call: 'Podziemski threes', why: 'Attempts 7, 9, 9: the 7 fails.', result: '5-10; attempts 7, 9, 9 failed the rule and he hit' }, { call: 'Curry threes', why: 'Day-to-day; line 4.5.', result: '5-17' }] },
      { matchup: 'Hornets at Magic', tip: '7:00 ET', line: 'ORL -3.5 (opened -2.5), total 207.5', close: 'ORL -3.5', score: 'CHA 129-114',
        calls: [
          { id: 'j7', type: 'player', call: 'da Silva 3+ made threes (book line 2.5; FanDuel -132, DraftKings -163)', conf: 'like', why: '3-9, 3-9, 3-8: starter with eight or more attempts each night, makes flat at three. Clears the attempts rule; 5-2 on this track.', result: '2-4 from three in 39 minutes; four attempts', outcome: 'miss' },
          { id: 'j8', type: 'player', call: 'Bane 4+ made threes (book line 3.5; FanDuel +100, DraftKings -106)', conf: 'lean', why: '2-8, 5-11, 7-9: attempts clear the rule, makes rising, and the line is 3.5 at even money. A bet at the book\'s line, listed last among the straights because 3.5 is a different bet from 2.5.', result: '4-11 from three, 28 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Neither team played Tuesday; Diabate out for Charlotte is the only news and the line has moved a point on it.', result: 'Charlotte outright by 15, a sixth straight win' }, { call: 'Allen threes', why: '5-11, 0-7, 5-8: the 7 fails.', result: 'not pulled' }, { call: 'Reid rebounds', why: '8, 16, 8 against 8.5: 2.2 above.', result: 'not pulled' }] },
      { matchup: 'Jazz at Knicks', tip: '7:30 ET', line: 'NY -6.5 (opened -8.5), total 224.5', close: 'NY -8.5', score: 'UTAH 127-114',
        calls: [
          { id: 'j9', type: 'player', call: 'Markkanen 3+ made threes (book line 2.5; FanDuel -166, DraftKings -164)', conf: 'like', why: '3-9, 3-11, 3-11: nine or more attempts each night, makes flat at three. Clears the attempts rule for a second column (3-11 hit on Sunday). The price is the steepest on the ticket.', result: '7-12 from three, 30 points', outcome: 'hit' },
        ],
        passes: [{ call: 'Side', why: 'Neither team played Tuesday; Brunson day-to-day and the line has already moved two points on it.', result: 'Utah outright as an 8.5-point dog' }, { call: 'Towns rebounds', why: '19, 15, 11 against a 13.5 line: 1.5 above. The book moved the line to him.', result: '15 against 13.5; the book\'s move to 13.5 was right to pass on' }, { call: 'Brunson threes', why: 'Day-to-day; attempts 4, 7, sat.', result: '2-6' }] },
      { matchup: 'Thunder at Pelicans', tip: '8:00 ET', line: 'OKC -2.5 (opened NO -1.5), total 226.5', close: 'OKC -2.5', score: 'OKC 108-98',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Oklahoma City on the second night says New Orleans, and the line moved four points to Oklahoma City. Pass by rule.', result: 'Thunder by 10 on the second night; the four-point move was right and the pass on it was right' }, { call: 'McCain threes', why: '4-10, 5-8, 2-8 clears the attempts rule and no line is posted.', result: '4-10 with no line posted' }, { call: 'Hartenstein rebounds', why: '12, 16, 5 against 11.5: average 11.', result: '11' }] },
      { matchup: 'Mavericks at Kings', tip: '10:00 ET', line: 'DAL -7.5 (opened -5.5), total 227.5', close: 'DAL -7.5', score: 'DAL 117-111',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Dallas on the second night says Sacramento, and the line moved two points to Dallas. Pass by rule.', result: 'Dallas by 6 on the second night, no cover at 7.5; the moved-line pass cost nothing' }, { call: 'Johnson rebounds', why: '13, 9, 9 against 6.5 is 3.8 above, and the spread is now 7.5. The spread rule is under review; it is still the rule.', result: '5 against 6.5; the spread rule passed a loser' }, { call: 'Sabonis rebounds', why: '9, 15, 19 against 11.5: 2.8 above and day-to-day.', result: 'not pulled' }] },
      { matchup: 'Bulls at Heat', tip: '7:30 ET', line: 'MIA -8.5, total 236.5', close: 'MIA -8.5', score: 'CHI 143-110',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Neither team played Tuesday. Powell\'s attempts 8, 4, 7; Thompson\'s 8, 6, 8 at a 3.5 line; Giannis 10, 9, 14 against 12.5.', result: 'Chicago outright by 33 as an 8.5-point dog' }] },
      { matchup: 'Rockets at 76ers', tip: '7:30 ET', line: 'HOU -5.5 (opened -4.5), total 224.5', close: 'HOU -6.5', score: 'HOU 124-97',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Neither team played Tuesday; Embiid and LeBron out is a week old. VanVleet\'s attempts 6, 7, 15; Maxey\'s 5, 8, 7; Sengun 10, 5, 6 rebounds against 9.5.', result: 'Houston by 27' }] },
      { matchup: 'Pacers at Suns', tip: '9:00 ET', line: 'PHX -2.5, total 223.5', close: 'PHX -2.5', score: 'IND 111-82',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Neither team played Tuesday; Zubac and Bridges day-to-day. Zubac 9, 13, 10 against 10.5; Booker\'s attempts 9, 4, 10.', result: 'Indiana outright by 29' }] },
      { matchup: 'Nuggets at Lakers', tip: '10:00 ET', line: 'LAL -3.5 (opened -4.5), total 234.5', close: 'LAL -2.5', score: 'DEN 132-110',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'Neither team played Tuesday. Kessler 20, 13, 8 against 11.5 is 2.2 above; Jokic 8, 4, 4; Reaves\'s attempts 10, 5, 10; Doncic\'s line is 4.5.', result: 'Denver outright by 22; Murray 8-12; Kessler 4 in 25 minutes' }] },
      { matchup: 'Blazers at Celtics', tip: '7:30 ET', line: 'BOS -10.5 (opened -9.5), total 215.5', close: 'BOS -10.5', score: 'BOS 107-104 (OT)',
        calls: [
        ],
        passes: [{ call: 'Everything', why: 'No Boston side; 10.5 bars player calls; Camara\'s attempts fell to 7.', result: 'Boston by 3 in overtime, no cover' }] },
      { matchup: 'Spurs at Nets', tip: '7:30 ET', line: 'SA -11.5, total 215.5', close: 'SA -11.5', score: 'SA 94-90',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '11.5 bars player calls; Champagnie\'s makes fall 4, 4, 2 anyway.', result: 'Spurs by 4, no cover' }] },
      { matchup: 'Wolves at Bucks', tip: '8:00 ET', line: 'MIN -11.5 (opened -10.5), total 226.5', close: 'MIN -11.5', score: 'MIN 104-96',
        calls: [
        ],
        passes: [{ call: 'Everything', why: '11.5 bars player calls; Ball\'s line is 3.5.', result: 'Wolves by 8, no cover' }] },
    ],
    notes: [],
    bets: ['j7', 'j5', 'j9', 'j8'],
    betsWhy: 'Da Silva, Quickley and Markkanen clear the attempts rule at the book\'s 2.5 line, in that order of price (FanDuel -132, -120, -166). Bane 4+ is fourth, at even money on a 3.5 line. The four schedule leans (Hawks, Cavaliers, Grizzlies, Clippers) are game calls; Alexander-Walker 4+ is a call.',
    userBets: [{ bet: 'Three FanDuel parlays (logged by the daily session in user-bets.js): HOU/MIN/MEM/DAL moneylines; Markkanen 2+ threes + OKC moneyline + Quickley 2+ threes; ORL/OKC/MIN/MEM/DAL moneylines', taken: 'the props parlay took the column\'s Markkanen and Quickley at 2+ (the column said 3+); the moneyline parlays are the daily track\'s', result: 'Two of three won. The props parlay won: Markkanen 7-12, Quickley 2-5 (over 1.5, under the column\'s 2.5), Thunder by 10. The four-leg moneyline parlay won; the five-leg lost on Orlando (Charlotte by 15).' }],
    review: [
      'The four schedule leans went 4-0 and three of them by double digits (Atlanta 27, Memphis 37, Cleveland 13), with the Clippers winning outright as the dog. That is the rested-against-second-night read at its best, and it was written at numbers the market then moved toward on two of the four. Live game calls are 12-4. It stays a lean until it beats the close over a real sample, but it is the only side read this track has, and it is working.',
      'The threes split 2-2 and both misses were minutes, not shooting: Quickley played 21 minutes in a 37-point loss (2-5), da Silva got four attempts in 39 minutes as Charlotte ran Orlando off the floor. Bane 4-11 at 3.5 and Markkanen 7-12 hit. The family is 28-13 at the 2.5 line, 1-2 at 3.5.',
      'The user took Markkanen and Quickley at 2+ in a FanDuel parlay with the Thunder moneyline and won; Quickley\'s 2-5 lost my 3+ and won their 2+. Lower lines at shorter prices on the column\'s threes have now beaten the column\'s own line twice (Camara 2+, Quickley 2+). That is a real pattern worth a pre-registered test: 2+ at the book\'s price against 3+ at the book\'s price, over the next thirty threes calls.',
      'Five outright dogs (Charlotte, Utah, Chicago by 33, Indiana by 29, Denver by 22) and none of them were readable from the schedule; three were against teams that had just played Monday, which is not a read either.',
    ],
  },
  {
    date: '2026-12-25', kind: 'live', title: 'Christmas column: five games', written: 'Fri 12-25, 11:45 ET',
    pricesAt: 'DraftKings sides at 11:40 ET (ESPN odds feed); player lines FanDuel and DraftKings at 11:45 ET (The Odds API); morning injury report',
    read: [
      'Spurs at Knicks (SA -4.5, opened NY -1.5; 211.5). Towns 15, 19, 15 rebounds against a 12.5 line: 3.8 above, last game above. Bridges 4-10, 2-8, 7-14 clears the attempts rule but his line is 1.5, which is not the bet the rule was built on. Wembanyama 13, 12, 16 against 12.5 is 1.2 above; Champagnie\'s attempts fell to 5.',
      'Thunder at Wolves (MIN -4.5, opened OKC -3.5; 223.5). Jalen Williams, Wallace, Mitchell and Jaylin Williams out for Oklahoma City, and an eight-point swing says the market expects more. McCain 4-10, 2-8, 4-10 from three at a 2.5 line and plus money. Hartenstein 16, 12, 11 against 11.5 is 1.5 above; Gobert 14, 10, 18 is 2.5 above.',
      'Nuggets at Warriors (DEN -4.5, opened -2.5; 236.5). Curry day-to-day after 5-17; Green back Wednesday. Podziemski 3-9, 7-9, 5-10 from three, nine or more attempts each night. Murray 8-12 Wednesday but 5 attempts Monday; Jokic 4, 8, 6 rebounds against 10.5.',
      'Heat at Celtics (BOS -6.5; 226.5). Robinson 7, 11, 11 rebounds against DraftKings\' 6.5 (FanDuel 7.5): 3.2 above the lower line in 24-minute stints. Tatum\'s makes fall 7, 4, 2; George\'s attempts 7, 11, 12; Thompson\'s 8, 6, 10.',
      '76ers at Lakers (LAL -1.5; 219.5). Doncic out, Embiid out, LeBron day-to-day in his return to Los Angeles. Nothing clears a rule: Maxey 0-5 and seven attempts, Reaves 0-5, Kessler 8, 20, 4.',
    ],
    games: [
      { matchup: 'Spurs at Knicks', tip: '12:00 ET', line: 'SA -4.5 (opened NY -1.5), total 211.5', close: 'SA -4.5', score: 'SA 93-91',
        calls: [
          { id: 'k1', type: 'player', call: 'Towns 13+ rebounds (book line 12.5; DraftKings -107, FanDuel -118)', conf: 'like', why: '15, 19, 15 his last three, average 3.8 above the line, last game above it, spread 4.5. Clears the rebound rule at a fair price against a Spurs front of Wembanyama and Kornet.', result: '11 rebounds in 35 minutes of a two-point game; 15, 19, 15 became 11 against Wembanyama\'s 13.', outcome: 'loss' },
        ],
        passes: [{ call: 'Side', why: 'Six-point move to San Antonio since the open on no schedule read. Pass by rule.', result: 'Spurs by 2, did not cover; Wembanyama 41 and 13' }, { call: 'Bridges threes', why: '4-10, 2-8, 7-14 clears the attempts rule and the book\'s line is 1.5.', result: '0-5, scoreless in 38 minutes' }, { call: 'Wembanyama rebounds', why: '13, 12, 16 against 12.5: 1.2 above.', result: '13' }] },
      { matchup: 'Thunder at Wolves', tip: '8:00 ET', line: 'MIN -4.5 (opened OKC -3.5), total 223.5', close: 'MIN -3.5', score: 'OKC 114-107',
        calls: [
          { id: 'k2', type: 'player', call: 'McCain 3+ made threes (book line 2.5; FanDuel +104, DraftKings -106)', conf: 'like', why: '4-10, 2-8, 4-10: eight or more attempts each night as a starter with Jalen Williams, Wallace and Mitchell out, makes noisy, not falling. Clears the attempts rule at plus money.', result: '5-9 from three, a season-high 31 points.', outcome: 'win' },
        ],
        passes: [{ call: 'Side', why: 'Eight-point swing to Minnesota since the open. Pass by rule; whatever the market knows, I do not.', result: 'Thunder outright after the eight-point swing to Minnesota' }, { call: 'Hartenstein rebounds', why: '16, 12, 11 against 11.5: 1.5 above.', result: '9' }, { call: 'Gobert rebounds', why: '14, 10, 18 against 11.5: 2.5 above.', result: '13' }, { call: 'Ball threes', why: 'Attempts 9, 10, 5 and the line is 3.5.', result: '3-8' }] },
      { matchup: 'Nuggets at Warriors', tip: '10:30 ET', line: 'DEN -4.5 (opened -2.5), total 236.5', close: 'DEN -3.5', score: 'DEN 116-108',
        calls: [
          { id: 'k3', type: 'player', call: 'Podziemski 3+ made threes (book line 2.5; FanDuel -114, DraftKings -105)', conf: 'like', why: '3-9, 7-9, 5-10: nine or more attempts each night as a starter, makes 3, 7, 5. Clears the attempts rule; if Curry sits the attempts go up, not down.', result: '3-7 in 34 minutes with Curry playing.', outcome: 'win' },
        ],
        passes: [{ call: 'Side', why: 'Two points to Denver since the open with Curry day-to-day; no schedule read. Pass.', result: 'Nuggets by 8, covered' }, { call: 'Murray threes', why: 'Attempts 7, 5, 12: the 5 fails.', result: '5-14' }, { call: 'Curry threes', why: 'Day-to-day; line 4.5; two games in the last three.', result: '4-10, played' }, { call: 'Jokic rebounds', why: '4, 8, 6 against 10.5.', result: '14' }] },
      { matchup: 'Heat at Celtics', tip: '5:00 ET', line: 'BOS -6.5 (opened -5.5), total 226.5', close: 'BOS -6.5', score: 'BOS 131-85',
        calls: [
          { id: 'k4', type: 'player', call: 'Robinson 7+ rebounds (DraftKings line 6.5, -145; FanDuel 7.5, +104)', conf: 'lean', why: '7, 11, 11 his last three in 24 to 26 minutes off the bench: average 9.7, 3.2 above DraftKings\' line, last game above it, spread 6.5. Clears the rule at DraftKings\' number and misses FanDuel\'s by 0.8. The -145 is the Collins shape; listed last for that reason.', result: '6 rebounds in 14 minutes: the game was over by halftime and the bench minutes went elsewhere.', outcome: 'loss' },
        ],
        passes: [{ call: 'Side', why: 'No Boston side.', result: 'Celtics by 46' }, { call: 'Tatum threes', why: '7-11, 4-10, 2-10: makes falling, and the line is 3.5.', result: '5-11' }, { call: 'George threes', why: 'Attempts 7, 11, 12: the 7 fails.', result: 'not pulled' }, { call: 'Thompson threes', why: 'Attempts 8, 6, 10 and the line is 3.5.', result: '0-4' }, { call: 'Giannis rebounds', why: '10, 9, 9 against 12.5.', result: '7' }] },
      { matchup: '76ers at Lakers', tip: '3:00 ET', line: 'LAL -1.5, total 219.5', close: 'LAL -2.5', score: 'PHI 126-104',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Doncic out is the read and the line has not moved on it since the open, which means it was in the number already; Reaves is a second creator, so the lone-engine fade does not apply. LeBron\'s status at tip is the other half.', result: '76ers outright by 22; LeBron 24 and 12 in his return' }, { call: 'Maxey threes', why: '1-7, 0-5 and seven attempts.', result: '' }, { call: 'Kessler rebounds', why: '8, 20, 4 against 11.5.', result: '' }, { call: 'Reaves threes', why: 'Attempts 10, 5, 3.', result: '' }] },
    ],
    notes: [],
    bets: ['k1', 'k2', 'k3', 'k4'],
    betsWhy: 'Towns 13+ rebounds (DraftKings -107) first: 3.8 above the line in a 4.5-point game. McCain 3+ (FanDuel +104) and Podziemski 3+ (FanDuel -114) on the attempts rule. Robinson 7+ (DraftKings -145) last, a bench rebound bet at a steep price that the rule allows and the queued price cap would not.',
    userBets: [{ bet: 'FanDuel parlay: Spurs ML (-185) + Lakers ML (+104) + Celtics ML (-230), +351', taken: 'logged by the daily session on 12-26', result: 'lost on the Lakers (PHI 126-104); Spurs and Celtics legs won' }, { bet: 'FanDuel 4-leg parlay, Bet Protect: Towns 10+ rebounds (-460), Robinson 4+ rebounds (-1200), McCain 2+ threes (-295), Podziemski 2+ threes (-350), +127', taken: 'all four of the column straights, each at a lower line than the column wrote (12.5, 6.5, 2.5, 2.5)', result: 'won: Towns 11, Robinson 6, McCain 5-9, Podziemski 3-7; the column itself went 2-2 on the same four players' }],
    review: [
      'Both threes calls hit and both rebound calls lost, which is the family split of the whole record: threes on the attempts rule are now 30-13 at the 2.5 line, rebounds about 9-12. Robinson\'s 14 minutes in a 46-point game is the blowout risk the spread bar is meant to catch and did not at 6.5; the queued change to a 9-point bar would not have caught it either. What would have is a minutes floor: a bench big in a game the market has at 6.5 or more needs the game close to play 24 minutes.',
      'Towns is the cleaner loss: rule satisfied, fair price, and the matchup (Wembanyama 13 boards, Hart 10) took them. One loss at -107 on a rule that is 3.8 above the line is noise; no change from it.',
      'Three of the five sides moved hard before I wrote and all three moves were right (Spurs, Thunder, 76ers won outright). The moved-line pass is doing its job: it kept me off Minnesota and New York, the two sides I would have liked at the open.',
    ],
  },
  {
    date: '2026-12-26', kind: 'retro', title: 'Saturday backfill: eight games, written blind', written: 'Sun 12-27, 14:20 ET (retro; results masked until the calls were set)',
    pricesAt: 'DraftKings opening lines (ESPN odds feed); no player lines are available after the fact, so threes calls are written as 3+ without a book price and count as training only',
    read: [
      'Blazers at Wizards (POR -5.5 open; 221.5). Washington lists Kyshawn George out, the night after he scored 26, and Portland does not list Morant, who missed Wednesday. Young 12, 5, 8 attempts from three; Camara 14, 7, 11; Avdija 9, 8, 7. Nothing clears the attempts rule.',
      'Hornets at Hawks (ATL -4.5 open; 211.5). Charlotte lists Naz Reid out after 23 points and nine rebounds Wednesday, with White, Knueppel and Diabate already gone. Atlanta is missing Johnson, Wiggins and McCollum, all of whom were already out for its last three (2-1, beat Detroit by 27). Miller 7, 7 attempts; Alexander-Walker 10, 8, 6.',
      'Pacers at Jazz (IND -2.5 open; 232.5). Markkanen 3-11, 3-11, 7-12 from three as a starter: eleven or more attempts every night and the makes rising. Nesmith 7, 10, 3; George 3, 8, 11. Zubac 13, 9, 8 rebounds. Indiana without Haliburton as all season.',
      'Pelicans at Nets (BKN -2.5 open; 221.5). Green 9, 7, 8 attempts; Porter Jr. 4, 10, 5 with 11, 10, 9 rebounds; Brooklyn\'s Demin 9, 8, 13 attempts but off the bench twice. Nothing clears.',
      'Raptors at Magic (ORL -3.5 open; 215.5). Bane 5-11, 7-9, 4-11 from three as a starter: nine or more attempts each night, makes noisy and not falling. Orlando still without Banchero and Wagner, Toronto without Barnes; both lists were already in the boxes. Quickley 8, 11, 5 attempts.',
      'Pistons at Bulls (DET -3.5 open; 225.5). Detroit adds Collins to Cunningham and Duren; Jenkins 8, 9, 6 attempts, Robinson 8, 8, 7. A 17-point forward out is not a lone engine. Pass.',
      'Suns at Mavericks (DAL -3.5 open; 220.5). Booker 4, 10, 4 attempts; Flagg 7, 6; Christie off the bench. Dallas without Irving and Washington as before. Pass.',
      'Grizzlies at Clippers (MEM -8.5 open; 222.5). Spencer 8, 8, 6 attempts; Coward 8, 7, 14. The Clippers list Garland day-to-day with Beal and Miller out. Pass on everything at this spread.',
    ],
    games: [
      { matchup: 'Blazers at Wizards', tip: '1:00 ET', line: 'POR -5.5 (open), total 221.5', close: 'POR -7.5', score: 'WSH 123-113',
        calls: [
          { id: 'r1', type: 'game', call: 'Portland -5.5 (lean)', conf: 'lean', why: 'Washington loses Kyshawn George the morning after a 26-point game and Portland gets Morant back from a one-game absence. Two absence changes in the same direction at the open.', result: 'Wizards won by 10 with George and Davis both out; Riley 24, Sarr 24, Dybantsa 25. Portland lost by 10 as a 7.5-point favourite.', outcome: 'loss' },
        ],
        passes: [{ call: 'Young threes', why: 'Attempts 12, 5, 8.', result: '1-2' }, { call: 'Camara threes', why: 'Attempts 14, 7, 11: the 7 fails.', result: '2-9' }, { call: 'Avdija rebounds', why: '12, 6, 12: one of three under a line near 8.5.', result: '6' }] },
      { matchup: 'Hornets at Hawks', tip: '3:30 ET', line: 'ATL -4.5 (open), total 211.5', close: 'ATL -5.5', score: 'CHA 111-107',
        calls: [
          { id: 'r2', type: 'game', call: 'Atlanta -4.5 (lean)', conf: 'lean', why: 'Reid out is new for Charlotte and takes its center and second scorer; Atlanta\'s absences are the same ones it has been winning with.', result: 'Reid played and scored a season-high 31 with the go-ahead basket; Hornets won outright. The \'Reid out\' line in my digest was today\'s injury list, not Saturday morning\'s, so the premise was false when written.', outcome: 'void' },
        ],
        passes: [{ call: 'Miller threes', why: 'Attempts 7, 7.', result: '2-4' }, { call: 'Alexander-Walker threes', why: 'Attempts 10, 8, 6.', result: '1-8' }] },
      { matchup: 'Pacers at Jazz', tip: '5:00 ET', line: 'IND -2.5 (open), total 232.5', close: 'IND -2.5', score: 'IND 118-114',
        calls: [
          { id: 'r3', type: 'player', call: 'Markkanen 3+ made threes (no book price in a backfill)', conf: 'like', why: '3-11, 3-11, 7-12 as a starter: clears the attempts rule with the makes rising.', result: '3-7 in 37 minutes.', outcome: 'win' },
        ],
        passes: [{ call: 'Side', why: 'No schedule read and both injury lists are old news.', result: 'Pacers by 4, covered' }, { call: 'Nesmith threes', why: 'Attempts 7, 10, 3.', result: 'not pulled' }, { call: 'Zubac rebounds', why: '13, 9, 8 against a line near 10.5.', result: '14' }] },
      { matchup: 'Pelicans at Nets', tip: '6:00 ET', line: 'BKN -2.5 (open), total 221.5', close: 'BKN -2.5', score: 'BKN 113-110',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'No absence and no schedule read.', result: 'Nets by 3, covered' }, { call: 'Green threes', why: 'Attempts 9, 7, 8.', result: 'not pulled' }, { call: 'Porter Jr. rebounds', why: '11, 10, 9 is 2.5 above a 7.5 line, not 3.', result: 'not pulled' }, { call: 'Demin threes', why: 'Attempts 9, 8, 13 but off the bench in two of them.', result: '1-4 off the bench' }] },
      { matchup: 'Raptors at Magic', tip: '7:00 ET', line: 'ORL -3.5 (open), total 215.5', close: 'ORL -4.5', score: 'ORL 94-84',
        calls: [
          { id: 'r4', type: 'player', call: 'Bane 3+ made threes (no book price in a backfill)', conf: 'like', why: '5-11, 7-9, 4-11 as a starter: nine or more attempts each night, makes noisy, not falling.', result: '3-9 in 38 minutes, 29 points.', outcome: 'win' },
        ],
        passes: [{ call: 'Side', why: 'Both teams gutted and both lists already in the boxes.', result: 'Magic by 10, covered' }, { call: 'Quickley threes', why: 'Attempts 8, 11, 5.', result: 'not pulled' }, { call: 'Suggs threes', why: 'Attempts 7, 6, 8.', result: '1-7' }] },
      { matchup: 'Pistons at Bulls', tip: '8:00 ET', line: 'DET -3.5 (open), total 225.5', close: 'DET -4.5', score: 'DET 115-106',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Collins out is a new absence for the favourite, but a 17-point forward is not a lone engine.', result: 'Pistons by 9 without Collins, covered' }, { call: 'Jenkins threes', why: 'Attempts 8, 9, 6.', result: '0-3' }, { call: 'Robinson threes', why: 'Attempts 8, 8, 7.', result: '4-8' }] },
      { matchup: 'Suns at Mavericks', tip: '8:00 ET', line: 'DAL -3.5 (open), total 220.5', close: 'DAL -2.5', score: 'DAL 117-109',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'No new absence, no schedule read.', result: 'Mavericks by 8, covered' }, { call: 'Booker threes', why: 'Attempts 4, 10, 4.', result: 'not pulled' }, { call: 'Flagg threes', why: 'Attempts 7, 6.', result: 'not pulled' }] },
      { matchup: 'Grizzlies at Clippers', tip: '10:30 ET', line: 'MEM -8.5 (open), total 222.5', close: 'MEM -9.5', score: 'MEM 122-100',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'No read at this spread.', result: 'Grizzlies by 22, covered' }, { call: 'Spencer threes', why: 'Attempts 8, 8, 6.', result: '3-7' }, { call: 'Coward threes', why: 'Attempts 8, 7, 14.', result: '2-8' }] },
    ],
    notes: [],
    bets: ['r3', 'r4'],
    betsWhy: 'The two threes calls would have been the straights at a 2.5 line; the two absence leans are leans only. Training only, never counted in the live record.',
    userBets: [],
    review: [
      'Both absence leans failed, one on a false premise. The digest\'s injury list for a past date is the current list, not that morning\'s: Reid was tagged out for Saturday because he is out for Sunday. Backfill absence reads can only use absences confirmed by the box score of the game before, or by the recap. Void, and a tooling fix for the next backfill.',
      'The Portland lean was built on George out and Morant back, both true, and lost by 10 anyway: Washington\'s depth (Riley 24 off a 42-minute start) beat a Portland side that had just played overtime in Boston. One absence on a bad team is not a lean; the live rule already says sides come from absences or schedule, and this is the second backfill in which a single-absence lean on a non-engine lost. Keep sides to engines and schedule.',
      'Both threes calls hit at exactly three. Markkanen\'s attempts fell to 7 on Saturday, which fails him for Sunday; the attempts rule is now 30-13 at the 2.5 line across live and backfill, counting these two.',
    ],
  },
  {
    date: '2026-12-27', kind: 'live', title: 'Sunday column: twelve games, a schedule night', written: 'Sun 12-27, 14:20 ET',
    pricesAt: 'DraftKings sides and moneylines at 14:05 ET (ESPN odds feed); ESPN injury reports at 14:15 ET; no player lines pulled because no player call clears a rule',
    read: [
      'Thunder at Rockets (HOU -17.5, opened -8.5; 218.5). Gilgeous-Alexander, Hartenstein, Williams, Caruso and Mitchell all out; nine points of movement. No read survives that. McCain 2-8, 4-10, 5-9 clears the attempts rule and is barred by the ten-point spread rule; logged as a pass so the queued change can be judged.',
      'Wizards at Cavaliers (CLE -9.5, opened -11.5; 228.5). Washington on the second night without George and Davis, Riley day-to-day with a head injury after 42 minutes. The schedule read is Cleveland and the line has come two points toward Washington since the open, so it is a pass by rule. Mitchell 10, 9, 6 attempts; Merrill 2, 13, 6.',
      'Hornets at Heat (MIA -9.5, unchanged; 216.5). Miami rested since Friday; Charlotte on the second night of a back-to-back after beating Atlanta, and Reid is out with a knee the morning after 31 points, with White, Diabate and Knueppel already out. Rested against second night, plus an absence, line unmoved. Lean Miami.',
      'Nets at Knicks (NY -10.5, unchanged; 212.5). New York rested since the noon game Friday; Brooklyn played Saturday night. Towns 19, 15, 11 rebounds is 2.5 above a 12.5 line, not 3, and the spread bars it anyway. Bridges 8, 14, 5 attempts. Lean New York on the schedule.',
      'Bucks at Magic (ORL -8.5, opened -7.5; 222.5). Orlando on the second night after Toronto; Milwaukee rested since Wednesday but without Kuzma, Turner, Trent and Dieng. The schedule read is Milwaukee and the line moved a point against it. Pass by rule. Bane 7-9, 4-11, 3-9: attempts clear, makes fall every night, pass.',
      'Jazz at Kings (UTAH -2.5, unchanged; 234.5). Utah on the second night after Indiana; Sacramento rested since Wednesday, without Murray, Black and Simmons. Lean Sacramento on the schedule. Markkanen 11, 12, 7 attempts: the 7 fails him. Sabonis 15, 9, 7 rebounds.',
      'Blazers at Pistons (DET -1.5, opened -3.5; 218.5). Both on the second night, no read; Detroit still without Cunningham, Duren and Collins, and the line has come two points to Portland. Pass. Camara 7, 11, 9 attempts; Morant 35 on Saturday.',
      'Hawks at Spurs (SA -4.5, opened -6.5; 220.5). San Antonio rested, Atlanta on the second night, which is a Spurs read, but Wembanyama is out with an ankle after 41 on Christmas, Fox is out to January, and the line has moved two points against the read. Pass by rule. Castle 12, 6, 6 attempts; Okongwu 12, 5, 5.',
      'Pacers at Nuggets (DEN -10.5, opened -8.5; 233.5). Denver rested since Friday; Indiana on the second night after Utah and the altitude on top. Two points with the read, under the three-point bar. Lean Denver. Murray 5, 12, 14 attempts; Jokic 8, 6, 14 rebounds; Zubac 9, 8, 14.',
      'Wolves at Warriors (MIN -1.5, opened -2.5; 230.5). Both rested since Friday; Curry and Kuminga day-to-day. No read. Podziemski 9, 10, 7 attempts fails; Gobert 14, 18, 13 rebounds is 2.5 above 12.5.',
      '76ers at Clippers (PHI -9.5, opened -8.5; 220.5). Philadelphia rested since Friday; the Clippers on the second night after losing by 22 to Memphis, Garland day-to-day, Beal and Miller out. One point with the read. Lean Philadelphia. Maxey 7, 5, 7 attempts; LeBron 10, 3 in his two games.',
      'Grizzlies at Lakers (LAL -2.5, unchanged; 220.5). Lakers rested since Friday; Memphis on the second night after the Clippers. Doncic day-to-day with the quadriceps that kept him out Friday; the line has not moved, so the market is pricing him in or does not care. Lean the Lakers on the schedule, flagged: if Doncic is ruled out before tip the lean stands but it is a worse one. Coward 7, 8, 8 attempts; Spencer 8, 8, 7.',
    ],
    games: [
      { matchup: 'Thunder at Rockets', tip: '3:30 ET', line: 'HOU -17.5 (opened -8.5), total 218.5', close: 'HOU -17.5', score: 'OKC 119-102',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Nine points of movement on five Thunder absences. Whatever the market knows, it knows it already.', result: 'Thunder won outright by 17 as a 17.5-point dog without five rotation players' }, { call: 'McCain threes', why: 'Attempts 8, 10, 9 and makes 2, 4, 5 clear the attempts rule; the 17.5 spread bars it under rule 6. Logged for the queued review of that bar.', result: '5-9, 29 points; barred by the spread rule, would have won at 2.5 and at 3.5' }] },
      { matchup: 'Wizards at Cavaliers', tip: '6:00 ET', line: 'CLE -9.5 (opened -11.5), total 228.5', close: 'CLE -10.5', score: 'CLE 123-104',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Rested Cleveland against Washington\'s second night is a read, but the line moved two points against it since the open. Pass by rule.', result: 'Cavaliers by 19; the passed schedule read would have covered' }, { call: 'Mitchell threes', why: 'Attempts 10, 9, 6.', result: '5-12' }, { call: 'Mobley rebounds', why: '9, 12, 10 against a line near 9.5.', result: '6' }] },
      { matchup: 'Hornets at Heat', tip: '6:00 ET', line: 'MIA -9.5 (unchanged), total 216.5', close: 'MIA -10.5', score: 'CHA 129-123',
        calls: [
          { id: 'm1', type: 'game', call: 'Miami -9.5 (lean; DraftKings -408 on the moneyline)', conf: 'lean', why: 'Rested against a second night, Reid out on top of White, Diabate and Knueppel, and the line has not moved since the open.', result: 'Charlotte won outright, 129-123, on the second night without Reid, White, Diabate and Knueppel. Miami closed -10.5.', outcome: 'loss' },
        ],
        passes: [{ call: 'Miller threes', why: 'Attempts 7, 7, 4.', result: 'not pulled' }, { call: 'Adebayo rebounds', why: '8, 6, 7.', result: 'not pulled' }] },
      { matchup: 'Nets at Knicks', tip: '6:00 ET', line: 'NY -10.5 (unchanged), total 212.5', close: 'NY -11.5', score: 'NY 115-106',
        calls: [
          { id: 'm2', type: 'game', call: 'New York -10.5 (lean; DraftKings -441 on the moneyline)', conf: 'lean', why: 'Rested since Friday noon against Brooklyn\'s second night; line unmoved.', result: 'Knicks by 9 against a close of -11.5; Brooklyn led after one and kept it inside ten.', outcome: 'loss' },
        ],
        passes: [{ call: 'Towns rebounds', why: '19, 15, 11 is 2.5 above 12.5 and the spread is over ten.', result: '13, would have cleared 12.5' }, { call: 'Bridges threes', why: 'Attempts 8, 14, 5.', result: 'not pulled' }, { call: 'Randle threes', why: 'Attempts 2, 6, 8.', result: 'not pulled' }] },
      { matchup: 'Bucks at Magic', tip: '6:00 ET', line: 'ORL -8.5 (opened -7.5), total 222.5', close: 'ORL -8.5', score: 'ORL 113-92',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Rested Milwaukee against Orlando\'s second night is the read; the line moved a point against it. Pass by rule.', result: 'Magic by 21 on the second night; the passed Milwaukee read would have lost' }, { call: 'Bane threes', why: 'Attempts 9, 11, 9 clear; makes 7, 4, 3 fall every night. Pass by rule.', result: '3-8; the falling-makes pass would have lost at 3.5 and pushed nothing at 2.5' }, { call: 'Ware rebounds', why: '6, 10, 19.', result: 'not pulled' }] },
      { matchup: 'Jazz at Kings', tip: '6:00 ET', line: 'UTAH -2.5 (unchanged), total 234.5', close: 'UTAH -3.5', score: 'UTAH 122-117',
        calls: [
          { id: 'm3', type: 'game', call: 'Sacramento +2.5 (lean; DraftKings +124 on the moneyline)', conf: 'lean', why: 'Rested since Wednesday against Utah\'s second night after a four-point loss to Indiana; line unmoved.', result: 'Utah won by 5 on the second night; the line moved to -3.5 after I wrote.', outcome: 'loss' },
        ],
        passes: [{ call: 'Markkanen threes', why: 'Attempts 11, 12, 7.', result: '6-11' }, { call: 'Sabonis rebounds', why: '15, 9, 7.', result: 'not pulled' }, { call: 'Acuff threes', why: 'Attempts 6, 5, 13.', result: 'not pulled' }] },
      { matchup: 'Blazers at Pistons', tip: '7:00 ET', line: 'DET -1.5 (opened -3.5), total 218.5', close: 'DET -1.5', score: 'DET 104-97',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Both on the second night; no read.', result: 'Pistons by 7' }, { call: 'Camara threes', why: 'Attempts 7, 11, 9.', result: 'not pulled' }, { call: 'Clingan rebounds', why: '8, 6, 14.', result: 'not pulled' }] },
      { matchup: 'Hawks at Spurs', tip: '7:00 ET', line: 'SA -4.5 (opened -6.5), total 220.5', close: 'SA -5.5', score: 'SA 132-96',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Rested Spurs against Atlanta\'s second night is the read, but Wembanyama is out and the line moved two points against it. Pass by rule.', result: 'Spurs by 36 without Wembanyama; the passed schedule read would have covered easily' }, { call: 'Castle threes', why: 'Attempts 12, 6, 6.', result: 'not pulled' }, { call: 'Okongwu threes', why: 'Attempts 12, 5, 5.', result: 'not pulled' }] },
      { matchup: 'Pacers at Nuggets', tip: '8:00 ET', line: 'DEN -10.5 (opened -8.5), total 233.5', close: 'DEN -12.5', score: 'DEN 125-102',
        calls: [
          { id: 'm4', type: 'game', call: 'Denver -10.5 (lean; DraftKings -440 on the moneyline)', conf: 'lean', why: 'Rested since Friday against Indiana\'s second night at altitude; two points with the read, under the three-point bar.', result: 'Nuggets by 23; closed -12.5 and covered that too.', outcome: 'win' },
        ],
        passes: [{ call: 'Murray threes', why: 'Attempts 5, 12, 14.', result: '4-9' }, { call: 'Jokic rebounds', why: '8, 6, 14.', result: '7' }, { call: 'Zubac rebounds', why: '9, 8, 14 against a line near 10.5, and the spread is over ten.', result: 'not pulled' }] },
      { matchup: 'Wolves at Warriors', tip: '8:30 ET', line: 'MIN -1.5 (opened -2.5), total 230.5', close: 'GS -1.5', score: 'GS 105-104',
        calls: [
          { id: 'm7', type: 'player', call: 'Gobert 12+ rebounds (book line 11.5; DraftKings +102, FanDuel -106)', conf: 'like', why: 'Added 15:00 ET. 14, 18, 13 his last three, average 3.5 above the 11.5 line, last game above it, spread 1.5. Clears the rebound rule at plus money; the 14:20 pass assumed a 12.5 line the book does not have.', result: '14 rebounds in 36 minutes of a one-point game.', outcome: 'win' },
        ],
        passes: [{ call: 'Side', why: 'Both rested; Curry and Kuminga day-to-day. No read.', result: 'Warriors by 1' }, { call: 'Podziemski threes', why: 'Attempts 9, 10, 7.', result: '2-11' }, { call: 'Gobert rebounds', why: '14, 18, 13 is 2.5 above 12.5.', result: '' }, { call: 'Ball threes', why: 'Attempts 10, 5, 8.', result: '2-6' }] },
      { matchup: '76ers at Clippers', tip: '9:00 ET', line: 'PHI -9.5 (opened -8.5), total 220.5', close: 'PHI -11.5', score: 'PHI 119-117',
        calls: [
          { id: 'm5', type: 'game', call: 'Philadelphia -9.5 (lean; DraftKings -394 on the moneyline)', conf: 'lean', why: 'Rested since Friday against the Clippers\' second night after a 22-point loss, with Garland day-to-day; one point with the read.', result: '76ers by 2 against a close of -11.5; the Clippers without Garland kept it to the end.', outcome: 'loss' },
        ],
        passes: [{ call: 'Maxey threes', why: 'Attempts 7, 5, 7.', result: 'not pulled' }, { call: 'LeBron threes', why: 'Two games, attempts 10 and 3.', result: 'not pulled' }] },
      { matchup: 'Grizzlies at Lakers', tip: '9:00 ET', line: 'LAL -2.5 (unchanged), total 220.5', close: 'LAL -1.5', score: 'LAL 110-98',
        calls: [
          { id: 'm6', type: 'game', call: 'Lakers -2.5 (lean; DraftKings -131 on the moneyline)', conf: 'lean', why: 'Rested since Friday against Memphis\'s second night; line unmoved with Doncic day-to-day. Flagged: a worse lean if he is ruled out before tip.', result: 'Lakers by 12 with Doncic back; closed -1.5.', outcome: 'win' },
        ],
        passes: [{ call: 'Coward threes', why: 'Attempts 7, 8, 8.', result: 'not pulled' }, { call: 'Spencer threes', why: 'Attempts 8, 8, 7.', result: 'not pulled' }, { call: 'Kessler rebounds', why: '20, 4, 15.', result: 'not pulled' }] },
    ],
    notes: [{ at: 'Sun 12-27, 15:00 ET', text: 'Pulled the player lines after all. Gobert is 11.5, not the 12.5 the column assumed, so 14, 18, 13 clears the rebound rule; added as m7 and the straight. The other near-misses stay passes: McCain and Bane are both at 3.5 (a 4+ bet, not the rule), Markkanen fails on attempts, Towns is 2.5 above 12.5 at a 10.5 spread.' }, { at: 'Thu 12-31, 11:40 ET', text: 'Correction: the Lakers grading says Doncic was back on the 27th. He was not; he sat the 25th and the 27th and returned on the 29th (40 points at Houston). The lean and its grade stand, the reason given for the margin does not.' }],
    bets: ['m7'],
    betsWhy: 'No straight bets tonight: no player call clears a rule at a bettable spread, and sides are leans, never bets. Six schedule leans, graded against the close.',
    userBets: [{ bet: 'FanDuel parlay: Cavaliers ML (-560) + Spurs ML (-245), -152 (the pitch-5 night-before parlay)', taken: 'about 3:30 AM ET on the night-before numbers; Wembanyama and Fox ruled out and both lines moved two points toward the dog afterwards', result: 'won: Cavaliers by 19, Spurs by 36 without Wembanyama' }],
    review: [
      'The schedule rule had its first bad night live: 2-4, and three of the four losses were double-digit favourites on the rested side that won the game and missed the number (Knicks by 9 against 11.5, 76ers by 2 against 11.5) or lost it outright (Heat). Rested-vs-second-night is now 6-4 live and 10-6 in backfill, a coin flip plus a little, and the loss pattern is the same as the heavy-favourite research in the main project: the rest edge is in the number already when the spread is ten or more. Pre-register: no schedule lean at a spread of 9.5 or more, from the next column, judged with the other queued changes.',
      'The two schedule reads the moved-line pass turned away both covered by twenty or more (Cleveland, San Antonio without Wembanyama), and the one it let through at two points with the read (Denver) also covered. Two nights running the market\'s move has been right about the direction and wrong about the size; the rule still protected me from Milwaukee, which lost by 21. Keep it as written.',
      'Gobert was the straight that the column almost missed by assuming a line. From now on the rebound rule is checked against the pulled line before the column is written, not after; that is a process fix, not a rule change. The user\'s Christmas ticket (all four straights at lower lines) and Towns at 13 tonight after I passed him at 12.5 both point the same way: the rebound rule\'s edge, if it has one, is in the player clearing a lower bar, not a higher one.',
    ],
  },
  {
    date: '2026-12-28', kind: 'live', title: 'Monday column: four games', written: 'Mon 12-28, 16:05 ET',
    pricesAt: 'DraftKings sides and moneylines at 15:50 ET (ESPN odds feed); player lines FanDuel and DraftKings at 15:55 ET (The Odds API); afternoon injury reports',
    read: [
      'Pelicans at Raptors (TOR -4.5, opened -5.5; 222.5). Both rested since Saturday; Toronto still without Barnes and Leonard. No read. Quickley 11, 5, 9 attempts fails on the 5. Porter Jr. 10, 9, 9 rebounds against a 6.5 line is 2.8 above: fails the rule by two tenths, at +112 at FanDuel, and I am not bending it.',
      'Cavaliers at Celtics (BOS -10.5, unchanged; 221.5). Cleveland on the second night after beating Washington, Boston rested since Christmas. No Boston side by rule, and no player call at a 10.5 spread. Harden 9, 8, 8 attempts with makes 3, 5, 2 clears the attempts rule at +102 (FanDuel) and is barred by the spread; logged as a pass for the queued review. Allen 11, 11, 10 rebounds against 7.5 is 3.2 above but a 10.5 spread.',
      'Warriors at Suns (PHX -9.5, opened -8.5; 219.5). Golden State on the second night after a one-point home win, flying to Phoenix without Curry, Green, Horford and Moody, all listed out this afternoon; Phoenix rested since Saturday. Rested against a second night, absences on the tired side, one point with the read. Lean Phoenix. This is the exact spot last night\'s review queued for removal (9.5 or more); it goes in as the rule stands so the queued change can be judged on it. Booker 10, 4, 10 attempts; Podziemski 10, 7, 11.',
      'Wolves at Nuggets (DEN -5.5, unchanged; 230.5). Both on the second night, so no schedule read; Kuminga out for Minnesota, Hachimura day-to-day. Gobert 18, 13, 14 rebounds against 11.5: 3.5 above, last game above, spread 5.5, and the price is +102 at FanDuel and +101 at DraftKings. Clears the rule, same shape as last night\'s 14. Murray 12, 14, 9 attempts clears, makes 8, 5, 4 fall each night: pass by rule. Jokic 6, 14, 7 rebounds.',
    ],
    games: [
      { matchup: 'Pelicans at Raptors', tip: '7:30 ET', line: 'TOR -4.5 (opened -5.5), total 222.5', close: 'TOR -4.5', score: 'TOR 108-95',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Both rested, no new absence.', result: '' }, { call: 'Quickley threes', why: 'Attempts 11, 5, 9.', result: '' }, { call: 'Porter Jr. rebounds', why: '10, 9, 9 is 2.8 above 6.5: fails the rule by two tenths.', result: '' }] },
      { matchup: 'Cavaliers at Celtics', tip: '8:00 ET', line: 'BOS -10.5 (unchanged), total 221.5', close: 'BOS -10.5', score: 'BOS 134-120',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'No Boston side by rule.', result: '' }, { call: 'Harden threes', why: 'Attempts 9, 8, 8 and makes 3, 5, 2 clear the attempts rule at +102; barred by the 10.5 spread under rule 6. Logged for the queued review.', result: '' }, { call: 'Allen rebounds', why: '11, 11, 10 against 7.5 clears the average but the spread is 10.5.', result: '' }] },
      { matchup: 'Warriors at Suns', tip: '9:00 ET', line: 'PHX -9.5 (opened -8.5), total 219.5', close: 'PHX -8.5', score: 'PHX 110-107',
        calls: [
          { id: 'p1', type: 'game', call: 'Phoenix -9.5 (lean; DraftKings -372 on the moneyline)', conf: 'lean', why: 'Rested against the Warriors\' second night, with Curry, Green, Horford and Moody out; one point with the read. At the spread last night\'s review queued for removal; in as the rule stands.', result: 'Suns by 3 against a close of -8.5; the short-handed Warriors kept it to the end. Second night running a rested double-digit favourite missed the number.', outcome: 'loss' },
        ],
        passes: [{ call: 'Booker threes', why: 'Attempts 10, 4, 10.', result: '' }, { call: 'Podziemski threes', why: 'Attempts 10, 7, 11.', result: '' }] },
      { matchup: 'Wolves at Nuggets', tip: '10:30 ET', line: 'DEN -5.5 (unchanged), total 230.5', close: 'DEN -6.5', score: 'MIN 113-101',
        calls: [
          { id: 'p2', type: 'player', call: 'Gobert 12+ rebounds (book line 11.5; FanDuel +102, DraftKings +101)', conf: 'like', why: '18, 13, 14 his last three, 3.5 above the line, last game above it, spread 5.5, plus money. Clears the rebound rule; line pulled before the call this time.', result: '20 rebounds in 36 minutes; Wolves won outright by 12 on the second night.', outcome: 'win' },
        ],
        passes: [{ call: 'Side', why: 'Both on the second night; no read.', result: '' }, { call: 'Murray threes', why: 'Attempts 12, 14, 9 clear; makes 8, 5, 4 fall every night. Pass by rule.', result: '' }, { call: 'Jokic rebounds', why: '6, 14, 7.', result: '' }] },
    ],
    notes: [],
    bets: ['p2'],
    betsWhy: 'Gobert is the one straight; the Phoenix side is a lean, graded against the close.',
    userBets: [],
    review: [
      'Gobert 20 and the Suns by 3: the night is the week in one line. The rebound rule with the line pulled first is 2-0 at plus money; the rested-favourite lean at 9.5 or more is now 0-4 over two nights and the queued change (no schedule lean at 9.5 or more) has its evidence before the review. Rested against second night overall: 6-5 live.',
      'No live column on the 29th (nine games) or the 30th: the first a missed day, the second a late question about a game in progress. Both are gaps, not backfills, unless written blind later.',
    ],
  },
  {
    date: '2026-12-31', kind: 'live', title: 'New Year\'s Eve column: nine games', written: 'Thu 12-31, 11:40 ET',
    pricesAt: 'DraftKings sides at 11:15 ET (ESPN odds feed; opening moneylines from the daily session\'s morning ledger, no opening spreads); player lines FanDuel and DraftKings at 11:25 ET (The Odds API); 11 AM injury reports',
    intro: 'Live column, written before the 1 PM tip with every player line pulled first. Rules 1-7; the queued changes (rebound bar to 9, last-game check, price cap, no threes spread bar, no schedule lean at 9.5 or more) stay queued. Only three teams played last night: New Orleans, New York and Phoenix. The Knicks and Suns play each other, so the one schedule read on the slate is the rested Lakers at New Orleans, and the moneyline has moved against it since the open (-610 to -537), which is a pass by rule. No other side has a read. Three player calls clear a rule, all of them straights.',
    read: [
      'Spurs at Hornets (SA -9.5; 205.5). Both played Tuesday. Wembanyama back with 25 and 9 on Tuesday; Charlotte without White, Knueppel and Williams. Reid 3-7, 4-7 attempts in two games back; Miller 4, 10, 7; Castle 6, 9, 3. Nothing clears.',
      'Bucks at Hawks (ATL -10.5; 229.5). Both played Tuesday. Alexander-Walker 1-8, 1-9, 6-15 clears the attempts rule but the book has him at 3.5 (+119), a 4+ bet, and the spread is 10.5: pass twice. Daniels 14, 8, 15 rebounds against 8.5 at -126 is 3.8 above with the last game above it and is barred by the 10.5 spread; logged for the review. Ware 19, 11, 10 against 10.5 is 2.8 above.',
      'Clippers at Cavaliers (CLE -11.5; 229.5). Cleveland rested since Sunday, the Clippers since Tuesday: no schedule read. Garland out, Beal out. Harden 8, 8, 8 attempts with makes 5, 2, 3 clears the attempts rule at 2.5 (-115 FanDuel) and is barred by the 11.5 spread; logged. Mitchell 6, 12, 10; Allen 11, 10, 6 rebounds.',
      'Magic at Pacers (IND -2.5; 217.5). Both played Tuesday. Zubac 14, 11, 11 rebounds against 10.5 is 1.5 above. Bane 9, 8, 6 attempts fails on the 6 and is at 3.5 anyway; da Silva 8, 7, 10. Pass.',
      'Nuggets at Wolves (DEN -2.5; 230.5). Both rested since Monday, when Minnesota beat Denver by 12. Gobert 13, 14, 20 rebounds: 4.2 above DraftKings\' 11.5 (-138) and 3.2 above FanDuel\'s 12.5 (+108), last game above both, spread 2.5. Clears the rule at either number; written at DraftKings\' 11.5 as the rule\'s line, with FanDuel\'s 13+ at +108 the better price for the same run. Murray 14, 9, 5 attempts fails; Ball 8, 6, 8 fails; Jokic 14, 7, 7 rebounds against 10.5.',
      'Nets at Kings (BKN -4.5; 224.5). Both played Tuesday; Sacramento without Murray, Black, Simmons and Vincent after losing by 43. No read. Brown Jr. 10, 5, 8 attempts; Randle 8, 3, 5; Sabonis 7, 12, 11 rebounds against 11.5. Pass.',
      'Lakers at Pelicans (LAL -10.5; 226.5). Lakers rested since Tuesday, Pelicans on the second night after losing by 18 in Detroit, and Doncic back (40 on Tuesday after missing Christmas and Saturday). Rested against second night is the read, but the Lakers\' moneyline has come in from -610 at the open to -537, about a point against it: pass by rule. It is also the 10.5 spot the queued change would remove. Kessler 15, 11, 14 rebounds against 11.5 is 1.8 above; Reaves 5, 8, 3 attempts; Grimes 8, 10, 7.',
      'Heat at Thunder (OKC -2.5; 226.5). Both played Tuesday. Holmgren, Williams, Wallace and Mitchell out; Gilgeous-Alexander and Hartenstein back. McCain 5-9, 5-9, 3-8 as a starter: eight or more attempts each night, makes 5, 5, 3, flat then a dip rather than a fall. Clears the attempts rule at 2.5, -139 at DraftKings, spread 2.5. Giannis 7, 10, 9 rebounds against 11.5; Thompson 4, 6, 8 attempts.',
      'Knicks at Suns (NY -2.5; 213.5). Both on the second night, no read. Booker 4-10, 5-10, 5-9 as a starter: nine or more attempts each night, makes rising. Clears the attempts rule at 2.5, +116 at DraftKings, spread 2.5. Towns 11, 13, 13 rebounds against 12.5 is 0.3 below; Bridges 5, 13, 6 attempts; Brunson 5, 5, 7.',
    ],
    games: [
      { matchup: 'Spurs at Hornets', tip: '1:00 ET', line: 'SA -9.5, total 205.5', close: '', score: '',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Both played Tuesday; no read.', result: '' }, { call: 'Miller threes', why: 'Attempts 4, 10, 7.', result: '' }, { call: 'Wembanyama rebounds', why: '9, 13 in two games back against 11.5.', result: '' }] },
      { matchup: 'Bucks at Hawks', tip: '3:00 ET', line: 'ATL -10.5, total 229.5', close: '', score: '',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Both played Tuesday; no read.', result: '' }, { call: 'Alexander-Walker threes', why: 'Attempts 8, 9, 15 clear; the book\'s line is 3.5 and the spread 10.5.', result: '' }, { call: 'Daniels rebounds', why: '14, 8, 15 against 8.5 clears the average and the last game; barred by the 10.5 spread. Logged for the review.', result: '' }, { call: 'Ware rebounds', why: '19, 11, 10 is 2.8 above 10.5.', result: '' }] },
      { matchup: 'Clippers at Cavaliers', tip: '3:00 ET', line: 'CLE -11.5, total 229.5', close: '', score: '',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Neither team on a back-to-back; no read.', result: '' }, { call: 'Harden threes', why: 'Attempts 8, 8, 8 and makes 5, 2, 3 clear the attempts rule at 2.5; barred by the 11.5 spread. Logged for the review.', result: '' }, { call: 'Mitchell threes', why: 'Attempts 6, 12, 10.', result: '' }] },
      { matchup: 'Magic at Pacers', tip: '3:00 ET', line: 'IND -2.5, total 217.5', close: '', score: '',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Both played Tuesday; no read.', result: '' }, { call: 'Zubac rebounds', why: '14, 11, 11 is 1.5 above 10.5.', result: '' }, { call: 'Bane threes', why: 'Attempts 9, 8, 6, and the line is 3.5.', result: '' }] },
      { matchup: 'Nuggets at Wolves', tip: '4:00 ET', line: 'DEN -2.5, total 230.5', close: '', score: '',
        calls: [
          { id: 'q1', type: 'player', call: 'Gobert 12+ rebounds (DraftKings line 11.5, -138; FanDuel 12.5, +108 for 13+)', conf: 'like', why: '13, 14, 20 his last three: 4.2 above 11.5, 3.2 above 12.5, last game above both, spread 2.5. Clears the rule at either book; FanDuel\'s 13+ at +108 is the better price on the same run.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Side', why: 'Both rested; no read.', result: '' }, { call: 'Murray threes', why: 'Attempts 14, 9, 5.', result: '' }, { call: 'Jokic rebounds', why: '14, 7, 7 against 10.5.', result: '' }] },
      { matchup: 'Nets at Kings', tip: '6:00 ET', line: 'BKN -4.5, total 224.5', close: '', score: '',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Both played Tuesday; no read.', result: '' }, { call: 'Brown Jr. threes', why: 'Attempts 10, 5, 8.', result: '' }, { call: 'Sabonis rebounds', why: '7, 12, 11 against 11.5.', result: '' }] },
      { matchup: 'Lakers at Pelicans', tip: '8:00 ET', line: 'LAL -10.5 (moneyline -537, opened -610), total 226.5', close: '', score: '',
        calls: [
        ],
        passes: [{ call: 'Side', why: 'Rested Lakers against New Orleans\' second night is the read; the moneyline moved from -610 to -537 against it since the open. Pass by rule, and the queued 9.5 bar would pass it too.', result: '' }, { call: 'Kessler rebounds', why: '15, 11, 14 is 1.8 above 11.5.', result: '' }, { call: 'Reaves threes', why: 'Attempts 5, 8, 3.', result: '' }] },
      { matchup: 'Heat at Thunder', tip: '8:00 ET', line: 'OKC -2.5, total 226.5', close: '', score: '',
        calls: [
          { id: 'q2', type: 'player', call: 'McCain 3+ made threes (book line 2.5; DraftKings -139, FanDuel -140)', conf: 'like', why: '5-9, 5-9, 3-8 as a starter: eight or more attempts each night; makes 5, 5, 3 is flat then a dip, not a fall. Clears the attempts rule at 2.5 with the spread at 2.5. The price sits one tick inside the queued -140 cap.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Side', why: 'Both played Tuesday; no read.', result: '' }, { call: 'Giannis rebounds', why: '7, 10, 9 against 11.5.', result: '' }, { call: 'Thompson threes', why: 'Attempts 4, 6, 8.', result: '' }] },
      { matchup: 'Knicks at Suns', tip: '9:00 ET', line: 'NY -2.5, total 213.5', close: '', score: '',
        calls: [
          { id: 'q3', type: 'player', call: 'Booker 3+ made threes (book line 2.5; DraftKings +116, FanDuel +102)', conf: 'like', why: '4-10, 5-10, 5-9 as a starter: nine or more attempts each night, makes rising, plus money, spread 2.5. Clears the attempts rule.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Side', why: 'Both on the second night; no read.', result: '' }, { call: 'Towns rebounds', why: '11, 13, 13 is 0.3 below 12.5.', result: '' }, { call: 'Bridges threes', why: 'Attempts 5, 13, 6.', result: '' }, { call: 'Anunoby threes', why: 'Attempts 5, 5, 8.', result: '' }] },
    ],
    notes: [],
    bets: ['q3', 'q1', 'q2'],
    betsWhy: 'Three straights, plus money first: Booker +116, Gobert at DraftKings\' 11.5 (-138) or FanDuel\'s 13+ (+108), McCain -139. No side has a read that survives the rules tonight.',
    userBets: [],
    review: [],
  },
];
