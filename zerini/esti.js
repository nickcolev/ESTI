const aCountry = [];
const esti = {
	guests: 0,
	maxGuests: 4,		// Adjust
	arrival: null,
	departure: null,
	data: null,
	argchk: function() {
		var o = document.getElementById('argchk'),
			s = document.location.toString(),
			i = s.indexOf('?');
		if(o && i!=-1)
			o.textContent = 'Test: '+s.substring(i);
	},
	initCountry: function() {
		// Set a: false to hide country
		const a = [
		  { "a": false, "n": "Afghanistan" },
		  { "a": false, "n": "Åland Islands" },
		  { "a": true, "n": "Albania" },
		  { "a": false, "n": "Algeria" },
		  { "a": false, "n": "American Samoa" },
		  { "a": true, "n": "Andorra" },
		  { "a": false, "n": "Angola" },
		  { "a": false, "n": "Anguilla" },
		  { "a": false, "n": "Antarctica" },
		  { "a": false, "n": "Antigua and Barbuda" },
		  { "a": false, "n": "Argentina" },
		  { "a": true, "n": "Armenia" },
		  { "a": false, "n": "Aruba" },
		  { "a": false, "n": "Australia" },
		  { "a": true, "n": "Austria" },
		  { "a": false, "n": "Azerbaijan" },
		  { "a": false, "n": "Bahamas" },
		  { "a": false, "n": "Bahrain" },
		  { "a": false, "n": "Bangladesh" },
		  { "a": false, "n": "Barbados" },
		  { "a": true, "n": "Belarus" },
		  { "a": true, "n": "Belgium" },
		  { "a": false, "n": "Belize" },
		  { "a": false, "n": "Benin" },
		  { "a": false, "n": "Bermuda" },
		  { "a": false, "n": "Bhutan" },
		  { "a": false, "n": "Bolivia (Plurinational State of)" },
		  { "a": true, "n": "Bosnia and Herzegovina" },
		  { "a": false, "n": "Botswana" },
		  { "a": false, "n": "Bouvet Island" },
		  { "a": false, "n": "Brazil" },
		  { "a": false, "n": "British Indian Ocean Territory" },
		  { "a": false, "n": "Brunei Darussalam" },
		  { "a": true, "n": "Bulgaria" },
		  { "a": false, "n": "Burkina Faso" },
		  { "a": false, "n": "Burundi" },
		  { "a": false, "n": "Cabo Verde" },
		  { "a": false, "n": "Cambodia" },
		  { "a": false, "n": "Cameroon" },
		  { "a": false, "n": "Canada" },
		  { "a": false, "n": "Cayman Islands" },
		  { "a": false, "n": "Central African Republic" },
		  { "a": false, "n": "Chad" },
		  { "a": false, "n": "Chile" },
		  { "a": false, "n": "China" },
		  { "a": false, "n": "Christmas Island" },
		  { "a": false, "n": "Cocos (Keeling) Islands" },
		  { "a": false, "n": "Colombia" },
		  { "a": false, "n": "Comoros" },
		  { "a": false, "n": "Congo" },
		  { "a": false, "n": "Congo, the Democratic Republic of the" },
		  { "a": false, "n": "Cook Islands" },
		  { "a": false, "n": "Costa Rica" },
		  { "a": false, "n": "Côte d'Ivoire" },
		  { "a": true, "n": "Croatia" },
		  { "a": false, "n": "Cuba" },
		  { "a": false, "n": "Curaçao" },
		  { "a": true, "n": "Cyprus" },
		  { "a": true, "n": "Czechia" },
		  { "a": true, "n": "Denmark" },
		  { "a": false, "n": "Djibouti" },
		  { "a": false, "n": "Dominica" },
		  { "a": false, "n": "Dominican Republic" },
		  { "a": false, "n": "Ecuador" },
		  { "a": true, "n": "Egypt" },
		  { "a": false, "n": "El Salvador" },
		  { "a": false, "n": "Equatorial Guinea" },
		  { "a": true, "n": "Eritrea" },
		  { "a": true, "n": "Estonia" },
		  { "a": false, "n": "Eswatini" },
		  { "a": false, "n": "Ethiopia" },
		  { "a": false, "n": "Falkland Islands (Malvinas)" },
		  { "a": false, "n": "Faroe Islands" },
		  { "a": false, "n": "Fiji" },
		  { "a": true, "n": "Finland" },
		  { "a": true, "n": "France" },
		  { "a": false, "n": "French Guiana" },
		  { "a": false, "n": "French Polynesia" },
		  { "a": false, "n": "French Southern Territories" },
		  { "a": false, "n": "Gabon" },
		  { "a": false, "n": "Gambia" },
		  { "a": true, "n": "Georgia" },
		  { "a": true, "n": "Germany" },
		  { "a": false, "n": "Ghana" },
		  { "a": true, "n": "Gibraltar" },
		  { "a": true, "n": "Greece" },
		  { "a": false, "n": "Greenland" },
		  { "a": false, "n": "Grenada" },
		  { "a": false, "n": "Guadeloupe" },
		  { "a": false, "n": "Guam" },
		  { "a": false, "n": "Guatemala" },
		  { "a": false, "n": "Guernsey" },
		  { "a": false, "n": "Guinea" },
		  { "a": false, "n": "Guinea‑Bissau" },
		  { "a": false, "n": "Guyana" },
		  { "a": false, "n": "Haiti" },
		  { "a": false, "n": "Heard Island and McDonald Islands" },
		  { "a": false, "n": "Holy See" },
		  { "a": false, "n": "Honduras" },
		  { "a": false, "n": "Hong Kong" },
		  { "a": true, "n": "Hungary" },
		  { "a": true, "n": "Iceland" },
		  { "a": false, "n": "India" },
		  { "a": false, "n": "Indonesia" },
		  { "a": false, "n": "Iran (Islamic Republic of)" },
		  { "a": false, "n": "Iraq" },
		  { "a": true, "n": "Ireland" },
		  { "a": false, "n": "Isle of Man" },
		  { "a": true, "n": "Israel" },
		  { "a": true, "n": "Italy" },
		  { "a": false, "n": "Jamaica" },
		  { "a": false, "n": "Japan" },
		  { "a": false, "n": "Jersey" },
		  { "a": false, "n": "Jordan" },
		  { "a": false, "n": "Kazakhstan" },
		  { "a": false, "n": "Kenya" },
		  { "a": false, "n": "Kiribati" },
		  { "a": false, "n": "Korea (Democratic People's Republic of)" },
		  { "a": false, "n": "Korea (Republic of)" },
		  { "a": false, "n": "Kuwait" },
		  { "a": false, "n": "Kyrgyzstan" },
		  { "a": false, "n": "Lao People's Democratic Republic" },
		  { "a": true, "n": "Latvia" },
		  { "a": false, "n": "Lebanon" },
		  { "a": false, "n": "Lesotho" },
		  { "a": false, "n": "Liberia" },
		  { "a": false, "n": "Libya" },
		  { "a": true, "n": "Liechtenstein" },
		  { "a": true, "n": "Lithuania" },
		  { "a": true, "n": "Luxembourg" },
		  { "a": false, "n": "Macao" },
		  { "a": false, "n": "Madagascar" },
		  { "a": false, "n": "Malawi" },
		  { "a": false, "n": "Malaysia" },
		  { "a": false, "n": "Maldives" },
		  { "a": false, "n": "Mali" },
		  { "a": true, "n": "Malta" },
		  { "a": false, "n": "Marshall Islands" },
		  { "a": false, "n": "Martinique" },
		  { "a": false, "n": "Mauritania" },
		  { "a": false, "n": "Mauritius" },
		  { "a": false, "n": "Mayotte" },
		  { "a": false, "n": "Mexico" },
		  { "a": false, "n": "Micronesia (Federated States of)" },
		  { "a": true, "n": "Moldova (Republic of)" },
		  { "a": true, "n": "Monaco" },
		  { "a": false, "n": "Mongolia" },
		  { "a": true, "n": "Montenegro" },
		  { "a": false, "n": "Morocco" },
		  { "a": false, "n": "Mozambique" },
		  { "a": false, "n": "Myanmar" },
		  { "a": false, "n": "Namibia" },
		  { "a": false, "n": "Nauru" },
		  { "a": false, "n": "Nepal" },
		  { "a": true, "n": "Netherlands" },
		  { "a": false, "n": "New Caledonia" },
		  { "a": false, "n": "New Zealand" },
		  { "a": false, "n": "Nicaragua" },
		  { "a": false, "n": "Niger" },
		  { "a": false, "n": "Nigeria" },
		  { "a": false, "n": "Niue" },
		  { "a": false, "n": "Norfolk Island" },
		  { "a": true, "n": "North Macedonia" },
		  { "a": false, "n": "Northern Mariana Islands" },
		  { "a": true, "n": "Norway" },
		  { "a": false, "n": "Oman" },
		  { "a": false, "n": "Pakistan" },
		  { "a": false, "n": "Palau" },
		  { "a": false, "n": "Palestine, State of" },
		  { "a": false, "n": "Panama" },
		  { "a": false, "n": "Papua New Guinea" },
		  { "a": false, "n": "Paraguay" },
		  { "a": false, "n": "Peru" },
		  { "a": false, "n": "Philippines" },
		  { "a": false, "n": "Pitcairn" },
		  { "a": true, "n": "Poland" },
		  { "a": true, "n": "Portugal" },
		  { "a": false, "n": "Puerto Rico" },
		  { "a": false, "n": "Qatar" },
		  { "a": false, "n": "Réunion" },
		  { "a": true, "n": "Romania" },
		  { "a": true, "n": "Russian Federation" },
		  { "a": false, "n": "Rwanda" },
		  { "a": false, "n": "Saint Barthélemy" },
		  { "a": false, "n": "Saint Helena, Ascension and Tristan da Cunha" },
		  { "a": false, "n": "Saint Kitts and Nevis" },
		  { "a": false, "n": "Saint Lucia" },
		  { "a": false, "n": "Saint Martin (French part)" },
		  { "a": false, "n": "Saint Pierre and Miquelon" },
		  { "a": false, "n": "Saint Vincent and the Grenadines" },
		  { "a": false, "n": "Samoa" },
		  { "a": true, "n": "San Marino" },
		  { "a": false, "n": "Sao Tome and Principe" },
		  { "a": false, "n": "Saudi Arabia" },
		  { "a": false, "n": "Senegal" },
		  { "a": true, "n": "Serbia" },
		  { "a": false, "n": "Seychelles" },
		  { "a": true, "n": "Sierra Leone" },
		  { "a": false, "n": "Singapore" },
		  { "a": false, "n": "Sint Maarten (Dutch part)" },
		  { "a": true, "n": "Slovakia" },
		  { "a": true, "n": "Slovenia" },
		  { "a": false, "n": "Solomon Islands" },
		  { "a": false, "n": "Somalia" },
		  { "a": false, "n": "South Africa" },
		  { "a": false, "n": "South Georgia and the South Sandwich Islands" },
		  { "a": false, "n": "South Sudan" },
		  { "a": true, "n": "Spain" },
		  { "a": false, "n": "Sri Lanka" },
		  { "a": false, "n": "Sudan" },
		  { "a": false, "n": "Suriname" },
		  { "a": false, "n": "Svalbard and Jan Mayen" },
		  { "a": true, "n": "Sweden" },
		  { "a": true, "n": "Switzerland" },
		  { "a": false, "n": "Syrian Arab Republic" },
		  { "a": false, "n": "Taiwan, Province of China" },
		  { "a": false, "n": "Tajikistan" },
		  { "a": false, "n": "Tanzania, United Republic of" },
		  { "a": false, "n": "Thailand" },
		  { "a": false, "n": "Timor‑Leste" },
		  { "a": false, "n": "Togo" },
		  { "a": false, "n": "Tokelau" },
		  { "a": false, "n": "Tonga" },
		  { "a": false, "n": "Trinidad and Tobago" },
		  { "a": false, "n": "Tunisia" },
		  { "a": true, "n": "Turkey" },
		  { "a": false, "n": "Turkmenistan" },
		  { "a": false, "n": "Turks and Caicos Islands" },
		  { "a": false, "n": "Tuvalu" },
		  { "a": false, "n": "Uganda" },
		  { "a": true, "n": "Ukraine" },
		  { "a": false, "n": "United Arab Emirates" },
		  { "a": true, "n": "United Kingdom" },
		  { "a": false, "n": "United States of America" },
		  { "a": false, "n": "Uruguay" },
		  { "a": false, "n": "Uzbekistan" },
		  { "a": false, "n": "Vanuatu" },
		  { "a": false, "n": "Venezuela (Bolivarian Republic of)" },
		  { "a": false, "n": "Viet Nam" },
		  { "a": false, "n": "Wallis and Futuna" },
		  { "a": false, "n": "Western Sahara" },
		  { "a": false, "n": "Yemen" },
		  { "a": false, "n": "Zambia" },
		  { "a": false, "n": "Zimbabwe" }
		];
		for(var i=0; i<a.length; i++)
			if(a[i].a) aCountry.push(a[i].n);
	},
	initGuest: function(visible) {
		++this.guests;
		var o = document.getElementById('guests'),
			rm = '<a class="fa fa-minus-circle" title="Remove" href="javascript:esti.rmGuest('+this.guests+')"></a> ';
		if(this.guests == 1) rm = '';	// Don't remove the first guest
		o.innerHTML +=
			  '<div id="g'+this.guests+'" class="'+(visible ? 'show' : 'hide')+'"><h3>'+rm+'Guest</h3>'
			+ '<div class="container">'
			+ '<div>Full Name:</div><div><input name="name" class="hp"/></div>'
			+ '<div>Citizenship:</div><div class="mm"><input name="cc" class="cci"/> <a class="fa fa-caret-down oflow" href="#" onclick="return esti.showCountries(this)"></a></div>'
			+ '<div>Gender:</div><div><select name="gender"><option value="male">Male</option><option value="female">Female</option><option value="undefined">Undefined</option></select></div>'
			+ '<div>Birthday:</div><div><input name="dob" class="date""/></div>'
			+ '<div>Document type:</div><div><select name="dtype"><option>ID card</option><option>Passport</option><option>Driver license</option></select></div>'
			+ '<div>Number:</div><div><input name="did" class="hp" /></div>'
			+ '</div>'
			+ '</div>';
	},
	addGuest: function() {
		var a = document.getElementsByClassName('hide');
		if(a[0] !== undefined)
			a[0].className = "show";
	},
	rmGuest: function(n) {
		var o = document.getElementById('g'+n);
		if(o !== undefined)
			o.className = 'hide';
	},
	init: function() {
		this.initGuest(true);
		for(var i=0; i<3; i++)
			this.initGuest(false);
		this.initCountry();
		$( function() {
			$( ".date" ).datepicker({ "dateFormat": "dd.mm.yy", "firstDay": 1 });
			$('.date').inputmask("99.99.9999", { placeholder: "dd.mm.yyyy" });
		} );
		var a = document.querySelectorAll('.date');
		for(i=0; i<a.length; i++)
			a[i].placeholder = 'dd.mm.yyyy';
		document.addEventListener('keypress', function(e) {
			if(e.keyCode == 13) {
				e.preventDefault();
				// Can't fire (dispatchEvent) synthetic (Tab) event
				var cur = document.activeElement,
					p = cur.closest('.container'),
					a = p.querySelectorAll('input');
				for(var i=0; i<a.length; i++)
					if(a[i] === cur) {
						i++;
						if(i<a.length) a[i].focus();
						break;
					}
			}
		}, true);
		this.argchk();
		// Citizenship (jquery)
		$(function() {
		  // Replace the select with an input field
		  $('#cc').hide().after('<input type="text" class="cci">');
		  // Attach autocomplete to the input field
		  $('.cci').autocomplete({
			source: function(req, resp) {
				var term = $.ui.autocomplete.escapeRegex(req.term);
				var matcher = new RegExp("^" + term, "i"); // Match from the left only
				resp($.grep(aCountry, function(item) {
					return matcher.test(item);
				}))
			},
			minLength: 0,
			select: function(event, ui) {
			  // Set the original select box to the selected value
			  $('#cc').val(ui.item.value);
			}
		  }).on("focus", function() { $(this).autocomplete("search", ""); });
		});
	},
	pad2: function(n) {
		return (n < 10 ? '0' : '') + n;
	},
	toISO: function(date) {
		return date.getFullYear()+'-'+this.pad2(1+date.getMonth())+'-'+this.pad2(date.getDate())
	},
	vfy: function() {
		var d, s;
		var o = document.getElementById('arrival');
		if((d = this.vfyDate(o)) == null) return false;
		this.arrival = d;
		o = document.getElementById('departure');
		if((d = this.vfyDate(o)) == null) return false;
		this.departure = d;
		var data = '';
		for(var i=1; i<=this.maxGuests; i++) {
			o = document.getElementById('g'+i);
			if(o.className == 'show') {
				if((s = this.vfyGuest(o)) == null) return false;
				data += s + '\r\n';
			}
		}
		var self = this;
		var xhr = new XMLHttpRequest();
        xhr.open('POST', "/cgi-bin/register", true);
        xhr.setRequestHeader('Content-Type', 'application/octet-stream');
        xhr.timeout = 2000;
        xhr.onreadystatechange = function() {              
			if(xhr.readyState == 4 && xhr.status == 200) {
				if(xhr.responseText.startsWith('OK')) {
					window.location.replace('register.html');
				} else
					alert('Oops! Something went wrong. Please try again later.');
			}
		}
        xhr.send(data);
		return false;
	},
	fixDate: function(o, s) {
		alert(s);
		o.focus();
		return null;
	},
	vfyDate: function(o) {
		if(!o.value) {
			alert('Fill date please');
			o.focus();
			return null;
		}
		var a = o.value.split('.');
		if(a.length != 3) return this.fixDate(o, 'Invalid date');
		for(var i=0; i<3; i++)
			if(isNaN(a[i])) return this.fixDate(o, 'Invalid date');
		// Parse date to verify it's OK
		var d = new Date(a[2], --a[1], a[0], 12);
		if( d instanceof Date && !isNaN(d.getTime()))
			return this.toISO(d);
		return this.fixDate(o, 'Invalid date');
	},
	errmsg: function(o, s) {
		o.focus();
		alert(s);
		return null;
	},
	showCountries: function(o) {
 console.log('cc:', o);
 console.log(o.parentElement.firstElementChild);
		o.parentElement.firstElementChild.focus();
		return false;
	},
	vfyGuest: function(obj) {
		var a = obj.querySelectorAll('input,select'), d, l;
		for(var i=0; i<a.length; i++)
				switch(a[i].name) {
					case 'name':
						l = a[i].value.split(' ');
						if(l.length < 2)
							return this.errmsg(a[i], 'At lease two names please');
						break;
					case 'cc':
						if(!a[i].value) return this.errmsg(a[i], 'Fill Citizenship please');
						break;
					case 'dob':
						if((d = this.vfyDate(a[i])) == null)
							return null;
						//a[i].value = d;
						break;
					case 'did':
						if(!a[i].value)
							return this.errmsg(a[i], 'Fill document number please');
						break;
				}
		// Collect data
		var s = '';
		for(i=0; i<a.length; i++)
			s += ',"' + (a[i].name == 'dob' ? d : a[i].value) + '"';
		return '"'+this.arrival+'","'+this.departure+'"' + s;
	}
}
