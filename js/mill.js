
      const lines = [
        ".......",
        "mrrp",
        "...",
        "I am sweeter than any valentine rose",
        "boo!",
        "..im busy tonight.."
      ];

      const say = document.getElementById('say');
      const talk = document.getElementById('talk');
      const SPEED = 35;
      let last = -1;
      let timer = null;

      talk.addEventListener('click', () => {
        let i;
        do { i = Math.floor(Math.random() * lines.length); }
        while (i === last && lines.length > 1);
        last = i;

        // stop progress n start ovr
        clearInterval(timer);
        say.textContent = '';

        const text = lines[i];
        let n = 0;
        timer = setInterval(() => {
          say.textContent = text.slice(0, ++n);
          if (n >= text.length) clearInterval(timer);
        }, SPEED);
      });
