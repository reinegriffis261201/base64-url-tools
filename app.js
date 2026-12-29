const $=id=>document.getElementById(id);
function b64encode(str){const bytes=new TextEncoder().encode(str);let bin='';
bytes.forEach(b=>bin+=String.fromCharCode(b));return btoa(bin)}
function b64decode(str){const bin=atob(str.trim());const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
return new TextDecoder().decode(bytes)}
function run(fn){$('errorOut').textContent='';
try{$('outputText').value=fn($('inputText').value)}
catch(e){$('outputText').value='';$('errorOut').textContent='Could not process that input — check it is valid for this operation.'}
stats()}
function stats(){$('statIn').textContent=$('inputText').value.length;
$('statOut').textContent=$('outputText').value.length;
$('statBytes').textContent=new TextEncoder().encode($('inputText').value).length}
$('b64EncBtn').onclick=()=>run(b64encode);
$('b64DecBtn').onclick=()=>run(b64decode);
$('urlEncBtn').onclick=()=>run(s=>encodeURIComponent(s));
$('urlDecBtn').onclick=()=>run(s=>decodeURIComponent(s.replace(/\+/g,' ')));
$('sampleBtn').onclick=()=>{$('inputText').value='Xin chào Việt Nam! Giá: 1.000.000₫';run(b64encode)};
$('swapBtn').onclick=()=>{$('inputText').value=$('outputText').value;$('outputText').value='';stats()};
$('copyBtn').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText($('outputText').value);
$('clearBtn').onclick=()=>{$('inputText').value='';$('outputText').value='';$('errorOut').textContent='';stats()};
$('inputText').addEventListener('input',stats);
$('sampleBtn').click();
