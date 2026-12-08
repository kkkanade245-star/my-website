let sCanvas=document.getElementById('snake'),sCtx=sCanvas.getContext('2d');
let snake=[{x:150,y:150}],dx=10,dy=0,food={x:100,y:100};
document.addEventListener('keydown',e=>{if(e.key=='ArrowUp'&&dy==0){dx=0;dy=-10}if(e.key=='ArrowDown'&&dy==0){dx=0;dy=10}if(e.key=='ArrowLeft'&&dx==0){dx=-10;dy=0}if(e.key=='ArrowRight'&&dx==0){dx=10;dy=0}});
setInterval(()=>{let h={x:snake[0].x+dx,y:snake[0].y+dy};snake.unshift(h);if(h.x==food.x&&h.y==food.y){food={x:Math.floor(Math.random()*30)*10,y:Math.floor(Math.random()*30)*10}}else snake.pop();sCtx.fillStyle='black';sCtx.fillRect(0,0,300,300);sCtx.fillStyle='#00ff88';snake.forEach(p=>sCtx.fillRect(p.x,p.y,10,10));sCtx.fillStyle='red';sCtx.fillRect(food.x,food.y,10,10);if(h.x<0||h.x>=300||h.y<0||h.y>=300){snake=[{x:150,y:150}];dx=10;dy=0}},100);
let fCanvas=document.getElementById('flappy'),fCtx=fCanvas.getContext('2d');
let by=150,bv=0,pipeX=300,pipeY=Math.random()*150;
function flap(){bv=-6}
setInterval(()=>{bv+=0.4;by+=bv;pipeX-=3;if(pipeX<0){pipeX=300;pipeY=Math.random()*150}if(by>300||by<0){by=150;bv=0;pipeX=300}fCtx.fillStyle='skyblue';fCtx.fillRect(0,0,300,300);fCtx.fillStyle='green';fCtx.fillRect(pipeX,0,40,pipeY);fCtx.fillRect(pipeX,pipeY+80,40,300);fCtx.fillStyle='yellow';fCtx.beginPath();fCtx.arc(80,by,15,0,7);fCtx.fill()},30);
let board=['','','','','','','','',''],turn='X';
function drawTTT(){let h='';board.forEach((v,i)=>{h+=`<button style="width:60px;height:60px;font-size:30px" onclick="playTTT(${i})">${v}</button>`;if((i+1)%3==0)h+='<br>'});document.getElementById('ttt').innerHTML=h}
function playTTT(i){if(board[i]==''){board[i]=turn;turn=turn=='X'?'O':'X';drawTTT();checkWin()}}
function checkWin(){let w=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];for(let c of w){if(board[c[0]]&&board[c[0]]==board[c[1]]&&board[c[1]]==board[c[2]]){document.getElementById('tttMsg').innerText=board[c[0]]+' Jeet Gaya!'}}}
function resetTTT(){board=['','','','','','','','',''];document.getElementById('tttMsg').innerText='';drawTTT()}
drawTTT();
let rCanvas=document.getElementById('runner'),rCtx=rCanvas.getContext('2d');
let py=120,pvy=0,ox=300;
function jump(){if(py>=120)pvy=-10}
setInterval(()=>{pvy+=0.6;py+=pvy;if(py>120){py=120;pvy=0}ox-=4;if(ox<0)ox=300;rCtx.fillStyle='skyblue';rCtx.fillRect(0,0,300,150);rCtx.fillStyle='green';rCtx.fillRect(0,135,300,15);rCtx.fillStyle='red';rCtx.fillRect(50,py,20,20);rCtx.fillStyle='black';rCtx.fillRect(ox,115,20,20)},30);
