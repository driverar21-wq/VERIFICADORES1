// 1. Correo institucional
function validarCorreo(valor) {
    const rexVirtual = /^[a-z]+[0-9]{1,2}@curnvirtual\.edu\.co$/;
    const rexCurn = /^[aeiou](?:[a-z]*[._][a-z]+)+@curn\.edu\.co$/;
    if (rexVirtual.test(valor)) return {ok:true,msg:"Correo válido para curnvirtual.edu.co"};
    if (rexCurn.test(valor)) return {ok:true,msg:"Correo válido para curn.edu.co"};
    return {ok:false,msg:"Formato inválido. Ejemplos: juan12@curnvirtual.edu.co, a.lvarez@curn.edu.co"};
}

// 2. Hexadecimal (3 o 6 dígitos, con #)
function validarHex(valor) {
    const rex = /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/;
    if (rex.test(valor)) return {ok:true,msg:"Hexadecimal válido"};
    return {ok:false,msg:"Debe empezar con # y tener 3 o 6 dígitos hexadecimales (0-9, A-F)"};
}

// 3. Decimal [0,0 - 5,0] con coma
function validarDecimal(valor) {
    const rex = /^([0-4],[0-9]|5,0)$/;
    if (rex.test(valor)) return {ok:true,msg:"Decimal válido en rango [0,0 - 5,0]"};
    return {ok:false,msg:"Debe estar entre 0,0 y 5,0 (ej: 1,6 o 5,0)"};
}

function animarInput(input, valido) {
    input.classList.remove('valid', 'invalid');
    void input.offsetWidth; // trigger reflow for animation
    if (valido) input.classList.add('valid');
    else input.classList.add('invalid');
}

function animarCorazon(heart, valido) {
    heart.classList.remove('heart-valid', 'heart-invalid');
    void heart.offsetWidth; // reflow para animación
    if (valido === null) {
        heart.style.color = '#cccccc';
    } else if (valido) {
        heart.classList.add('heart-valid');
    } else {
        heart.classList.add('heart-invalid');
    }
}

document.getElementById('correo').addEventListener('input', function() {
    const v = validarCorreo(this.value.trim());
    animarInput(this, v.ok);
    const msg = document.getElementById('correoMsg');
    msg.textContent = v.msg;
    msg.className = 'msg ' + (v.ok ? 'valid' : 'invalid');
    const heart = document.getElementById('correoHeart');
    animarCorazon(heart, this.value === "" ? null : v.ok);
});
document.getElementById('hex').addEventListener('input', function() {
    const v = validarHex(this.value.trim());
    animarInput(this, v.ok);
    const msg = document.getElementById('hexMsg');
    msg.textContent = v.msg;
    msg.className = 'msg ' + (v.ok ? 'valid' : 'invalid');
    const heart = document.getElementById('hexHeart');
    animarCorazon(heart, this.value === "" ? null : v.ok);
});
document.getElementById('decimal').addEventListener('input', function() {
    const v = validarDecimal(this.value.trim());
    animarInput(this, v.ok);
    const msg = document.getElementById('decimalMsg');
    msg.textContent = v.msg;
    msg.className = 'msg ' + (v.ok ? 'valid' : 'invalid');
    const heart = document.getElementById('decimalHeart');
    animarCorazon(heart, this.value === "" ? null : v.ok);
});

// Inicializar corazones en gris
['correoHeart','hexHeart','decimalHeart'].forEach(id=>{
    document.getElementById(id).style.color="#cccccc";
});