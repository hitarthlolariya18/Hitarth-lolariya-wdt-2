// Shared JavaScript for all CareerPath pages
// Responsive navigation: open/close menu and close it after choosing a page.
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
 menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',opened);menuButton.textContent=opened?'✕':'☰';});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
}
// Light/dark theme. The preference remains when moving between pages.
const themeButton=document.querySelector('.theme-toggle');
if(themeButton){
 const saved=localStorage.getItem('careerpath-theme');
 if(saved==='dark')document.body.classList.add('dark');
 themeButton.textContent=document.body.classList.contains('dark')?'☀️':'🌙';
 themeButton.addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');localStorage.setItem('careerpath-theme',dark?'dark':'light');themeButton.textContent=dark?'☀️':'🌙';});
}
// Explore page: live search, suggestions and category filters.
const search=document.getElementById('careerSearch');
if(search){
 const cards=[...document.querySelectorAll('.career-card')],chips=[...document.querySelectorAll('.filter-chip')];
 const suggestions=document.getElementById('suggestions'),count=document.getElementById('resultCount'),empty=document.getElementById('noResults');
 let activeCategory='all';
 const terms=['Software Developer','Data Analyst','UI/UX Designer','Digital Marketer','Research Scientist','Entrepreneur','JavaScript','Python','Design','Marketing'];
 function update(){
  const q=search.value.toLowerCase().trim();let visible=0;
  cards.forEach(card=>{const text=(card.innerText+' '+card.dataset.keywords).toLowerCase();const matchText=!q||text.includes(q);const matchCat=activeCategory==='all'||card.dataset.category===activeCategory;const show=matchText&&matchCat;card.hidden=!show;if(show)visible++;});
  count.textContent=q?`${visible} career result(s) for “${search.value}”`:`Showing ${visible} career path(s)`;
  empty.hidden=visible>0;
 }
 search.addEventListener('input',()=>{update();const q=search.value.toLowerCase().trim();const matches=q?terms.filter(t=>t.toLowerCase().includes(q)).slice(0,4):[];suggestions.innerHTML='';matches.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',()=>{search.value=t; suggestions.classList.remove('show');update();});suggestions.appendChild(b);});suggestions.classList.toggle('show',matches.length>0);});
 search.addEventListener('keydown',e=>{if(e.key==='Escape')suggestions.classList.remove('show');});
 document.getElementById('clearSearch').addEventListener('click',()=>{search.value='';suggestions.classList.remove('show');update();search.focus();});
 chips.forEach(chip=>chip.addEventListener('click',()=>{chips.forEach(c=>c.classList.remove('selected'));chip.classList.add('selected');activeCategory=chip.dataset.filter;update();}));
 document.addEventListener('click',e=>{if(!e.target.closest('.search-box'))suggestions.classList.remove('show');});
 update();
}
// Gallery page: slider, clickable thumbnails, lightbox, keyboard arrows and escape.
const mainImage=document.getElementById('mainGalleryImage');
if(mainImage){
 const gallery=[
  {src:'https://th.bing.com/th/id/OIP.SHcz9_ZAUHS-N5edNAQ-jwHaEJ?w=316&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3',alt:'A student planning a career',caption:'Plan your career journey'},
  {src:'https://th.bing.com/th/id/OIP.j4zYoQs79HN2kwwT4NhQ3wHaE8?w=283&h=189&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3',alt:'Students collaborating on a project',caption:'Learn together and share ideas'},
  {src:'data:image/webp;base64,UklGRgAUAABXRUJQVlA4IPQTAADwlgCdASrYATwBPp1Kn0ulpDCqJhQKahATiWduluq8lf/55fTW2i6pOeayZQVfZKz34Y9UdT7QS6H0efdcMvZ6fR9c3sYMx/4m3h4j4GGfH6PFAzy/kTBFqBCQMJp8t6+IcZmOuW4YelhTOsT47ZV5U9AaziSV02Mr0Tjx/ic0hLyQg0aJeF7okMQdOOkOQ0Z4R46HY6e3JwkycmVpuL5Fw6VreLyPopaXnLcZiFz14vLG2uhTP1pOY27jbpTolgVlSqHxuFEDkr+ShEH9iEHxKox4ZjUz6UkQMktV9eKYuVcKDJ3nUqmHBamRO6nAkcJLa9KoFU1wv4yFRxattDuxnbe1ABkXbM1+YObliFhQNAFYx8hauPq88O+59h83/r4bLWjo7IsATP6ewkxBpsVkk2mzxOtrDJDgsYzt1YqT9d1n4o5BWbRrk0W0nnHrWdmDaWJyR22/gmS07GBeByp/RjqhKZ9YTqJSRd8Uqk6eyEwFpH+QrqDGCwKM5qFwEMmVBo/HJTjv7UoP+JMqJnoyrqa+FJlTiUoaeCHAqZFuWiN3GPyRgyetO9eeoguEUx2o+HCdy2oTm+IB3wEXo3jxRJWzA/fQoq1XNNGJFEmrhUIuAcaogIP/0aM0DR9n2dWP6nFORnDxS93EpVWEiLgJdZkXTyy9ESzFC4KBSdwCcx49UY9MH8KdRfbYb7uue66Ls+CwkaPfvya+PlfStUDOy2nJThpYDOokPPQjijdBLWPUFHfRsAo5Stv5XT04nC2kJDyMMcbcBHAwxXxERC6oPYwrgy7tRmkZbXVK5RiZZbyGPJNjTy2V1Z+KijFkz1p7+TztqRILPBLmnfZ+kCi2UTuAGnISd60RZdobYwkfQHJk8c/3XVoh7KK9/R0NuCiHsGaUmQHk6EtzZE0IIXiMrAnsgbfiPLcg+hh4ftebhZFaG4fn3fQr9G0NYZWPz2yqEfMhXqTKsGBpbz6DkPx40zTAHH3doFXzYL7e7pcwK4IjxSFcHf3kUUf9K3HnfhCMR/JMkk85HSTR+tynsN/3HXwuFQQHXYiULPjQYE8/SYLw5a25UBpuF9m6ROYdnCMCFPnrC1bAOAwBoBQSw4kZ+C5GSb+2e7wKoUz3UyOQKRWF/JdhR1/dM2Y2CFTqj8r5e42SyRI6OJ6vhzRMYxQWuUMK+oVPByQweg2u62wuQ8pOmqefkInM9QUl+ZLExYVMLglRXluqfka4Q3ocEHZYBGI4Ni5LC28Z8dC/cmWKky9dgPUyTq09vZzDW9iPeQdFWtVhc31YiCkyqfPJDrN+urskEQCHJXqPMH/3yDGzGBGc1d7g6wqkaUFGXWLS19qJECeoJmCeDsWVC4Wx/vv5vgRHP8Sl45/6071TAhf4pdoMHyqyO848K/aPxRtPmUXKN6sL1adWt2i3LuOGA2NAtAp2YzhrNeULzacsRhGQyqIRUP9YDD6c5Je3D46T0q2m4WI/Y0nUt0q+vaS3k9EOesgz7JlQOHlgQz8YWV7pQFMioq+f9/q5hjE6632LXa/y4Jnk7mod+tfLa7tI3uhaOPVN5vutV6vVFVbOjGy8lau/SNRPoXN8KzS9o2fvNwqJwy5XR5JZGPlMVlElQLl8AP4AYppPpq7zURLRv9Nb54592Wg7/zDf/J20KjolCHUqMs6yx7o31QCtECV75N2WQhRRQZ6LwOCyn0Q8QCrXCz2nLBpP7n5XoTanOmPC/KZ3QlEsUWnTbH5ZAp9y3c0ewVngh7XslqweTrxrjLKKrD1ysHN8g/I8no7mFj31lYqkDN4jpfJ889XHTiZqSV/wmMQOICHV3TIBqH/OG+UnmZ3aNTgirL1JaLRfNkYcjneJLl35fMEPL1fLTA4ywt0CohEG9XCv2ZG0WbkWj+hbEx5SanKuDiEBuZ7m8WAFknNl42NKSbDXdInGKs4sU8uNqVWZimfS5gMyCQNS3hIuUe4lpuYfahODtqgAMUOKhFogTDOzaT8ebPfXHz1KMO7vB3sWe6Q1cFMWQOsh+90hPwwp/pcgcjQOvFivF5IKwwzs7jKDypV2GgLIR7XSDKbIAv2SJZwc+0EnaASBN5sm6+/G0M295IQ8u46jTjEr1U0cTmTSmy539ew+0yzt/KWalo/gvZatD2W8cTvSuXTMK0pgAjJhnX9oQ5VxxGiAmsFtddpNcNk2Ecu8tcaUbdrOee6MsdWr+71uPdTaZJUsUO2sSYHw2oyBhc8hhGzG+1iTdJ1F/xaApDT3fEN27ylI34kTxQurlDUJkUfoAjK+pG+pMGq/cAB0lC9hHI5ncOoBMY4FVFatqp9unGwWVxm2gxmmWQUrzpkXiMEhsG3opdqzLQRCQVqyFSlEWLl3IEC2aY6hSzcQRVcIiQRQJ5VAAFkkSzzidg2I6BOGI63CEgAIl30J6YfEXJwx8sruqmRqvLq4q0UhxTYuNAmEIj17gsN99+8Jz/lWoKtpfXbCYycZqS5DcdwKcKakxkiULsKYsG8Czq0oZZFCSJ1jUHjyLRpus/B5miUloFMQ1rCKg3h8ilCkY1EIRzLIahr17ZUL0uPYZ+6t0mrkUSPKENounKyUeqqG+yP3vbtoI4GdUcLgXTvlZjHJmaQ22GNgkDzegaX0Me2i07Og88/t0ozK+GqNaGWoi/1pmdg9itxnmMPl2iqjohq2bdj9vyf3XtUPf+vi3IO4rMqc3Md0MHevDz/H0oNcFrKZ8za8O7sAlOGAWWJPqokXtnB9ZcI++XfjjvWOxyRk/8scim+2Av225k9gp+o+PMNDfu00xdje574qVkcvpbApvduqn4iLH0lx5XaHb64+3LRo4EYLepeDuyTczNGeetp1IUyBAy3lVgRlURVRVAz40P1Fw/6zaW4dzkpFh5i7YmJXVYB60JolUrwD4TTSt9Q1Alw/+ua7g/wSfwkrqgvIJG586Ais3bOzgRSONGQawrcXnO0IuXHrmrmbOdcBYoNYHTo0Oa8M73bQg5ZLCwY9s+Fc4rY6ZOzJSpzr/Vk/Plz43bDqmbVPeeABM5uKr+ApCLSZhrPKC6D0Wtk7GadrU3MzQJvvjW5SzVLgxx+gYR9NZIQjdjZfA8H6YjzLjG1TwKPLYxDVhUV4FWNZqUsGG95p5ZTpKYjq7OAkiM2iHX0+q7o4R5ioIoOlL9uAag21iVoaCCKoRSmXhZr3FJNElFQB7qPS9y39fv0mIbY1l0PGjjn23SvlxKUlKYCqN9o/8KUJZEHBYDMfKSYpHxiDOhMMLkzr9/qKVte15vroSqVYe3Q1eX5tcVjO/YzGNoOmyzoKlkFIs29wMezhWQdIJ3+yTh1a9lYBIg5nG72Wn43WfYpLk9yODZIfGs2S47+Xx+ZM4+nS1N925FDpFwW/Li6j0OAZz5NzLTDEHkb0sQV211Of3Jv2t/SWjDX8PElZYKTu4xR64h30EpNto2pXSafshGycCPbG8SjIPIO3OUdZc8ujsBmjNFDmSvC9dxg+gf1MCw1mSjVXRR4qrQXKi1XwBJItcAq5pd3Iw5tj5qJzy1MLyoIbNgPly2eFaN2WiJ2MYC/pYp9YlBUWCBaF0QvCLlkHjJoScMmU4jtlSGpiH5O+QwNOI/5FaCAaCCK0ZcOxm3gcLnGEyi0TwzfebDZWK/xc/bvRnVoard8llnjHgF5qJYsP4PJkCef/rIlhf23wYBe2Ar/6w2+dNzHQGFv4FJDEKdxBmaHECiXsFt1uF3CQCT4RLb9RuTnIBUOFGt6Hz0OknEnolC00zh9qoRBDBLIcGxYq+hUX8Q+raskjDacAlAZvthQEVU7GgrYuPA75F42S5IL7KSGK26zsxFZ7n8cpkuOYkAkEvlBRbyaX1NMFJSqT8ROmnuUZDXu/TA7sUh2z0QoMeLlDRs4e/EP6hbeKWcZq3qqy4cjL8zZDR/TJIu29Lh1bZbK7+y0DsK2XHyHm/gfeyOGEnW9Sv/oFXLfFnZlpB2iQtwI5Z706zWMewFdPA2vb0jZluusH1N7WczMHENIbEFQKwQd646FHkXfW/8CAGlhTb9CTlZp72fO2PHsCKhB2VhOHXcEpMoK0F20OppMJKh5aeiBrJz1CBVWPEZoBVpJjN+ZNLXDEIAH4RGP+C4Esa+irURiyeOxN5t57ilEskRGFHQymg5XWbas6fHQHD8tFQakLPJVQ3GLsBpWvBhuczjxYPfgHdspc0S7Z4PctA7iNFfZYfc3lLja4pFfT75RuWBjK/EO+i2nfJBsNQsulwgZ/rISO74RQHY+Ex3SE2aKwGPhWMz5aLwqPcGO8QNmiupEUlTNAqdNbJWHF2s6OLP87lFRHGnbPW7pd8oUfdHcVyR4H501B4zFft2eUChICDTwITEUxzCeWdLAV/xeuLsiAmtQub7TyyPvh8pwOMZzvpTV21XHweKfmSSkpwTfmVuNInrAsq8KA+1n1l1iD7PJx0ooVR4mGoYOq+T1q63ePkqjkTeIqpqMrlKb8293s8u71vLMoS5PGh8mUPsjAfxMBY3JPGHB5/ovovY4tGRT5hiC/CvyAJrjm2nq4tAR8QteVw2ibHhQbko93gMtqs0+k3rNUMn7whJ7TNjBVhGTnAizXkZ5UCvMkW3LM2G3DlJBxkOdJusO6jDawpAR88qUo1Exv8ftjyEKCmKMOBn4GVcGM3V9sXvz62BQcRzq3LfwsgJqYEPTkwYWdu+4n5V0dDCw/olJ3LaW4tmRjjtv9zd9+K71ZfiYo474aAIcldHUWVCgADWcsBgk4s+h/K2YAC/3HHinRWyC6rDeMFeMyLOfyzE7+r+0Yo3AxcpEg+OqERC6QRlljW5bKjQ1PB5yEAcv+LWfEhjjweIXb/fgAktNWkMtdgxdyZtTZ6w7ORm66zroiDcm3m636+kBIT3y/srX7i/r2sUCWyeMjSGo7HOMzC0gFnyVfCRzxDCQ2aB9SFQWeHxSnKIVkzCAinHystIlpTfWrTnn6BsJkDw5zLtT0X4XnXAMsErZKecnDxQGsm2CcNm8uxjDoN/mTBfXQwb6Crht5v2/gK3j0d82JoLpi7FLE7jwLGTkcFbi0jb+EvH2LtWaYJnSDYQlBhepJt7heefWxvXCb+LCPD7Sj62hcyNn9fIepSD7gGa481SMAff+Z6TyLmgBwdLCjHtfy3ZxqgGzaM+x49CN4ky9eeoE9CFkAHq3qH5mXjJ6alnTQe0VkOka9y/N7kwN50YTZ/LQgJuLMfTWFhEYjwtwNmHEbGtdWNSKUQMTNUlBPtxj86+giBebGoQ96qJ6BqF0RaBIHejvYFrdGPPXJ8tgRB5FkqeouAvWnL9TXcCZ9h2uB+uh+oHDWq2w81lyYzVEDuiT+qSjW0lU21gNy+X93YH8hgixFUnocouHRfbYYxURCvGy+NOVcQBzvUycWVIaLwnkE6AcHrVXyLI8GYfEk7/IZkPoR1CnDunS2kM3HR9XaeEMirZddlzAMxw0ACZDj/0/uNq35i8Y97iA8gGXfMyvOctBHA3MmlAS4NC1XVlQTOnG/tpU8jquS6/LUR+lTv5Vrx+YnAQ1tO3e+VJc88DuN3GbTyqveba3MXSI6fa0h1sutcthwPwFI7bkw2Yaopkw3P/4gmVu5/17R0dWSkMeWtMV0QOdu7EHe7dZkj6KyjEt0O32CmQZZ53SIKofatPCzxx01Mh5ohJSTfiJRxzyZwdpir62m/nBZNCNM0Bhjsc3Gyt0VlmNo5QfsPGJoE4tMkmVO2BdyBuobWBz75i7nn328xKmriL4ddAyqfTBV9WGN/7E0/8CM3YxsNTo9nYTrxdSyMhnyydoA2agF7L0aAnTHZErzeD9HxhHcz+PE64utfoUdV+Tzt9lTPVjnBzuNCupUKr7hRcYvTpdjlHly/Cp1fp+YOCqwfDjdF8SUIgwkF71l89XyfJE0fOfhUKK23uXeGCzAmsXU0VwgUhmR0SGfstVbnrNeCaqu+bok7JgArHnEbvMSCn9nvDROWNPrnZ2EgQjf1b++UEd3qJQka5roxbRAfItUb14RbR0uhQAIpkmhTd/TTuBf89ILq4NmzxSxXwDMXJlsandH2z4GI12PeG4XojS7qvQqdhM4pnNlVeWjyu0dhGY1XAfF4pK8hhf3WXsIb++aGzRDrPUYKOwhV44fagwOM5yk+vJFE+BZcVrm+RRyBb5Orf9HY6aiXx1uc/LfsbEww4WSuyeNC21KWBmVqfJ20NYTjJEe0RDpAg1V22HOGX3PGxcQCQL3c0iw4OSrQ50SFCebNxXBT8Q1GgTaBXyVMOQlIws6NA92sAoekfCMdu3GAMP977XKckmuWz7flfxk3rrqHpkMxdR2y1gTa5EUbmaMsYwXTYjj+lrLy2zuJYTf98Msqdw/Tyz4iMsQYWsela+SYAgKjIvc41G0u6tMWQ1t6tbco5O6ntXJpIehDZCcm4J845Nc4mAfEvDFooYn8O55QRGVaa8eMe+dCNm3yA0AvnG8TedorD7u9RKa+cmnucghy46vR4Eyn2EnCq0pGxKJxZAHiLACyqcA/VXYlPsKkwuMv0DPPbLD6tSMSqOzWc4TnaKjXEco9ZmuPY+hHWINJUl/jba1HHzNE1ZdQ7kINJUP5huUblLf38fnWdQ4blV6pirIQy2qpDkswOeejhoCBZ8gLXNiJhdA8rqwAqF6+NCp0q+q2r520+CCqiANKdpySJCA0zJVUQD4Q7FjlpglUhRDtGB/MKymw7SRESWnXQKEUiisZW5jEgFbORBieQnJk9eDsHE8gxgBcF6AYzmceoeD4GVyh35cWaPhQUwLYm3xyAwQ8pOXkkBXgAAAAA==',alt:'A symbol of achievement and progress',caption:'Celebrate every milestone'}
 ];
 let index=0;const thumbs=[...document.querySelectorAll('.thumb')],box=document.getElementById('lightbox');
 function show(i){index=(i+gallery.length)%gallery.length;mainImage.src=gallery[index].src;mainImage.alt=gallery[index].alt;document.getElementById('galleryCaption').textContent=gallery[index].caption;thumbs.forEach((t,n)=>t.classList.toggle('active',n===index));}
 function open(){document.getElementById('lightboxImage').src=gallery[index].src;document.getElementById('lightboxImage').alt=gallery[index].alt;document.getElementById('lightboxText').textContent=gallery[index].caption;box.classList.add('open');box.setAttribute('aria-hidden','false');}
 function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');}
 document.getElementById('prevImage').addEventListener('click',()=>show(index-1));document.getElementById('nextImage').addEventListener('click',()=>show(index+1));
 thumbs.forEach(t=>t.addEventListener('click',()=>show(Number(t.dataset.index))));mainImage.addEventListener('click',open);
 document.getElementById('closeLightbox').addEventListener('click',close);document.getElementById('lightboxPrev').addEventListener('click',()=>{show(index-1);open();});document.getElementById('lightboxNext').addEventListener('click',()=>{show(index+1);open();});
 box.addEventListener('click',e=>{if(e.target===box)close();});
 document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft'){show(index-1);open();}if(e.key==='ArrowRight'){show(index+1);open();}});
 show(0);
}
// Contact page: front-end form validation.
const form=document.getElementById('contactForm');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const values={name:document.getElementById('name').value.trim(),email:document.getElementById('email').value.trim(),mobile:document.getElementById('mobile').value.trim(),password:document.getElementById('password').value};
  const errors={
   name:values.name.length>=2?'':'Please enter at least 2 characters.',
   email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)?'':'Please enter a valid email.',
   mobile:/^[6-9]\d{9}$/.test(values.mobile)?'':'Enter a valid 10-digit mobile number.',
   password:/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(values.password)?'':'Use 8+ characters with a letter and a number.'
  };
  Object.keys(errors).forEach(key=>document.getElementById(key+'Error').textContent=errors[key]);
  const success=document.getElementById('formSuccess');
  if(Object.values(errors).every(v=>v==='')){success.textContent='Success! Your details passed validation. (Demo only — no data was sent.)';form.reset();}
  else success.textContent='';
 });
}
