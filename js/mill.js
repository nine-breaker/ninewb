
      const lines = [
        ".......",
        "mrrp",
        "...",
        "boo!",
        "..im busy tonight.."
      ];

      const say = document.getElementById('say');
      let last = -1;

      document.getElementById('talk').addEventListener('click', () => {
        let i;
        do { i = Math.floor(Math.random() * lines.length); }
        while (i === last && lines.length > 1);
        last = i;
        say.textContent = lines[i];
      });
