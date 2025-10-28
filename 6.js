
const captcha = document.getElementById('captcha');
    

    function generateCaptcha() {
      captcha.textContent = Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    function toggle(id) {
      const input = document.getElementById(id);
      input.type = input.type === 'password' ? 'text' : 'password';
    }


    generateCaptcha();