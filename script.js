var x =document.getElementById("ee")
x.width=window.innerWidth
x.height=window.innerHeight
var c=x.getContext('2d')
function getRandomGreenColor() {
    return `rgb(${Math.floor(Math.random() * 225)},225,${Math.floor(Math.random() * 225)})`;
}
var mouseIndex={x:undefined,y:undefined}
var mm= false
x.addEventListener('mousemove',(event)=>{
    mouseIndex.x= event.clientX
    mouseIndex.y= event.clientY
    mm=true
})
x.addEventListener('mouseleave',()=>{
    mm=false
})
var rR=10
var balls=[
    {
        x:300,
        y:firstY,
        dy:4.5,
        dx:4.5,
        Fy:100,
        r:10,
        color:getRandomGreenColor()
    }
]
var rR=0
var dD=1
var chr=1
for(ll=0;ll<1000;ll++){ 
    var firstY=Math.random()*(x.height-2*rR)+rR
    balls.push({
        x:Math.random()*(x.width-2*rR)+rR,
        y:firstY,
        dy:Math.random()*dD*chr,
        dx:Math.random()*dD*chr,
        Fy:firstY,
        r:rR,
        color:getRandomGreenColor()
    })
    chr=-chr
}
console.log(x.height)
function gravity(){
    c.clearRect(0,0,innerWidth,innerHeight)
    for (o of balls){
        c.beginPath();
        c.arc(o.x,o.y,o.r,0,Math.PI*2,false)
        c.fillStyle=o.color
        c.fill()
        c.closePath();
        o.y=o.dy+o.y
        o.x=o.dx+o.x
        if(o.y+o.r+o.dy>x.height||o.y<o.r){
            o.dy=-o.dy
        }
        if(o.x+o.r+o.dx>x.width||o.x<o.r){
            o.dx=-o.dx
        }
        if(mm){
            if(o.x-mouseIndex.x>-20&&o.x-mouseIndex.x<20){
                o.r++
                if(o.r>20){
                    o.r=20
                }
            }else{
                o.r=o.r-1
                if(o.r<0){
                    o.r=0
                }
            }
        }else{
                // o.r=o.r-1
                // if(o.r<0){
                //     o.r=0
                // }
        }
    }
}
function animsit(){
    gravity()
    requestAnimationFrame(animsit)
}
animsit()

