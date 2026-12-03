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
      { matchup: 'Grizzlies at Pistons', tip: '7:00 ET', line: 'DET -3.5 (opened -7.5), total 214.5, MEM +131', close: '', score: '',
        calls: [
          { id: 'w1', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: 'Starting with Cade out, 7-12 attempts a night, 4-for-4 on this call live.', result: '', outcome: 'pending' },
          { id: 'w2', type: 'game', call: 'Pistons -3.5', conf: 'lean', why: 'Rested team that is 6-2 without Cade against a road back-to-back; lean because Edey returns and the line already fell four.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Nuggets at 76ers', tip: '7:00 ET', line: 'DEN -8.5 (opened -5.5), total 227.5, PHI +235', close: '', score: '',
        calls: [
          { id: 'w3', type: 'player', call: 'Jokic 10+ rebounds', conf: 'like', why: 'No Embiid, no LeBron: Philly\'s bigs are Barlow and Bona. 18 against Detroit\'s small front. Void if he sits.', result: '', outcome: 'pending' },
          { id: 'w4', type: 'player', call: 'Maxey 25+ points', conf: 'like', why: 'Lone-engine read: 29 on 22 shots with LeBron and Embiid playing, and now every possession is his. Points call, not a bet.', result: '', outcome: 'pending' },
        ], passes: [{ call: 'Side', why: 'Laying 8.5 on the road on a fourth city in six days, against a gutted team: no edge either way.', result: '' }] },
      { matchup: 'Hornets at Celtics', tip: '7:30 ET', line: 'BOS -12.5, total 204.5', close: '', score: '', calls: [],
        passes: [{ call: 'Everything', why: 'No Boston side either way (0-3), and no player calls at 10 or more.', result: '' }] },
      { matchup: 'Magic at Mavericks', tip: '8:00 ET', line: 'DAL -1.5 (opened ORL -1.5), total 219.5', close: '', score: '', calls: [],
        passes: [{ call: 'Side and Flagg', why: 'Two rested teams, coin flip; Orlando has the wing defenders Boston did not, and Flagg burned me Monday.', result: '' }] },
      { matchup: 'Knicks at Bucks', tip: '8:00 ET', line: 'NY -7.5 (opened -8.5), total 222.5, MIL +242', close: '', score: '',
        calls: [
          { id: 'w5', type: 'player', call: 'Towns 10+ rebounds', conf: 'like', why: 'Five straight at 10 or more; Hart day-to-day and Drummond out leave him the glass; Turner out for Milwaukee.', result: '', outcome: 'pending' },
          { id: 'w6', type: 'game', call: 'Bucks +7.5', conf: 'lean', why: 'Knicks on the second night after three straight losses; Bucks have won two at home with Ware. Lean, because the Knicks have the better players when they show up.', result: '', outcome: 'pending' },
          { id: 'w7', type: 'player', call: 'Ware 10+ rebounds', conf: 'like', why: '13 and 11 his last two, starting with Turner out, against Towns. Call, not a bet, because Jaquez\'s status changes the rotation.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Lakers at Pelicans', tip: '8:00 ET', line: 'LAL -8.5 (opened -9.5), total 230.5, NO +276', close: '', score: '',
        calls: [
          { id: 'w8', type: 'player', call: 'Kessler 12+ rebounds', conf: 'like', why: '13, 16, 12 his last three; New Orleans lives in the paint and starts DeAndre Jordan.', result: '', outcome: 'pending' },
        ], passes: [{ call: 'Doncic 30+', why: 'Nothing new since Monday\'s miss.', result: '' }, { call: 'Side', why: 'Lakers have lost two of three on the road; Zion is playing well; no edge at 8.5.', result: '' }] },
      { matchup: 'Nets at Thunder', tip: '8:00 ET', line: 'OKC -12.5 (opened -11.5), total 223.5, BKN +427', close: '', score: '',
        calls: [
          { id: 'w9', type: 'game', call: 'Nets +12.5', conf: 'lean', why: 'OKC without Holmgren and Williams has lost five of six and beat this team by eight on Monday. 12.5 is a price for the name.', result: '', outcome: 'pending' },
        ], passes: [{ call: 'Props', why: 'Spread of 12.5.', result: '' }] },
      { matchup: 'Pacers at Hawks', tip: '8:00 ET', line: 'ATL -6.5, total 227.5, IND +196', close: '', score: '',
        calls: [
          { id: 'w10', type: 'player', call: 'Zubac 12+ rebounds', conf: 'like', why: '11, 16, 16, 15, 14; Okongwu is the only size Atlanta has. Both teams tired, so a slow game, which suits him.', result: '', outcome: 'pending' },
        ], passes: [{ call: 'Side', why: 'Both on the second night; no read.', result: '' }] },
      { matchup: 'Raptors at Spurs', tip: '8:00 ET', line: 'SA -14.5 (opened -12.5), total 214.5', close: '', score: '', calls: [],
        passes: [{ call: 'Everything', why: '14.5 with Quickley out and Barnes day-to-day on the second night; no player calls at this spread.', result: '' }] },
      { matchup: 'Kings at Suns', tip: '9:00 ET', line: 'PHX -9.5 (opened -10.5), total 221.5, SAC +282', close: '', score: '',
        calls: [
          { id: 'w11', type: 'game', call: 'Kings +9.5', conf: 'lean', why: 'Suns on the second night of a four-game skid laying 9.5; Booker 5-16 last night. Lean only: the Kings have lost three straight too.', result: '', outcome: 'pending' },
        ], passes: [{ call: 'Sabonis rebounds', why: '16 minutes Monday, unexplained.', result: '' }] },
      { matchup: 'Timberwolves at Clippers', tip: '10:30 ET', line: 'MIN -4.5, total 216.5', close: '', score: '', calls: [],
        passes: [{ call: 'Everything', why: 'Both on their third game in three nights; Ingram out, Gobert day-to-day.', result: '' }] },
    ],
    notes: [{ at: 'Wed 18:35 ET', text: 'Correction on the Kessler reasoning: DeAndre Jordan started once, Monday, because Missi sat; he was a DNP the two games before. Missi is day-to-day and starts if he plays (12 rebounds at the Clippers Friday), which makes the glass more contested. The call stands as written; the bet order changes: Towns, Joe, Kessler, Zubac. If Missi is active, Kessler is the weakest of the four, not the second.' }],
    bets: ['w5', 'w1', 'w8', 'w10'],
    betsWhy: 'Rebounds and threes only. Towns first (five straight at 10+, Hart and Drummond out). Joe second (volume with Cade out). Kessler third, moved down at 18:35 because Missi starts if he plays. Zubac fourth, downgraded for a tired game. Jokic 10+ is a call, not a bet: he was at 8 and 9 before the 18.',
    userBets: [],
    review: [],
  },
];
