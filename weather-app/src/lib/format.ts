export const temp=(v:number)=>`${Math.round(v)}°`;
export const time=(v:string)=>v.slice(11,16);
export const day=(v:string)=>new Intl.DateTimeFormat('ko-KR',{month:'numeric',day:'numeric',weekday:'short'}).format(new Date(`${v}T12:00:00`));
