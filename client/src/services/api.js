import { state, id, now, coords, user, emit, log } from './demo-state';
const response=data=>Promise.resolve({data:JSON.parse(JSON.stringify(data))});
const invalid=(message)=>Promise.reject({response:{data:{message},status:400}});
const overdue=()=>state.trips.forEach(t=>{if(t.status==='ONGOING'&&Date.parse(t.eta)<Date.now()){t.status='OVERDUE';log('TRIP','Fictional trip ETA overdue.');}});
export const api={
 getContacts:()=>response(state.contacts),
 addContact:(data)=>{if(data.phone!=='0000000000'||(data.email&&!data.email.endsWith('@example.test')))return invalid('Use only fictional demo digits 0000000000 and @example.test.');const c={...data,_id:id()};state.contacts.push(c);return response(c);},
 deleteContact:(_id)=>{state.contacts=state.contacts.filter(c=>c._id!==_id);return response({});},
 getAlertInbox:()=>response(state.inbox),
 startTrip:(data)=>{const row={...data,startCoords:coords,_id:id(),status:'ONGOING',startedAt:now()};state.trips.unshift(row);log('TRIP','Fictional trip started.');return response(row);},
 getTrips:()=>{overdue();return response(state.trips);},
 getActiveTrip:()=>{overdue();return response(state.trips.find(t=>t.status==='ONGOING'||t.status==='OVERDUE')||null);},
 markTripSafe:(_id)=>{const t=state.trips.find(x=>x._id===_id);if(t){t.status='SAFE';log('SAFE','Fictional trip closed.');}return response(t||{});},
 logRide:(data)=>{const row={...data,coords,_id:id(),loggedAt:now(),sharedWith:[]};state.rides.unshift(row);log('RIDE','Fictional ride logged.');return response(row);},
 getRides:()=>response(state.rides),
 getAlerts:()=>response(state.alerts),
 createAlert:(data)=>{const row={...data,_id:id(),coords:data.coords||coords,reporterName:'Fictional Reporter',votes:0,createdAt:now()};state.alerts.unshift(row);emit('alert:new',row);return response(row);},
 voteAlert:(_id)=>{const row=state.alerts.find(x=>x._id===_id);if(!row||row.votes>0)return invalid('Already voted');row.votes++;emit('alert:voted',{alertId:_id,votes:row.votes});return response(row);},
 getSafetyScore:()=>response({safetyScore:Math.max(0,72-state.alerts.length*3),nearbyAlerts:state.alerts.length}),
 createBuddyRequest:(data)=>{const row={...data,_id:id(),user1:user,user2:{name:'Sample Buddy (scripted)'},chatRoomId:'demo-room-'+id(),status:'MATCHED'};state.buddy.unshift(row);return response(row);},
 getMyBuddyRequests:()=>response(state.buddy),
 getOpenBuddyRequests:()=>response([]),
 getMessages:(roomId)=>response(state.messages.filter(x=>x.chatRoomId===roomId)),
 getSOSByTracking:(track)=>{const row=state.sos.find(x=>x.trackingId===track);return row?response(row):invalid('Demo tracking ID not found in this tab');},
 getSOSHistory:()=>response(state.sos)
};
