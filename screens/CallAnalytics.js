// App.js
import React, { useContext, useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Dimensions, Image, Pressable, Modal, TouchableOpacity, TextInput, Button } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Footer from './Footer';
import MyContext from '../includes/MyContext';
import { useIsFocused } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import RNPickerSelect from 'react-native-picker-select';


const data = {
  labels: ["Mar 2024", "Apr 2024", "May 2024"],
  datasets: [
    {
      data: [150, 350, 300],
      color: (opacity = 1) => `rgba(0, 255, 0, ${opacity})`, // Green for Incoming
      strokeWidth: 2
    },
    {
      data: [300, 400, 350],
      color: (opacity = 1) => `rgba(255, 165, 0, ${opacity})`, // Orange for Outgoing
      strokeWidth: 2
    },
    {
      data: [50, 70, 60],
      color: (opacity = 1) => `rgba(255, 0, 0, ${opacity})`, // Red for Missed
      strokeWidth: 2
    },
    {
      data: [20, 30, 25],
      color: (opacity = 1) => `rgba(139, 0, 0, ${opacity})`, // Dark Red for Rejected
      strokeWidth: 2
    }
  ],
};

const screenWidth = Dimensions.get("window").width;

const chartConfig = {
  backgroundColor: "#ffffff",
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  barPercentage: 0.5,
  useShadowColorFromDataset: false
};

function CallAnalytics({ route, navigation }) {
  const {
    user,
    checked,
    lineHistoryCount,
    punchout,
    punchin,
    checkinout_status,
    piCounts,
    getCategories,
  } = useContext(MyContext);
  const [allStats, setAllStats] = useState([]);
  const [allLineCounts, setAllLineCounts] = useState(null);
  const [customDateModalVisible, setCustomDateModalVisible] = useState(false);
  const [customFromDate, setCustomFromDate] = useState('');
  const [customToDate, setCustomToDate] = useState('');
  const [showFromDatePicker, setShowFromDatePicker] = useState(false);
  const [showToDatePicker, setShowToDatePicker] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [countData, setCountData] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const isFocused = useIsFocused();
  useEffect(() => {
    if (isFocused) {
      getLineCount();
    }
  }, [isFocused]);
  const getLineCount = async () => {
    let counts = await lineHistoryCount();
    
    if (counts != 'error') {
      const inputData = counts.data;
      const outputData = {
        labels: inputData.labels,
        datasets: [
          {
            data: inputData.datasets.data,
          },
        ],
      };
      setCountData(inputData.countData);
      setAllLineCounts(outputData);
    } else navigation.goBack();
  };
  const handleCustomDateSubmit = () => {
    if (!customFromDate || !customToDate) {
      return;
    }
    setCustomDateModalVisible(false);
  };

  const handleCloseModal = () => {
    // Close the modal
    setCustomDateModalVisible(false);
  };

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
  const formatDate = (date) => {
    // Format the date as dd/mm/yyyy
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = date.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };
  const onChangeFromDate = (event, selectedDate) => {
    const currentDate = selectedDate || selectedDate;
    setShowFromDatePicker(false); // Update selected date
    setCustomFromDate(formatDate(currentDate)); // Format and update event date
  };
  const onChangeToDate = (event, selectedDate) => {
    const currentDate = selectedDate || selectedDate;
    setShowToDatePicker(false); // Update selected date
    setCustomToDate(formatDate(currentDate)); // Format and update event date
  };
  const dropdownOptions = [
    { label: 'Total Phone Calls', value: 'Total Phone Calls' },
    { label: 'Incoming Calls', value: 'Incoming CallsllowUps' },
    { label: 'Outgoing Calls', value: 'Outgoing Calls' },
    { label: 'Missed Calls', value: 'Missed Calls' },
    { label: 'Never Attended Call', value: 'Never Attended Call' },
  ];

  const handleValueChange = (value) => {
    setSelectedOption(value);
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        
      <View style={styles.pageHeader}>
          <View style={styles.headerRow}>
            <Pressable onPress={() => setCustomDateModalVisible(true)} style={styles.dateRangeContainer}>
              <Text style={styles.dateRangeText}>{customFromDate} - {customToDate}</Text>
            </Pressable>
            <View style={{marginLeft:10}}>
            <RNPickerSelect
              placeholder={{ label: 'Select Option', value: null }}
              items={dropdownOptions}
              onValueChange={handleValueChange}
              value={selectedOption}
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
            </View>
          </View>
        </View>
        <View style={styles.summaryContainer}>
        {countData ? Object.keys(countData).map(key => {
        const data = countData[key];
        let iconColor = '#000'; // Default color if no match
        switch (key) {
          case 'Incoming Calls':
            iconColor = '#0016dd';
            break;
          case 'Outgoing Calls':
            iconColor = '#4c77af';
            break;
          case 'Missed Calls':
            iconColor = '#af744c';
            break;
          case 'Never Attended Call':
            iconColor = '#c71331';
            break;
          default:
            break;
        }

        // Calculate duration components
        const hours = Math.floor(data.duration / 3600);
        const minutes = Math.floor((data.duration % 3600) / 60);
        const seconds = data.duration % 60;

        let durationText;
        // Display only seconds if hours and minutes are both zero
        if (hours === 0 && minutes === 0) {
          durationText = `${seconds}s`;
        } else {
          durationText = `${hours}h ${minutes}m ${seconds}s`;
        }

        return (
          <Pressable style={styles.summaryItem} key={key} onPress={() => navigation.navigate('Recent', { summaryText: key })}>
            <Icon name="call-outline" size={30} color={iconColor} style={styles.icon} />
            <View style={styles.summaryTextContainer}>
              <Text style={styles.summaryText}>{key}</Text>
              <Text style={styles.summaryDuration}>{durationText}</Text>
            </View>
            <Text style={styles.summaryValue}>{data.calls}</Text>
          </Pressable>
        );
      }): null}

        </View>
        <Modal animationType="slide" visible={customDateModalVisible}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Custom Dates</Text>
              <TouchableOpacity onPress={handleCloseModal}>
                <FontAwesome name="times" size={24} style={styles.closeIcon} />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContent}>
              {/* Text inputs for custom dates */}
              <TouchableOpacity onPress={() => setShowFromDatePicker(true)}>
                <Text style={styles.label}>From Date: {customFromDate}</Text>
              </TouchableOpacity>
              {showFromDatePicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="default"
                  onChange={onChangeFromDate}
                />
              )}
              <TouchableOpacity onPress={() => setShowToDatePicker(true)}>
                <Text style={styles.label}>To Date: {customToDate}</Text>
              </TouchableOpacity>
              {showToDatePicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="default"
                  onChange={onChangeToDate}
                />
              )}
              {/* Submit button */}
              <Button title="Submit" onPress={handleCustomDateSubmit} />
            </View>
          </View>
        </Modal>
      </ScrollView>
      <Footer route={route} navigation={navigation} />
    </SafeAreaView>
  );
}

export default CallAnalytics;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  dateRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  dateRange: {
    fontSize: 16,
    color: '#888',
  },
  allTime: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    padding: 8,
    backgroundColor: '#fff',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  summaryContainer: {
    padding: 16,
    backgroundColor: '#fff',
    marginVertical: 8,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  icon: {
    backgroundColor: '#e0f2f1',
    padding: 10,
    borderRadius: 50,
  },
  summaryTextContainer: {
    marginLeft: 16,
    flex: 1,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'right',
    marginLeft: 'auto',
  },
  summaryDuration: {
    fontSize: 14,
    color: '#888',
  },
  adContainer: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  adImage: {
    width: '100%',
    height: 50,
    resizeMode: 'contain',
  },
  pickerContainer: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 5,
    height:55,
    width: '50%', // Adjust the width as needed
    
  },
  picker: {
    fontSize: 16,
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 80,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
  },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  closeIcon: {
    color: '#555',
    marginLeft:20
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    width: 200,
    textAlign:'center'
  },
  dateRangeContainer: {
    backgroundColor: '#f0f0f0',
    padding: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  dateRangeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  pageHeader: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateRangeContainer: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 10,
  },
  dateRangeText: {
    fontSize: 16,
    color: '#333',
  },
  picker: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#333',
    width: 150, // Adjust width as needed
  },
  pickerContainer: {
    borderRadius: 10,
    paddingHorizontal: 10,
  },

  statContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#80cbc4', // Background color matching #80cbc4
    borderRadius: 10,
    width: '45%',
    marginHorizontal: '2.5%',
    marginBottom: 15,
    elevation: 2, // Add elevation for a shadow effect
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333', // Text color dark gray for better visibility
  },
  value: {
    fontSize: 16,
    color: '#666', // Text color gray for better visibility
  },
});
