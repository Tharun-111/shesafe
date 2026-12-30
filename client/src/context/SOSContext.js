import React,{createContext,useContext,useState,useRef,useEffect} from 'react';
import {triggerSOS,resolveSOS as stop} from '../services/demo-state';
const SOSContext=createContext(null);
export const SOSProvider=({children})=>{
 const [record,setRecord]=useState(null),[countdown,setCountdown]=useState(null);const timer=useRef(null);
 const cancelSOS=()=>{clearInterval(timer.current);timer.current=null;setCountdown(null)};
 const initiateSOS=()=>{if(record||timer.current)return;let n=5;setCountdown(n);timer.current=setInterval(()=>{n--;if(n<=0){cancelSOS();setRecord(triggerSOS());}else setCountdown(n)},1000)};
 const resolveSOS=async(status='RESOLVED')=>{if(record)stop(record._id,status);setRecord(null);};
 useEffect(()=>()=>clearInterval(timer.current),[]);
 return <SOSContext.Provider value={{sosActive:!!record,sosId:record?._id,trackingId:record?.trackingId,countdown,initiateSOS,cancelSOS,resolveSOS}}>{children}</SOSContext.Provider>;
};
export const useSOS=()=>useContext(SOSContext);
