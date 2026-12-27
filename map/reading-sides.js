function badge(side){
  return `<div class="readingSide" data-team="${side}"><img src="./map/${side.toLowerCase()}.svg" width="32" height="32" alt="">${side}</div>`;
}

// Um lado pode ser o foco de todo o tópico ou de uma única coluna.
export function readingColumns(sides,columns){
  const split=Array.isArray(sides);
  return `<div class="ideas">
    ${split?'':badge(sides)}
    ${columns.map((text,i)=>{
      const side=split?sides[i]:sides;
      return `<article data-team="${side}">${split?badge(side):''}${text}</article>`;
    }).join('')}
  </div>`;
}
