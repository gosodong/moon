const root=document.documentElement
const langButtons=document.querySelectorAll('[data-set-lang]')
const savedLang=localStorage.getItem('lang')||root.getAttribute('data-lang')||'ko'
root.setAttribute('data-lang',savedLang)
root.lang=savedLang
function updateLangButtons(){langButtons.forEach(b=>b.classList.toggle('active',b.dataset.setLang===root.getAttribute('data-lang')))}
langButtons.forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.setLang;root.setAttribute('data-lang',v);root.lang=v;localStorage.setItem('lang',v);updateLangButtons()}))
updateLangButtons()
const images=[
  'pic/1.JPG','pic/2.JPG','pic/3.JPG','pic/4.JPG','pic/5.JPG','pic/6.JPG','pic/7.JPG','pic/8.JPG','pic/9.JPG','pic/10.JPG','pic/11.JPG','pic/12.JPG','pic/13.JPG','pic/14.JPG','pic/15.JPG','pic/16.JPG','pic/17.JPG','pic/18.JPG','pic/19.JPG','pic/20.JPG','pic/21.jpg','pic/22.jpeg','pic/23.jpg','pic/24.jpg','pic/25.jpg'
]
const gallery=document.getElementById('gallery')
let currentIndex=0
function render(){
  const frag=document.createDocumentFragment()
  images.forEach((src,i)=>{
    const wrap=document.createElement('div')
    wrap.className='thumb'
    const img=document.createElement('img')
    img.src=src
    img.alt='사진 '+(i+1)
    const cap=document.createElement('div')
    cap.className='cap'
    cap.textContent=`#${i+1}`
    wrap.appendChild(img)
    wrap.appendChild(cap)
    wrap.addEventListener('click',()=>openLightbox(i))
    frag.appendChild(wrap)
  })
  gallery.appendChild(frag)
}
const lightbox=document.getElementById('lightbox')
const lightboxImage=document.getElementById('lightbox-image')
const btnClose=document.getElementById('lightbox-close')
const btnPrev=document.getElementById('prev')
const btnNext=document.getElementById('next')
function openLightbox(i){
  currentIndex=i
  lightboxImage.src=images[currentIndex]
  lightbox.classList.add('open')
  lightbox.setAttribute('aria-hidden','false')
}
function closeLightbox(){
  lightbox.classList.remove('open')
  lightbox.setAttribute('aria-hidden','true')
}
function prev(){
  currentIndex=(currentIndex-1+images.length)%images.length
  lightboxImage.src=images[currentIndex]
}
function next(){
  currentIndex=(currentIndex+1)%images.length
  lightboxImage.src=images[currentIndex]
}
btnClose.addEventListener('click',closeLightbox)
btnPrev.addEventListener('click',prev)
btnNext.addEventListener('click',next)
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()})
document.addEventListener('keydown',e=>{
  if(!lightbox.classList.contains('open'))return
  if(e.key==='Escape')closeLightbox()
  if(e.key==='ArrowLeft')prev()
  if(e.key==='ArrowRight')next()
})
render()
