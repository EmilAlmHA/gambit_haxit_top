// Shared employee data - loaded once on page load, used by both openRegistryLetter and openEmployeeData
let employeesData = [];

async function loadEmployeeData() {
	const response = await fetch('data/employees.json');
	employeesData = await response.json();
	updateLetterCounts();
}

function updateLetterCounts() {
	const letters = ['A','B','C','D','E','F','G','H','I','J','K','L','M',
	                 'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
	                 'Å','Ä','Ö'];

	letters.forEach(function(letter) {
		const count = employeesData.filter(function(e) {
			return e.Nickname && e.Nickname.charAt(0) === letter;
		}).length;
		const el = document.getElementById('count-' + letter);
		if (el) el.textContent = '(' + count + ')';
	});

	const allEl = document.getElementById('count-All');
	if (allEl) allEl.textContent = '(' + employeesData.length + ')';
}

loadEmployeeData();
