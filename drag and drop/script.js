const dropArea = document.getElementById('drop-area');
const fileInput = document.getElementById('fileElem');
const gallery = document.getElementById('gallery');

['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
  dropArea.addEventListener(eventName, preventDefaults, false)
});

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
  dropArea.classList.add('highlight');
});

['dragleave', 'drop'].forEach(eventName => {
  dropArea.classList.remove('highlight');
});

dropArea.addEventListener('drop', handleDrop, false);
fileInput.addEventListener('change', () => {
  handleFiles(fileInput.files);
});

function handleDrop(e) {
  let dt = e.dataTransfer;
  let files = dt.files;
  handleFiles(files);
}

function handleFiles(files) {
  [...files].forEach(uploadFile);
}

function uploadFile(file) {
  const preview = document.createElement('div');
  preview.className = 'preview';
  preview.innerHTML = `<strong>${file.name}</strong> (${Math.round(file.size / 1024)} KB)
    <div class="progress-bar" id="progress-${file.name.replace(/\W/g, '')}"></div>`;
  gallery.appendChild(preview);

  
  let progress = 0;
  const interval = setInterval(() => {
    progress += 10;
    const bar = document.getElementById(`progress-${file.name.replace(/\W/g, '')}`);
    bar.style.width = progress + '%';
    if (progress >= 100) clearInterval(interval);
  }, 200);
}
