const preferenceQuestionCount = 6;
const prydwenArtworkSlugs = new Map([
  ...[
    'arcana-fortune-mate', 'avistar', 'diesel-winter-sweets', 'e-h', 'elegg-boom-and-shock',
    'folkwang', 'guilty-mighty-bunny', 'julia', 'label', 'laplace-ultimate-hero',
    'ludmilla-winter-owner', 'marciana-marine-study', 'mihara-bonding-chain', 'nero',
    'rei', 'rosanna', 'sky', 'yan',
  ].map(id => [id, id]),
  ['anne-miracle-fairy', 'miracle-fairy-anne'],
  ['mary-bay-goddess', 'bay-goddess-mary'],
]);

const roster = [...elysionMissilis, ...tetra, ...pilgrimAndStandards].map(
  ([name, squad, preferences, description]) => {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    const prydwenSlug = prydwenArtworkSlugs.get(id);
    const artworkUrl = prydwenSlug
      ? `https://www.prydwen.gg/nikke/characters/${prydwenSlug}`
      : `https://enikk.app/characters/${id}`;
    return { id, name, squad, preferences, description, artworkUrl };
  }
);

function scoreAnswer(question, preferred, answer) {
  if (answer === preferred) return 2;
  return answer === question.compatible[preferred] ? 1 : 0;
}

function findMatch(roster, prompts, answers) {
  let winner;

  for (const unit of roster) {
    const points = answers.map((answer, index) =>
      scoreAnswer(prompts[index], Number(unit.preferences[index]), answer)
    );
    const score = points.reduce((total, value) => total + value, 0);
    const exactPreferences = points.slice(0, preferenceQuestionCount)
      .filter(value => value === 2).length;

    if (!winner || score > winner.score || (score === winner.score && (
      exactPreferences > winner.exactPreferences ||
      (exactPreferences === winner.exactPreferences && unit.id < winner.unit.id)
    ))) {
      winner = { unit, points, score, exactPreferences };
    }
  }

  return winner;
}

function strongestAnswer(points, start, end) {
  let strongest = start;
  for (let index = start + 1; index < end; index++) {
    if (points[index] > points[strongest]) strongest = index;
  }
  return strongest;
}

function describeMatch(match, prompts, answers) {
  const preference = strongestAnswer(match.points, 0, preferenceQuestionCount);
  const playerTrait = strongestAnswer(match.points, preferenceQuestionCount, prompts.length);
  return [
    ['What draws you in', preference, 'You’re drawn to'],
    ['What you bring', playerTrait, 'Your answers point to'],
  ].map(([title, index, lead]) => {
    const chosen = prompts[index].options[answers[index]][1];
    const profile = prompts[index].options[Number(match.unit.preferences[index])][1];

    if (match.points[index] === 2) {
      return [title, `${lead} ${chosen}. That’s one of the clearest fits in this dossier.`];
    }
    if (match.points[index] === 1) {
      return [title, `${lead} ${chosen}. This dossier leans toward ${profile}, a compatible match.`];
    }
    return [title, `${lead} ${chosen}. This dossier leans toward ${profile}, so this part of the match may take some getting used to.`];
  });
}
