// Created by 11Hopem
// The build puts the logo drawing code (hop, letters, motions, colours) in front of this file.
const film = document.querySelector('.mark svg');
if (film) {
  const { MOTIONS } = motions;
  const word = letters.build(letters.FINAL);
  const END = 3.9;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const paint = (time) => { film.innerHTML = MOTIONS.row.draw(colours.COLOURS.tile, word, time); };
  const wait = (seconds) => new Promise((_, fail) => setTimeout(fail, seconds * 1000));
  let speaker;
  let sound;
  let playing;
  let run = 0;

  const load = () => (sound ??= fetch(film.dataset.sound)
    .then((answer) => answer.arrayBuffer())
    .then((data) => speaker.decodeAudioData(data))
    .catch((error) => { sound = undefined; throw error; }));

  const play = async (loud) => {
    const mine = ++run;
    playing?.stop();
    playing = undefined;
    let clock;
    if (loud) {
      try {
        speaker ??= new AudioContext();
        const [buffer] = await Promise.race([Promise.all([load(), speaker.resume()]), wait(2)]);
        if (mine !== run) return;
        playing = speaker.createBufferSource();
        playing.buffer = buffer;
        playing.connect(speaker.destination);
        const start = speaker.currentTime + 0.05;
        playing.start(start);
        clock = () => speaker.currentTime - (speaker.outputLatency || 0) - start;
      } catch { /* The picture still plays when the sound is blocked. */ }
      if (mine !== run) return;
    }
    if (still.matches) return;
    let first;
    const step = (now) => {
      if (mine !== run) return;
      first ??= now;
      film.classList.add('ready');
      // A phone call can freeze the sound clock, so the wall clock takes over after the end.
      const wall = (now - first) / 1000;
      const time = clock && wall < END + 1 ? clock() : wall;
      paint(Math.min(END, Math.max(0, time)));
      if (time < END) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  film.closest('.mark').addEventListener('click', () => play(true));
  play(false);
}
