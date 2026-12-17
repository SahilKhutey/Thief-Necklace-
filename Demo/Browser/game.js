(() => {
  const CASES = [
    {
      title: "The Winter Necklace", object: "the Winter Star necklace", place: "the glass conservatory",
      intro: "During the palace's first snowfall, the Winter Star vanished from a locked display. The glass is unbroken. Four guests were still inside when the lights went out.",
      people: ["Lady Sera", "Captain Vale", "Master Iven", "Mira Thorne"],
      professions: ["Royal host", "Palace guard", "Court scholar", "Jeweller"],
      evidence: ["The display case was locked from the outside and its glass was untouched.", "A dusting of snow was found on the conservatory rug, though the windows were latched.", "The west corridor clock stopped at 9:17. Its hands were moved by hand.", "A single gold thread clung to the velvet display cushion."],
      clues: ["You heard a key turn twice, then a soft click from the inside of the case.", "You noticed a fresh mark on the west corridor clock. It was already wrong before the lights failed.", "A guest left a warm cup beside the conservatory door, though everyone claimed the room was empty.", "You saw a narrow streak of gold dust on the service stair rail."],
      statements: ["I was in the ballroom when the lights flickered. I heard the conservatory door close afterward.", "The west corridor clock has been unreliable all evening. I would not trust its time.", "The display case was locked when I arrived. Someone here knows the old palace keys."],
      replies: ["I can only tell you what I saw. The lights went out, then someone crossed the west hall.", "I was watching the entrance. I saw a shadow, but I could not make out who it was.", "I heard the clock chime at the wrong time. Someone may have used it as a distraction."]
    },
    {
      title: "The Ivory Falcon", object: "the Ivory Falcon", place: "the map archive",
      intro: "The Ivory Falcon disappeared during a storm while the palace was sealed. Rain battered the eastern windows, but not one pane was broken. The archive's brass key never left the room.",
      people: ["Archivist Ren", "Duke Orlan", "Nessa Grey", "Warden Pell"],
      professions: ["Royal archivist", "Visiting duke", "Messenger", "Night warden"],
      evidence: ["The archive ledger shows four entries, but one line has been scraped away.", "There is rainwater on the stone floor, far from any window.", "A map of the old service passages was unfolded on the reading table.", "The door seal was intact when the morning bell rang."],
      clues: ["The missing ledger line was written with blue ink, not the black ink kept in the archive.", "Someone borrowed the service passage map but returned it upside down.", "You heard the storm drain cover shift beneath the north stair.", "The archive seal was pressed into warm wax, though the room was cold."],
      statements: ["I was cataloguing maps. The storm was loud enough to hide almost any sound.", "The ledger was already damaged when I entered. I did not touch it.", "The archive door was sealed. Whoever took the Falcon had another way in."],
      replies: ["I saw a lantern near the north stair. I thought it was the warden making rounds.", "The old maps are hard to read. Anyone could have taken the wrong passage.", "I heard the archive bell once, then twice. The second ring came from inside."]
    },
    {
      title: "The Midnight Seal", object: "the Queen's midnight seal", place: "the council chamber",
      intro: "The royal seal was used to open a letter that should have remained private. The letter is gone, but the red wax impression was left behind in the council chamber.",
      people: ["Councillor Arin", "Scribe Lio", "Lady Maren", "Sergeant Kade"],
      professions: ["Senior councillor", "Royal scribe", "Court physician", "Chamber guard"],
      evidence: ["The wax impression is fresh, but the seal's handle is clean.", "A chair was moved from the north wall to the center of the chamber.", "The paper tray contains one torn corner with a silver mark.", "The east door was bolted from the inside at midnight."],
      clues: ["The silver mark belongs to a pen used only in the council chamber.", "You saw a chair scrape across the floor shortly after midnight.", "The east door bolt has a scratch on the side facing the hallway.", "A strip of red wax was found on the sleeve of a dark coat."],
      statements: ["I never entered the chamber after the meeting. The east door was already bolted.", "The letter concerned the border, but I did not read it.", "Someone wanted us to think the seal was used. The handle was too clean."],
      replies: ["The north wall has a narrow panel behind the curtain. It is old, but it still opens.", "The silver mark comes from the royal pen set. Several people had access to it.", "I heard a bolt slide, but I could not tell whether it was locking or unlocking."]
    },
    {
      title: "The Moonstone Cup", object: "the Moonstone Cup", place: "the winter ballroom",
      intro: "The Moonstone Cup was awarded at the masked ball, then disappeared before the final dance. Every guest wore a mask. The orchestra insists it never stopped playing.",
      people: ["Dancer Sol", "Baroness Wren", "Tomas Bell", "Juno Ash"],
      professions: ["Court dancer", "Royal patron", "Orchestra lead", "Costume maker"],
      evidence: ["A silver thread was caught in the trophy stand.", "One ballroom mirror has a clean patch where dust should be.", "The orchestra's final song was played twice, though the program lists it once.", "A pair of wet footprints ended in the middle of the dance floor."],
      clues: ["The silver thread is the same weave as a formal sleeve, not a costume ribbon.", "The clean mirror patch shows someone stood there recently.", "The repeated song gave the guests time to cross the ballroom unnoticed.", "The wet footprints face toward the stage, not the doors."],
      statements: ["I was dancing through the last song. I never went near the trophy stand.", "The mirror was clean before the ball. Someone checked their mask there.", "The song was repeated because the conductor lost the count. Nothing more."],
      replies: ["There were too many masks to recognize anyone. I watched their shoes instead.", "The stage curtains move when the side door opens. I noticed a draft.", "The footprints were too evenly spaced to be from someone running."]
    },
    {
      title: "The Glasshouse Ledger", object: "the Glasshouse Ledger", place: "the royal glasshouse",
      intro: "A ledger listing the palace's secret garden routes has gone missing from the glasshouse office. The night gardener heard a bell ring, but no visitor was announced.",
      people: ["Gardener Elian", "Steward Bex", "Rhea Moss", "Doctor Venn"],
      professions: ["Head gardener", "Palace steward", "Botanist", "Royal doctor"],
      evidence: ["A thorn was left on the office sill, but the window is too narrow to pass through.", "The bell rope was cut cleanly, not pulled loose.", "A pot of night-blooming jasmine was moved away from its warm bench.", "The ledger shelf has a clean rectangle where the book sat."],
      clues: ["The bell rope was cut with a small pair of shears from the gardener's cabinet.", "The moved jasmine pot left a warm ring on the bench.", "The office sill has no soil on it, even though the garden path is muddy.", "The clean shelf mark is wider than the missing ledger's cover."],
      statements: ["The bell rings when the service gate opens. I heard it once tonight.", "The glasshouse was locked when I made my rounds.", "The ledger was old. Several pages had already been removed."],
      replies: ["Someone could enter through the service gate without crossing the muddy path.", "The jasmine only blooms when the bench is warm. It had just been moved.", "The cut rope ends are too neat for a hurried escape."]
    }
  ];

  const ROLES = ["Royal Guard", "Court Scholar", "Perfumer", "Messenger"];
  const app = document.querySelector("#app");
  const helpDialog = document.querySelector("#helpDialog");
  const state = { phase: "menu", seed: 10001, random: null, round: 0, players: [], scores: [0, 0, 0, 0], case: null, secretShown: false, messages: [], selectedVote: null, runoff: false, runoffCandidates: [], lastResolution: null, roundScores: [], matchHistory: [] };

  function seeded(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6D2B79F5;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (items, random) => items[Math.floor(random() * items.length)];
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]));
  const phaseHeader = (title, detail = "") => `<div class="phase-head"><div><div class="eyebrow">${esc(detail)}</div><h1>${esc(title)}</h1></div><span class="round-pill">ROUND ${state.round + 1} / 5</span></div>`;
  const shell = content => `<section class="panel">${content}</section>`;
  const button = (label, action, primary = false, disabled = false) => `<button type="button" class="${primary ? "primary-button" : "secondary-button"}" data-action="${esc(action)}" ${disabled ? "disabled" : ""}>${esc(label)}</button>`;
  const playerName = id => state.players.find(player => player.id === id)?.name || "Unknown";
  const roleOf = player => player.isThief ? "The Thief" : player.profession;
  function showToast(text) {
    const node = document.createElement("div"); node.className = "toast"; node.textContent = text; document.body.append(node); setTimeout(() => node.remove(), 1800);
  }

  function renderMenu() {
    state.phase = "menu";
    app.innerHTML = shell(`<div class="hero"><div class="crest">♛</div><div class="eyebrow">A FIVE-ROUND SOCIAL DEDUCTION DEMO</div><h1>Who took the<br><span style="color:var(--gold2)">royal treasure?</span></h1><p>Read a secret. Piece together the night. Catch the Thief before they vanish into the palace.</p><div class="hero-rule"></div></div><div class="setup-card"><div class="eyebrow">START A LOCAL MYSTERY</div><div class="form-grid" style="margin-top:15px"><div class="field"><label for="seed">Match seed</label><input id="seed" type="number" value="${state.seed}" min="0" max="999999999"></div><div class="field"><label>Players</label><input value="You + 3 computer rivals" disabled></div></div><button type="button" class="primary-button" style="width:100%;margin-top:18px" data-action="start">Begin the five-round match</button><p class="note">The rivals are simple simulated voters in this proof of idea. Your seed makes the match repeatable. Everything runs locally in your browser.</p></div>`);
  }

  function startMatch() {
    const input = document.querySelector("#seed");
    const parsed = Number(input?.value);
    state.seed = Number.isFinite(parsed) ? Math.abs(Math.trunc(parsed)) : 10001;
    state.random = seeded(state.seed);
    state.round = 0;
    state.scores = [0, 0, 0, 0];
    state.matchHistory = [];
    startRound();
  }

  function startRound() {
    state.case = CASES[state.round];
    const random = state.random;
    const thiefSeat = Math.floor(random() * 4);
    const roles = [...ROLES];
    for (let i = roles.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [roles[i], roles[j]] = [roles[j], roles[i]]; }
    const clues = [...state.case.clues];
    for (let i = clues.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [clues[i], clues[j]] = [clues[j], clues[i]]; }
    state.players = Array.from({length: 4}, (_, index) => ({
      id: `p${index + 1}`, seat: index, name: index === 0 ? "You" : state.case.people[index],
      profession: roles[index], isHuman: index === 0, isThief: index === thiefSeat,
      clue: clues[index], score: state.scores[index]
    }));
    state.secretShown = false; state.messages = []; state.selectedVote = null; state.runoff = false; state.runoffCandidates = []; state.lastResolution = null; state.roundScores = [];
    state.phase = "intro"; render();
  }

  function renderIntro() {
    const people = state.players.map(player => `<article class="character-card"><div class="icon">${player.seat === 0 ? "♙" : "♟"}</div><strong>${esc(player.name)}</strong><small>${esc(player.profession)}</small></article>`).join("");
    const evidence = state.case.evidence.map((item, index) => `<article class="evidence-card"><span class="tag">CLUE ${String(index + 1).padStart(2,"0")}</span><p>${esc(item)}</p></article>`).join("");
    app.innerHTML = shell(`${phaseHeader(state.case.title, "THE INCIDENT")}<div class="story-card"><div class="eyebrow">PALACE CASE FILE</div><h2>${esc(state.case.title)}</h2><p>${esc(state.case.intro)}</p><div class="object-line">MISSING: ${esc(state.case.object.toUpperCase())} &nbsp;·&nbsp; LAST SEEN: ${esc(state.case.place.toUpperCase())}</div></div><h2 class="section-title">Four people remained inside</h2><div class="character-grid">${people}</div><h2 class="section-title">What is known</h2><div class="evidence-grid">${evidence}</div><div class="actions">${button("Return to title","home")}${button("Read my private card","secret",true)}</div>`);
  }

  function renderSecret() {
    const human = state.players[0];
    const content = !state.secretShown ? `<div class="secret-card"><div class="secret-banner">PRIVATE ROLE · FOR YOUR EYES ONLY</div><div style="font-size:36px;margin:15px">✉</div><h2>Keep your card secret</h2><p>Make sure nobody else can see your screen before revealing your role.</p><button class="primary-button" data-action="reveal-secret">Reveal my card</button></div>` : `<div class="secret-card"><div class="secret-banner">YOUR PRIVATE ROLE</div><h2>${human.isThief ? "You are the Thief" : "You are innocent"}</h2><p>${human.isThief ? `The ${esc(state.case.object)} is in your possession. Keep suspicion away from you and survive the vote.` : "Use your private clue with the public evidence. Work out which rival had the chance to take the treasure."}</p><div class="secret-content"><div class="eyebrow">YOUR PROFESSION</div><div class="role">${esc(human.profession)}</div><p>${human.isThief ? "Stay calm. The others will compare stories and cast a secret vote." : esc(human.clue)}</p></div><div class="actions" style="justify-content:center">${button("Hide my card & discuss","discussion",true)}</div></div>`;
    app.innerHTML = shell(`${phaseHeader("Your secret", "PRIVATE HANDOFF")}${content}<p class="note">Computer rivals keep their private cards hidden until the reveal.</p>`);
  }

  function startDiscussion() {
    state.messages = state.players.slice(1).map((player, index) => ({speaker:player.name, text:state.case.statements[index], kind:"rival"}));
    state.phase = "discussion"; render();
  }

  function renderDiscussion() {
    const privateClue = state.players[0].isThief ? "Your objective is secret. Do not reveal the treasure is in your possession." : state.players[0].clue;
    const messages = state.messages.map(message => `<article class="message"><div class="speaker">${esc(message.speaker)}</div><p>${esc(message.text)}</p></article>`).join("");
    const publicEvidence = state.case.evidence.map((item,index) => `<article class="evidence-card"><span class="tag">PALACE CLUE ${index+1}</span><p>${esc(item)}</p></article>`).join("");
    app.innerHTML = shell(`${phaseHeader("Reconstruct the night", "DISCUSSION")}<div class="story-card"><div class="eyebrow">${esc(state.case.title)}</div><h2>Compare the evidence</h2><p>${esc(state.case.intro)}</p></div><div class="content-card" style="margin-top:14px"><div class="eyebrow">YOUR PRIVATE NOTE</div><p style="line-height:1.65;color:#f3e9d1">${esc(privateClue)}</p></div><h2 class="section-title">Rivals at the table</h2><div class="transcript" id="transcript">${messages}</div><form class="chat-row" id="chatForm"><input class="chat-input" name="message" maxlength="180" required placeholder="Ask a rival or share a theory…" aria-label="Your discussion message"><button class="primary-button" type="submit">Send</button></form><h2 class="section-title">Public evidence</h2><div class="evidence-grid">${publicEvidence}</div><div class="actions">${button("Cast the secret vote","ballot",true)}</div>`);
  }

  function sendChat(form) {
    const input = new FormData(form).get("message");
    const text = String(input || "").trim();
    if (!text) return;
    state.messages.push({speaker:"You",text,kind:"human"});
    const rivalIndex = Math.floor(state.random() * 3);
    const rival = state.players[rivalIndex + 1];
    state.messages.push({speaker:rival.name,text:pick(state.case.replies,state.random),kind:"rival"});
    renderDiscussion();
    const transcript = document.querySelector("#transcript"); if (transcript) transcript.scrollTop = transcript.scrollHeight;
  }

  function renderBallot() {
    const options = state.players.filter(player => player.id !== "p1" && (!state.runoff || state.runoffCandidates.includes(player.id)));
    const ballots = options.map(player => `<button class="vote-button ${state.selectedVote === player.id ? "selected" : ""}" type="button" data-action="select-vote" data-player="${player.id}"><strong>${esc(player.name)}</strong><br><small>${esc(player.profession)}</small></button>`).join("");
    const runoffNote = state.runoff ? `<div class="content-card" style="margin-bottom:14px"><span class="badge">RUNOFF</span><p style="margin-bottom:0">The first ballot tied. Choose again between the tied leaders.</p></div>` : "";
    app.innerHTML = shell(`${phaseHeader(state.runoff ? "Final ballot" : "Who is the Thief?", "SECRET VOTE")}${runoffNote}<div class="story-card"><div class="eyebrow">YOUR BALLOT · HIDDEN FROM THE RIVALS</div><h2>Choose one suspect</h2><p>Your vote is locked privately. The computer rivals cast their ballots when you confirm.</p></div><div class="vote-list" style="margin-top:14px">${ballots}</div><div class="vote-lock"><span>${state.selectedVote ? "Your choice is ready to lock." : "Select one suspect to continue."}</span>${button("Lock my vote","lock-vote",true,!state.selectedVote)}</div>`);
  }

  function countVotes(votes, candidates) {
    const counts = new Map(candidates.map(id => [id,0]));
    votes.forEach(id => counts.set(id,(counts.get(id)||0)+1));
    const high = Math.max(...counts.values());
    return {counts, leaders:[...counts.entries()].filter(([,count])=>count===high).map(([id])=>id)};
  }

  function lockVote() {
    if (!state.selectedVote) return;
    const candidates = state.runoff ? state.runoffCandidates : state.players.map(player=>player.id);
    const votes = [state.selectedVote];
    for (const rival of state.players.slice(1)) {
      const allowed = candidates.filter(id => id !== rival.id);
      votes.push(pick(allowed,state.random));
    }
    const resolution = countVotes(votes,candidates);
    if (resolution.leaders.length > 1 && !state.runoff) {
      state.runoff = true; state.runoffCandidates = resolution.leaders; state.selectedVote = null; state.phase = "ballot";
      render(); showToast("The first ballot tied. A runoff is required."); return;
    }
    const accused = resolution.leaders.length === 1 ? resolution.leaders[0] : null;
    const thief = state.players.find(player=>player.isThief);
    state.lastResolution = {accused, thief:thief.id, caught:accused === thief.id, tied:accused === null, votes, counts:Object.fromEntries(resolution.counts)};
    state.phase = "reveal"; render();
  }

  function renderReveal() {
    const result = state.lastResolution;
    const accusedName = result.accused ? playerName(result.accused) : "No one was accused";
    const verdict = result.caught ? "THE THIEF WAS CAUGHT" : result.tied ? "THE VOTE REMAINED TIED" : "THE THIEF ESCAPED";
    const timeline = [
      `9:00 PM · ${state.case.people[0]} entered the ${state.case.place}.`,
      `9:12 PM · ${state.case.people[1]} crossed the west corridor as the lights dimmed.`,
      `9:17 PM · The ${state.case.object} disappeared from its display.`,
      `9:20 PM · ${playerName(result.thief)} left the room carrying the stolen treasure.`,
      "9:25 PM · The palace doors were sealed. The thief was still among the guests."
    ];
    const people = state.players.map(player => `<article class="character-card"><div class="icon">${player.isThief ? "♛" : "♙"}</div><strong>${esc(player.name)}</strong><small>${esc(roleOf(player))}${player.id === result.accused ? " · ACCUSED" : ""}</small></article>`).join("");
    const events = timeline.map((text,index)=>`<div class="timeline-item"><div class="timeline-time">${["9:00","9:12","9:17","9:20","9:25"][index]}</div><div class="timeline-text">${esc(text)}</div></div>`).join("");
    app.innerHTML = shell(`${phaseHeader("The truth is revealed", "CASE REVEAL")}<div class="result-banner"><div class="icon">${result.caught ? "⚖" : "✧"}</div><div class="eyebrow">${esc(verdict)}</div><h2>${esc(accusedName)}</h2><p>The Thief was ${esc(playerName(result.thief))}.</p><p>The missing treasure: ${esc(state.case.object)}.</p></div><h2 class="section-title">Everyone's role</h2><div class="character-grid">${people}</div><h2 class="section-title">What happened that night</h2><div class="content-card"><div class="timeline">${events}</div></div><div class="actions">${button("See round score","score",true)}</div>`);
  }

  function calcRoundScores() {
    const result = state.lastResolution;
    const human = state.players[0];
    state.roundScores = state.players.map(player => {
      if (player.isThief) return player.id === "p1" && !result.caught ? 4 : !result.caught ? 3 : 0;
      return result.accused === player.id ? 3 : 0;
    });
    state.roundScores.forEach((points,index)=>state.scores[index]+=points);
    state.matchHistory.push({title:state.case.title,caught:result.caught,accused:result.accused,thief:result.thief,points:state.roundScores[0]});
    state.phase = "roundResult"; render();
  }

  function renderRoundResult() {
    const result = state.lastResolution;
    const rows = state.players.map((player,index)=>`<tr><td>${esc(player.name)}${player.id === result.thief ? " · Thief" : ""}</td><td>${player.id === result.accused ? "Accused" : "—"}</td><td class="${state.roundScores[index] ? "score-positive" : ""}">+${state.roundScores[index]}</td><td>${state.scores[index]}</td></tr>`).join("");
    const isLast = state.round === 4;
    app.innerHTML = shell(`${phaseHeader("Round ${state.round+1} score", "CASE CLOSED")}<div class="result-banner"><div class="icon">${result.caught ? "✦" : "◇"}</div><h2>${result.caught ? "Sharp eyes." : "The Thief slips away."}</h2><p>${result.caught ? "The palace treasure is recovered." : `${esc(playerName(result.thief))} escapes into the night.`}</p></div><div class="content-card" style="margin-top:15px;overflow-x:auto"><table class="score-table"><thead><tr><th>Player</th><th>Outcome</th><th>Round pts</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table></div><div class="round-controls"><span class="muted">${isLast ? "The five-case match is complete." : "Each case has a new story and a new hidden Thief."}</span>${button(isLast ? "Final standings" : "Next case","continue",true)}</div>`);
  }

  function renderMatchResult() {
    const rows = state.players.map((player,index)=>({player,score:state.scores[index],seat:index})).sort((a,b)=>b.score-a.score).map((item,index)=>`<tr><td>${index+1}</td><td>${item.seat===0?"You":"Computer rival "+item.seat}</td><td>${item.score}</td></tr>`).join("");
    const history = state.matchHistory.map((item,index)=>`<article class="evidence-card"><span class="tag">CASE ${index+1} · ${item.caught ? "CAUGHT" : "ESCAPED"}</span><p>${esc(item.title)} · You earned ${item.points} point${item.points===1?"":"s"}.</p></article>`).join("");
    app.innerHTML = shell(`<div class="hero" style="padding-top:5px"><div class="crest">♛</div><div class="eyebrow">FIVE CASES · SEED ${state.seed}</div><h1>The match is<br><span style="color:var(--gold2)">complete.</span></h1><p>The palace has closed its doors. Here is how the table finished.</p></div><div class="content-card"><table class="score-table"><thead><tr><th>Place</th><th>Player</th><th>Total points</th></tr></thead><tbody>${rows}</tbody></table></div><h2 class="section-title">Your casebook</h2><div class="evidence-grid">${history}</div><div class="actions">${button("Play this seed again","replay")}${button("Choose a new seed","home",true)}</div>`);
  }

  function render() {
    switch (state.phase) {
      case "menu": renderMenu(); break;
      case "intro": renderIntro(); break;
      case "secret": renderSecret(); break;
      case "discussion": renderDiscussion(); break;
      case "ballot": renderBallot(); break;
      case "reveal": renderReveal(); break;
      case "roundResult": renderRoundResult(); break;
      case "matchResult": renderMatchResult(); break;
      default: renderMenu();
    }
    app.focus({preventScroll:true});
  }

  app.addEventListener("click", event => {
    const target = event.target.closest("[data-action]"); if (!target || target.disabled) return;
    switch (target.dataset.action) {
      case "start": startMatch(); break;
      case "home": renderMenu(); break;
      case "secret": state.phase="secret"; render(); break;
      case "reveal-secret": state.secretShown=true; render(); break;
      case "discussion": startDiscussion(); break;
      case "ballot": state.phase="ballot"; state.selectedVote=null; render(); break;
      case "select-vote": state.selectedVote=target.dataset.player; render(); break;
      case "lock-vote": lockVote(); break;
      case "score": calcRoundScores(); break;
      case "continue": if (state.round < 4) { state.round++; startRound(); } else { state.phase="matchResult"; render(); } break;
      case "replay": startMatch(); break;
    }
  });
  app.addEventListener("submit", event => { if (event.target.id === "chatForm") { event.preventDefault(); sendChat(event.target); } });
  document.querySelector("#helpButton").addEventListener("click",()=>helpDialog.showModal());
  document.querySelector("#homeButton").addEventListener("click",event=>{event.preventDefault();renderMenu();});
  renderMenu();
})();
