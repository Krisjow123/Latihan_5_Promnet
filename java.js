const form = document.getElementById('form');
const itemInput = document.getElementById('itemInput');
const daftar = document.getElementById('daftar');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const text = itemInput.value.trim();

  if (text === '') {
    errorMessage.textContent = 'Kegiatan tidak boleh kosong!';
    itemInput.classList.add('invalid');
    return;
  }

  errorMessage.textContent = '';
  itemInput.classList.remove('invalid');
  itemInput.classList.add('valid');

  const li = document.createElement('li');
  li.textContent = text;

  li.addEventListener('click', () => {
    li.style.textDecoration = li.style.textDecoration === 'line-through' ? 'none' : 'line-through';
  });

  daftar.appendChild(li);
  itemInput.value = '';
});
