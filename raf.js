const SIRA = ['vionna-155', 'vionna-195', 'teressa-155', 'teressa-195'];
const kisilik = o => o === 155 ? 'Tek kişilik' : 'Çift kişilik';

$('#dizi').innerHTML = SIRA.map(id => {
  const u = URUNLER[id], M = MODEL[u.model];
  return `<li style="--o:${u.olcu}">
    <button class="yorgan-ac" type="button" data-urun="${id}" aria-label="${urunAd(id)}, ayrıntı">
      <img class="yorgan-ust" src="img/yorgan-ust.webp" alt="" width="700" height="901">
      <span class="etiket">${M.kumas.toLocaleLowerCase('tr')}</span>
    </button>
    <span class="en" aria-hidden="true"><b>${u.olcu} cm</b></span>
    <h3><span>${M.ad}</span> <small>${kisilik(u.olcu)} · ${M.kumas.toLocaleLowerCase('tr')}</small></h3>
    <button class="ekle" type="button" data-ekle="${id}"><span>Sepete ekle</span><b>${tl(u.fiyat)}</b></button>
    <a class="ty" href="${tyUrl(id)}" target="_blank" rel="noopener">Trendyol'da ${tl(u.ty)} <img src="ikon/arrow-up-right.svg" alt="" width="13" height="13"></a>
  </li>`;
}).join('');

const sat = (ad, f) => `<tr><th scope="row">${ad}</th>${['vionna', 'teressa'].map(f).join('')}</tr>`;
$('#kiyasTablo').innerHTML = `<thead><tr><td></td>${['vionna', 'teressa'].map(m => `<th scope="col"><img src="${MODEL[m].img}" alt="" width="300" height="375" loading="lazy"><span>${MODEL[m].ad}</span></th>`).join('')}</tr></thead><tbody>
  ${sat('Dış kumaş', m => `<td><span class="kumas-satir"><img src="img/${m}-kumas.jpg" alt="" width="40" height="40">${MODEL[m].kumas}</span></td>`)}
  ${sat('Dolgu', () => '<td>Silikon elyaf</td>')}
  ${sat('Dikiş', () => '<td>Baklava</td>')}
  ${sat('Kullanım', m => `<td>${m === 'vionna' ? 'Mevsimlik' : '<span class="soluk">—</span>'}</td>`)}
  ${[155, 195].map(o => sat(`${kisilik(o)}<br><small>${o} x 215</small>`, m => { const id = `${m}-${o}`, u = URUNLER[id]; return `<td><button class="ekle ekle-kucuk" type="button" data-ekle="${id}"><span>Ekle</span><b>${tl(u.fiyat)}</b></button><a class="ty" href="${tyUrl(id)}" target="_blank" rel="noopener">Trendyol'da ${tl(u.ty)}</a></td>`; })).join('')}
</tbody>`;

const urunPen = $('#urunPen'), sepetPen = $('#sepetPen');
document.querySelectorAll('.cekmece').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-kapat]')) d.close(); });
});

function urunAc(id) {
  const u = URUNLER[id], M = MODEL[u.model];
  let olcu = u.olcu, adet = 1;
  const ciz = () => {
    const i = `${u.model}-${olcu}`, v = URUNLER[i];
    $('#urunIc').innerHTML = `
      <img class="pen-foto" src="${M.galeri[0]}" alt="${M.ad} yorgan yatakta" width="900" height="1116">
      <ul class="pen-kucuk">${M.galeri.map((g, k) => `<li><button type="button" data-foto="${g}" aria-current="${!k}" aria-label="Görsel ${k + 1}"><img src="${g}" alt="" width="72" height="90"></button></li>`).join('')}</ul>
      <h2 id="penAd">${M.ad}</h2>
      <p class="pen-alt">${M.kumas} dış kumaş, silikon dolgu, baklava dikiş</p>
      <fieldset class="grup"><legend class="gizli">Ölçü</legend><div class="ray">
        ${[155, 195].map(o => `<label><input type="radio" name="penOlcu" value="${o}" ${o === olcu ? 'checked' : ''}><span>${o === 155 ? 'Tek' : 'Çift'} ${o} x 215</span></label>`).join('')}
      </div></fieldset>
      <div class="pen-al">
        <div class="adet"><button type="button" data-adet="-1" aria-label="Bir azalt"><img src="ikon/minus.svg" alt="" width="18" height="18"></button><output>${adet}</output><button type="button" data-adet="1" aria-label="Bir artır"><img src="ikon/plus.svg" alt="" width="18" height="18"></button></div>
        <button class="ekle" type="button" data-pen-ekle="${i}"><span>Sepete ekle</span><b>${tl(v.fiyat * adet)}</b></button>
      </div>
      <a class="pen-ty" href="${tyUrl(i)}" target="_blank" rel="noopener"><span>Trendyol mağazamızdan</span><b>${tl(v.ty)} <img src="ikon/arrow-up-right.svg" alt="" width="14" height="14"></b><small>Fiyat ${TY_GUNCEL}'te alındı · Trendyol'da sepette ek indirim olabilir</small></a>
      <dl class="fis"><dt>Ölçü</dt><dd>${olcu} x 215 cm</dd><dt>Dış kumaş</dt><dd>${M.kumas}</dd><dt>Dolgu</dt><dd>Silikon elyaf</dd><dt>Paket</dt><dd>Fermuarlı şeffaf çanta</dd><dt>Kargo</dt><dd>2 iş gününde, 350 TL üzeri ücretsiz</dd><dt>İade</dt><dd>14 gün, kargosu bizden · <a href="iade.html">koşullar</a></dd></dl>`;
  };
  $('#urunIc').onclick = e => {
    const f = e.target.closest('[data-foto]');
    if (f) { $('.pen-foto').src = f.dataset.foto; $('#urunIc').querySelectorAll('[data-foto]').forEach(b => b.setAttribute('aria-current', b === f)); }
    const a = e.target.closest('[data-adet]');
    if (a) { adet = Math.min(9, Math.max(1, adet + +a.dataset.adet)); ciz(); }
    const k = e.target.closest('[data-pen-ekle]');
    if (k) { sepet.ekle(k.dataset.penEkle, adet); urunPen.close(); sepetAc(); }
  };
  $('#urunIc').onchange = e => { if (e.target.name === 'penOlcu') { olcu = +e.target.value; ciz(); } };
  ciz();
  urunPen.showModal();
}

function sepetAc() {
  const s = sepet.al(), t = sepet.toplam(s);
  $('#sepetIc').innerHTML = s.length ? `
    <ul class="pen-liste">${s.map(x => `<li data-id="${x.id}"><img src="${MODEL[URUNLER[x.id].model].img}" alt="" width="64" height="80"><span>${urunAd(x.id)}<b>${tl(URUNLER[x.id].fiyat * x.adet)}</b></span>
      <div class="adet"><button type="button" data-d="-1" aria-label="Bir azalt"><img src="ikon/${x.adet > 1 ? 'minus' : 'trash'}.svg" alt="" width="18" height="18"></button><output>${x.adet}</output><button type="button" data-d="1" aria-label="Bir artır"><img src="ikon/plus.svg" alt="" width="18" height="18"></button></div></li>`).join('')}</ul>
    <table class="ozet-tablo"><tr><td>Kargo</td><td>${t.kargo ? tl(t.kargo) : 'Ücretsiz'}</td></tr><tr class="genel"><td>Toplam</td><td>${tl(t.genel)}</td></tr><tr class="kdv"><td colspan="2">KDV dahil</td></tr></table>
    <a class="ekle ekle-tam" href="odeme.html"><span>Ödemeye geç</span></a>`
    : '<p class="pen-bos">Sepetin boş.</p><button class="ekle ekle-tam" type="button" data-kapat><span>Yorganlara dön</span></button>';
  if (!sepetPen.open) sepetPen.showModal();
}
$('#sepetIc').addEventListener('click', e => {
  const d = e.target.closest('[data-d]'); if (!d) return;
  const id = d.closest('li').dataset.id, x = sepet.al().find(y => y.id === id);
  sepet.degis(id, Math.min(9, x.adet + +d.dataset.d)); sepetAc();
});

document.addEventListener('click', e => {
  const ac = e.target.closest('[data-urun]'); if (ac) urunAc(ac.dataset.urun);
  const ek = e.target.closest('[data-ekle]'); if (ek) { sepet.ekle(ek.dataset.ekle); sepetAc(); }
  const sp = e.target.closest('[data-sepet-ac]'); if (sp) { e.preventDefault(); sepetAc(); }
});
if (location.hash === '#sepet') addEventListener('load', sepetAc);
const boyAyar = () => $('.raf-ic').style.setProperty('--yh', $('.yorgan-ac').offsetHeight + 'px');
new ResizeObserver(boyAyar).observe($('#dizi'));
