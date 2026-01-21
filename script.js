// ===== CADASTRO =====
const form = document.getElementById("formCadastro");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!navigator.geolocation) {
            mostrarMensagem("Geolocalização não suportada.", true);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            pos => {
                const pedido = {
                    nome: nome.value,
                    instituicao: instituicao.value,
                    curso: curso.value,
                    classe: classe.value,
                    latitude: pos.coords.latitude,
                    longitude: pos.coords.longitude
                };

                let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
                pedidos.push(pedido);
                localStorage.setItem("pedidos", JSON.stringify(pedidos));

                mostrarMensagem("Solicitação enviada com sucesso!", false);
                form.reset();
            },
            () => {
                mostrarMensagem("Não foi possível obter a localização.", true);
            }
        );
    });
}

function mostrarMensagem(texto, erro) {
    const msg = document.getElementById("msg");
    msg.textContent = texto;
    msg.style.color = erro ? "#ff6b6b" : "#4dffb8";
}

// ===== LOGIN ADMIN =====
function login() {
    const senha = document.getElementById("senha").value;
    const erro = document.getElementById("erro");

    if (senha === "semdesculpas") {
        localStorage.setItem("admin", "logado");
        window.location.href = "admin.html";
    } else {
        erro.textContent = "Senha incorreta.";
    }
}

// ===== PROTEÇÃO =====
function verificarLogin() {
    if (localStorage.getItem("admin") !== "logado") {
        window.location.href = "login.html";
    }
}

// ===== LISTAGEM =====
function listarPedidos() {
    const tabela = document.getElementById("tabela");
    const pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

    tabela.innerHTML = "";

    pedidos.forEach(p => {
        tabela.innerHTML += `
            <tr>
                <td>${p.nome}</td>
                <td>${p.instituicao}</td>
                <td>${p.curso}</td>
                <td>${p.classe}</td>
                <td>
                    <a href="https://www.google.com/maps?q=${p.latitude},${p.longitude}" target="_blank">
                        Ver localização
                    </a>
                </td>
            </tr>
        `;
    });
}

