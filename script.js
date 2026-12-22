document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{const value=button.dataset.copy;
try{await navigator.clipboard.writeText(value);
}catch(e){const input=document.createElement('textarea');
input.value=value;
document.body.appendChild(input);
input.select();
const ok=document.execCommand('copy');
input.remove();
if(!ok)return;
}button.textContent='Скопировано';
setTimeout(()=>button.textContent=value,1300);
}));

