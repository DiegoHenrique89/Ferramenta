(function(){
'use strict';
// Catálogo provisório para a busca (será substituído pelos dados do banco na Fase 5).
var CATALOG=('calculadora-de-porcentagem|Calculadora de porcentagem|Calculadoras;calculadora-de-juros-compostos|Calculadora de juros compostos|Calculadoras;regra-de-tres|Regra de três|Calculadoras;calculadora-de-idade|Calculadora de idade|Calculadoras;calculadora-de-descontos|Calculadora de descontos|Calculadoras;calculadora-de-horas|Calculadora de horas|Calculadoras;'+
'conversor-de-mb-para-gb|Conversor de MB para GB|Conversores;conversor-de-kb-para-mb|Conversor de KB para MB|Conversores;conversor-de-medidas|Conversor de medidas|Conversores;conversor-celsius-fahrenheit|Celsius para Fahrenheit|Conversores;'+
'contador-de-palavras|Contador de palavras|Texto;contador-de-caracteres|Contador de caracteres|Texto;maiusculas-e-minusculas|Conversor de maiúsculas e minúsculas|Texto;removedor-de-espacos-duplicados|Removedor de espaços duplicados|Texto;comparador-de-textos|Comparador de textos|Texto;'+
'compressor-de-imagens|Compressor de imagens|Imagem;redimensionador-de-imagens|Redimensionador de imagens|Imagem;jpg-para-png|Conversor de JPG para PNG|Imagem;png-para-jpg|Conversor de PNG para JPG|Imagem;conversor-de-imagem-para-webp|Conversor de imagens para WebP|Imagem;'+
'gerador-de-qr-code|Gerador de QR Code|Digitais;gerador-de-senhas|Gerador de senhas|Digitais;gerador-de-numeros-aleatorios|Gerador de números aleatórios|Digitais;gerador-de-nomes-de-usuario|Gerador de nomes de usuário|Digitais;'+
'calculadora-de-salario-liquido|Calculadora de salário líquido|Finanças;calculadora-de-decimo-terceiro|Calculadora de décimo terceiro|Finanças;calculadora-de-ferias|Calculadora de férias|Finanças;simulador-de-financiamento|Simulador de financiamento|Finanças;'+
'dias-entre-datas|Calculadora de dias entre datas|Tempo e datas;horas-trabalhadas|Calculadora de horas trabalhadas|Tempo e datas').split(';').map(function(s){var p=s.split('|');return{slug:p[0],name:p[1],cat:p[2],key:norm(p[1]+' '+p[2])}});

function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}

var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});

var input=document.getElementById('q'),list=document.getElementById('resultados'),form=input.form;
function close(){list.hidden=true;input.setAttribute('aria-expanded','false')}
function find(q){var t=norm(q).split(/\s+/).filter(Boolean);if(!t.length)return[];
return CATALOG.filter(function(c){return t.every(function(w){return c.key.indexOf(w)>-1})}).slice(0,6)}
input.addEventListener('input',function(){
var q=input.value.trim();if(q.length<2){close();return}
var r=find(q);list.innerHTML='';
if(!r.length){var n=document.createElement('li');n.className='none';n.textContent='Nenhuma ferramenta encontrada. Tente outra palavra.';list.appendChild(n)}
r.forEach(function(c){var li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small');
a.href='/ferramentas/'+c.slug;a.textContent=c.name;s.textContent=c.cat;a.appendChild(s);li.appendChild(a);list.appendChild(li)});
list.hidden=false;input.setAttribute('aria-expanded','true')});
form.addEventListener('submit',function(e){var r=find(input.value);if(r.length===1){e.preventDefault();location.href='/ferramentas/'+r[0].slug}});
document.addEventListener('click',function(e){if(!form.contains(e.target))close()});
input.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='ArrowDown'){var a=list.querySelector('a');if(a){e.preventDefault();a.focus()}}});
})();
