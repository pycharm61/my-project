(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`brows`,title:`Брови`,items:[{id:`brows-1`,name:`Коррекция бровей`,duration:`15–30 мин`,priceLabel:`2500 ₸`,minPrice:2500,maxPrice:2500},{id:`brows-2`,name:`Выведение формы бровей пинцет + воск`,duration:`20–40 мин`,priceLabel:`3000 ₸`,minPrice:3e3,maxPrice:3e3},{id:`brows-3`,name:`Коррекция + окрашивание бровей`,duration:`30–45 мин`,priceLabel:`4500 ₸`,minPrice:4500,maxPrice:4500},{id:`brows-4`,name:`Ламинирование + коррекция бровей`,duration:`30–40 мин`,priceLabel:`5000 ₸`,minPrice:5e3,maxPrice:5e3},{id:`brows-5`,name:`Ламинирование + ботокс бровей (комплекс)`,duration:`30–50 мин`,priceLabel:`8000 ₸`,minPrice:8e3,maxPrice:8e3}]},{id:`lashes`,title:`Реснички`,items:[{id:`lashes-1`,name:`Ламинирование ресниц без окрашивания`,duration:`40 мин`,priceLabel:`5000 ₸`,minPrice:5e3,maxPrice:5e3},{id:`lashes-2`,name:`Ламинирование + ботокс ресниц (комплекс)`,duration:`60–80 мин`,priceLabel:`8500 ₸`,minPrice:8500,maxPrice:8500},{id:`lashes-3`,name:`Снятие наращенных ресниц`,duration:`15–30 мин`,priceLabel:`2500–3000 ₸`,minPrice:2500,maxPrice:3e3}]}],t=[`10:00`,`11:00`,`12:00`,`13:00`,`14:00`,`15:00`,`16:00`,`17:00`],n=[`Вс`,`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`],r=Array.from({length:31},(e,t)=>{let r=t+1,i=n[new Date(2026,11,r).getDay()],a=String(r).padStart(2,`0`);return{day:r,paddedDay:a,weekday:i,formatted:`${i} ${a}.12`}}),i={step:1,openCategories:new Set,selectedServiceIds:new Set,selectedDate:null,selectedTime:null,clientName:``,clientPhone:``},a=document.getElementById(`booking-widget`);function o(){let t=[];for(let n of e)for(let e of n.items)i.selectedServiceIds.has(e.id)&&t.push({...e,categoryTitle:n.title});return t}function s(){return e.filter(e=>e.items.some(e=>i.selectedServiceIds.has(e.id))).map(e=>e.title)}function c(e){let t=e%10,n=e%100;return t===1&&n!==11?`${e} услуга`:t>=2&&t<=4&&(n<12||n>14)?`${e} услуги`:`${e} услуг`}function l(e){let t=e.reduce((e,t)=>e+t.minPrice,0),n=e.reduce((e,t)=>e+t.maxPrice,0);return t===n?`${t} ₸`:`${t}–${n} ₸`}function u(e){let t=document.createElement(`div`);return t.textContent=e,t.innerHTML}function d(e=[]){let t=[1,2,3,4].map(e=>`<div class="progress-segment ${e<=i.step?`active`:``}"></div>`).join(``),n=e.length>0?`<div class="booking-pills">${e.map(e=>`<span class="booking-pill">${u(e)}</span>`).join(``)}</div>`:``;return`
    <div class="booking-card-header">
      <div class="booking-step-label">Шаг ${i.step} из 4</div>
      <div class="booking-progress">${t}</div>
      ${n}
    </div>
  `}function f(){let t=o(),n=t.length,r=t.map(e=>e.name),s=e.map(e=>{let t=i.openCategories.has(e.id),n=e.items.filter(e=>i.selectedServiceIds.has(e.id)).length,r=n>0?n:e.items.length,a=n>0?`booking-badge has-selected`:`booking-badge`,o=e.items.map(e=>`
          <button
            type="button"
            class="booking-service-option ${i.selectedServiceIds.has(e.id)?`selected`:``}"
            data-action="toggle-service"
            data-service-id="${e.id}"
          >
            <div class="booking-service-left">
              <span class="booking-check">✓</span>
              <div class="booking-service-meta">
                <span class="booking-service-name">${e.name}</span>
                <span class="booking-service-duration">${e.duration}</span>
              </div>
            </div>
            <span class="booking-service-price">${e.priceLabel}</span>
          </button>
        `).join(``);return`
      <div class="booking-category ${t?`open`:``}">
        <button
          type="button"
          class="booking-category-btn"
          data-action="toggle-category"
          data-category-id="${e.id}"
        >
          <span class="booking-category-left">
            <span class="booking-category-title">${e.title}</span>
            <span class="${a}">${r}</span>
          </span>
          <span class="booking-chevron">⌄</span>
        </button>
        <div class="booking-category-list">${o}</div>
      </div>
    `}).join(``),c=n===0?`
        <p class="booking-hint">Можно выбрать несколько услуг. Нажмите ещё раз, чтобы отменить выбор.</p>
        <div class="booking-empty-summary">
          <span>Услуги не выбраны</span>
          <span class="booking-badge">0</span>
        </div>
      `:``,l=n>0?`<button type="button" class="booking-action-btn booking-btn-secondary" data-action="reset-services">Сбросить выбор</button>`:``;a.innerHTML=`
    ${d(r)}
    <div class="booking-card-body">
      ${c}
      <div class="booking-categories">${s}</div>
    </div>
    <div class="booking-card-footer">
      ${l}
      <button
        type="button"
        class="booking-action-btn booking-btn-primary"
        data-action="next-step"
        ${n===0?`disabled`:``}
      >
        Далее <span class="booking-badge">${n}</span> &rarr;
      </button>
    </div>
  `}function p(){let e=i.selectedServiceIds.size,t=[...s(),c(e)],n=r.map(e=>`
      <button
        type="button"
        class="calendar-day ${i.selectedDate&&i.selectedDate.day===e.day?`selected`:``}"
        data-action="select-date"
        data-day="${e.day}"
      >
        <span class="calendar-day-num">${e.paddedDay}</span>
        <span class="calendar-day-week">${e.weekday}</span>
      </button>
    `).join(``);a.innerHTML=`
    ${d(t)}
    <div class="booking-card-body">
      <div class="calendar-header">
        <button type="button" class="calendar-nav-btn" disabled title="Запись открыта только на декабрь">&lsaquo;</button>
        <span class="calendar-month">Декабрь 2026</span>
        <button type="button" class="calendar-nav-btn" disabled title="Запись открыта только на декабрь">&rsaquo;</button>
      </div>
      <div class="calendar-grid">${n}</div>
    </div>
    <div class="booking-card-footer">
      <button type="button" class="booking-action-btn booking-btn-secondary" data-action="prev-step">
        &larr; Назад
      </button>
    </div>
  `}function m(){let e=i.selectedServiceIds.size,n=[...s(),c(e),i.selectedDate.formatted],r=t.map(e=>`
      <button
        type="button"
        class="time-slot-btn ${i.selectedTime===e?`selected`:``}"
        data-action="select-time"
        data-time="${e}"
      >
        ${e}
      </button>
    `).join(``);a.innerHTML=`
    ${d(n)}
    <div class="booking-card-body">
      <div class="time-grid">${r}</div>
    </div>
    <div class="booking-card-footer">
      <button type="button" class="booking-action-btn booking-btn-secondary" data-action="prev-step">
        &larr; Назад
      </button>
    </div>
  `}function h(){let e=o(),t=[...s(),c(e.length),i.selectedDate.formatted,i.selectedTime],n=e.map((e,t)=>`<div class="summary-service-row">${t===0?`<strong>${e.name}</strong>`:e.name} · ${e.priceLabel}</div>`).join(``);a.innerHTML=`
    ${d(t)}
    <form id="booking-confirm-form" novalidate>
      <div class="booking-card-body">
        <div class="booking-summary-box">
          ${n}
          <div class="summary-total">Сумма: ${l(e)}</div>
          <div class="summary-datetime">
            ${i.selectedDate.formatted} · ${i.selectedTime}
          </div>
        </div>

        <div class="booking-form-fields">
          <div class="booking-field">
            <label for="booking-client-name">Имя</label>
            <input
              id="booking-client-name"
              type="text"
              class="booking-input"
              placeholder="Введите ваше имя"
              value="${u(i.clientName)}"
              autocomplete="name"
            />
            <span id="booking-name-error" class="booking-error-msg"></span>
          </div>

          <div class="booking-field">
            <label for="booking-client-phone">Телефон</label>
            <input
              id="booking-client-phone"
              type="tel"
              class="booking-input"
              placeholder="+7 (700) 000-00-00"
              value="${u(i.clientPhone)}"
              autocomplete="tel"
            />
            <span id="booking-phone-error" class="booking-error-msg"></span>
          </div>
        </div>
      </div>

      <div class="booking-card-footer">
        <button type="button" class="booking-action-btn booking-btn-secondary" data-action="prev-step">
          &larr; Назад
        </button>
        <button type="submit" class="booking-action-btn booking-btn-primary">
          Записаться к мастеру &rarr;
        </button>
      </div>
    </form>
  `;let r=document.getElementById(`booking-confirm-form`),f=document.getElementById(`booking-client-name`),p=document.getElementById(`booking-client-phone`),m=document.getElementById(`booking-name-error`),h=document.getElementById(`booking-phone-error`);f.addEventListener(`input`,()=>{i.clientName=f.value,f.classList.remove(`input-error`),m.textContent=``}),p.addEventListener(`input`,()=>{i.clientPhone=p.value,p.classList.remove(`input-error`),h.textContent=``}),r.addEventListener(`submit`,e=>{e.preventDefault();let t=f.value.trim(),n=p.value.trim(),r=!0;(t.length<2||t.length>25)&&(f.classList.add(`input-error`),m.textContent=`Имя должно содержать от 2 до 25 символов.`,r=!1),n.length<5&&(p.classList.add(`input-error`),h.textContent=`Пожалуйста, укажите номер телефона.`,r=!1),r&&(i.clientName=t,i.clientPhone=n,i.step=5,_())})}function g(){let e=o(),t=e.map(e=>e.name).join(`, `);a.innerHTML=`
    <div class="booking-success">
      <div class="booking-success-icon">✓</div>
      <h3 class="booking-success-title">Вы успешно записаны!</h3>
      <p class="booking-success-text">
        Спасибо, ${u(i.clientName)}! Ждём вас в студии SULU (Шопена 23).
      </p>
      <div class="booking-success-details">
        <div><strong>Услуги:</strong> ${u(t)}</div>
        <div><strong>Сумма:</strong> ${l(e)}</div>
        <div><strong>Дата и время:</strong> ${i.selectedDate.formatted}, ${i.selectedTime}</div>
        <div><strong>Телефон:</strong> ${u(i.clientPhone)}</div>
      </div>
      <button type="button" class="booking-action-btn booking-btn-secondary" data-action="restart-booking">
        Записаться ещё раз
      </button>
    </div>
  `}function _(){a&&(i.step===1?f():i.step===2?p():i.step===3?m():i.step===4?h():g())}a&&(a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);if(!t)return;let n=t.dataset.action;if(n===`toggle-category`){let e=t.dataset.categoryId;i.openCategories.has(e)?i.openCategories.delete(e):i.openCategories.add(e),_()}else if(n===`toggle-service`){let e=t.dataset.serviceId;i.selectedServiceIds.has(e)?i.selectedServiceIds.delete(e):i.selectedServiceIds.add(e),_()}else if(n===`reset-services`)i.selectedServiceIds.clear(),_();else if(n===`next-step`)i.step===1&&i.selectedServiceIds.size>0&&(i.step=2,_());else if(n===`prev-step`)i.step>1&&(--i.step,_());else if(n===`select-date`){let e=Number(t.dataset.day);i.selectedDate=r.find(t=>t.day===e),i.step=3,_()}else n===`select-time`?(i.selectedTime=t.dataset.time,i.step=4,_()):n===`restart-booking`&&(i.step=1,i.openCategories.clear(),i.selectedServiceIds.clear(),i.selectedDate=null,i.selectedTime=null,i.clientName=``,i.clientPhone=``,_())}),_());