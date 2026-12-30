import React from 'react';
export default function MapComponent({alerts=[],userLocation,trackingPoints=[]}){
 const position=p=>[Math.max(20,Math.min(300,160+(p.lng-77.6243)*6500)),Math.max(20,Math.min(180,100-(p.lat-12.9347)*6500))];
 return <figure style={{margin:0,background:'#242936',color:'white',padding:8}}>
  <svg role="img" aria-label="Illustrative fictional location map, not navigation" width="100%" viewBox="0 0 320 200">
    <rect width="320" height="200" fill="#242936" />
    {[40,80,120,160,200,240,280].map(x=><path key={x} d={`M${x} 0 V200`} stroke="#51596c"/>)}
    {[40,80,120,160].map(y=><path key={y} d={`M0 ${y} H320`} stroke="#51596c"/>)}
    {alerts.map(a=>{const [x,y]=position(a.coords);return <circle key={a._id} cx={x} cy={y} r="9" fill={a.severity==='HIGH'?'#ef4444':'#f59e0b'}><title>{a.type} — fictional marker</title></circle>})}
    {trackingPoints.length>0&&<polyline points={trackingPoints.map(p=>position(p).join(',')).join(' ')} stroke="#fb7185" strokeWidth="3" fill="none"/>}
    {userLocation&&<circle cx={position(userLocation)[0]} cy={position(userLocation)[1]} r="8" fill="#fb7185"/>}
  </svg><figcaption style={{fontSize:12,textAlign:'center'}}>Fictional schematic — no real GPS or map service</figcaption>
 </figure>
}
