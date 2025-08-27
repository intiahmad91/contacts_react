import React, { useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { getUniqueId, getManufacturer, getSystemName, getSystemVersion } from 'react-native-device-info';
import { Alert } from 'react-native';

import MyContext from './MyContext';
import { API_END_POINT } from './Constants';
import { isLogBoxErrorMessage } from 'react-native/Libraries/LogBox/Data/LogBoxData';

const MyProvider = (props) => {
    const initialState = {user:null,checked:false};
    const [loginUser, dispatch] = useReducer(MyReducer, initialState);

    useEffect(()=>{
        const isLogin = async () => {
            const userToken = await AsyncStorage.getItem('user');
            if(userToken) dispatch({ type: 'SET_USER', payload: JSON.parse(userToken) });
            else dispatch({type: 'SET_EMPTY'});
        }
        isLogin();
    },[]);

    
    const handleLogin = async (username, password)=>{
        //let user_obj = {'name':'Shaykh Khalil Bin Zaid', 'userId':'456789', 'image_path':'staff.jpg'}
        try {
            let response = await axios.post(API_END_POINT+'login', {
                email: username,
                password: password
            });

            
           // console.log(response)
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.toString()=="invalid data"){
                Alert.alert("Login Failed!", "Email or Password incorrect");
                return 'failed';
            } else if(response.data.status=='success') {
                await AsyncStorage.setItem('user', JSON.stringify(response.data));
                dispatch({type: 'SET_USER', payload: response.data});
                return true;
            }
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }
    
    
   
    
    // const handleSignup= async (name,lname,email,phone,password,confirmPassword,address,city,state,zip,network,source)=>{
    //     try {
    //         let manufacturer = (await getManufacturer()).toString();
    //         let platform = manufacturer+' '+getSystemName()+' '+getSystemVersion();
    //         let data = {
    //             name:name,lname:lname,email:email,number:phone,password:password,password_confirmation:confirmPassword,
    //             s_street_address:address,s_city:city,s_state:state,s_zip:zip,mobile_network:network,lead_source:source,
    //             app_device_id: getUniqueId(), app_device_platform: platform
    //         };
    //         let response = await axios.post(API_END_POINT+'register', data);
    //         if(response.data.error!==undefined){
    //             Alert.alert("Ooops!", response.data.error.toString());
    //             return 'error';
    //         } else if(response.data.toString()=="invalid data"){
    //             Alert.alert("Failed!", "We are unable to find this user.");
    //             return 'failed';
    //         } else if(response.data.done=='yes') {
    //             return response.data.done;
    //         }
    //     } catch(error){
    //         Alert.alert('Oooops!', error.toString());
    //     }
    // }

    const handleForgotPassword = async (email)=>{
        return 'yes';
        try {
            let response = await axios.post(API_END_POINT+'forgot_password', {
                email: email
            });
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.toString()=="invalid data"){
                Alert.alert("Failed!", "We are unable to find this user.");
                return 'failed';
            } else if(response.data.done=='yes') {
                return response.data.done;
            }
        } catch(error){
            Alert.alert('Oooops!', error.toString());
        }
    }

    const handleUpdatePassword = async (password)=>{
        try {
            let response = await axios.post(API_END_POINT+'user/change-password', {
                password: password,
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                    return 'yes';
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const handlePunchout = async ()=>{
        try {
            let response = await axios.post(API_END_POINT+'attendance/checkout', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            return 'yes';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }
    const handlePunchIn = async ()=>{
        
            let response = await axios.post(API_END_POINT+'attendance/checkin', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response);
            return 'yes';
    }

    const handleProfileUpdate = async (first_name, last_name, phone)=>{
        try {
            let response = await axios.post(API_END_POINT+'user/change-profile', {first_name:first_name,last_name:last_name,phone:phone
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                    return 'yes';
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
        
    }
    const handleAddContact = async (first_name, last_name,email, phone)=>{
        try {
            let response = await axios.post(API_END_POINT+'addContact', {first_name:first_name,last_name:last_name,email:email,phone:phone
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                    return 'yes';
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
        
    }

    const handleContactUpdate = async (formatDate)=>{
        //console.log(formatDate);
        try {
            let response = await axios.post(API_END_POINT+'updateContact', formatDate, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                    return 'yes';
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
        
    }

    const handleUpdateContactQue = async (formatDate)=>{
        //console.log(formatDate);
        try {
            let response = await axios.post(API_END_POINT+'setQueuedContacts', formatDate, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                    return response.data.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
        
    }
    const handleUpdateContactLog = async (formatDate)=>{
        //console.log(formatDate);
        try {
            let response = await axios.post(API_END_POINT+'updateContactLog', formatDate, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                    return response.data.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
        
    }

    const updateLogs = async (callLogs)=>{
      
            let response = await axios.post(API_END_POINT+'updatelogs', {callLogs:callLogs}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
           console.log(response.data)
            
           
        
    }

    const fetchUserNotifications = async ()=>{
        // const obj = {'status':'yes','list':[
        //     {'id':11, 'message':'11 Task 2001 assigned to you by supervisor','read':false,'dated':'2022-02-19 10:10:00'},
        //     {'id':21, 'message':'21 You updated your profile','read':true,'dated':'2022-02-19 10:11:00'},
        //     {'id':31, 'message':'31 Your schedule has been updated by supervisor','read':false,'dated':'2022-02-19 10:11:00'},
        //     {'id':41, 'message':'41 Task 2001 assigned to you by supervisor','read':false,'dated':'2022-02-19 10:12:00'},
        //     {'id':51, 'message':'51 You updated your profile','read':true,'dated':'2022-02-19 10:13:00'},
        //     {'id':61, 'message':'61 Your schedule has been updated by supervisor','read':false,'dated':'2022-02-19 10:14:00'},
        //     {'id':71, 'message':'71 Task 2001 assigned to you by supervisor','read':false,'dated':'2022-02-19 10:15:00'},
        //     {'id':81, 'message':'81 You updated your profile','read':true,'dated':'2022-02-19 10:16:00'},
        //     {'id':91, 'message':'91 Your schedule has been updated by supervisor','read':false,'dated':'2022-02-19 10:17:00'},
        // ]};
        // return obj;
        try {
            let response = await axios.post(API_END_POINT+'user/notifications', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const fetchCategories = async ()=>{
        try {
            let response = await axios.get(API_END_POINT+'getmoduledatabyslug/sales-pipeline-stages', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }
    const fetchCallStatus = async ()=>{
        try {
            let response = await axios.get(API_END_POINT+'getmoduledatabyslug/call-status', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const fetchLearning = async ()=>{
        
        try {
            let response = await axios.post(API_END_POINT+'learning-management', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }

       
    }

    const fetchPiCounts = async (category,customFromDate,customToDate)=>{
        try {
            let response = await axios.post(API_END_POINT+'moduledata_count?type='+category+'&start_date='+customFromDate+'&end_date='+customToDate, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            return response.data;
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }

       
    }
    const fetchLineCount = async (category)=>{
       // console.log(category);
        try {
            let response = await axios.post(API_END_POINT+'pielabel_count?type='+category, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            return response.data;
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }

       
    }
    const fetchLineHistoryCount = async (category)=>{
       // console.log(category);
        try {
            let response = await axios.post(API_END_POINT+'history-label-data-count?type='+category, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            return response.data;
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }

       
    }

    const fetchAnnouncements = async ()=>{
        
        try {
            let response = await axios.post(API_END_POINT+'news', {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }

       
    }
    
    const fetchTasks = async (module,extra_field_26)=>{
        console.log(API_END_POINT+'crm/'+module+'?extra_field_26='+extra_field_26);
        try {
            let response = await axios.post(API_END_POINT+'crm/'+module+'?extra_field_26='+extra_field_26, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data.data);
            return response.data.data;
            
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const fetchData = async (module)=>{
        
            let response = await axios.get(API_END_POINT+'getmoduledatabyslug/'+module, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {

                return response.data.data;
            } else return 'error';
        
    }
    const fetchContactCountByDate = async (category,dated,status)=>{
        try {
            let response = await axios.post(API_END_POINT+'getcontactcountbydate?category='+category+'&status='+status, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data.data);
            return response.data.data;
            
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }
    const fetchQueuedContacts = async (category,dated,status)=>{
        try {
            let response = await axios.post(API_END_POINT+'getcontactbydate?category='+category+'&dated='+dated+'&status='+status, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data.data);
            return response.data.data;
            
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const fetchContactLog = async (id)=>{
        try {
            let response = await axios.post(API_END_POINT+'getcontactlog?id='+id, {
            }, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data.data);
            return response.data.data;
            
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }
    
    const fetchPost = async (id, type)=>{ 
    try {
        let data = id? {id:id} : {};
        let response = await axios.post(API_END_POINT+'task/viewdetail', data, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
        //console.log(response.data);
        if(response.data.error!==undefined){
            Alert.alert("Ooops!", response.data.error.toString());
            return 'error';
        } else if(response.data.status=='success') {
            return response.data.task;
        } else return 'error';
    } catch(error){
        Alert.alert('Oooops!', error.toString());
        return 'error';
    }
    }
    const fetchTask = async (id, type)=>{
        try {
            let data = id? {id:id} : {};
            let response = await axios.post(API_END_POINT+'task/viewdetail', data, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                return response.data.task;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const fetchEmployees = async ()=>{ 
        const obj = {
            'status':'yes',
            'employees':[
                {'id':'456789','position':'Accountant','user_name':'Leanne Graham','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Operation Manager','user_name':'Ervin Howell','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Purchase Manager','user_name':'Clementine Bauch','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Supervisor','user_name':'Patricia Lebsack','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Supervisor','user_name':'Chelsey Dietrich','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Kurtis Weissnat','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Nicholas Runolfsdottir','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Glenna Reichert','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Clementina DuBuque','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Kurtis DuBuque','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Patricia Clementine','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Ervin Bauch','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Leanne Howell','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
                {'id':'456789','position':'Employee','user_name':'Chelsey Reichert','photoURL':'https://api.lorem.space/image/face?w=50&h=50'},
            ]
        };
        return obj;
        try {
            let data = id? {ID:id} : {};
            let response = await axios.post(API_END_POINT+'con_orders', data, {headers: {Authorization : `Bearer ${loginUser.user.access_token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.done=='yes') {
                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const fetchChat = async (chat_user)=>{ 
        const obj = {
            'status':'yes',
            'chat':[
                {'id':211,'userId':'123456','message':'Hi', 'dated':'2022-03-06 18:15:36'},
                {'id':212,'userId':'123456','message':'How are you?', 'dated':'2022-03-06 18:16:36'},
                {'id':213,'userId':'456789','message':'Hello, yes, I am good', 'dated':'2022-03-06 18:17:36'},
                {'id':214,'userId':'456789','message':'how can I help you?', 'dated':'2022-03-06 18:18:36'},
                {'id':215,'userId':'123456','message':'actually I want a leave for tomorrow', 'dated':'2022-03-06 18:19:36'},
                {'id':216,'userId':'123456','message':'just submitted it, can you approve it?', 'dated':'2022-03-06 18:20:36'},
                {'id':217,'userId':'456789','message':'let me read your application', 'dated':'2022-03-06 18:20:36'},
                {'id':218,'userId':'456789','message':'just read it, approved', 'dated':'2022-03-06 18:21:36'},
                {'id':219,'userId':'123456','message':'many thanks', 'dated':'2022-03-06 18:22:36'},
                {'id':220,'userId':'123456','message':'regards', 'dated':'2022-03-06 18:23:36'},
                {'id':221,'userId':'456789','message':'welcome, my pleasure', 'dated':'2022-03-06 18:24:36'},
            ]
        };
        return obj;
        try {
            let data = id? {ID:id} : {};
            let response = await axios.post(API_END_POINT+'con_orders', data, {headers: {Authorization : `Bearer ${loginUser.user.access_token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.done=='yes') {
                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const handleSetRead = async (id, read)=>{
        //console.log(id, read);
        return 'yes';
        try {
            let response = await axios.post(API_END_POINT+'change_hours', {ID: id,order_hours: hours}, {headers: {Authorization : `Bearer ${loginUser.user.access_token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.done=='yes') {
                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }

    const getDaysInMonth= (month='', year='')=>{ // 1, 2022
        if(!month){
            let today = new Date();
            year = today.getFullYear();
            month = today.getMonth();
        } 
        let date = new Date(year, month, 1);
        let days = [];
        while (date.getMonth() === month) {
          days.push(new Date(date));
          date.setDate(date.getDate() + 1);
        }
        return days;
    }

    // const getHours= ()=>{ // 1, 23
    //     let hours = [];
    //     for (let index = 0; index < 24; index++) {
    //         let zero = '';
    //         if(index<10){
    //             zero='0';
    //         }
    //        hours[index] = zero+index+':00:00'; 
    //     }
    //     return hours;
    // }

     const getMyCalender= async (date)=>{ // 1, 2022
         try {
             let response = await axios.post(API_END_POINT+'shiftschedule',{dated:date}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
              return response.data;
           } else return 'error';
       } catch(error){
           Alert.alert('Oooops!', error.toString());
             return 'error';
       }
     }
     const handelProfile= async (month,year)=>{ // 1, 2022
         try {
             let response = await axios.post(API_END_POINT+'user/profile',{}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            // console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
              return response.data;
           } else return 'error';
       } catch(error){
           Alert.alert('Oooops!', error.toString());
             return 'error';
       }
     }
     const getMyPayroll= async (date)=>{ // 1, 2022
         try {
             let response = await axios.post(API_END_POINT+'user/payroll',{dated:date}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
              return response.data;
           } else return 'error';
       } catch(error){
           Alert.alert('Oooops!', error.toString());
             return 'error';
       }
     }

     const handlePostedComment= async (task_id,comment)=>{ // 1, 2022
        try {
            let response = await axios.post(API_END_POINT+'task/storeTaskComment',{task_id:task_id,comment:comment}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data);
           if(response.data.error!==undefined){
               Alert.alert("Ooops!", response.data.error.toString());
               return 'error';
           } else if(response.data.status=='success') {
             return response.data;
          } else return 'error';
      } catch(error){
          Alert.alert('Oooops!', error.toString());
            return 'error';
      }
    }
     const handleCheckinout_status= async ()=>{ // 1, 2022
        try {
            let response = await axios.post(API_END_POINT+'attendance/checkinout_status',{}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            return response.data;
        } catch(error){
            Alert.alert('Oooops!', error.toString());
                return 'error';
        }
    }

    const updateAcceptance = async (postId, type, response)=>{
        try {
            //console.log(checkboxState);
            let response = await axios.post(API_END_POINT+'task/changeacknowledgestatus', {task_id: postId,status: 'acknowledge'}, {headers: {Authorization : `Bearer ${loginUser.user.token}`}});
            //console.log(response.data);
            if(response.data.error!==undefined){
                Alert.alert("Ooops!", response.data.error.toString());
                return 'error';
            } else if(response.data.status=='success') {
                return response.data;
            } else return 'error';
        } catch(error){
            Alert.alert('Oooops!', error.toString());
            return 'error';
        }
    }
    
    const dateFormater= (dateString=null, dateFormat='short')=>{ //February 21, 2022  OR Fri,19 March 2021 09:00 AM
        let string = dateString? new Date(dateString) : new Date();
        let options = { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' };
        let final = dateFormat=='short'? 
                    (string.toLocaleString('en-us',{year: 'numeric', month: 'long', day: 'numeric'})) : 
                    (string.toLocaleString('en-us', options)+" "+string.toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'}));
        return final;
    }

    function handleLogout(){
        AsyncStorage.removeItem('user');
        //AsyncStorage.clear();
        dispatch({type: 'SET_EMPTY'});
    }

    


    return (
        <MyContext.Provider value={{
            user: loginUser.user,
            checked: loginUser.checked,
            logout: handleLogout,
            login: handleLogin,
            forgotPassword: handleForgotPassword,
            updatePassword: handleUpdatePassword,
            punchout: handlePunchout,
            updateProfile: handleProfileUpdate,
            addContact: handleAddContact,
            updateContact: handleContactUpdate,
            updateContactQue: handleUpdateContactQue,
            updateContactLog: handleUpdateContactLog,
            setLogs: updateLogs,
            getProfile: handelProfile,
            getNotifications: fetchUserNotifications,
            punchin: handlePunchIn,
            getTasks: fetchTasks,
            getData: fetchData,
            getContactCountByDate: fetchContactCountByDate,
            getQueuedContacts: fetchQueuedContacts,
            getContactLog: fetchContactLog,
            getLearning: fetchLearning,
            getAnnouncements: fetchAnnouncements,
            getCategories: fetchCategories,
            getCallStatus: fetchCallStatus,
            setRead: handleSetRead,
            daysInMonth: getDaysInMonth,
            formatDate: dateFormater,
            myCalender: getMyCalender,
            myPayroll: getMyPayroll,
            postComment: handlePostedComment,
            checkinout_status: handleCheckinout_status,
            getPost: fetchPost,
            getTask: fetchTask,
            setAcceptance: updateAcceptance,
            getEmployees: fetchEmployees,
            getChat: fetchChat,
            piCounts: fetchPiCounts,
            lineCount: fetchLineCount,
            lineHistoryCount: fetchLineHistoryCount,
        }}>
            {props.children}
        </MyContext.Provider>
    )
}

export default MyProvider;

const MyReducer = (state, action)=>{
    switch(action.type){
        case 'SET_USER': 
            return {user: action.payload, checked:true};
        case 'REGISTER_USER': 
            return {user: null, checked:true};
        case 'SET_EMPTY':
            return {checked:true, user:null};
        default:
            return state;
    }
}