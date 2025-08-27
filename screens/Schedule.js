import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  ImageBackground,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  ScrollView,
  Pressable,
  Button,
} from "react-native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import MyContext from "../includes/MyContext";
import MyInput from "../includes/MyInput";
import Footer from './Footer';
const Schedule = ({ route, navigation }) => {
  const {
    daysInMonth,
    myCalender,
    hUpdateCloseDate,
    hours,
    availableDays,
    updateAvailableDays,
    getTasks,
  } = useContext(MyContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalAvailableVisible, setModalAvailableVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState("");
  const [currentD, setCurrentD] = useState("");
  const [currentDay, setCurrentDay] = useState("");
  const [currentMonth, setCurrentMonth] = useState("");
  const [Calendar, setCalendar] = useState([]);
  const [duties, setduties] = useState([]);

  const [allTasks, setAllTasks] = useState(null);

  const [closeMsg, setCloseMsg] = useState(null);
  const [closedDate, setClosedDate] = useState(null);
  const [Month, setMonth] = useState(new Date());
  const [checkboxState, setCheckboxState] = useState(false);
  const [checkboxDayState, setcheckboxDayState] = useState({
    Sun: false,
    Mon: false,
    Tue: false,
    Wed: false,
    Thu: false,
    Fri: false,
    Sat: false,
  });
  const [checkboxAllDayState, setcheckboxAllDayState] = useState({
    Sun: false,
    Mon: false,
    Tue: false,
    Wed: false,
    Thu: false,
    Fri: false,
    Sat: false,
  });
  const [Status, setStatus] = useState(null);
  const [msgValid, setMsgValid] = useState(null);
  const [send, setSend] = useState(true);
  const [sendButton, setSendButton] = useState(true);
  const [totalHours, setTotalHours] = useState([]);
  const [inputs, setInputs] = useState([
    { key: "", value: "", day: "", type: "" },
  ]);
  const [inputsEnd, setInputsEnd] = useState([
    { key: "", value: "", day: "", type: "" },
  ]);
  const [weekDays, setWeekDays] = useState([
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ]);

  useEffect(() => {
    //getDateSchedule();
    getCalendar();
    //fetchHours();
  }, []);

  //console.log(checkboxDayState[0]['Fri']);

  const fetchHours = async () => {
    let dat = await hours();
    setTotalHours(dat);
  };

  const getMyTasks = async ()=>{
    let tasks = await getTasks('tasks');
    //console.log(tasks);
    if(tasks!='error') setAllTasks(tasks);
  }

  const getDateSchedule = async (date)=>{
    //console.log(date);
    let myduties = await myCalender(date);
    console.log(myduties);
    if(myduties!='error') setduties(myduties);
    //console.log(duties.message);
  }

const updateRead = async (id, read)=>{
        await setRead(id, !read);
        let upNotify = allTasks;
        let f = upNotify.list.findIndex(item=> item.id==id);
        upNotify.list[f].read = !read;
        setAllTasks(upNotify);
        setUnread(new Date().getTime());
        navigation.navigate('Task', {'postId':id, 'type':'my tasks'});
    }

    const getCalendar = async () => {
      try {
        let days = await daysInMonth(Month.getMonth(), Month.getFullYear());
        const monthYearString = `${Month.getMonth() + 1},${Month.getFullYear()}`;
        let myduties = await myCalender(monthYearString);
        
        // Check if myduties is not 'error' before setting duties
        if (myduties !== 'error') {
          setduties(myduties.data);
    
          // Wait for duties to be set before proceeding
          let start = days[0].getDay();
          let daysArr = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
          let months = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ];
          let full_days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ];
          let rows_count = 7;
          let cols_count = 7;
          let content = "-";
          let fulldate = "-";
    
          let rows = [];
          let a = 0;
          const { height, width } = Dimensions.get("screen");
    
          for (let i = 0; i < rows_count; i++) {
            let cols = [];
            for (let j = 0; j < cols_count; j++) {
              let curdate = "";
              let curDay = "";
              let curD = "";
              let curMonth = "";
              let curMonthS = "";
              let index = "";
              let dated = "";
              let mydata = null;
              if ((i == 1 && j >= start) || (i > 1 && a < days.length)) {
                content =
                  days[a].getDate() <= 9
                    ? "0" + days[a].getDate()
                    : days[a].getDate();
                curdate =
                  full_days[days[a].getDay()] +
                  ", " +
                  content +
                  " " +
                  months[days[a].getMonth()] +
                  " " +
                  days[a].getFullYear();
                curDay = full_days[days[a].getDay()];
                if (
                  days[a].getDate() == 1 ||
                  days[a].getDate() == 21 ||
                  days[a].getDate() == 31
                ) {
                  curD = content + "st";
                } else if (days[a].getDate() == 2 || days[a].getDate() == 22) {
                  curD = content + "nd";
                } else if (days[a].getDate() == 3 || days[a].getDate() == 23) {
                  curD = content + "rd";
                } else {
                  curD = content + "th";
                }
                curMonth = months[days[a].getMonth()];
    
                curMonthS =
                  days[a].getMonth() + 1 <= 9
                    ? "0" + (days[a].getMonth() + 1)
                    : days[a].getMonth() + 1;
                dated = days[a].getFullYear() + "-" + curMonthS + "-" + content;
    
                fulldate = days[a];

                // console.log(mydata);
    
                a++;
              } else {
                content = "";
                fulldate = "";
              }
    
              cols[j] = (
                <View
                  key={j}
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: (width - 50) / 7,
                    height: i === 0 ? 40 : (height - 400) / 7,
                    margin: 1,
                    backgroundColor: (content && i > 0) || i === 0 ? "#fff" : "#ccc",
                    // Highlight the date if it matches with the duties
                    borderColor: myduties.data.some(duty => duty.extra_field_23 === dated) ? "red" : "transparent",
                    borderWidth: myduties.data.some(duty => duty.extra_field_23 === dated) ? 2 : 0,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      getDateSchedule(dated);
                    }}
                  >
                    <Text
                      style={{ fontWeight: "bold", color: mydata ? "red" : "#777" }}
                    >
                      {i === 0 ? daysArr[j] : content}
                    </Text>
                  </TouchableOpacity>
                  {/* Show message if there's any duty for the current date */}
                  {myduties.data.map((duty, index) => {
                    if (duty.extra_field_23 === dated) {
                      return (
                        <TouchableOpacity key={index} onPress={() => {
                          // Perform action when duty message is pressed
                          console.log(duty.extra_field_19);
                        }}>
                          <Text style={{ color: "red", fontSize: 10 }}>
                            {duty.extra_field_19}
                          </Text>
                        </TouchableOpacity>
                      );
                    }
                  })}
                </View>
              );
            }
            rows[i] = (
              <View key={i} style={{ flexDirection: "row", backgroundColor: "#eee" }}>
                {cols}
              </View>
            );
          }
    
          setCalendar(rows);
        }
      } catch (error) {
        console.error("Error fetching calendar:", error);
      }
    };
    

  return (
    <>
     <ScrollView>
      <View style={styles.container}>
            <View style = {styles.pageHeader}>      
                <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
                </ImageBackground>
                {Calendar.length > 0 ? (
                  null
                ) : (
                  <ActivityIndicator size="large" color="#fff" />
                )}
            </View>
            

        <View style={styles.pagecontent}>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-evenly",
              marginBottom: 10,
              marginTop:10
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setMonth(new Date(Month.setMonth(Month.getMonth() - 1, 1)));
                getCalendar();
              }}
            >
              <FontAwesome
                style={{ color: "#000" }}
                size={25}
                name="angle-double-left"
              />
            </TouchableOpacity>
            <Text style={{ color: "#000",fontWeight:'bold' }}>
              {Month.toLocaleDateString("en-us", {
                month: "long",
                year: "numeric",
              })}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setMonth(new Date(Month.setMonth(Month.getMonth() + 1, 1)));
                getCalendar();
              }}
            >
              <FontAwesome
                style={{ color: "#000" }}
                size={25}
                name="angle-double-right"
              />
            </TouchableOpacity>
          </View>
          {Calendar.length > 0 ? (
            <View style={{}}>{Calendar}</View>
          ) : (
           null
          )}

           
 <View style={{width:'100%',marginBottom:50}}>
           <FlatList
               data={duties}
               ListEmptyComponent={()=>(
                   <View style = {styles.items}>
                       <Text style={{color:'#000'}}>No duties to show</Text>
                   </View>
               )}
               renderItem={({item})=>(
                <Pressable onPress={() => navigation.navigate('TaskDetail', { item })}>
                       <View style = {{...styles.items}}>
                           <View style={styles.lefticon}>
                               <FontAwesome style={{fontSize:25,color:item.read?"#0250D8":"#0250D8"}} name={"calendar"} />
                           </View>
                           <Text style={{fontWeight: 'bold',width:'92%',color:'#000',fontFamily: 'Sofia Pro',left:40}}>{item.title} {item.extra_field_1} ({item.extra_field_19})</Text>
                           <View style={{top:0}}>
                           <FontAwesome style={{color:item.read?"#000":"#bbb",left:40,top:0}} name="map" />
                           <Text style={{fontSize:9,color:'#000',fontFamily: 'Sofia Pro',left:60,top:0,position:'absolute' }}>{item.date}</Text>
                           </View>

                           <View style={styles.closeicon}>
                               <FontAwesome style={{fontWeight: 'normal',fontSize:20,color:item.read?"#0250D8":"#0250D8"}} name={"chevron-right"} />
                           </View>
                       </View>
                       </Pressable>
               )}
               keyExtractor={(item,index) => item.id}
           />
           </View>
          

       
        </View>
       
      </View>
      </ScrollView>
      <Footer route={route} navigation={navigation} />
    </>
  );
};

export default Schedule;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f6f9",
    width: "100%"
    
  },
  row: {
    flexDirection: "row",
  },
  marginLeft: {
    paddingLeft: 160,
  },
  bouncy: {
    paddingLeft: 20,
  },
  pagecontentduties:{
    marginLeft:20,
    marginRight:20,
    marginBottom:40,
    position:'relative',
    zIndex:10,
    width:'90%'
  },
  lefticon:{
    position: 'absolute',
    background: '#0250D8',
    width: 48,
    height: 48,
    left: 20,
    top: 28,
  },
  curdatestyle: {
    paddingLeft: 10,
  },
  closeMsg:{
    borderColor:'red',
  },
  formGroup: {
    paddingTop: 20,
  },
  textcenter: {
    textAlign: "center",
  },
  marginT: {
    position: "absolute",
    marginTop: 5,
  },
  headingbox: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
    paddingLeft: 20,
    paddingRight: 20,
  },
  pageHeader: {
    backgroundColor: "#0250d7",
    width: "100%",
    height: 0,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  bgimage: {
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
    height: 350,
    width: "100%",
  },

  formfield: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },
  input: {
    paddingTop: 6,
    paddingBottom: 6,
    paddingRight: 20,
    paddingLeft: 20,
    width: "65%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  formbtn: {
    backgroundColor: "#4caf50",
    color: "#fff",
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 9,
    paddingBottom: 9,
    width: "35%",
    borderRadius: 5,
    flexDirection: "row",
  },
  icon: {
    color: "#fff",
    marginTop: 8,
  },
  userdashinfo: {
    width: "100%",
    marginTop: 40,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  pagecontent: {
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 50,
    position: "relative",
    flexDirection: "row",
    flexWrap: "wrap",
    zIndex: 10,
  },
  h3: {
    fontSize: 18,
    color: "#333",
    fontWeight: "bold",
    textAlign: "center",
  },
  topbtn: {
    backgroundColor: "#4caf50",
    color: "#fff",
    paddingLeft: 25,
    paddingRight: 25,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    borderRadius: 5,
  },
  linktext: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  linkicon: {
    color: "#fff",
    fontSize: 22,
    marginRight: 5,
  },

  projectsbox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    shadowColor: "#444",
    shadowOpacity: 0.3,
    shadowRadius: 1,
    elevation: 10,
    width: "100%",
  },

  inputsContainer: {
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "lightgray",
  },

  projectHead: {
    flexDirection: "row",
    justifyContent: "flex-start",
    borderBottomWidth: 1,
    borderColor: "#eee",
    paddingBottom: 8,
    marginBottom: 8,
  },
  projectTitle: {
    color: "#0176c6",
    fontSize: 24,
    alignSelf: "flex-start",
  },
  droplinks: {
    backgroundColor: "#eee",
    color: "#555",
    alignSelf: "flex-end",
    width: 30,
    height: 30,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 20,
  },
  dropicon: {
    color: "#777",
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 30,
  },

  userimg: {
    alignItems: "center",
    marginBottom: 15,
  },
  avatar: {
    width: 120,
    height: 120,
  },

  userdata: {
    alignItems: "center",
  },

  userwrap: {
    marginbottom: 10,
  },

  payinfo: {
    flex: 1,
  },
  editlink: {
    alignItems: "flex-start",
    marginTop: 5,
  },

  textleft: {
    color: "#000",
    width: "35%",
    paddingRight: 10,
  },
  textright: {
    color: "#515151",
    width: "65%",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0074c1",
  },

  subtext: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },
  boldtext: {
    fontWeight: "700",
  },
  totalbox: {
    backgroundColor: "#0074c1",
    padding: 10,
  },
  totaltext: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  projectinfo: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  servleft: {
    color: "#000",
    width: "40%",
    paddingRight: 10,
    fontWeight: "600",
  },
  servright: {
    color: "#515151",
    width: "60%",
  },

  pending: {
    color: "#ffc107",
  },

  paid: {
    color: "#00c92b",
  },

  edittxt: {
    color: "#fff",
    fontSize: 16,
    backgroundColor: "#0250d7",
    borderRadius: 5,
    alignItems: "center",
    textAlign: "center",
    lineHeight: 24,
    paddingLeft: 10,
    paddingRight: 10,
  },

  icon2: {
    color: "#909090",
    marginRight: 8,
    fontSize: 16,
  },
  text: {
    color: "#0250d7",
    fontSize: 14,
  },
  h5: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
  userbuttons: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },

  darkbtn: {
    backgroundColor: "#0250d7",
    color: "#fff",
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 10,
    paddingBottom: 10,
    marginRight: 10,
    marginTop: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    borderRadius: 5,
    shadowColor: "#0250d7",
    shadowOpacity: 0.7,
    shadowRadius: 2,
    elevation: 8,
  },
  btnicon: {
    color: "#0250d7",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },
  btniconred: {
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },

  prolink: {
    color: "#1783ca",
  },

  modalbox: {
    marginBottom: 30,
  },
  modalTitle: {
    fontSize: 24,
    color: "#0071c4",
  },
  modalcontent:{
    padding:30,
    paddingTop:100
  },

  buttonClose: {
    backgroundColor: "#f4543c",
    position: "absolute",
    right: 0,
    padding: 10,
    width: 36,
    height: 36,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonMinus: {
    backgroundColor: "#f4543c",
    position: "absolute",
    right: 0,
    top: 30,
    padding: 5,
    width: 26,
    height: 26,
    borderRadius: 30,
  },
  closeicon:{
    position:'absolute',
    top: 28,
    right: 15,
},
  modalText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },
  modalText2: {
    fontSize: 18,
    color: "#666",
    marginBottom: 30,
  },

  modalTitle: {
    fontSize: 24,
    color: "#0071c4",
  },

  infobox: {
    backgroundColor: "#fff3cd",
    padding: 15,
    borderRadius: 5,
    marginTop: 40,
    marginBottom: 15,
  },

  infotext: {
    color: "#856404",
    fontSize: 16,
    fontWeight: "700",
  },
  formbox: {
    marginTop: 20,
  },

  formfield: {
    flexDirection: "row",
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
  },

  input: {
    paddingTop: 6,
    paddingBottom: 6,
    paddingRight: 10,
    paddingLeft: 10,
    width: "100%",
  },

  selectcontrol: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 5,
  },
  selectHours: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 5,
  },
  items:{
    padding: 25,
    backgroundColor:'#fff',
    marginBottom:10,
    position:'relative',
    borderRadius:10,
    height:76
   
},
});
