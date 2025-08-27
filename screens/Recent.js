import React, { useState, useContext, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, FlatList, TextInput } from 'react-native';
import { useIsFocused } from "@react-navigation/native";
import MyContext from '../includes/MyContext';
import Footer from './Footer';
import Categories from './Categories';
import { Avatar } from 'react-native-paper';

const Recent = ({ navigation, route }) => {
  const { getTasks } = useContext(MyContext);
  const isFocused = useIsFocused();
  const [allTasks, setAllTasks] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTasks, setFilteredTasks] = useState([]);
  const summaryText = route.params?.summaryText;
  console.log(summaryText);
  useEffect(() => {
    if (isFocused) {
      getMyTasks(category,summaryText);
    }
  }, [isFocused, summaryText]);

  const getMyTasks = async (category,summaryText) => {
    try {
      const tasks = await getTasks(category || 'recent',summaryText);
      setAllTasks(tasks);
      setFilteredTasks(tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  }

  const handleRefreshList = async () => {
    setRefreshing(true);
    await getMyTasks(category,summaryText);
    setRefreshing(false);
  }

  const handleSearch = (query) => {
    setSearchQuery(query);
    const filtered = allTasks.filter(task =>
      task.title.toLowerCase().includes(query.toLowerCase()) ||
      task.extra_field_1.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredTasks(filtered);
  }

  const handleCategoryChange = (value) => {
    setCategory(value || 'recent');
    getMyTasks(value,summaryText);
  }

  const getParsedDate = (strDate) => {
    const date = new Date(strDate.split(' ')[0]);
    const dd = String(date.getDate()).padStart(2, '0');
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  const renderItem = ({ item }) => {
    const callIcon = item.video ? 'https://img.icons8.com/color/48/000000/video-call.png' : 'https://img.icons8.com/color/48/000000/phone.png';

    return (
      <TouchableOpacity onPress={() => navigation.navigate('HistoryDetail', { item })}>
        <View style={styles.row}>
          <View style={[styles.avatar, { backgroundColor: item.color_code }]}>
            <Text style={styles.avatarText}>{item.title.charAt(0).toUpperCase()}</Text>
          </View>
          <View>
            <View style={styles.nameContainer}>
              <Text style={styles.nameTxt}>{item.title.charAt(0).toUpperCase() + item.title.slice(1)} {item.extra_field_1}</Text>
            </View>
            <View style={styles.end}>
              <Text style={styles.time}>{item.call_date}</Text>
              <Text style={[styles.time,{marginLeft:10}]}>Duration: {item.duration} sec</Text>
            </View>
          </View>
          <Image style={[styles.icon, { marginRight: 15 }]} source={{ uri: callIcon }} />
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.pageHeader}>
          <View style={styles.headerRow}>
            <Categories onValueChange={handleCategoryChange} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search..."
                value={searchQuery}
                onChangeText={handleSearch}
              />
          </View>
      </View>
      <FlatList
        refreshing={refreshing}
        onRefresh={handleRefreshList}
        data={filteredTasks}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
      <Footer navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#d1d1d1',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    padding: 15,
    justifyContent: 'space-between',
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 300,
  },
  nameTxt: {
    marginLeft: 0,
    fontWeight: '600',
    color: '#222',
    fontSize: 14,
  },
  end: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontWeight: '400',
    color: '#666',
    fontSize: 12,
  },
  icon: {
    height: 20,
    width: 20,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 25,
    marginRight: 10,
    backgroundColor: '#009688',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 5,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    width:200,
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    fontSize: 16,
    color: '#333',
  },
  pageHeader: {
    marginBottom: 10,
  },
  pageHeader: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor:'#fff'
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Adjusted justifyContent property
    alignItems: 'center',
  },
});

export default Recent;
