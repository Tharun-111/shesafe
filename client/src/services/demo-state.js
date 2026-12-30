let serial=1;
export const id=()=>String(serial++);
export const now=()=>new Date().toISOString();
export const coords={lat:12.9347,lng:77.6243};
export const user={_id:"fictional-user",name:"Sample Visitor",email:"demo@example.test"};
export const state={contacts:[{_id:"sample-contact",name:"Sample Contact",phone:"0000000000",relationship:"Friend",email:"contact@example.test"}],trips:[],rides:[],alerts:[],inbox:[],buddy:[],messages:[],sos:[]};
let listeners=new Map();
export const emit=(name,data)=>{(listeners.get(name)||new Set()).forEach(fn=>fn(data))};
export const socket={
 on(name,fn){if(!listeners.has(name))listeners.set(name,new Set());listeners.get(name).add(fn);},
 off(name){listeners.delete(name);},
 emit(name,data){if(name==='chat:message'){const row={...data,_id:id(),sender:data.senderId,createdAt:now()};state.messages.push(row);emit(name,row);}}
};
export function log(type,message){const rows=state.contacts.map(c=>({contactName:c.name,contactPhone:"DEMO ONLY",type,message:"SIMULATION ONLY: "+message,sentAt:now(),status:"SIMULATED"}));state.inbox.unshift(...rows);return rows}
export function triggerSOS(){
 const trackingId="demo-"+id();
 const row={_id:id(),trackingId,status:"ACTIVE",user,triggeredAt:now(),locationHistory:[{...coords,timestamp:now()}],alertsSent:log("SOS","Example SOS recorded locally; no person or service contacted.")};
 state.sos.push(row);return row;
}
export function resolveSOS(id,status){const row=state.sos.find(x=>x._id===id);if(row){row.status=status;row.resolvedAt=now();log("SAFE","Example SOS closed.");emit("sos:resolved:"+row.trackingId,{status});}return row}
