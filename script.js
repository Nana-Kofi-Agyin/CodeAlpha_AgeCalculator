function calculateAge(birthDateString) {
  const today = new Date();
  const birthDate = new Date(birthDateString);

  if (isNaN(birthDate.getTime())) return null;

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();



  
  if (days < 0) {
    months--;

    const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += lastMonth
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months, days };







}

// DOM hookup: read inputs and display results
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const calcBtn = $('calc');
  if (!calcBtn) return;

  calcBtn.addEventListener('click', () => {
    const day = ($('day').value || '').trim().padStart(2, '0');
    const month = ($('month').value || '').trim().padStart(2, '0');
    const year = ($('year').value || '').trim();

    if (!/^\d{4}$/.test(year) || !/^\d{2}$/.test(month) || !/^\d{2}$/.test(day)) {
      alert('Please enter a valid date in DD, MM, YYYY fields.');
      return;
    }

    const iso = `${year}-${month}-${day}`;
    const age = calculateAge(iso);
    if (!age) {
      alert('Invalid date. Please check your inputs.');
      return;
    }

    $('years').textContent = age.years;
    $('months').textContent = age.months;
    $('days').textContent = age.days;
  });
});