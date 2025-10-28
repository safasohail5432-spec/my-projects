function showTime() {
      const now = new Date();
      let h = now.getHours();
      let m = now.getMinutes();
      let s = now.getSeconds();
      let ampm = h >= 12 ? 'PM' : 'AM';

      h = h % 12;
      h = h ? h : 12; 
      m = m < 10 ? '0' + m : m;
      s = s < 10 ? '0' + s : s;

      const time = h + ':' + m + ':' + s + ' ' + ampm;
      const date = now.toDateString();

      document.getElementById('time').innerText = time;
      document.getElementById('date').innerText = date;
    }

    setInterval(showTime, 1000);
    showTime();