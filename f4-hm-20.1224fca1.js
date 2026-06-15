async function t(t,e){try{let r=await fetch(`https://pixabay.com/api/?key=55396799-af467bce3dc1f029cc7ffe916&q=${t}&image_type=photo&orientation=horizontal&page=${e}&per_page=12`);if(!r.ok)throw Error("Error fetching images");return await r.json()}catch(t){throw console.error(t),t}}function e(t){return t.map(({webformatURL:t,tags:e,likes:r,views:i,comments:a,downloads:s})=>`
        <li>
          <div class="photo-card">
            <img src="${t}" alt="${e}" />

            <div class="stats">
              <p class="stats-item">
                <i class="material-icons">thumb_up</i><br>
                ${r}
              </p>

              <p class="stats-item">
                <i class="material-icons">visibility</i><br>
                ${i}
              </p>

              <p class="stats-item">
                <i class="material-icons">comment</i><br>
                ${a}
              </p>

              <p class="stats-item">
                <i class="material-icons">cloud_download</i><br>
                ${s}
              </p>
            </div>
          </div>
        </li>
      `).join("")}let r=document.querySelector("#search-form"),i=document.querySelector(".gallery"),a=document.querySelector(".load-more"),s=1,o="";async function c(r){r.preventDefault();try{if(!(o=r.currentTarget.elements.query.value.trim()))return;s=1,i.innerHTML="";let c=await t(o,s);i.innerHTML=e(c.hits),c.totalHits>12?a.classList.remove("hidden"):a.classList.add("hidden")}catch(t){console.error(t)}}async function n(){try{s+=1;let r=await t(o,s);i.insertAdjacentHTML("beforeend",e(r.hits)),i.lastElementChild.scrollIntoView({behavior:"smooth",block:"end"}),12*s>=r.totalHits&&a.classList.add("hidden")}catch(t){console.error(t)}}r.addEventListener("submit",c),a.addEventListener("click",n);
//# sourceMappingURL=f4-hm-20.1224fca1.js.map
