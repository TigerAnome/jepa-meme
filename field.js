const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
function draw(){
  const {width:w,height:h}=canvas.getBoundingClientRect()
  const scale=Math.min(devicePixelRatio,2)
  canvas.width=w*scale
  canvas.height=h*scale
  ctx.scale(scale,scale)
  let seed=7
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  for(let n=0;n<w*.55;n++){
    const x=rand()*w,y=rand()*h,r=rand()**5*1.6+.35
    ctx.globalAlpha=rand()*.8
    ctx.fillStyle=n%5?'#a7caff':'#ffd97d'
    ctx.beginPath()
    ctx.arc(x,y,r,0,7)
    ctx.fill()
    if(r>1.85){
      ctx.fillRect(x-6,y-.4,12,.8)
      ctx.fillRect(x-.4,y-6,.8,12)
    }
  }
  for(let j=0;j<42;j++){
    ctx.fillStyle=j%12?'#537bff':'#ffcf6a'
    for(let x=0;x<w;x+=6){
      const t=x/w
      const y=h-65+j*2.8+Math.sin(t*8+j*.072-1)*42-95*Math.pow(Math.abs(t*2-1),4)+Math.cos(t*15-j*.06)*20
      ctx.globalAlpha=(.16+.64*Math.abs(t*2-1))*(1-j/50)
      ctx.fillRect(x,y,1.7,1.7)
    }
  }
}
new ResizeObserver(draw).observe(canvas)
