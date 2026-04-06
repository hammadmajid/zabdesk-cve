function CheckForm(form)
{

	
    	var i;
	var invalidloopvar;
	var arr;
	var str;
	var x;
	var invalidStr;
	
	//invalidStr = "'];#+_|!`~$^}?><{)(%^&*()[\""; 
	invalidStr = "'\""; 
	
	for (i=0;i<form.elements.length;i++)
	{
		//if (form.elements[i].name.substr(0,9)=="CHK_Combo") 
		//	{continue;
		//		}

		if(form.elements[i].name.substr(0,4) == "CHK_")
		{			
			
			
			str = GetFieldValueByName(form,form.elements[i].name.substr(4));
			
			

			if(str != null)
			{
			
				str = Trim(str);
					
					
						

			
				arr = form.elements[i].value.split("|");			
			
				switch(arr[0])
				{
					case "STR":
					case "200":
					case "129":
					case "201":
					
						//check mandatory field							
						if ((str.length == 0) && (arr[3] == "True"))
						{
							alert("The field >" + arr[4] + "< must be filled in");
							return false;
						}
						// check invalid input.. character" $%^&*()_+!@#$#: APM.

						for ( invalidloopvar = 0;invalidloopvar<=invalidStr.length-1;invalidloopvar++)

						{
							if ((str.indexOf(invalidStr.charAt(invalidloopvar))  != -1))
							{
											
    							  alert("Invalid character(s) in "+arr[4]+": "+invalidStr.charAt(invalidloopvar));
							  return false;
	
							}
						}
						
						//check min length	
						if (str.length < parseInt(arr[1]))
						{
							alert("The value in field >" + arr[4] + "< is too short");
							return false;
						}
						
						//check max length
						if (str.length > parseInt(arr[2]))
						{
							alert("The value in field >" + arr[4] + "< is too long \n\nMaximum Length is of " + arr[2] +" Characters");
							return false;
						}
						break;
											
					case "INT":
					case "17":
					case "2":
					case "131":
					case "3":
					case "11":
					
						//check mandatory field
						if ((str.length == 0) && (arr[3] == "True"))
						{
							alert("The field >" + arr[4] + "< must be filled in");
							return false;
						}

						//check sanity

						if(!(IsNumeric(str)))
						{
							alert("The value in field >" + arr[4] + "< is numeric only");
							return false;
						}
																		
						//check min value
						if (arr[1] != "x")
						{
							if (parseInt(str) < parseInt(arr[1]))
							{
								alert("The value in field >" + arr[4] + "< is too small");
								return false;
							}
						}
						
						//check max length
						if (arr[2] != "x")
						{
							if (parseInt(str) > parseInt(arr[2]))
							{
								alert("The value in field >" + arr[4] + "< is too big");
								return false;
							}
						}
						
						break;
					
					case "FLOAT":
					case "5":
																		
						//check mandatory field
						if ((str.length == 0) && (arr[3] == "True"))
						{
							alert("The field >" + arr[4] + "< must be filled in");
							return false;
						}
						
						//check sanity
						if(!(IsNumeric(str)))
						{
							alert("The value in field >" + arr[4] + "< is numeric only");
							return false;
						}
												
						//check min value
						if (arr[1] != "x")
						{
							if (parseFloat(str) < parseFloat(arr[1]))
							{
								alert("The value in field >" + arr[4] + "< is too small");
								return false;
							}
						}
						
						//check max length
						if (arr[2] != "x")
						{
							if (parseFloat(str) > parseFloat(arr[2]))
							{
								alert("The value in field >" + arr[4] + "< is too big");
								return false;
							}
						}
						
						break;
						//*************************************************
				
						//case "TIME":
						case "9999":
																		
						//check mandatory field
						if ((str.length == 0) && (arr[3] == "True"))
						{
							alert("The field >" + arr[4] + "< must be filled in");
							return false;
						}
						
						//check sanity
						if(!(IsTime(str)))
						{
							alert("The value in field >" + arr[4] + "< is not valid time");
							return false;
						}
												
						//check min value
						if (arr[1] != "x")
						{
							if (parseFloat(str) < parseFloat(arr[1]))
							{
								alert("The value in field >" + arr[4] + "< is too small");
								return false;
							}
						}
						
						//check max length
						if (arr[2] != "x")
						{
							if (parseFloat(str) > parseFloat(arr[2]))
							{
								alert("The value in field >" + arr[4] + "< is too big");
								return false;
							}
						}
						
						break;
						//*************************************************
										
						
					case "DATE":
					case "135":
						
						//check mandatory field
						if ((str.length == 0) && (arr[3] == "True"))
						{
							alert("The field >" + arr[4] + "< must be filled in");
							return false;
						}

						if ((str.length == 0) && (arr[3] == "False"))
						{
							break;
						}
						
						//check sanity
						if(!(IsDate(str)))
						{
							alert("The value in field >" + arr[4] + "< is not a valid date (MM/DD/YYYY)");
							return false;
						}
						
						//check min value
						if (arr[1] != "x")
						{
							if (GetDate(str) < GetDate(arr[1]))
							{
								alert("The date in field >" + arr[4] + "< is less than the minimum date");
								return false;
							}
						}
						
						//check max length
						if (arr[2] != "x")
						{
							if (GetDate(str) > GetDate(arr[2]))
							{
								alert("The value in field >" + arr[4] + "< is later than the maximum date");
								return false;
							}
						}
						
						break;

						//*************************************************
										
						
					case "EMAIL":
						
						//check mandatory field
						if ((str.length == 0) && (arr[3] == "True"))
						{
							alert("The field >" + arr[4] + "< must be filled in");
							return false;
						}
						
						//check sanity
						if(!(IsEmail(str,arr[4])))
						{
							return false;
						}
						
						//check max length
						if (arr[2] != "x")
						{
							if (str.length > arr[2])
							{
								alert("The length of >" + arr[4] + "< is must be less than " + arr[2]);
								return false;
							}
						}
						
						break;

				}
			}
		}
	}
	
	return true;

}


//============================================================================================

function Replace(string,replacechar,replacewith) 
{
	var temp = "";
	var i;
	
	string = '' + string;
	splitstring = string.split(replacechar);
	for(i = 0; i < splitstring.length; i++)
	{
		if(i < (splitstring.length -1))
			temp += splitstring[i] + replacewith;
		else
			temp += splitstring[i];
	}
	return temp;
}

//============================================================================================

function GetFieldValueByName(form,name)
{
	var i;
	
	for (i=0;i<form.elements.length;i++)
	{
		if(form.elements[i].name == name)
			return (form.elements[i].value);
	}
	return null;
}

/*

======================= STANDARD HELPER FUNCTIONS BELOW =======================================

*/
function IsNumeric(str)
{
	var i;
	for(i=0;i<str.length;i++)
	{
		if(!(	((str.charAt(i) <= '9') && (str.charAt(i) >= '0')) ||
				(str.charAt(i) == ' ') || (str.charAt(i) == '.') || (str.charAt(i) == '-')))
			return(false);
	}
	return(true);
}

//============================================================================================

function IsAlphaNumeric(str)
{
	var i;
	for(i=0;i<str.length;i++)
	{
		if(!(	((str.charAt(i) <= '9') && (str.charAt(i) >= '0')) ||
				((str.charAt(i) <= 'z') && (str.charAt(i) >= 'a')) ||
				(str.charAt(i) == ' ') || (str.charAt(i) == '-') ||
				(str.charAt(i) == 'ü') || (str.charAt(i) == 'ä') ||
				(str.charAt(i) == 'ö') || (str.charAt(i) == 'Ü') ||
				(str.charAt(i) == 'Ä') || (str.charAt(i) == 'Ö') ||
				(str.charAt(i) == 'é') || (str.charAt(i) == 'ß') ||
				((str.charAt(i) <= 'Z') && (str.charAt(i) >= 'A')) ))
			return(false);
	}
	return(true);
}

//============================================================================================

function IsAlpha(str)
{
	var i;
	
	for(i=0;i<str.length;i++)
	{
		if(!(	((str.charAt(i) <= 'z') && (str.charAt(i) >= 'a')) ||
				(str.charAt(i) == ' ') || (str.charAt(i) == '-') ||
				(str.charAt(i) == 'ü') || (str.charAt(i) == 'ä') ||
				(str.charAt(i) == 'ö') || (str.charAt(i) == 'Ü') ||
				(str.charAt(i) == 'Ä') || (str.charAt(i) == 'Ö') ||
				(str.charAt(i) == 'é') || (str.charAt(i) == 'ß') ||
				((str.charAt(i) <= 'Z') && (str.charAt(i) >= 'A')) ))
			return(false);
	}
	return(true);
}

//============================================================================================

function Trim(str)
{
	//trim leding spaces
	while(true)
	{
		if(str.charAt(0) == ' ')
			str = str.substr(1);
		else
			break;
	}
	
	//trim trailing spaces
	while(true)
	{
		if(str.charAt(str.length-1) == ' ')
			str = str.substr(0,str.length-1);
		else
			break;
	}
	return(str);	
}

//============================================================================================
function IsTime(str) {
			var timePat = /^(\d{1,2}):(\d{2})(:(\d{2}))?(\s?())?$/;
			var matchArray = str.match(timePat);
		if (matchArray == null) {
				// Close on 9-Sep-2003 by Asad Ali
				// Close this line b/c two alert are coming
				//alert("Time is not in a valid format.");
			return false;
		}
	hour = matchArray[1];
	minute = matchArray[2];
	second = matchArray[4];
if (second=="") { second = null; }

if (hour < 0  || hour > 23) {
	alert("Hour must be between 0 and 23.");
	return false;
	}

if (minute<0 || minute > 59) {
	alert ("Minute must be between 0 and 59.");
	return false;
	}
if (second != null && (second < 0 || second > 59)) {
	alert ("Second must be between 0 and 59.");
	return false;
	}
return true;
}


//============================================================================================

function IsDate(argDate)
{
	var date_split;
	var i;
	var tdate, tmonth, tyear;
	
	date_split = argDate.split('/');
	
	//check for date parts
	if(date_split.length != 3)
		return(false);
		
	//check for zero values
	for(i=0;i<date_split.length;i++)
	{
		if(parseInt(date_split[i]) == 0)
			return(false);
	}
	
	//check for 4-digit year
	if(date_split[2].length != 4)
		return(false);
		
	//check for valid date, e.g. 02/29/1997
	tdate = parseInt(date_split[1]);
	tmonth = parseInt(date_split[0]);
	tyear = parseInt(date_split[2]);
	
	var date = new Date(parseInt(date_split[2]),parseInt(date_split[0])-1,parseInt(date_split[1]));
	
	if(date.getDate() != tdate)
		return(false);
	
	if(date.getMonth() != (tmonth-1))
		return(false);
	
	if(date.getFullYear() != tyear)
		return(false);
		
	return(true);
}


function GetDate(argDate)
{
	//use IsDate() first !!!!
	
	var date_split;	
	var tdate, tmonth, tyear;
	
	date_split = argDate.split('/');
	
		
	
	tdate = parseInt(date_split[1]);
	tmonth = parseInt(date_split[0]);
	tyear = parseInt(date_split[2]);
	
	return date = new Date(parseInt(date_split[2]),parseInt(date_split[0])-1,parseInt(date_split[1]));
		
}


function IsEmail (emailStr,msg) {

/* The following variable tells the rest of the function whether or not
to verify that the address ends in a two-letter country or well-known
TLD.  1 means check it, 0 means don't. */

var checkTLD=1;

/* The following is the list of known TLDs that an e-mail address must end with. */

var knownDomsPat=/^(com|net|org|edu|int|mil|gov|arpa|biz|aero|name|coop|info|pro|museum)$/;

/* The following pattern is used to check if the entered e-mail address
fits the user@domain format.  It also is used to separate the username
from the domain. */

var emailPat=/^(.+)@(.+)$/;

/* The following string represents the pattern for matching all special
characters.  We don't want to allow special characters in the address. 
These characters include ( ) < > @ , ; : \ " . [ ] */

var specialChars="\\(\\)><@,;:\\\\\\\"\\.\\[\\]";

/* The following string represents the range of characters allowed in a 
username or domainname.  It really states which chars aren't allowed.*/

var validChars="\[^\\s" + specialChars + "\]";

/* The following pattern applies if the "user" is a quoted string (in
which case, there are no rules about which characters are allowed
and which aren't; anything goes).  E.g. "jiminy cricket"@disney.com
is a legal e-mail address. */

var quotedUser="(\"[^\"]*\")";

/* The following pattern applies for domains that are IP addresses,
rather than symbolic names.  E.g. joe@[123.124.233.4] is a legal
e-mail address. NOTE: The square brackets are required. */

var ipDomainPat=/^\[(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\]$/;

/* The following string represents an atom (basically a series of non-special characters.) */

var atom=validChars + '+';

/* The following string represents one word in the typical username.
For example, in john.doe@somewhere.com, john and doe are words.
Basically, a word is either an atom or quoted string. */

var word="(" + atom + "|" + quotedUser + ")";

// The following pattern describes the structure of the user

var userPat=new RegExp("^" + word + "(\\." + word + ")*$");

/* The following pattern describes the structure of a normal symbolic
domain, as opposed to ipDomainPat, shown above. */

var domainPat=new RegExp("^" + atom + "(\\." + atom +")*$");

/* Finally, let's start trying to figure out if the supplied address is valid. */

/* Begin with the coarse pattern to simply break up user@domain into
different pieces that are easy to analyze. */

var matchArray=emailStr.match(emailPat);

if (matchArray==null) {

/* Too many/few @'s or something; basically, this address doesn't
even fit the general mould of a valid e-mail address. */

alert(msg+ " seems incorrect (check @ and .'s)");
return false;
}
var user=matchArray[1];
var domain=matchArray[2];

// Start by checking that only basic ASCII characters are in the strings (0-127).

for (i=0; i<user.length; i++) {
if (user.charCodeAt(i)>127) {
alert("Invalid " + msg + "\nThs username contains invalid characters.");
return false;
   }
}
for (i=0; i<domain.length; i++) {
if (domain.charCodeAt(i)>127) {
alert("Invalid " + msg + "\nThs domain name contains invalid characters.");
return false;
   }
}

// See if "user" is valid 

if (user.match(userPat)==null) {

// user is not valid

alert("Invalid " + msg + "\nThe username doesn't seem to be valid.");
return false;
}

/* if the e-mail address is at an IP address (as opposed to a symbolic
host name) make sure the IP address is valid. */

var IPArray=domain.match(ipDomainPat);
if (IPArray!=null) {

// this is an IP address

for (var i=1;i<=4;i++) {
if (IPArray[i]>255) {
alert("Invalid " + msg + "\nDestination IP address is invalid!");
return false;
   }
}
return true;
}

// Domain is symbolic name.  Check if it's valid.
 
var atomPat=new RegExp("^" + atom + "$");
var domArr=domain.split(".");
var len=domArr.length;
for (i=0;i<len;i++) {
if (domArr[i].search(atomPat)==-1) {
alert("Invalid " + msg + "\nThe domain name does not seem to be valid.");
return false;
   }
}

/* domain name seems valid, but now make sure that it ends in a
known top-level domain (like com, edu, gov) or a two-letter word,
representing country (uk, nl), and that there's a hostname preceding 
the domain or country. */

if (checkTLD && domArr[domArr.length-1].length!=2 && 
domArr[domArr.length-1].search(knownDomsPat)==-1) {
alert("Invalid " + msg + "\nThe address must end in a well-known domain or two letter " + "country.");
return false;
}

// Make sure there's a host name preceding the domain.

if (len<2) {
alert("Invalid " + msg + "\nThis address is missing a hostname!");
return false;
}

// If we've gotten this far, everything's valid!
return true;
}
