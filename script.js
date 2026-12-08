'use strict';
const timeline = document.getElementById('timeline');
const gallery = document.getElementById('galleryGrid');
const modal = document.getElementById('photoModal');
const modalImg = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
let modalPhotos=[];
let currentModalPhoto=0;
let modalTitle='';
const formatDate = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  if (!y || !m || !d) return s;
  return new Intl.DateTimeFormat('tr-TR', {day:'numeric', month:'long', year:'numeric'}).format(new Date(y, m-1, d));
};
function el(tag, cls, text) {
  const element=document.createElement(tag);
  if(cls) element.className=cls;
  if(text!==undefined) element.textContent=text;
  return element;
}
function renderModalPhoto(){
  const path=modalPhotos[currentModalPhoto];
  if(!path)return;
  modalImg.src=path;
  modalImg.alt=modalTitle;
  modalCaption.textContent=modalPhotos.length>1
    ? `${modalTitle} (${currentModalPhoto+1}/${modalPhotos.length})`
    : modalTitle;
  modalPrev.hidden=modalPhotos.length<2;
  modalNext.hidden=modalPhotos.length<2;
}
function showPhoto(photos,index,caption){
  if(!photos[index])return;
  modalPhotos=photos;
  currentModalPhoto=index;
  modalTitle=caption;
  renderModalPhoto();
  if(typeof modal.showModal==='function') modal.showModal();
}
modalPrev.addEventListener('click',()=>{
  currentModalPhoto=(currentModalPhoto-1+modalPhotos.length)%modalPhotos.length;
  renderModalPhoto();
});
modalNext.addEventListener('click',()=>{
  currentModalPhoto=(currentModalPhoto+1)%modalPhotos.length;
  renderModalPhoto();
});
document.addEventListener('keydown',e=>{
  if(!modal.open||modalPhotos.length<2)return;
  if(e.key==='ArrowLeft')modalPrev.click();
  if(e.key==='ArrowRight')modalNext.click();
});
document.getElementById('closeModal').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal) modal.close()});
const events = (Array.isArray(SITE.anilar) ? SITE.anilar : []).slice().sort((a,b)=>a.tarih.localeCompare(b.tarih));
let allPhotos=[];
for (const memory of events){
  const photos=(memory.fotograflar||[]).filter(Boolean);
  const article=el('article','memory');
  const visual=el('div','memory-visual');
  const stage=el('div','photo-stage');
  const photo=el('div','photo-tile');
  if(photos.length){
    let currentPhoto=0;
    const img=el('img'); img.alt=memory.baslik; img.loading='lazy';
    const peek=el('div','photo-peek');
    const peekImg=el('img'); peekImg.alt=''; peekImg.loading='lazy';
    peek.append(peekImg);
    photo.append(img); photo.setAttribute('role','button'); photo.tabIndex=0;
    photo.setAttribute('aria-label',`${memory.baslik} fotoğrafını büyüt`);
    const badge=el('div','photo-stack-badge');
    const updatePhoto=()=>{
      img.src=photos[currentPhoto];
      img.alt=`${memory.baslik} (${currentPhoto+1}/${photos.length})`;
      photo.setAttribute('aria-label',`${memory.baslik} fotoğrafı ${currentPhoto+1}/${photos.length}, büyüt`);
      if(photos.length>1){
        peekImg.src=photos[(currentPhoto+1)%photos.length];
        badge.textContent=`${currentPhoto+1} / ${photos.length} fotoğraf ♡`;
      }
    };
    const openCurrentPhoto=()=>showPhoto(photos,currentPhoto,memory.baslik);
    photo.addEventListener('click',openCurrentPhoto);
    photo.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();openCurrentPhoto()}
    });
    if(photos.length>1){
      stage.append(peek);
      const previous=el('button','photo-nav photo-prev','‹');
      previous.type='button'; previous.setAttribute('aria-label',`${memory.baslik}: önceki fotoğraf`);
      previous.addEventListener('click',()=>{
        currentPhoto=(currentPhoto-1+photos.length)%photos.length;
        updatePhoto();
      });
      const next=el('button','photo-nav photo-next','›');
      next.type='button'; next.setAttribute('aria-label',`${memory.baslik}: sonraki fotoğraf`);
      next.addEventListener('click',()=>{
        currentPhoto=(currentPhoto+1)%photos.length;
        updatePhoto();
      });
      stage.append(previous,next,badge);
    }
    updatePhoto();
  }else{
    const empty=el('div','photo-empty');empty.append(el('div','heart','♡'),el('span',null,'FOTOĞRAF EKLENECEK'));photo.append(empty);
  }
  stage.append(photo);
  visual.append(stage);
  const copy=el('div','memory-copy');
  copy.append(el('div','date',formatDate(memory.tarih)),el('h3',null,memory.baslik));
  if(memory.aciklama)copy.append(el('p',null,memory.aciklama));
  copy.append(el('span','tag',memory.etiket||'BİR ANI'));
  article.append(visual,copy);timeline.append(article);
  photos.forEach((path,index)=>allPhotos.push({
    path,title:memory.baslik,date:formatDate(memory.tarih),photos,index
  }));
}
if(!events.length)timeline.append(el('p',null,'İlk anınızı data.js dosyasına ekleyebilirsiniz.'));
const previews=allPhotos.slice(0,8);
if(previews.length){
  for(const p of previews){
    const card=el('button','gallery-card');card.type='button';
    const block=el('div','gallery-photo');const img=el('img');img.src=p.path;img.alt=p.title;img.loading='lazy';block.append(img);
    card.append(block,el('strong',null,p.title),el('small',null,p.date));card.addEventListener('click',()=>showPhoto(p.photos,p.index,p.title));gallery.append(card);
  }
}else{
  ['İlk fotoğrafımız','O güzel gün','Birlikte güldük','En sevdiğim kare'].forEach((title,i)=>{
    const card=el('div','gallery-card');const block=el('div','gallery-photo',['♡','✳','♥','✿'][i]);
    card.append(block,el('strong',null,title),el('small',null,'FOTOĞRAF BEKLENİYOR'));gallery.append(card);
  });
}
if(SITE.kapakFotografi){const img=document.getElementById('heroImage');img.src=SITE.kapakFotografi;img.hidden=false;document.getElementById('heroPlaceholder').hidden=true;}
if(SITE.mektup)document.getElementById('loveLetter').textContent=SITE.mektup;
document.getElementById('year').textContent=new Date().getFullYear();
const themeBtn=document.getElementById('themeButton');
try{if(localStorage.getItem('theme')==='dark')document.body.classList.add('dark')}catch{}
function renderTheme(){themeBtn.textContent=document.body.classList.contains('dark')?'☀':'☾'}
renderTheme();
themeBtn.addEventListener('click',()=>{document.body.classList.toggle('dark');renderTheme();try{localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')}catch{}});
