/* Preserve public legacy bookmarks and client-only search fragments. */
(function(){const a=document.querySelector('[data-hr-home-redirect]');if(!a)return;
 const url=new URL(a.href,location.href), hash=location.hash;
 if(hash.startsWith('#q=')||/^#resources-(network|security|career|bible|trading|wellness|shop)$/.test(hash))url.hash=hash;
 location.replace(url.href);
})();
