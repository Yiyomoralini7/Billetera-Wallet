// ========================================
// ALKE WALLET - CEREBRO UNIFICADO (FIXED)
// ========================================

const STORAGE_KEYS = {
    USER: 'alkeWalletUser',
    BALANCE: 'alkeWalletBalance'
};

// 1. UTILIDADES (Formato peso chileno)
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0
    }).format(amount);
}

// 2. GESTIÓN DE SALDO
function getBalance() {
    const balance = localStorage.getItem(STORAGE_KEYS.BALANCE);
    return balance ? parseFloat(balance) : 50000; // Saldo inicial si es primera vez
}

function setBalance(amount) {
    localStorage.setItem(STORAGE_KEYS.BALANCE, amount.toString());
}

// 3. LÓGICA PRINCIPAL
$(document).ready(function() {
    
    // --- LÓGICA LOGIN ---
    // Ajustado para usar el ID 'username' de tu HTML
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        const user = $('#username').val(); // Antes era #usuario
        const pass = $('#password').val();

        // Los usuarios que pusiste en el HTML
        if ((user === "admin@alke.com" && pass === "1234") || (user === "admin" && pass === "admin123")) {
            const userData = { name: 'Rodrigo', email: user };
            localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
            
            // Si usas el alert de Bootstrap o uno simple
            alert("¡Acceso correcto! Entrando...");
            window.location.href = 'wallet.html'; 
        } else {
            alert("Datos incorrectos. Prueba admin@alke.com / 1234");
        }
    });

    // --- LÓGICA BILLETERA (wallet.html / menu.html) ---
    // Buscamos #balance o #currentBalance (los dos que hemos usado)
    const labelSaldo = $('#balance, #currentBalance');
    
    if (labelSaldo.length) {
        let saldo = getBalance();
        labelSaldo.text(formatCurrency(saldo));

        // Botón de depósito
        $('#depositBtn').click(function() {
            let montoInput = $('#amount').val();
            let monto = parseInt(montoInput);

            if (monto >= 1000) {
                saldo += monto;
                setBalance(saldo);
                
                labelSaldo.text(formatCurrency(saldo));
                alert("Depósito exitoso de " + formatCurrency(monto));
                $('#amount').val(''); // Limpiar input

                // Volver al inicio después de la operación
                setTimeout(() => { 
                    window.location.href = 'wallet.html'; 
                }, 1000);
            } else {
                alert("El monto mínimo es $1.000");
            }
        });
    }

    // Lógica del "Ojito" para ver clave
    $('#togglePassword').click(function() {
        const input = $('#password');
        const type = input.attr('type') === 'password' ? 'text' : 'password';
        input.attr('type', type);
        $(this).find('i').toggleClass('fa-eye fa-eye-slash');
    });
});