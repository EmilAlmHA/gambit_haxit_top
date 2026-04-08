function openEmployeeData(id)
{
	const emp = employeesData.find(function(e) { return e.ID === id; });
	if (!emp) return;

	const securityImages = {
		'C':  'security_card_level_C.jpg',
		'B':  'security_card_level_B.jpg',
		'A':  'security_card_level_A.jpg',
		'A1': 'security_card_level_A1.jpg',
		'A2': 'security_card_level_A2.jpg',
		'A3': 'security_card_level_A3.jpg',
		'A4': 'security_card_level_A4.jpg'
	};

	const securityImage = securityImages[emp.SecurityAccessLevel] || 'security_card_level_C.jpg';
	const bgclass = 'employeesecuritybg' + emp.SecurityAccessLevel;
	const photo = emp.Photo ? emp.Photo : 'default.jpg';

	function escapeHtml(str) {
		if (!str) return '';
		return String(str)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;');
	}

	function formatText(str) {
		if (!str) return '';
		return escapeHtml(str).replace(/\r\n|\n/g, '<br><p></p>');
	}

	const html = `
<div class="employeefile">Security Access Card:</div>
<br>

<table border="0" cellspacing="0" cellpadding="0">
 <tr>
  <td width="300" height="450" valign="top">
	<div class="employeeinfocard"><img src="../images/${securityImage}" width="300"></div>
	<div class="employeeinfotext">
		<table border="0" cellspacing="0" cellpadding="0">
		 <tr>
		  <td colspan="3" width="300" height="113"></td>
		 </tr>
		 <tr>
		  <td width="131" height="170" valign="top">
			<table border="0" cellspacing="0" cellpadding="0">
			 <tr>
			  <td rowspan="4" width="10" height="170"></td>
			  <td width="106" height="120" valign="top"><img src="../employee_photos/${photo}" width="106" height="120" style="border:1px solid black;border-collapse:collapse;" onerror="this.onerror=null;this.src='../employee_photos/default.jpg'"></td>
			  <td rowspan="4" width="15" height="170"></td>
			 </tr>
			 <tr>
			  <td width="105" height="15"></td>
			 </tr>
			 <tr>
			  <td width="105" height="20" align="center" valign="middle" class="${bgclass}">${escapeHtml(emp.employeeCode)}</td>
			 </tr>
			 <tr>
			  <td width="105" height="15"></td>
			 </tr>
			</table>
		  </td>
		  <td height="170" width="147" valign="top">
			<table border="0" cellspacing="0" cellpadding="0">
			 <tr>
			  <td colspan="3" width="147" height="22" valign="bottom" class="${bgclass}">${escapeHtml(emp.Nickname)}</td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="10"></td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="19" valign="bottom" class="${bgclass}">${escapeHtml(emp.dateOfBirth)}</td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="10"></td>
			 </tr>
			 <tr>
			  <td width="70" height="20" valign="bottom" class="${bgclass}">${escapeHtml(emp.sex)}</td>
			  <td width="5"></td>
			  <td width="72" height="20" valign="bottom" class="${bgclass}">${escapeHtml(emp.bloodType)}</td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="10"></td>
			 </tr>
			 <tr>
			  <td width="70" height="20" valign="bottom" class="${bgclass}">${escapeHtml(emp.height)}</td>
			  <td width="5"></td>
			  <td width="72" height="20" valign="bottom" class="${bgclass}">${escapeHtml(emp.weight)}</td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="10"></td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="19" valign="bottom" class="${bgclass}">${escapeHtml(emp.department)}</td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="10"></td>
			 </tr>
			 <tr>
			  <td colspan="3" width="147" height="19" valign="bottom" class="${bgclass}">${escapeHtml(emp.rank)}</td>
			 </tr>
			</table>
		  </td>
		  <td width="23"></td>
		 </tr>
		</table>
	</div>
  </td>
 </tr>
</table>

<div class="employeefile">Personnel File:</div>
<br>

<div style="background-image: url('../images/personnelfile_bg01.png');">
	<table border="0" cellspacing="0" cellpadding="0">
	 <tr>
	  <td width="65" height="149" rowspan="2"></td>
	  <td width="156" height="99"></td>
	  <td width="115" height="149" rowspan="2"></td>
	  <td width="164" height="149" rowspan="2" valign="top" align="center">
		<div style="position:relative;">
		<img src="../employee_photos/${photo}" height="140" style="border:1px solid black; top:5px; position:relative; z-index:4;" onerror="this.onerror=null;this.src='../employee_photos/default.jpg'">
		<img src="../images/paperclip.png" style="position:absolute; top:0px; left:20px; z-index:5;">
		</div>
	  </td>
	 </tr>
	 <tr>
	  <td width="156" height="50" style="font-size: 10px;" align="left" valign="top">
		<b>Name: </b>${escapeHtml(emp.name)}<br>
		<b>Employee Code: </b>${escapeHtml(emp.employeeCode)}<br>
		<b>Signature Date: </b>${escapeHtml(emp.signatureDate)}<br>
	  </td>
	 </tr>
	</table>
</div>
<table border="0" cellspacing="0" cellpadding="0">
 <tr>
  <td width="500" height="20"><img src="../images/personnelfile_bg02.png"></td>
 </tr>
</table>
<div style="background-image: url('../images/personnelfile_bg03.png');">
	<table border="0" cellspacing="0" cellpadding="0">
	 <tr>
	  <td width="65"></td>
	  <td width="385" style="font-size: 10px;" align="left" valign="top">
		<b>Background: </b><br><p></p>${formatText(emp.background)}<br>
	  </td>
	  <td width="50"></td>
	 </tr>
	</table>
</div>
<table border="0" cellspacing="0" cellpadding="0">
 <tr>
  <td width="500" height="29"><img src="../images/personnelfile_bg04.png"></td>
 </tr>
</table>
<div style="background-image: url('../images/personnelfile_bg05.png');">
	<table border="0" cellspacing="0" cellpadding="0">
	 <tr>
	  <td width="65"></td>
	  <td width="385" style="font-size: 10px;" align="left" valign="top">
		<b>Strengths: </b><br><p></p>${formatText(emp.strengths)}<br>
	  </td>
	  <td width="50"></td>
	 </tr>
	</table>
</div>
<table border="0" cellspacing="0" cellpadding="0">
 <tr>
  <td width="500" height="39"><img src="../images/personnelfile_bg06.png"></td>
 </tr>
</table>
<div style="background-image: url('../images/personnelfile_bg07.png');">
	<table border="0" cellspacing="0" cellpadding="0">
	 <tr>
	  <td width="65"></td>
	  <td width="385" style="font-size: 10px;" align="left" valign="top">
		<b>Weaknesses: </b><br><p></p>${formatText(emp.weaknesses)}<br>
	  </td>
	  <td width="50"></td>
	 </tr>
	</table>
</div>
<div style="background-image: url('../images/personnelfile_bg08.png');">
	<table border="0" cellspacing="0" cellpadding="0">
	 <tr>
	  <td width="65" height="95"></td>
	  <td width="385" style="font-size: 10px;" align="left" valign="top">
		<br><p></p>
		<b>Date in: </b>${escapeHtml(emp.date_in)}<br>
		<b>Date out: </b>${escapeHtml(emp.date_out)}<br>
	  </td>
	  <td width="50"></td>
	 </tr>
	</table>
</div>`;

	document.getElementById("employeesright").innerHTML = html;
}
