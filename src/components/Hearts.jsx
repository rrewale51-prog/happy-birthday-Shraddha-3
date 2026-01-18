export default function Hearts(){
return(
<div>
{Array.from({length:15}).map((_,i)=>(
<span key={i} className="heart" style={{left:Math.random()*100+'%',animationDelay:i+'s'}}>❤</span>
))}
</div>
)}