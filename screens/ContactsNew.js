import React, { useState,useContext,useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, FlatList,TextInput } from 'react-native'
import MyContext from '../includes/MyContext';
import { useIsFocused } from "@react-navigation/native";
import Footer from './Footer';
import Categories from './Categories';
import { Avatar } from 'react-native-paper';
export default ContactsNew = ({ route, navigation }) => {
  const { getTasks} = useContext(MyContext);
  const [allTasks, setAllTasks] = useState(null);
  const [Refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState('contacts');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTasks, setFilteredTasks] = useState([]);
  const isFocused = useIsFocused();
  const getMyTasks = async (category) => {
    let tasks = await getTasks(category ? category : 'contacts');
    if (tasks != 'error') {
      setAllTasks(tasks);
      setFilteredTasks(tasks);
    }
  }

  const handleRefreshList = async () => {
    setRefreshing(true);
    await getMyTasks(category);
    setRefreshing(false);
  }

  function getParsedDate(strDate) {
    var strSplitDate = String(strDate).split(' ');
    var date = new Date(strSplitDate[0]);
    var dd = date.getDate();
    var mm = date.getMonth() + 1;
    var yyyy = date.getFullYear();
    if (dd < 10) {
      dd = '0' + dd;
    }
    if (mm < 10) {
      mm = '0' + mm;
    }
    date = dd + "/" + mm + "/" + yyyy;
    return date.toString();
  }
  const handleSearch = (query) => {
    setSearchQuery(query);
    // Filter tasks based on search query
    const filtered = allTasks.filter(task =>
      task.title.toLowerCase().includes(query.toLowerCase()) ||
      task.extra_field_1.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredTasks(filtered);
  }
  const handleCategoryChange = (value) => {
    getMyTasks(value ? value : 'contacts');
  }

  useEffect(() => {
    if (isFocused) {
      getMyTasks();
    }
  }, [isFocused]);


  const [calls, setCalls] = useState(callsData)

  const renderItem = ({ item }) => {
    var callIcon = 'https://img.icons8.com/color/48/000000/phone.png'
    if (item.video == true) {
      callIcon = 'https://img.icons8.com/color/48/000000/video-call.png'
    }
    return (
      <TouchableOpacity onPress={() => navigation.navigate('TaskDetail', { item })}>
        <View style={styles.row}>
          <View style={[styles.avatar, { backgroundColor: item.color_code }]}>
            <Text style={styles.avatarText}>{item.title.charAt(0).toUpperCase()}</Text>
          </View>
          <View>
            <View style={styles.nameContainer}>
              <Text style={styles.nameTxt}>{item.title.charAt(0).toUpperCase() + item.title.slice(1)} {item.extra_field_1}</Text>
            </View>
            <View style={styles.end}>
              <Image
                style={[styles.icon, { marginLeft: 0, marginRight: 5, width: 14, height: 14 }]}
                source={{ uri: 'https://img.icons8.com/small/14/000000/double-tick.png' }}
              />
              <Text style={styles.time}>
                {getParsedDate(item.created_at)}
              </Text>
            </View>
          </View>
          <Image style={[styles.icon, { marginRight: 10 }]} source={{ uri: callIcon }} />
        </View>
      </TouchableOpacity>

    )
  }

  return (
    <View style={{ flex: 1 }}>
      <Categories route={route} navigation={navigation} onValueChange={handleCategoryChange} />
      <View style = {styles.pageHeader}> 
        <TextInput
          style={[styles.searchInput, styles.searchInputContainer]}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      <FlatList
        refreshing={Refreshing}
        onRefresh={handleRefreshList}
        extraData={filteredTasks}
        data={filteredTasks}
        keyExtractor={item => {
          return item.id
        }}
        renderItem={renderItem}
      />
      <Footer route={route} navigation={navigation} />
    </View>
  )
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
  pic: {
    borderRadius: 25,
    width: 50,
    height: 50,
  },
  nameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 320,
  },
  nameTxt: {
    marginLeft: 0,
    fontWeight: '600',
    color: '#222',
    fontSize: 15,
  },
  mblTxt: {
    fontWeight: '200',
    color: '#777',
    fontSize: 13,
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
    marginRight: 0,
    backgroundColor: '#009688',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchInputContainer: {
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
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 10,
  },
  searchInput: {
    fontSize: 16,
    color: '#333',
  },
})
