export const DEALS=[
{id:'proposal',who:'Lena Brandt',company:'Fjord Freight',title:'Proposal call',when:'Tuesday',len:'3 min',slots:['9 January, 10:00','9 January, 13:00','12 January, 09:30']},
{id:'objection',who:'Omar',company:'Brightline',title:'Objection call',when:'Monday',len:'3 min',slots:['Tuesday, 14:00','Tuesday, 15:30','Wednesday, 10:00']},
{id:'recap',who:'Dana',company:'Corvid',title:'First demo',when:'Friday',len:'3 min',slots:['Thursday, 10:00','Thursday, 14:00','Friday, 09:00']}
].map(d=>({...d,video:'walkthrough.mp4',poster:'poster.jpg'}));
