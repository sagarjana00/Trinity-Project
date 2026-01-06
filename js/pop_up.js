function showPopup() {
    const popup = document.getElementById('popup');
    setTimeout(() => {
      popup.style.display = 'block';
      setTimeout(() => {
        popup.style.display = 'none';
      }, 3000);
    }, 300);
  }
  