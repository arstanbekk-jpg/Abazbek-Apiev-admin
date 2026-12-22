'use strict';

const $ = selector => document.querySelector(selector);
const form = $('#editor');
const modal = $('dialog');
const names = ['Обзор', 'Картины', 'Архив продаж', 'Заказы', 'Заявки', 'Биография', 'Выставки', 'Отзывы', 'Настройки', 'Предпросмотр'];
const paths = [
    'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    'M3 3h18v18H3z M3 17l5-6 4 4 3-3 6 6 M15 7h1v1h-1z',
    'M2 4h20v5H2z M4 9v12h16V9 M9 13h6',
    'M5 4h14v17H5z M9 2h6v5H9z M9 12h6 M9 16h4',
    'M2 5h20v14H2z M2 6l10 8L22 6',
    'M12 3a4 4 0 1 0 .1 0 M4 21v-2a8 6 0 0 1 16 0v2',
    'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
    'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',
    'M3 6h6m4 0h8M3 17h11m4 0h3M9 3h4v6H9zM14 14h4v6h-4z'
];
function icon(i) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="'+paths[i]+'" stroke="black" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>';
    return `<i class="icon" aria-hidden="true" style="--icon:url('${encodeURI('data:image/svg+xml,'+svg)}')"></i>`;
}

const statusNames = {
    unconfirmed:'По запросу', available:'В наличии', reserved:'Бронь', sold:'Продано', draft:'Черновик',
    fresh:'Новая', active:'В работе', done:'Завершено', hidden:'Скрыт', visible:'Опубликован'
};
const categories = {portrait:'Портрет', historical:'Историческая композиция', painting:'Живопись', landscape:'Пейзаж', other:'Другое'};
const initial = {
    art: artworks.map(w => ({
        ...w, ru:w.title.ru, kg:w.title.kg, en:w.title.en,
        medium:'Холст, масло', image:'images/artwork-'+String(w.id).padStart(2,'0')+'.png'
    })),
    orders: [{ru:'Семейный портрет', contact:'Демо · Айдана', note:'Можно ли заказать портрет по фотографии?', status:'fresh'}],
    requests: [
        {ru:'Кузнец', contact:'Демо · Данияр', note:'Подскажите, доступна ли работа?', status:'fresh'},
        {ru:'Жамбы атуу', contact:'Демо · Алина', note:'Можно ли посмотреть картину в мастерской?', status:'active'}
    ],
    bio:[{ru:'Абазбек Апиев',note:'Художник из Каракола. С 2009 года — член Союза художников Кыргызской Республики.'}],
    events:exhibitions.map(e=>({year:e.year,ru:e.name[0],kg:e.name[1],en:e.name[2],city:e.city[0]})),
    reviews:[{ru:'Демо · Отзыв о выставке',note:'Особенно запомнились портреты.',status:'hidden'}],
    settings:[{...artist}]
};
const keys = ['', 'art','art','orders','requests','bio','events','reviews','settings'];
const storageKey = 'apiev-admin-demo-v1';
let db = structuredClone(initial);
try { db = JSON.parse(localStorage.getItem(storageKey)) || db; } catch {}
let page = 0;
let combined = false;
let timer;
const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const money = work => work.priceUSD ? '$' + Number(work.priceUSD).toLocaleString('en-US') : 'По запросу';
const button = (label,p) => `<button class="link" data-page="${p}">${label}</button>`;
const empty = '<div class="bar">Здесь пока нет записей</div>';
const availableWorks = () => db.art.filter(w=>w.status!=='sold');
const recent = () => [...availableWorks()].sort((a,b)=>b.year-a.year);
const inbox = () => [...db.orders,...db.requests].filter(r=>r.status!=='done');

function row(item,key) {
    const index = db[key].indexOf(item);
    const art = key==='art';
    const subtitle = art ? item.year+' · '+money(item) : item.contact || item.city || item.note;
    return `<button class="row" data-key="${key}" data-index="${index}">
        ${art ? '<img src="'+esc(item.image)+'" alt="">' : ''}
        <span class="grow">${esc(item.ru)}<small>${esc(subtitle)}</small></span>
        ${item.year && !art ? esc(item.year) : ''}
        ${item.status ? '<span class="pill '+item.status+'">'+statusNames[item.status]+'</span>' : ''}
        <span aria-hidden="true">⋮</span>
    </button>`;
}

function dashboard() {
    const stats = [
        ['Всего картин',db.art.length,1],
        ['В наличии',db.art.filter(w=>w.status==='available').length,1],
        ['Продано',db.art.length-availableWorks().length,2],
        ['Новые обращения',inbox().filter(r=>r.status==='fresh').length,4]
    ];
    return `<div class="stats">${stats.map(([label,n,p],i)=>`<button data-stat="${i}" data-page="${p}">${icon([1,0,2,4][i])}${label}<strong>${n}</strong></button>`).join('')}</div>
        <div class="columns">
            <section class="panel">
                <div class="bar"><h2>Последние работы</h2>${button('Все картины',1)}</div>
                ${recent().slice(0,5).map(w=>row(w,'art')).join('')||empty}
            </section>
            <div>
                <section class="panel">
                    <div class="bar"><h2>Обращения</h2></div>
                    ${inbox().map(r=>row(r,db.orders.includes(r)?'orders':'requests')).join('')||empty}
                </section>
                <section class="panel" style="margin-top:18px">
                    <div class="bar"><h2>Выставки</h2>${button('Все',6)}</div>
                    ${db.events.slice(0,2).map(e=>row(e,'events')).join('')||empty}
                </section>
            </div>
        </div>`;
}

function options(values,current) {
    return Object.entries(values).map(([k,label])=>`<option value="${k}" ${k===current?'selected':''}>${label}</option>`).join('');
}

function list() {
    const key = keys[page];
    const query = $('#search').value.trim().toLowerCase();
    const status = $('#filter').value;
    const items = (combined ? [...db.orders,...db.requests] : db[key]).filter(item => {
        if (page===2 && item.status!=='sold') return false;
        if (status && item.status!==status) return false;
        return [item.ru,item.kg,item.en,item.year,item.city,item.contact,item.note].join(' ').toLowerCase().includes(query);
    });
    $('#rows').innerHTML = items.map(item=>row(item,combined && db.orders.includes(item)?'orders':key)).join('') || empty;
}

function statuses(key) {
    const values = {art:['unconfirmed','available','reserved','sold','draft'],orders:['fresh','active','done'],requests:['fresh','active','done'],reviews:['hidden','visible']};
    return Object.fromEntries((values[key]||[]).map(k=>[k,statusNames[k]]));
}

function preview() {
    const bio = db.bio[0];
    const settings = db.settings[0];
    return `<h2>${esc(bio.ru)}</h2><p>${esc(bio.note)}</p>
        <div class="grid">${availableWorks().filter(w=>w.status!=="draft").sort((a,b)=>Number(b.featured)-Number(a.featured)).map(w=>`<div><img src="${esc(w.image)}" alt=""><b>${esc(w.ru)}</b><small>${esc(w.year)} · ${w.priceUSD?"≈ ":""}${money(w)} · ${statusNames[w.status]}</small><small>${esc(w.medium)} · ${esc(w.size)} см</small><p>${esc(w.story)}</p><p>${esc(w.meaning)}</p></div>`).join('')}</div>
        <section class="panel"><div class="bar"><h2>Выставки</h2></div>${db.events.map(e=>`<div class="row">${esc(e.year)} · ${esc(e.ru)} · ${esc(e.city)}</div>`).join('')}</section>
        ${db.reviews.filter(r=>r.status==='visible').map(r=>'<p>'+esc(r.ru)+' · '+esc(r.note)+'</p>').join('')}
        <p>${Object.values(settings).map(esc).join(' · ')}</p>`;
}

function render() {
    if(page!==4) combined=false;
    $('#preview').textContent=page===9?'Вернуться':'Предпросмотр';
    $('aside').classList.remove('open');
    $('nav').innerHTML = names.slice(0,9).map((name,i)=>
        (i===1?'<label>ГАЛЕРЕЯ</label>':i===3?'<label>ОБРАЩЕНИЯ</label>':i===5?'<label>САЙТ</label>':'')+
        `<button class="${i===page?'active':''}" data-page="${i}">${icon(i)}${name}</button>`).join('');
    const key = keys[page];
    const label = ['Добавить картину','Добавить картину','','Добавить заказ','Добавить заявку','Редактировать','Добавить выставку','Добавить отзыв','Редактировать','Вернуться к обзору'][page];
    const heading = `<div class="top"><h1>${names[page]}</h1>${label?`<button class="primary" id="add">${[5,8,9].includes(page)?'':'＋ '}${label}</button>`:''}</div>`;
    let content;
    if (page===0) content=dashboard();
    else if (page===9) content=preview();
    else if ([5,8].includes(page)) {
        content='<section class="panel"><div class="bar">'+(page===5?'<div><h2>'+esc(db.bio[0].ru)+'</h2><p>'+esc(db.bio[0].note)+'</p></div>':'<p>'+Object.entries(db.settings[0]).map(([k,v])=>esc(k)+' · '+esc(v)).join('\n')+'</p>')+'</div></section>';
    } else {
        content=`<div class="tools"><input id="search" type="search" placeholder="Поиск" aria-label="Поиск"><select aria-label="Статус" id="filter" ${[2,6].includes(page)?'hidden':''}><option value="">Все статусы</option>${options(statuses(key))}</select></div><section class="panel" id="rows"></section>`;
    }
    $('#content').innerHTML=heading+content;
    if ($('#rows')) {
        if(combined) { $('h1').textContent='Обращения'; $('#add').hidden=true; }
        $('#search').oninput=list;
        $('#filter').onchange=list;
        list();
    }
    if ($('#add')) $('#add').onclick=()=> {
        if(page===9) {page=0;render();return;}
        edit(key||'art',[5,8].includes(page)?0:-1);
    };
}

function commit(next) {
    try {
        localStorage.setItem(storageKey,JSON.stringify(next));
    } catch {
        $('#error').textContent='Не удалось сохранить. Проверьте доступ к хранилищу браузера или выберите фото меньшего размера.';
        return;
    }
    db=next;
    modal.close();
    render();
    $('#notice').textContent='Сохранено в этом браузере';
    clearTimeout(timer);
    timer=setTimeout(()=>$('#notice').textContent='',2400);
}

function edit(key,index) {
    const existing=index>=0;
    const item=existing?db[key][index]:{};
    const field=(k,label,type='text',attrs='')=>`<label>${label}<input type="${type}" name="${k}" value="${esc(item[k])}" ${attrs}></label>`;
    const area=(k,label)=>`<label>${label}<textarea name="${k}">${esc(item[k])}</textarea></label>`;
    const select=(k,label,values)=>`<label>${label}<select name="${k}">${options(values,item[k])}</select></label>`;
    const year=field('year','Год','number','required min="1000" max="2200"');
    let fields='';
    if(key==='settings'){
        fields=field('email','Почта','email')+field('phone','Телефон','tel')+field('instagram','Instagram','url')+field('whatsapp','WhatsApp','url');
    } else {
        fields=field('ru',key==='bio'?'Имя художника':key==='reviews'?'Автор отзыва':key==='orders'||key==='requests'?'Тема':'Название на русском','text','required pattern=".*\\S.*"');
        if(key==='art'||key==='events') fields+=field('kg','Кыргызча')+field('en','English')+year;
        if(key==='art'){
            fields+=`<img class="photo" alt="Превью" ${item.image?'src="'+esc(item.image)+'"':'hidden'}>
                <label>Фотография · JPG, PNG или WebP до 2 МБ<input id="upload" type="file" accept="image/jpeg,image/png,image/webp" ${existing?'':'required'}></label>`;
            fields+=field('priceUSD','Цена в долларах США','number','min="1" step="0.01"')+field('size','Размер в см, например 90 × 70','text','required')+field('medium','Материал')+select('category','Категория',categories)+area('story','История картины')+area('meaning','Смысл произведения');
            fields+='<label><input type="checkbox" name="featured" '+(item.featured?'checked':'')+'> Показать на главной</label>';
        } else if(key==='events') fields+=field('city','Город','text','required');
        else {
            if(['orders','requests'].includes(key)) fields+=field('contact','Контакт для связи');
            fields+=area('note',key==='bio'?'Биография':key==='reviews'?'Текст отзыва':'Сообщение');
        }
        if(Object.keys(statuses(key)).length) fields+=select('status','Статус',statuses(key));
    }
    const title={art:'Картина',orders:'Заказ',requests:'Заявка',bio:'Биография',events:'Выставка',reviews:'Отзыв',settings:'Настройки'}[key];
    form.innerHTML=`<div class="bar" style="padding:0"><h2>${title}</h2><button type="button" id="close" aria-label="Закрыть">✕</button></div>
        ${fields}<p id="error" class="danger" role="alert"></p><footer>
        ${existing&&!['bio','settings'].includes(key)?'<button class="danger" id="remove" type="button">Удалить</button>':''}
        <button type="button" id="cancel">Отмена</button><button type="submit" class="primary">Сохранить</button></footer>`;
    $('#close').onclick=$('#cancel').onclick=()=>modal.close();
    if($('#remove')) $('#remove').onclick=()=>{
        if(!confirm('Удалить запись из демоверсии?')) return;
        const next=structuredClone(db);
        next[key].splice(index,1);
        commit(next);
    };
    let image=item.image;
    const upload=$('#upload');
    if(upload) upload.onchange=async()=>{
        const file=upload.files[0];
        const save=form.querySelector('[type=submit]');
        const picture=form.querySelector('img');
        upload.setCustomValidity('');
        if(!file) return;
        save.disabled=true;
        try {
            if(file.size>2000000 || !['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error();
            const reader=new FileReader();
            const result=await new Promise((resolve,reject)=>{
                reader.onload=()=>resolve(reader.result);
                reader.onerror=reject;
                reader.readAsDataURL(file);
            });
            picture.src=result;
            await picture.decode();
            image=result;
            picture.hidden=false;
        } catch {
            upload.setCustomValidity('Выберите исправное фото до 2 МБ.');
            upload.reportValidity();
        } finally {save.disabled=false;}
    };
    form.onsubmit=event=>{
        event.preventDefault();
        const updated={...item,...Object.fromEntries(new FormData(form))};
        if(updated.year) updated.year=Number(updated.year);
        if(key==='art'){
            updated.image=image;
            updated.title={ru:updated.ru,kg:updated.kg,en:updated.en};
            updated.priceUSD=Number(updated.priceUSD)||null;
            updated.featured=form.elements.featured.checked;
            updated.id=item.id||Math.max(0,...db.art.map(w=>w.id))+1;
        }
        const next=structuredClone(db);
        if(existing) next[key][index]=updated;
        else next[key].unshift(updated);
        if(key==='events') next.events.sort((a,b)=>b.year-a.year);
        commit(next);
    };
    modal.showModal();
    modal.scrollTop=0;
}

document.addEventListener('click',event=>{
    const target=event.target.closest('button');
    if(!target) return;
    if(target.dataset.key) edit(target.dataset.key,Number(target.dataset.index));
    if(target.dataset.page!==undefined){
        page=Number(target.dataset.page);
        combined=target.dataset.stat==='3';
        render();
        if(target.dataset.stat==='1'){
            $('#filter').value='available';
            list();
        }
        if(target.dataset.stat==='3'){
            $('#add').hidden=true;
            $('#filter').value='fresh';
            $('h1').textContent='Обращения';
            list();
        }
        window.scrollTo(0,0);
    }
});
$('#menu').onclick=()=>$('aside').classList.toggle('open');
$('#preview').onclick=()=>{page=page===9?0:9;render();window.scrollTo(0,0);};
render();
