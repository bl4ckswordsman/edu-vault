document.addEventListener("DOMContentLoaded", function(){
    document.getElementById("page2").style.display = "none";
    function clear_fields(){
        company.value="";
        lastname.value="";
        firstname.value="";
        title.value="";
        phone.value="";
        email.value="";
        bg_color.value="";
        txt_color.value="";
        font.value="";
    }
    document.getElementById("reset").addEventListener("click", function(){
        clear_fields();
    })

    document.getElementById("print").addEventListener("click", function(){
        document.getElementById("page1").style.display = "none";
        document.getElementById("page2").style.display = "block";
    })
})