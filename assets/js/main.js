/* Confessions of a Pure Heart — page behaviour. Content comes from config/site.config.js */
(function(){
  document.documentElement.classList.add('js');
  var C = window.KALAMU_CONFIG;
  var $ = function(s,r){return (r||document).querySelector(s)};
  var $$ = function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var el = function(t,a,txt){var e=document.createElement(t);for(var k in (a||{}))e.setAttribute(k,a[k]);if(txt)e.textContent=txt;return e};
  var launched = C.status === 'post-launch';

  /* Mobile menu */
  var nav=$('nav'),mbtn=$('.menu-btn');
  function setMenu(o){nav.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);mbtn.setAttribute('aria-expanded',o);mbtn.setAttribute('aria-label',o?'Close menu':'Open menu')}
  mbtn.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  $$('#nav-links a, .nav-brand').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>=896)setMenu(false)});

  /* Launch-state visibility */
  $$('[data-launch="pre"]').forEach(function(n){n.hidden=launched});
  $$('[data-launch="post"]').forEach(function(n){n.hidden=!launched});

  /* Cover & portrait */
  if(C.book.cover){var c=$('#cover');c.textContent='';c.appendChild(el('img',{src:C.book.cover,alt:C.book.coverAlt,width:600,height:900}))}
  if(C.authorPortrait){var p=$('#portrait');p.textContent='';p.appendChild(el('img',{src:C.authorPortrait,alt:'Portrait of '+C.book.author,loading:'lazy'}))}
  $('#bio').textContent = C.authorBio;

  /* Excerpts (placeholders until the author supplies originals) */
  var list=$('#excerpt-list');
  C.excerpts.forEach(function(x){
    var f=el('figure',{class:'excerpt fade'});
    f.appendChild(el('blockquote',{},x.text));
    if(x.source)f.appendChild(el('cite',{},x.source));
    list.appendChild(f);
  });

  /* Publication: post-launch shows only links that are configured */
  if(launched){
    var box=$('#pub-content');box.textContent='';
    box.appendChild(el('h2',{id:'pub-h'},C.purchase.heading));
    box.appendChild(el('p',{class:'muted'},C.purchase.intro));
    var wrap=el('div',{class:'buy',style:'align-items:center'});
    C.purchase.links.filter(function(l){return l.url}).forEach(function(l,i){
      wrap.appendChild(el('a',{class:'btn'+(i?'':' solid'),href:l.url,rel:'noopener'},l.label));
    });
    box.appendChild(wrap);
    $('#connect .btn[type=submit]').textContent='Stay Informed';
  }

  /* Footer */
  var ul=$('#links');
  [['Instagram',C.social.instagram],['TikTok',C.social.tiktok]].forEach(function(s){
    var li=el('li');
    li.appendChild(s[1]?el('a',{href:s[1],rel:'noopener'},s[0]):el('span',{class:'muted'},s[0]));
    ul.appendChild(li);
  });
  var em=el('li');
  em.appendChild(C.social.email?el('a',{href:'mailto:'+C.social.email},C.social.email):el('span',{class:'muted'},'Contact email — to be added'));
  ul.appendChild(em);
  var pv=el('li');
  pv.appendChild(C.privacyUrl?el('a',{href:C.privacyUrl,rel:'noopener'},'Privacy policy'):el('a',{href:'#privacy','data-open-privacy':''},'Privacy policy'));
  ul.appendChild(pv);
  $('#privacy-text').textContent=C.privacyText;
  $('#copy').textContent='© '+C.year+' '+C.book.author+'. All rights reserved.';
  $$('[data-open-privacy]').forEach(function(a){a.addEventListener('click',function(){if(!C.privacyUrl)$('#privacy').open=true})});
  if(C.privacyUrl){$$('.note a[data-open-privacy]').forEach(function(a){a.href=C.privacyUrl})}

  /* Mailing list: submits natively to the configured provider; never fakes success */
  var form=$('#signup'),msg=$('#msg'),ml=C.mailingList;
  var email=$('#email');email.name=ml.emailField||'email';
  Object.keys(ml.extraFields||{}).forEach(function(k){var h=el('input',{type:'hidden',name:k,value:ml.extraFields[k]});form.appendChild(h)});
  if(ml.endpoint){form.action=ml.endpoint;form.target='_blank'}
  form.addEventListener('submit',function(e){
    msg.textContent='';
    if(!email.value||!email.checkValidity()){e.preventDefault();msg.textContent='Please enter a valid email address.';email.focus();return}
    if(!$('#consent').checked){e.preventDefault();msg.textContent='Please tick the consent box to join the list.';return}
    if($('.hp',form).value){e.preventDefault();return}
    if(!ml.endpoint){e.preventDefault();msg.textContent='The mailing list is not connected yet, so nothing was saved. Please check back soon'+(C.social.email?' or write to '+C.social.email:'')+'.';return}
    msg.textContent='Your request has been sent to the mailing service. If a confirmation page opened, please follow it to complete your sign-up.';
  });

  /* Gentle fade-ins */
  var fades=$$('.fade');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
    fades.forEach(function(n){io.observe(n)});
  }else{fades.forEach(function(n){n.classList.add('in')})}
})();
