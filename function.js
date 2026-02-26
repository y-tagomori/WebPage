console.log("function.js Load");

function ImportHTMLMain(url)
{
	console.log("ImportHTMLMain Start");
	let elementId = "main";
	element = document.getElementById(elementId);
	if (!element)
	{
		console.error(elementId + " is not found");
		return;
	}
	
	var request = new XMLHttpRequest(), method = "GET", url = url;
	request.open(method, url, true);
	request.onreadystatechange = function()
	{
		//------------------------------------------------------------------------------------------------
		// firefoxでは、about:configと入力した後に
		// security.fileuri.strict_origin_policyと入力し、falseへと変更しないと使えない。
		//------------------------------------------------------------------------------------------------
		if (request.readyState === 4 && request.status === 200)
		{
			var txt = request.responseText;
			element.innerHTML = txt;
			
			if (url.indexOf("page01.html") !== -1)
			{
				ViewPage01();
			}
		}
		else
		{
			element.innerHTML = "error! status = " + request.status;
		}
	}
	request.send();
}

function ViewPage01()
{
	let elementId = "memberlist";
	console.log("ViewPage01 Start");
	element = document.getElementById(elementId);
	if (!element)
	{
		console.error(elementName + " is not found");
		return;
	}
	
	console.log("ViewPage01 next");
	fetch("Pages/data.json")
		.then(response => response.json())
		.then(json => ConvertHTML(elementId, json));
}

function ConvertHTML(elementId, jsonData)
{
	element = document.getElementById(elementId);
	let html = "";
	for (let staff of jsonData.StaffData.StaffList)
	{
		html += "<p>" + staff.ID + "/" + staff.Name + "</p>";
	}
	element.innerHTML = html;
}

