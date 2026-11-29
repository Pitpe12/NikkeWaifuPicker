const questions = [
  {
    prompt: 'What makes someone catch your attention?',
    options: [
      ['They make the room feel calmer.', 'a steady presence'],
      ['They make me laugh right away.', 'playful chemistry'],
      ['They throw themselves into what they love.', 'someone who cares intensely'],
      ['I get the feeling there’s more to them.', 'a personality that takes time to discover'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'You have a whole evening together. What sounds best?',
    options: [
      ['Somewhere quiet where we can talk.', 'quiet time together'],
      ['A good meal somewhere lively.', 'going out for a meal'],
      ['A little friendly competition over a game.', 'a shared activity'],
      ['Picking a direction and seeing what we find.', 'an evening of exploring'],
    ],
    compatible: [1, 0, 3, 2],
  },
  {
    prompt: 'What kind of affection lands best with you?',
    options: [
      ['They quietly take something off my plate.', 'practical acts of care'],
      ['They give me a hard time in a way that makes me smile.', 'affectionate banter'],
      ['They say exactly how much I mean to them.', 'being told how someone feels'],
      ['They stay by my side even when there’s nothing to say.', 'comfortable silence'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'After a misunderstanding, what helps you reconnect?',
    options: [
      ['An honest conversation as soon as we can have it.', 'talking things through directly'],
      ['A little space, followed by a proper conversation.', 'taking time to cool off'],
      ['Hearing that we’re still on each other’s side.', 'reassurance early on'],
      ['Something small that makes us both laugh.', 'breaking the tension with humor'],
    ],
    compatible: [2, 3, 0, 1],
  },
  {
    prompt: 'Which quality makes you want to know someone better?',
    options: [
      ['They keep their promises even when it’s inconvenient.', 'devotion'],
      ['They’re willing to work for a big dream.', 'ambition'],
      ['They always have another good question.', 'curiosity'],
      ['They notice who’s being overlooked.', 'compassion'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'What pace feels right when you click with someone?',
    options: [
      ['Build trust a little at a time.', 'a slow build toward trust'],
      ['Follow the chemistry wherever it goes.', 'room for spontaneity'],
      ['If it feels right, I’m all in.', 'going all in when it feels right'],
      ['Find little routines we both look forward to.', 'steady routines together'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'What role do you usually fall into with friends?',
    options: [
      ['I make the plan and get everyone there.', 'organizing the group'],
      ['I keep it fun when the mood gets heavy.', 'lifting the mood'],
      ['I’m the person people talk to one-on-one.', 'being there to listen'],
      ['I’m usually first to say yes and jump in.', 'jumping in first'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'When your day goes sideways, what do you do first?',
    options: [
      ['Work out what I can actually fix.', 'making a plan under stress'],
      ['Find the funny part before I do anything else.', 'looking for the funny side'],
      ['Talk it through with someone I trust.', 'reaching out when stressed'],
      ['Take a little time alone to get my bearings.', 'resetting with time alone'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'What does a good everyday rhythm look like for you?',
    options: [
      ['Knowing what to expect most days.', 'predictable days'],
      ['Mixing it up and leaving space for surprises.', 'variety in everyday life'],
      ['Giving myself time to slow down and get comfortable.', 'a cozy, unhurried pace'],
      ['Making steady progress on something I care about.', 'working toward a goal'],
    ],
    compatible: [2, 3, 0, 1],
  },
  {
    prompt: 'Which little moment is most likely to stick with you?',
    options: [
      ['Someone remembering a detail I barely recall telling them.', 'being remembered in the details'],
      ['A private joke that somehow keeps getting funnier.', 'a joke only you two get'],
      ['Looking at something we made together.', 'building something together'],
      ['A sincere message that comes out of nowhere.', 'an unexpectedly heartfelt message'],
    ],
    compatible: [3, 2, 1, 0],
  },
  {
    prompt: 'A free day opens up. What do you do with it?',
    options: [
      ['Make the most of staying home.', 'staying in on a free day'],
      ['Go somewhere I haven’t been before.', 'exploring new places'],
      ['Lose track of time in one of my hobbies.', 'getting absorbed in a hobby'],
      ['See who’s around and get people together.', 'getting friends together'],
    ],
    compatible: [2, 3, 0, 1],
  },
  {
    prompt: 'How do you show up when someone you care about is struggling?',
    options: [
      ['Offer to take care of something concrete.', 'taking care of something practical'],
      ['Remind them what they’re capable of.', 'cheering someone on'],
      ['Give them room to say whatever they need to say.', 'making space to listen'],
      ['Tell them we’ll get through it together, and stay.', 'staying beside someone through it'],
    ],
    compatible: [3, 2, 1, 0],
  },
];

function shuffledOptionIndices(options) {
  const order = options.map((_, index) => index);
  for (let last = order.length - 1; last > 0; last--) {
    const swap = Math.floor(Math.random() * (last + 1));
    [order[last], order[swap]] = [order[swap], order[last]];
  }
  return order;
}
