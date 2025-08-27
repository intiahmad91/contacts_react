import React, { useContext, useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Dimensions,
  Modal,
  TextInput,
  TouchableOpacity,
  FlatList
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useIsFocused } from '@react-navigation/native';
import RNPickerSelect from 'react-native-picker-select';
import { BarChart } from 'react-native-chart-kit';

import MyContext from '../includes/MyContext';
import Loading from './Loading';
import Footer from './Footer';

const Dashboard = ({ route, navigation }) => {
  const {
    user,
    checked,
    lineCount,
    punchout,
    punchin,
    checkinout_status,
    piCounts,
    getCategories,
  } = useContext(MyContext);
  const [allCounts, setAllCounts] = useState([]);
  const [allStats, setAllStats] = useState([]);
  const [allLineCounts, setAllLineCounts] = useState(null);
  const isFocused = useIsFocused();
  const screenWidth = Dimensions.get('window').width;
  const [selectedOption, setSelectedOption] = useState(null);
  const [customDateModalVisible, setCustomDateModalVisible] = useState(false);
  const [customFromDate, setCustomFromDate] = useState('');
  const [customToDate, setCustomToDate] = useState('');

  useEffect(() => {
    if (isFocused) {
      fetchData();
      const currentDate = new Date();
      const formattedDate = formatDate(currentDate);
      setCustomFromDate(formattedDate);
      setCustomToDate(formattedDate);
    }
  }, [isFocused]);

  const fetchData = async () => {
    await getPiCounts();
    await getLineCount();
    await checkinout_status();
  };

  const formatDate = (date) => {
    const yyyy = date.getFullYear();
    let mm = date.getMonth() + 1;
    let dd = date.getDate();

    if (mm < 10) {
      mm = '0' + mm;
    }
    if (dd < 10) {
      dd = '0' + dd;
    }

    return `${yyyy}-${mm}-${dd}`;
  };

  const getPiCounts = async () => {
    try {
      const counts = await piCounts(selectedOption, customFromDate, customToDate);
      setAllCounts(counts.data);
      setAllStats(counts.call_status_data);
    } catch (error) {
      console.error('Error fetching Pi Counts:', error);
    }
  };

  const getLineCount = async () => {
    try {
      const counts = await lineCount(selectedOption);
      const inputData = counts.data;
      const outputData = {
        labels: inputData.labels,
        datasets: [{ data: inputData.datasets.data }],
      };
      setAllLineCounts(outputData);
    } catch (error) {
      console.error('Error fetching Line Count:', error);
    }
  };

  const handleValueChange = (value) => {
    setSelectedOption(value);
    if (value === 'Custom') {
      setCustomDateModalVisible(true);
    } else {
      getPiCounts();
      getLineCount();
    }
  };

  const handleCustomDateSubmit = () => {
    if (!customFromDate || !customToDate) {
      return;
    }
    setCustomDateModalVisible(false);
    getPiCounts();
    getLineCount();
  };

  const handleCloseModal = () => {
    setCustomDateModalVisible(false);
  };

  const renderStatisticItem = ({ item }) => {
    //console.log('Item:', item); // Logging the item object
  
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Contacts', { category: item.id })}
      >
        <FontAwesome name="users" size={30} color="#007bff" />
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardValue}>{item.population}</Text>
      </TouchableOpacity>
    );
  };

  const renderCallStatusItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Contacts', { extra_field_26: item.extra_field_26 })}
    >
      <FontAwesome name="phone" size={30} color="#28a745" />
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardValue}>{item.total}</Text>
    </TouchableOpacity>
  );

  const barChartConfig = {
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForLabels: {
      fontSize: 12,
    },
    barPercentage: 0.7,
    useShadowColorFromDataset: false,
  };

  return (
    <View style={{ flex: 1 }}>
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {!checked ? (
        <Loading />
      ) : (
        <>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Dashboard</Text>
            <TouchableOpacity
              onPress={() => setCustomDateModalVisible(true)}
              style={styles.dateRangeButton}
            >
              <Text style={styles.dateRangeText}>{customFromDate} - {customToDate}</Text>
            </TouchableOpacity>
          </View>

          <RNPickerSelect
            placeholder={{ label: 'Select Option', value: null }}
            items={[
              { label: 'Today', value: 'daily' },
              { label: 'Yesterday', value: 'yesterday' },
              { label: 'Week', value: 'weekly' },
              { label: 'Month', value: 'monthly' },
              { label: 'Year', value: '12months' },
              { label: 'Custom', value: 'Custom' },
            ]}
            onValueChange={handleValueChange}
            value={selectedOption}
            style={pickerSelectStyles}
            useNativeAndroidPickerStyle={false}
            fixAndroidTouchableBug={true}
            Icon={() => <FontAwesome name="chevron-down" size={20} color="gray" />}
          />

          <View style={styles.section}>
            <FlatList
              data={allCounts}
              renderItem={renderStatisticItem}
              keyExtractor={(item, index) => index.toString()}
              numColumns={2}
              contentContainerStyle={styles.list}
            />
          </View>

          <View style={styles.section}>
            <FlatList
              data={allStats}
              renderItem={renderCallStatusItem}
              keyExtractor={(item, index) => index.toString()}
              numColumns={2}
              contentContainerStyle={styles.list}
            />
          </View>

          {allLineCounts && (
            <View style={styles.chartContainer}>
              <BarChart
                style={styles.chart}
                data={allLineCounts}
                width={screenWidth - 40}
                height={260}
                yAxisLabel=""
                chartConfig={barChartConfig}
                verticalLabelRotation={30}
              />
            </View>
          )}



          <Modal animationType="slide" visible={customDateModalVisible} transparent={true}>
            <View style={styles.modalBackground}>
              <View style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Select Custom Dates</Text>
                  <TouchableOpacity onPress={handleCloseModal}>
                    <FontAwesome name="times" size={24} color="#000" />
                  </TouchableOpacity>
                </View>
                <TextInput
                  style={styles.input}
                  placeholder="From Date (YYYY-MM-DD)"
                  value={customFromDate}
                  onChangeText={(text) => setCustomFromDate(text)}
                />
                <TextInput
                  style={styles.input}
                  placeholder="To Date (YYYY-MM-DD)"
                  value={customToDate}
                  onChangeText={(text) => setCustomToDate(text)}
                />
                <TouchableOpacity style={styles.submitButton} onPress={handleCustomDateSubmit}>
                  <Text style={styles.submitButtonText}>Submit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </>
      )}

    
      
    </ScrollView>
    <Footer navigation={navigation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  dateRangeButton: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  dateRangeText: {
    fontSize: 14,
    color: '#333',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
    marginTop: 5,
  },
  chartContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  chart: {
    borderRadius: 16,
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  submitButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  list: {
    justifyContent: 'center',
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    color: 'black',
    paddingRight: 30,
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30,
  },
});

export default Dashboard;
