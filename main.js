
const varBtn = document.getElementById("msgbutton");

varBtn.addEventListener("click", function(){ let mensagem = document.getElementById("buttonmsg").value;

        Swal.fire({
             title: mensagem,
        });     
    });