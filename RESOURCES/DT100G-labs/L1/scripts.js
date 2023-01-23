document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("page2").style.display = "none";
    function clear_fields(){    //clear fields and sett default values
        company.value="";
        lastname.value="";
        firstname.value="";
        title.value="";
        phone.value="";
        email.value="";
        bg_color.value="#add8e6";
        txt_color.value="#000000";
        font.value="Verdana";
    }
    function getValue(element, new_element){  //get value from @param element and assign it to @new_element
        document.getElementById(new_element).innerHTML = document.getElementById(element).value;
    }

    document.getElementById("reset").addEventListener("click", function(){  //clear fields when reset button is pressed
        clear_fields();
    })

    //hide first page and show second page with the business card info
    document.getElementById("print").addEventListener("click", function(){
        //check if atleast firstname and lastname are filled, show message if not
        if (!document.getElementById("company").value || !document.getElementById("lastname").value){
            alert("Vänligen fyll i åtminstone företagnamn och efternamn")
        }else {
        document.getElementById("page1").style.display = "none";
        document.getElementById("page2").style.display = "block";
        getValue("company", "comp2");
        getValue("lastname", "lname2");
        getValue("firstname", "fname2");
        getValue("title", "title2");
        getValue("phone", "phone2");
        getValue("email", "email2");

        document.getElementById("page2").style.backgroundColor = document.getElementById("bg_color").value;
        document.getElementById("page2").style.color = document.getElementById("txt_color").value;
        document.getElementById("page2").style.fontFamily = document.getElementById("font").value;
    }

    })
})