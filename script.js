const qrContainer = document.getElementById('qrcode');
const qrInput = document.getElementById('qr-input');
const downloadBtn = document.getElementById('download-btn');

// Initialize QRCode instance
const qrcode = new QRCode(qrContainer, {
  text: qrInput.value,
  width: 200,
  height: 200,
  colorDark: '#000000',
  colorLight: '#ffffff',
  correctLevel: QRCode.CorrectLevel.H,
});

qrInput.addEventListener('input', (e) => {
  const value = e.target.value.trim();
  if (value) {
    qrcode.makeCode(value);
  }
});

// Download button handler
downloadBtn.addEventListener('click', () => {
  const img = qrContainer.querySelector('img');
  const canvas = qrContainer.querySelector('canvas');

  let imageSrc = '';
  if (img && img.src) {
    imageSrc = img.src;
  } else if (canvas) {
    imageSrc = canvas.toDataURL('image/png');
  }

  if (imageSrc) {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = 'qr-code.png';
    link.click();
  }
});
