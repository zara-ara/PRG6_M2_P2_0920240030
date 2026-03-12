// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// import { useState } from 'react';

// export default function AddMovieScreen({ navigation }) {

// const [title,setTitle] = useState('');
// const [year,setYear] = useState('');
// const [rating,setRating] = useState('');

// const saveMovie = () => {

// if(title === '' || year === '' || rating === ''){
// Alert.alert("Error","Please fill all fields")
// return
// }

// const newMovie = {
// id: Date.now().toString(),
// title: title,
// year: year,
// rating: rating
// }

// navigation.navigate("MovieList",{ newMovie })

// }

// return(

// <View style={styles.container}>

// <Text style={styles.header}>Add New Movie</Text>

// <TextInput
// placeholder="Movie Title"
// style={styles.input}
// value={title}
// onChangeText={setTitle}
// />

// <TextInput
// placeholder="Year (ex: 2014)"
// style={styles.input}
// value={year}
// onChangeText={setYear}
// />

// <TextInput
// placeholder="Rating (ex: 9.5)"
// style={styles.input}
// value={rating}
// onChangeText={setRating}
// />

// <TouchableOpacity
// style={styles.button}
// onPress={saveMovie}
// >
// <Text style={styles.buttonText}>SAVE MOVIE</Text>
// </TouchableOpacity>

// </View>

// )

// }

// const styles = StyleSheet.create({

// container:{
// flex:1,
// padding:20,
// backgroundColor:'#0f172a'
// },

// header:{
// fontSize:26,
// color:'white',
// marginBottom:25,
// fontWeight:'bold'
// },

// input:{
// backgroundColor:'white',
// padding:15,
// borderRadius:10,
// marginBottom:15
// },

// button:{
// backgroundColor:'#6366f1',
// padding:15,
// borderRadius:10,
// alignItems:'center',
// marginTop:10
// },

// buttonText:{
// color:'white',
// fontWeight:'bold',
// fontSize:16
// }

// })