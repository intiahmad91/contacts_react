import React, { useContext, useEffect, useState,useRef } from 'react';
import { View, Text, TouchableOpacity,ImageBackground, StyleSheet,Pressable, ScrollView, TextInput, Button, Linking,NativeEventEmitter, NativeModules,PermissionsAndroid   } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import MyContext from '../includes/MyContext';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import ImmediatePhoneCallModule from 'react-native-immediate-phone-call';
import DateTimePicker from '@react-native-community/datetimepicker';
import SweetAlert from 'react-native-sweet-alert';
import CallLog from 'react-native-call-log'
import Footer from './Footer';
const TaskDetail = ({ route,navigation }) => {
  const {updateContact,updateContactQue,updateContactLog} = useContext(MyContext);
  const scrollViewRef = useRef();
  const { item } = route.params;
  const [contactName, setContactName] = useState('');
  const [isFetchingData, setIsFetchingData] = useState(false);
  const [nextItem, setNextItem] = useState(null);
  //console.log(item);
  const [notes, setNotes] = useState('');
  const [event, setEvent] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [callLogFetched, setCallLogFetched] = useState(false);
  const { PhoneCallModule } = NativeModules;


  const isFocused = useIsFocused();

  const callLogEmitter = useRef(new NativeEventEmitter(NativeModules.CallLogListener));

  const isSubmitDisabled = () => {
    const requiredFields = Object.values(selectedOptions);
    const hasNullValue = requiredFields.includes(null);
    const isNotesEmpty = notes === null || notes.trim() === '';
  
    return hasNullValue || isNotesEmpty;
  };

  const [dateTime, setDateTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  // Event handler for DateTimePicker change
  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || dateTime;
    setShowPicker(Platform.OS === 'ios');
    setDateTime(currentDate);
  };
  
  const dropdownOptions = [
    { label: 'Leads', value: 'leads' },
    { label: 'Follow-ups', value: 'followUps' },
  ];

  const [selectedOptions, setSelectedOptions] = useState({
    leadStage: null,
    type: null,
    rooms: null,
    maids: null,
    status: null,
    purpose: null,
    financials: null,
    callstatus: null,
  });

  const [dropdowns, setDropdowns] = useState([
    { label: 'Select Lead Stage', value: 'leadStage', endpoint: '/2', items: [] },
    { label: 'Call Status', value: 'callstatus', endpoint: '/25', items: [] },
    { label: 'Select Type', value: 'type', endpoint: '/19', items: [] },
    { label: 'Select Rooms', value: 'rooms', endpoint: '/20', items: [] },
    { label: 'Select Maids', value: 'maids', endpoint: '/24', items: [] },
    { label: 'Select Status', value: 'status', endpoint: '/5', items: [] },
    { label: 'Select Purpose', value: 'purpose', endpoint: '/22', items: [] },
    { label: 'Select Financials', value: 'financials', endpoint: '/6', items: [] },
  ]);

  function getParsedDate(strDate){
    var strSplitDate = String(strDate).split(' ');
    var date = new Date(strSplitDate[0]);
    // alert(date);
    var dd = date.getDate();
    var mm = date.getMonth() + 1; //January is 0!

    var yyyy = date.getFullYear();
    if (dd < 10) {
        dd = '0' + dd;
    }
    if (mm < 10) {
        mm = '0' + mm;
    }
    date =  dd + "/" + mm + "/" + yyyy;
    return date.toString();
}



const fetchDataAndUpdate = async () => {
  try {
    setIsFetchingData(true); // Set loading state to true before making the request

    let allDataFetched = true; // Flag to track if all data is fetched successfully

    const updatedDropdowns = await Promise.all(
      dropdowns.map(async (dropdown) => {
        const data = await fetchData(dropdown.endpoint);
        if (!data || data.length === 0) {
          // If any dropdown data is missing, set the flag to false
          allDataFetched = false;
        }
        return { ...dropdown, items: data };
      })
    );

    // Set dropdowns only if all data is fetched successfully
    if (allDataFetched) {
      setDropdowns(updatedDropdowns);
    }

    if (isFocused && allDataFetched) {
      // Set selectedOptions and notes based on item only if all data is fetched successfully
      setSelectedOptions({
        leadStage: item.category,
        type: typeof item.extra_field_20 === 'string' ? parseInt(item.extra_field_20.trim(), 10) : null,
        rooms: typeof item.extra_field_21 === 'string' ? parseInt(item.extra_field_21.trim(), 10) : null,
        maids: typeof item.extra_field_22 === 'string' ? parseInt(item.extra_field_22.trim(), 10) : null,
        status: typeof item.extra_field_18 === 'string' ? parseInt(item.extra_field_18.trim(), 10) : null,
        purpose: typeof item.extra_field_24 === 'string' ? parseInt(item.extra_field_24.trim(), 10) : null,
        financials: typeof item.extra_field_25 === 'string' ? parseInt(item.extra_field_25.trim(), 10) : null,
        callstatus: typeof item.extra_field_26 === 'string' ? parseInt(item.extra_field_26.trim(), 10) : null,
      });
      // Trim the notes if it's a string
      setNotes(typeof item.description === 'string' ? item.description.trim() : '');
      setEvent(typeof item.extra_field_19 === 'string' ? item.extra_field_19.trim() : '');
      setEventDate(typeof item.extra_field_23 === 'string' ? item.extra_field_23.trim() : '');
    }

    // Set notes based on item description
    setNotes(item.description);
  } catch (error) {
    console.error('Error fetching dropdown data:', error);
  } finally {
    setIsFetchingData(false); // Set loading state back to false after the request is completed
  }
};

useEffect(() => {
  
  fetchDataAndUpdate();
  handleSetQue();
}, [isFocused,item]);





useEffect(() => {
  const requestCallLogPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
        {
          title: 'Call Log',
          message: 'Access your call logs',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
       // console.log('Call Log permission granted');
        fetchCallLogs(); // Fetch call logs if permission is granted
      } else {
        console.log('Call Log permission denied');
      }
    } catch (error) {
      console.error('Error requesting call log permission:', error);
    }
  };

  if (isFocused) {
    
    requestCallLogPermission();
  }

  const callLogChangeListener = callLogEmitter.current.addListener('CallLogChange', (log) => {
    console.log('Call log changed:', log);
    if (log.action === CallLog.CallsEnded) {
      // Call log action is "CallsEnded", fetch call logs
      fetchCallLogs();
    }
  });

  return () => {
    callLogChangeListener.remove();
  };
}, [isFocused]);

const handlePressablePress = async () => {
  try {
    navigation.navigate('TaskDetail', { item: nextItem });
    await fetchDataAndUpdate();
    scrollViewRef.current.scrollTo({ y: 0, animated: true });
  } catch (error) {
    console.error('Error handling pressable press:', error);
  }
};

const fetchCallLogs = async () => {
  try {
    // Fetch call logs
    const callLogs = await CallLog.load(1); // Load call logs
    //console.log('Call logs:', callLogs);
    // Process the call logs as needed
  } catch (error) {
    console.error('Error fetching call logs:', error);
  }
};

function findLatestRecord(phoneNumber, records) {
  // Filter records for the provided phone number
  const filteredRecords = records.filter(record => record.phoneNumber === phoneNumber);
  
  // Sort filtered records by timestamp in descending order
  filteredRecords.sort((a, b) => b.timestamp - a.timestamp);
  
  // Return the first record (latest record) if available, otherwise return null
  return filteredRecords.length > 0 ? filteredRecords[0] : null;
}

const fetchData = async (endpoint) => {
  try {
    // Check if the request object exists in AsyncStorage
    const localStorageKey = `request_${endpoint}`;
    const cachedData = await AsyncStorage.getItem(localStorageKey);

    if (cachedData) {
      // If the data exists in AsyncStorage, parse and return it
      return JSON.parse(cachedData);
    }

    // If the data doesn't exist in AsyncStorage, make the request
    const response = await fetch(`http://127.0.0.1:8000/api/getmoduledatabyid${endpoint}`);

    if (!response.ok) {
      // If the response is not OK (status code is not 200), throw an error
      return [];
    }

    const data = await response.json();

    if (data.status === 'success') {
      // If the data status is 'success', save it to AsyncStorage and return the data
      await AsyncStorage.setItem(localStorageKey, JSON.stringify(data.data));
      return data.data;
    } else {
      // If the data status is not 'success', log an error
      console.error('Error fetching data:', data.error);
      return [];
    }
  } catch (error) {
    // If an error occurs during the request (e.g., network error), handle it here
    console.error('Error fetching data:', error);
    return [];
  } 
};

  const handleDropdownChange = (value, key) => {
    setSelectedOptions((prevState) => ({ ...prevState, [key]: value }));
  };

  

  const handlePhoneCallPress = async () => {
    try {
        // Update contact queue information
        const postData = { id: item.id };

        // Extract and format phone number
        const phoneNumber = scientificToRegular(item.extra_field_4);
        let formattedPhoneNumber = phoneNumber.trim(); // Remove any leading or trailing whitespace
    
        // Check if the phone number starts with '+', if not, add it
        if (!formattedPhoneNumber.startsWith('+')) {
            // Assuming the phone number is in international format without country code
            // You may need to adjust this logic based on your requirements
            formattedPhoneNumber = `+${formattedPhoneNumber}`;
        }
        
        // Set contact name (assuming item.title and item.extra_field_1 are defined)
        const contactName = `${item.title} ${item.extra_field_1}`;

        // Call the function to make the phone call
        ImmediatePhoneCallModule.immediatePhoneCall(formattedPhoneNumber);

    } catch (error) {
        console.error("Error occurred while handling phone call press:", error);
        // Handle the error gracefully, such as displaying an error message to the user
    }
};

const scientificToRegular = (scientificNumber) => {
  // Convert scientific notation to a regular number
  const regularNumber = parseFloat(scientificNumber);
  // Convert the regular number to a string
  const regularString = regularNumber.toString();
  return regularString;
};
  const convertFormat = (input) => {
    if (!Array.isArray(input)) {
      console.error('Data is not an array:', input);
      return [];
    }
  
    return input.map((item) => ({
      label: item.name,
      value: item.id,
    }));
  };

  const handleWhatsAppPress = async () => {
    let whatsappNumber = scientificToRegular(item.extra_field_4);
    if (!whatsappNumber.startsWith('+')) {
      whatsappNumber = '+' + whatsappNumber;
    }
    const whatsappUrl = `whatsapp://send?phone=${whatsappNumber}`;
  
   // try {
      const canOpen = await Linking.canOpenURL(whatsappUrl);
      //if (canOpen) {
        await Linking.openURL(whatsappUrl);
      //} else {
        //console.error("WhatsApp is not installed or supported");
      //}
    //} catch (error) {
     // console.error("Error opening WhatsApp:", error);
   // }
  };

  const handleFormSubmit = async () => {
   // console.log(selectedOptions);
    try {
      const postData = {
        id: item.id,
        leadStage: selectedOptions.leadStage,
        type: selectedOptions.type,
        rooms: selectedOptions.rooms,
        maids: selectedOptions.maids,
        status: selectedOptions.status,
        purpose: selectedOptions.purpose,
        financials: selectedOptions.financials,
        event: event,
        eventDate: eventDate,
        eventTime: eventTime,
        notes: notes,
        callstatus: selectedOptions.callstatus,
      };
      
      const response = await updateContact(postData);

      if (response=='yes') {
          SweetAlert.showAlertWithOptions({
            title: 'Success!',
            subTitle: 'Data submitted successfully',
            confirmButtonTitle: 'OK',
            confirmButtonColor: '#009688',
            otherButtonTitle: 'Cancel',
            style: 'success',
            cancellable: true,
          });
      } else {
        console.error('Failed to submit data:', response.status, response.statusText);
      }
    } catch (error) {
      console.error('Error submitting data:', error);
    }
  };

  const handleSetQue = async () => {
    try {
      const postData = {
        id: item.id,
      };
      const response = await updateContactQue(postData);
      if(response != ''){
        setNextItem(response);
      }
    } catch (error) {
      console.error('Error submitting data:', error);
    }
  };

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || selectedDate;
    setShowDatePicker(Platform.OS === 'ios'); // Hide date picker
    setSelectedDate(currentDate); // Update selected date
    setEventDate(formatDate(currentDate)); // Format and update event date
  };
  
  const onChangeTime = (event, selectedTime) => {
    const currentTime = selectedTime || selectedTime;
    setShowTimePicker(Platform.OS === 'ios'); // Hide time picker
    setSelectedTime(currentTime); // Update selected time
    setEventTime(formatTime(currentTime)); // Format and update event time
  };

  const handleInputChange = (text) => {
    setEventDate(formatEventDate(text));
  };

  const formatEventDate = (input) => {
    // Remove non-numeric characters
    const cleaned = input.replace(/\D/g, '');
    // Apply mask: dd-mm-yyyy
    const match = cleaned.match(/^(\d{0,4})(\d{0,2})(\d{0,2})$/);
    if (match) {
      const formatted = match.slice(1).filter(Boolean).join('-');
      return formatted;
    }
    return '';
  };

  const formatDate = (date) => {
    // Format the date as dd/mm/yyyy
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = date.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };
  
  const formatTime = (time) => {
    // Format the time as hh:mm AM/PM
    let hours = time.getHours();
    let minutes = time.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // Handle midnight (00:00)
    minutes = minutes < 10 ? '0' + minutes : minutes;
    const formattedTime = hours + ':' + minutes + ' ' + ampm;
    return formattedTime;
  };



  return (
    <View style={{ flex: 1 }}>
    <ScrollView ref={scrollViewRef}>
      <View style = {styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
        </ImageBackground>
        <Text style={styles.headerTitle}>{item.title} {item.extra_field_1}</Text>
        <Text style={styles.headerPhone}>{item.extra_field_4}</Text>
      </View>
      <View style = {styles.pagecontent}>
      <View style={styles.onlyForMobile}>

        <View style={styles.mobileBtnSet}>
          <TouchableOpacity onPress={handlePhoneCallPress}>
            <View style={[styles.icnbox, styles.phoneIcon]}>
              <FontAwesome name="phone" size={18} color="#fff" />
            </View>
            <Text style={styles.phoneIconText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleWhatsAppPress}>
            <View style={[styles.icnbox, styles.whatsappIcon]} >
              <FontAwesome name="whatsapp" size={18} color="#fff" />
            </View>
            <Text style={styles.whatsappIconText}>Whatsapp</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleSetQue}>
            <View style={[styles.icnbox, styles.phoneIcon]}>
              <FontAwesome name="inbox" size={18} color="#fff" />
            </View>
            <Text style={styles.phoneIconText}>{'Message'}</Text>
          </TouchableOpacity>

          
        </View>

        <Text style={styles.tx13}></Text>

        <View style={styles.formContainer}>
        <View>
  {[...Array(Math.ceil(dropdowns.length / 2))].map((_, rowIndex) => (
    <View key={rowIndex} style={styles.formRow}>
      {/* First dropdown */}
      <View style={[styles.formGroup, { flex: 1 }]}>
        {dropdowns[rowIndex * 2] && (
          <RNPickerSelect
            placeholder={{ label: dropdowns[rowIndex * 2].label, value: null }}
            items={dropdowns[rowIndex * 2].items || []}
            onValueChange={(value) => handleDropdownChange(value, dropdowns[rowIndex * 2].value)}
            value={selectedOptions[dropdowns[rowIndex * 2].value]}
            style={{
              inputIOS: styles.picker,
              inputAndroid: styles.picker,
              viewContainer: styles.pickerContainer,
              iconContainer: {
                top: 10,
                right: 12,
              },
            }}
            useNativeAndroidPickerStyle={false}
            fixAndroidTouchableBug={true}
          />
        )}
      </View>
      {/* Second dropdown, if available */}
      <View style={[styles.formGroup, { flex: 1 }]}>
        {dropdowns[rowIndex * 2 + 1] && (
          <RNPickerSelect
            placeholder={{ label: dropdowns[rowIndex * 2 + 1].label, value: null }}
            items={dropdowns[rowIndex * 2 + 1].items || []}
            onValueChange={(value) => handleDropdownChange(value, dropdowns[rowIndex * 2 + 1].value)}
            value={selectedOptions[dropdowns[rowIndex * 2 + 1].value]}
            style={{
              inputIOS: styles.picker,
              inputAndroid: styles.picker,
              viewContainer: styles.pickerContainer,
              iconContainer: {
                top: 10,
                right: 12,
              },
            }}
            useNativeAndroidPickerStyle={false}
            fixAndroidTouchableBug={true}
          />
        )}
      </View>
    </View>
  ))}
</View>

<View style={styles.formRow}>
  <View style={[styles.formGroup, { flex: 1 }]}>
    <TextInput
      style={[styles.input, { color: '#000' }]}
      placeholder="Event Name"
      placeholderTextColor="#000"
      value={event}
      onChangeText={(text) => setEvent(text)}
    />
  </View>
</View>

{/* Event Date and Event Time */}
<View style={[styles.formRow, { marginLeft: 90 }]}>
  <View style={[styles.formGroup, { flex: 1 }]}>
    <TouchableOpacity onPress={() => setShowDatePicker(true)}>
      <Text style={[styles.label, { color: '#000' }]}>Event Date: {eventDate}</Text>
    </TouchableOpacity>
    {showDatePicker && (
      <DateTimePicker
        value={selectedDate}
        mode="date"
        display="default"
        onChange={onChangeDate}
      />
    )}
  </View>
  <View style={[styles.formGroup, { flex: 1 }]}>
    <TouchableOpacity onPress={() => setShowTimePicker(true)}>
      <Text style={[styles.label, { color: '#000' }]}>Event Time: {eventTime}</Text>
    </TouchableOpacity>
    {showTimePicker && (
      <DateTimePicker
        value={selectedTime}
        mode="time"
        display="default"
        onChange={onChangeTime}
      />
    )}
  </View>
</View>

<View style={styles.formRow}>
  <View style={[styles.formGroup, { flex: 1 }]}>
    <TextInput
      multiline={true}
      numberOfLines={12}
      placeholder="Notes"
      placeholderTextColor="#000"
      style={[styles.textarea, { color: '#000' }]}
      value={notes}
      onChangeText={(text) => setNotes(text)}
    />
  </View>
</View>

          <View style={styles.buttonGroup}>
            <Button title="Submit" color="#009688" onPress={handleFormSubmit} />
          </View>
          {nextItem && !isFetchingData ? (
            <Pressable
              onPress={() => {
                handlePressablePress(nextItem);
              }}
              style={styles.pressable}
            >
              <View style={styles.itemContainer}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{nextItem.title.charAt(0)}</Text>
                </View>
                <View>
                  <Text style={styles.contactName}>{nextItem.title} {nextItem.extra_field_1}</Text>
                  <Text style={styles.contactNumber}>{getParsedDate(nextItem.created_at)}</Text>
                </View>
                <View style={styles.closeicon}>
                  <Text style={styles.categoryLabel}>{nextItem.category_name.title}</Text>
                  <FontAwesome style={styles.phoneIcon} name="phone" />
                </View>
              </View>
            </Pressable>
          ) : null}
        </View>

      </View>
      </View>
    </ScrollView>
    <Footer route={route} navigation={navigation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6f9',
  },
  onlyForMobile: {
    padding: 0,
  },
  avatarContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 70,
    backgroundColor: '#009688',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pagecontent:{
    paddingLeft:10,
    paddingRight:5,
    marginBottom:100,
    position:'relative',
    zIndex:10,
    width:'100%'
  },
  closeicon:{
    position:'absolute',
    top: 28,
    right: 15,
},
  avatarInitial: {
    color: '#fff',
    fontSize: 30,
  },
  contactName: {
    fontSize: 30,
    marginVertical: 5,
  },
  mobileBtnSet: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    marginTop:10
  },
  pageHeader: {
    position: 'absolute',
    background: '#009688',
    backgroundColor: '#009688',
    paddingBottom: 0,
    width: '100%',
    height:80
  },
  headerTitle:{
    width: '100%',
    textAlign:'center',
    fontFamily: 'Sofia Pro',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 25,
    lineHeight: 40,
    color: '#009688'
  },
  headerPhone:{
    width: '100%',
    textAlign:'center',
    fontFamily: 'Sofia Pro',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: 18,
    lineHeight: 40,
  },
  icnbox: {
    width: 53,
    height: 53,
    borderRadius: 35,
    backgroundColor: '#808080',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneIcon: {
    backgroundColor: '#009688',
  },
  whatsappIcon: {
    backgroundColor: '#25D366',
  },
  phoneIconText: {
    textAlign: 'center',
    marginTop: 5,
    color: '#009688',
    fontSize: 12,
  },
  whatsappIconText: {
    textAlign: 'center',
    marginTop: 5,
    color: '#25D366',
    fontSize: 12,
  },
  tx13: {
    fontSize: 13,
    marginBottom: 0,
  },
  hr: {
    borderBottomWidth: 1,
    marginVertical: 20,
  },
  form: {},
  formGroup: {
    marginBottom: 5,
  },
  picker: {
    fontSize: 12,
    color: '#333',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    marginBottom: 5,
  },
  textarea: {
    height: 120,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#000',
  },
  buttonGroup: {
    marginTop: 15,
    marginBottom: 35,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#009688',
    borderRadius:10,
    marginBottom:15
  },
  
  contactName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  
  contactNumber: {
    fontSize: 14,
    color: '#555',
  },
  
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
    backgroundColor: '#009688',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  
  
  pickerContainer: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 5,
  },
  picker: {
    fontSize: 12,
    color: '#333',
  },
 

  form: {
    marginBottom: 20,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  formGroup: {
    flex: 1,
    marginRight: 5,
  },
  input: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#000',
    textAlign:'center'
  },

  pickerContainer: {
    borderRadius: 10,
    paddingHorizontal: 10,
  },

  picker: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#000',
    width: 200, // Adjust width as needed
    textAlign:'center'
  },
  pageHeader: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  
});

const pickerStyles = {
  inputIOS: {
    ...styles.input,
    // Additional styles for picker input
  },
  inputAndroid: {
    ...styles.input,
    // Additional styles for picker input on Android
  },
  viewContainer: {
    ...styles.pickerContainer,
    // Additional styles for picker container
  },
};

export default TaskDetail;
