describe('fictional local simulator', () => {
  let api, state, socket, triggerSOS, resolveSOS;
  beforeEach(() => {
    jest.resetModules();
    ({ api } = require('./api'));
    ({ state, socket, triggerSOS, resolveSOS } = require('./demo-state'));
  });

  test('rejects real-looking contact details without saving', async () => {
    await expect(api.addContact({name: 'Test', phone: '1111111111'})).rejects.toMatchObject({response:{status:400}});
    expect(state.contacts).toHaveLength(1);
  });
  test('creates and removes a fictional contact; API copies are detached', async () => {
    const {data} = await api.addContact({name:'Demo',phone:'0000000000',email:'demo@example.test'});
    data.name = 'Modified outside state';
    expect((await api.getContacts()).data.find(c=>c._id===data._id).name).toBe('Demo');
    await api.deleteContact(data._id);
    expect(state.contacts).toHaveLength(1);
  });
  test('records and resolves demo SOS with purely simulated log', async () => {
    const row=triggerSOS();
    expect(row.status).toBe('ACTIVE');
    expect(row.alertsSent.every(x=>x.status==='SIMULATED'&&x.contactPhone==='DEMO ONLY')).toBe(true);
    expect((await api.getSOSByTracking(row.trackingId)).data._id).toBe(row._id);
    resolveSOS(row._id,'RESOLVED');
    expect((await api.getSOSByTracking(row.trackingId)).data.status).toBe('RESOLVED');
    await expect(api.getSOSByTracking('missing')).rejects.toMatchObject({response:{status:400}});
  });
  test('starts and closes a local trip', async () => {
    const {data}=await api.startTrip({destination:'Sample office',eta:'2999-01-01T00:00:00Z'});
    expect((await api.getActiveTrip()).data._id).toBe(data._id);
    await api.markTripSafe(data._id);
    expect((await api.getTrips()).data[0].status).toBe('SAFE');
    expect((await api.getActiveTrip()).data).toBeNull();
  });
  test('overdue trip logs one simulated event only', async () => {
    await api.startTrip({destination:'Sample office',eta:'2000-01-01T00:00:00Z'});
    expect((await api.getTrips()).data[0].status).toBe('OVERDUE');
    const count=state.inbox.length;
    await api.getTrips();
    expect(state.inbox.length).toBe(count);
  });
  test('prevents repeated alert vote and preserves score bounds', async () => {
    const {data}=await api.createAlert({type:'OTHER'});
    await api.voteAlert(data._id);
    await expect(api.voteAlert(data._id)).rejects.toMatchObject({response:{status:400}});
    expect((await api.getAlerts()).data[0].votes).toBe(1);
    expect((await api.getSafetyScore()).data.safetyScore).toBe(69);
  });
  test('logs ride with no shared contacts', async () => {
    const {data}=await api.logRide({vehicleNumber:'DEMO-VEHICLE'});
    expect(data.sharedWith).toEqual([]);
    expect((await api.getRides()).data[0].vehicleNumber).toBe('DEMO-VEHICLE');
  });
  test('scripted buddy match and room-local message timestamp', async () => {
    const {data}=await api.createBuddyRequest({fromLocation:'A',toLocation:'B'});
    const listener=jest.fn();
    socket.on('chat:message',listener);
    socket.emit('chat:message',{chatRoomId:data.chatRoomId,senderId:'fictional-user',content:'Sample message'});
    expect(listener).toHaveBeenCalledTimes(1);
    const {data:messages}=await api.getMessages(data.chatRoomId);
    expect(messages[0].content).toBe('Sample message');
    expect(Number.isNaN(Date.parse(messages[0].sentAt))).toBe(false);
    expect((await api.getMessages('another-room')).data).toEqual([]);
  });
});
