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
      { matchup: 'Nuggets at Pistons', tip: '7:00 ET', line: 'DET -1.5, total 218.5, DEN +105', close: '', score: '',
        calls: [
          { id: 'm1', type: 'game', call: 'Pistons -1.5', conf: 'lean', why: 'Denver\'s fourth city in six days against a team that runs (22 fast-break points a night) and whose bench has outscored its starters twice. The counter is Jokic against Reed and Collins with no Duren, so a lean, not a like.', result: '', outcome: 'pending' },
          { id: 'm2', type: 'player', call: 'Jokic 10+ rebounds', conf: 'like', why: '8, 9, 11 his last three against real centres; Detroit just gave up 20 offensive rebounds to Carter and Bitadze. Void if he sits the back-to-back.', result: '', outcome: 'pending' },
          { id: 'm3', type: 'player', call: 'Isaiah Joe 3+ made threes', conf: 'like', why: '4, 5, 5 made on 7-12 attempts in 27-33 minutes with Cade out. Void if Cade is a surprise active.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Lakers at Rockets', tip: '7:30 ET', line: 'HOU -7.5, total 221.5, LAL +201', close: '', score: '',
        calls: [
          { id: 'm4', type: 'player', call: 'Doncic 30+ points', conf: 'like', why: '28, 31, 38 on 24-31 shots; he takes the shots whatever the matchup, and Amen Thompson on him lowers the percentage, not the attempts. Void if he sits the back-to-back.', result: '', outcome: 'pending' },
          { id: 'm5', type: 'player', call: 'Kessler 12+ rebounds', conf: 'like', why: '12, 13, 16 his last three, and Adams is out, so Houston\'s second big is Jabari Smith. A volume-rebounding call against a team that lives in the paint.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Side', why: 'Lakers on the second night, third road game in four, against rested Houston size at home is a Houston read, but 7.5 against a 16-4 team is the price of that read and I have no edge on it.', result: '' }] },
      { matchup: 'Celtics at Mavericks', tip: '8:00 ET', line: 'BOS -2.5 (opened -4.5), total 217.5, DAL +120', close: '', score: '',
        calls: [
          { id: 'm6', type: 'game', call: 'Mavericks +2.5', conf: 'like', why: 'Boston as a favourite on the second night after 86 and 105 points, against a rested team that has won three straight and whose best player is going for 28-34. Downgrade to lean if Gafford is out.', result: '', outcome: 'pending' },
          { id: 'm7', type: 'player', call: 'Flagg 25+ points', conf: 'like', why: '28, 24, 34 on 17-27 shots, 42 minutes Saturday, and Boston has no wing defender to put on him with Hauser and Gonzalez starting. Volume call.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Tatum', why: '41 then 20 then 23 on the second night; chasing either way.', result: '' }] },
      { matchup: 'Thunder at Nets', tip: '7:30 ET', line: 'OKC -8.5, total 225.5, BKN +270', close: '', score: '',
        calls: [
          { id: 'm8', type: 'game', call: 'Nets +8.5', conf: 'lean', why: 'A 10-10 Thunder team on a four-game skid is not 8.5 better than a Nets team at home, where they compete. Lean because Brooklyn also blows 27-point leads.', result: '', outcome: 'pending' },
          { id: 'm9', type: 'player', call: 'SGA 30+ points', conf: 'like', why: '38, 32, 31 on 26-30 shots, and Brooklyn\'s defence gave Toronto 124 and Charlotte 116. Blowout caveat applies, but Oklahoma City has not blown anyone out in a week.', result: '', outcome: 'pending' },
          { id: 'm10', type: 'player', call: 'Randle 22+ points', conf: 'lean', why: '28, 21, 28 on 16-18 shots; Oklahoma City\'s wings without Williams are Peavy and Kenrich Williams.', result: '', outcome: 'pending' },
        ], passes: [] },
      { matchup: 'Wizards at Hornets', tip: '7:00 ET', line: 'CHA -3.5, total 213.5, WSH +131', close: '', score: '',
        calls: [
          { id: 'm11', type: 'player', call: 'Davis 25+ points', conf: 'like', why: '33 and 13 against Boston, 36-22-33 before that, and Charlotte\'s centres are Kalkbrenner and Diabate. Void if he is out.', result: '', outcome: 'pending' },
        ],
        passes: [{ call: 'Side', why: 'It is a Davis question and the line already moved on it.', result: '' }] },
    ],
    notes: [
      { at: 'Mon 11:10 ET', text: 'Passed games: Spurs -13.5 at Milwaukee is over the ten-point rule, no calls; Pelicans at Kings are two teams I have not read, no calls.' },
    ],
    parlay: {
      named: true, legs: ['Isaiah Joe 3+ made threes', 'Flagg 25+ points', 'SGA 30+ points'],
      why: 'All three are volume legs, which is the family that has held (4-for-4 live). Joe needs attempts and gets 7-12 with Cade out. Flagg takes 17-27 shots in a game priced as a coin flip, so no blowout risk. SGA takes 26-30 shots and his team has not been far enough ahead to sit him in a week. Doncic 30+ is the fourth leg if you want one; the back-to-back and Thompson make it the one I trust least. No Giannis on this slate.',
      outcome: 'pending', result: '' },
    userBets: [],
    review: [],
  },
];
