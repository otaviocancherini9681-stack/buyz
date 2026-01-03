
fetch('products.json').then(r=>r.json()).then(data=>{
  const container=document.getElementById('products');
  data.forEach(p=>{
    const div=document.createElement('div');
    div.className='card';
    div.innerHTML=`<img src="${p.image}"><h3>${p.name}</h3><p>R$ ${p.price}</p>`;
    container.appendChild(div);
  })
});
