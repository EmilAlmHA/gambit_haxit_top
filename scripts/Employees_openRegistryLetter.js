function openRegistryLetter(letter)
{
	const filtered = (letter === 'All')
		? employeesData.slice().sort(function(a, b) { return a.Nickname.localeCompare(b.Nickname); })
		: employeesData.filter(function(e) { return e.Nickname && e.Nickname.charAt(0) === letter; });

	let html = '<div class="employeeletter">' + letter + '</div><br>';

	filtered.forEach(function(emp) {
		const photo = emp.Photo ? emp.Photo : 'default.jpg';

		const statusColors = {
			'Active':             '#99ccff',
			'Missing':            '#ffff99',
			'Killed in Action':   '#ffcccc',
			'Honorable Discharge':'#99cc99',
			'Passive':            '#cccccc'
		};
		const statusColor = statusColors[emp.ServiceStatus] || '#cccccc';

		const dischargeImg = (emp.ServiceStatus === 'Honorable Discharge')
			? "<img src='../images/medal_honorable_discharge.png'>"
			: '';

		let medalHtml = '';
		if (emp.Medals && emp.Medals > 0) {
			for (let j = 1; j <= emp.Medals; j++) {
				medalHtml += "<img src='../images/medal" + j + ".gif' style='margin:2px;'><br>";
			}
		}

		html += `
<table border="0" cellspacing="0" cellpadding="0">
 <tr>
  <td rowspan="6" width="65" align="left" valign="top">${dischargeImg}</td>
  <td rowspan="6" width="110" align="left" valign="top"><img src="../employee_photos/${photo}" width="100" onerror="this.onerror=null;this.src='../employee_photos/default.jpg'"></td>
  <td class="employeetdname" align="left" valign="bottom"><a href="javascript:openEmployeeData(${emp.ID})">${emp.Nickname}</a></td>
  <td rowspan="6" width="65" align="right" valign="top">${medalHtml}</td>
 </tr>
 <tr>
  <td class="employeetdinfo" align="left" valign="top">Nickname</td>
 </tr>
 <tr>
  <td class="employeetdstatus" align="left" valign="bottom" bgcolor="${statusColor}">${emp.ServiceStatus}</td>
 </tr>
 <tr>
  <td class="employeetdinfo" align="left" valign="top">Service Status</td>
 </tr>
 <tr>
  <td class="employeetdname" align="left" valign="bottom">${emp.SecurityAccessLevel}</td>
 </tr>
 <tr>
  <td class="employeetdinfo" align="left" valign="top">Security Access Level</td>
 </tr>
 <tr>
  <td colspan="4" height="30"></td>
 </tr>
</table>`;
	});

	document.getElementById("employeesmiddle").innerHTML = html;
}
