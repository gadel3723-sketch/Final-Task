const mainHeading = document.getElementById('mainHeading');
const colorBtn = document.getElementById('colorBtn');
const darkBtn = document.getElementById('darkBtn');
const showBtn = document.getElementById('showBtn');
const hiddenText = document.getElementById('hiddenText');
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const welcomeMsg = document.getElementById('welcomeMsg');
const studentsList = document.getElementById('studentsList');

let isRed = false;

colorBtn.addEventListener('click', function() {
  isRed = !isRed;
  mainHeading.style.color = isRed ? '#c00000' : '#1f4e79';
  colorBtn.textContent = isRed ? 'رجع اللون الأصلي' : 'غير لون العنوان';
});

darkBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark');
  darkBtn.textContent = document.body.classList.contains('dark') ? 'الوضع الفاتح ☀️' : 'الوضع الليلي 🌙';
});

showBtn.addEventListener('click', function() {
  hiddenText.classList.toggle('hidden');
  showBtn.textContent = hiddenText.classList.contains('hidden') ? 'أظهر النص المخفي' : 'أخفِ النص';
});

greetBtn.addEventListener('click', function() {
  const name = nameInput.value.trim();
  if (name === '') {
    welcomeMsg.textContent = 'من فضلك اكتبي اسمك الأول 🙂';
  } else {
    welcomeMsg.textContent = 'أهلاً بيكي يا ' + name + ' في موقعي! نورتيني ✨';
  }
});

const students = ['غادة عادل', 'أحمد محمد', 'مريم علي', 'يوسف خالد', 'نور الهدى'];
students.forEach(function(student) {
  const li = document.createElement('li');
  li.textContent = student;
  studentsList.appendChild(li);
});

console.log('تم تحميل الموقع بنجاح - غادة عادل');
