function calcHeight()
{

	// initialize height ... FF/Chrome compatibility issue resolved!
	document.getElementById('fraRightFrame').height= 100;
	  
  //find the height of the internal page
  var the_height=
    document.getElementById('fraRightFrame').contentWindow.
      document.body.scrollHeight;

  //change the height of the iframe
  document.getElementById('fraRightFrame').height=
      the_height;
	  


	// code repeatation has resolved IE 6 compatibility issue!
	

	// initialize height ... FF/Chrome compatibility issue resolved!
	document.getElementById('fraRightFrame').height= 100;
	  
  //find the height of the internal page
  var the_height=
    document.getElementById('fraRightFrame').contentWindow.
      document.body.scrollHeight;

  //change the height of the iframe
  document.getElementById('fraRightFrame').height=
      the_height;
	  
	  
}

